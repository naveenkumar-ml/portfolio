import Groq from "groq-sdk";
import { buildChatbotSystemPrompt } from "@/lib/chatbot-knowledge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DEFAULT_MODEL = "openai/gpt-oss-120b";
const MAX_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 1000;

// In-memory sliding window rate limiter (per IP)
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 15;
const ipHits = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipHits.get(ip) ?? []).filter((ts) => ts > cutoff);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipHits.set(ip, recent);

  // Light cleanup to prevent unbounded map growth
  if (ipHits.size > 500) {
    for (const [key, timestamps] of ipHits.entries()) {
      const valid = timestamps.filter((ts) => ts > cutoff);
      if (valid.length === 0) ipHits.delete(key);
      else ipHits.set(key, valid);
    }
  }

  return false;
}

interface IncomingMessage {
  role: unknown;
  content: unknown;
}

type ValidMessage = {
  role: "user" | "assistant";
  content: string;
};

function validateMessages(raw: unknown): ValidMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;

  const trimmed = raw.slice(-MAX_MESSAGES);
  const result: ValidMessage[] = [];

  for (const item of trimmed) {
    if (!item || typeof item !== "object") return null;
    const { role, content } = item as IncomingMessage;

    // Strictly accept only "user" and "assistant" roles from the browser
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string") return null;

    const cleanContent = content.trim();
    if (!cleanContent || cleanContent.length > MAX_MESSAGE_LENGTH) return null;

    result.push({ role, content: cleanContent });
  }

  if (result[result.length - 1]?.role !== "user") return null;
  return result;
}

function isGroqRateLimitError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const status = (err as { status?: number }).status;
  const code = (err as { code?: string }).code;
  const msg = String((err as { message?: string }).message ?? "").toLowerCase();
  return (
    status === 429 ||
    code === "rate_limit_exceeded" ||
    msg.includes("rate limit")
  );
}

/**
 * Strips any <think>...</think> reasoning blocks if emitted inside content.
 */
class ReasoningFilter {
  private insideThink = false;
  private carry = "";

  push(chunk: string): string {
    let text = this.carry + chunk;
    this.carry = "";
    let out = "";

    while (text.length > 0) {
      if (this.insideThink) {
        const endIdx = text.indexOf("</think>");
        if (endIdx === -1) {
          // Keep tail in case closing tag splits across chunks
          if (text.length > 8) this.carry = text.slice(-8);
          else this.carry = text;
          return out;
        }
        text = text.slice(endIdx + "</think>".length);
        this.insideThink = false;
      } else {
        const startIdx = text.indexOf("<think>");
        if (startIdx === -1) {
          // Keep short tail in case opening tag splits across chunks
          const possibleStart = text.lastIndexOf("<");
          if (possibleStart !== -1 && text.length - possibleStart < 7) {
            out += text.slice(0, possibleStart);
            this.carry = text.slice(possibleStart);
          } else {
            out += text;
          }
          return out;
        }
        out += text.slice(0, startIdx);
        text = text.slice(startIdx + "<think>".length);
        this.insideThink = true;
      }
    }

    return out;
  }

  flush(): string {
    if (this.insideThink) return "";
    const remaining = this.carry;
    this.carry = "";
    return remaining;
  }
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return Response.json(
      {
        error:
          "Too many questions sent in a short time. Please wait a moment and try again.",
      },
      { status: 429 }
    );
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        error:
          "The portfolio assistant is not configured yet. Please add GROQ_API_KEY in .env.local or reach out at naveenkumaradanapattu@gmail.com.",
      },
      { status: 503 }
    );
  }

  let body: { messages?: unknown };
  try {
    body = (await request.json()) as { messages?: unknown };
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const messages = validateMessages(body.messages);
  if (!messages) {
    return Response.json(
      {
        error:
          "Please send a valid conversation containing only user and assistant messages.",
      },
      { status: 400 }
    );
  }

  const model = process.env.GROQ_MODEL || DEFAULT_MODEL;
  const groq = new Groq({ apiKey });
  const systemPrompt = buildChatbotSystemPrompt();

  try {
    const stream = await groq.chat.completions.create({
      model,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
      stream: true,
      temperature: 0.2,
      max_completion_tokens: 260,
    });

    const encoder = new TextEncoder();
    const filter = new ReasoningFilter();

    const readable = new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            // Only forward delta.content — never forward delta.reasoning
            const content = chunk.choices[0]?.delta?.content;
            if (!content) continue;
            const visible = filter.push(content);
            if (visible) {
              controller.enqueue(encoder.encode(visible));
            }
          }
          const trailing = filter.flush();
          if (trailing) {
            controller.enqueue(encoder.encode(trailing));
          }
          controller.close();
        } catch (streamErr) {
          console.error("Chat stream error:", streamErr);
          controller.error(streamErr);
        }
      },
    });

    return new Response(readable, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store, no-transform",
      },
    });
  } catch (err) {
    console.error("Groq API error:", err);

    if (isGroqRateLimitError(err)) {
      return Response.json(
        {
          error:
            "The assistant has reached its temporary usage limit. Please wait a few seconds and try again, or email naveenkumaradanapattu@gmail.com.",
        },
        { status: 429 }
      );
    }

    return Response.json(
      {
        error:
          "Unable to generate a reply right now. Please try again or email naveenkumaradanapattu@gmail.com.",
      },
      { status: 502 }
    );
  }
}
