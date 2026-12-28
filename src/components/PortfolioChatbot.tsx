"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUp, MessageSquare, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED_QUESTIONS = [
  "What projects have you built?",
  "What is your experience with LangGraph?",
  "How can I contact you?",
] as const;

/**
 * Strips raw markdown asterisks (*) and renders short "Heading:" labels cleanly in bold.
 */
function FormattedReply({ text }: { text: string }) {
  const lines = text.replace(/\*/g, "").split("\n");

  return (
    <div className="space-y-1.5">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return null;

        // Bold short heading lines like "Projects:" or "LangGraph Experience: ..."
        const headingMatch = line.match(/^([A-Za-z][A-Za-z0-9 &/–-]{1,36}:)(?:\s*(.*))?$/);
        if (headingMatch) {
          const [, heading, rest] = headingMatch;
          return (
            <p key={idx}>
              <strong className="font-bold text-ink">{heading}</strong>
              {rest ? ` ${rest}` : null}
            </p>
          );
        }

        return <p key={idx}>{line}</p>;
      })}
    </div>
  );
}

function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function PortfolioChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Move focus into input on open; restore focus to trigger on close
  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [open]);

  // Close with Escape key
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Auto-scroll to latest message while streaming
  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages, isLoading, error, open]);

  // Clean up pending request on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const closePanel = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const sendQuestion = async (rawText: string, isRetry = false) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    setError(null);
    setLastFailedPrompt(null);
    setInput("");

    const baseMessages = isRetry ? messages : messages;
    const userMsg: ChatMessage = {
      id: createId(),
      role: "user",
      content: text,
    };

    const nextHistory = isRetry ? baseMessages : [...baseMessages, userMsg];
    if (!isRetry) {
      setMessages(nextHistory);
    }

    const assistantId = createId();
    setIsLoading(true);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: nextHistory.map(({ role, content }) => ({ role, content })),
        }),
      });

      if (!response.ok) {
        let errorMessage =
          "Unable to get an answer right now. Please try again.";
        try {
          const data = (await response.json()) as { error?: string };
          if (data.error) errorMessage = data.error;
        } catch {
          // Keep fallback error message
        }
        setError(errorMessage);
        setLastFailedPrompt(text);
        setIsLoading(false);
        return;
      }

      if (!response.body) {
        setError("Empty response from the server. Please try again.");
        setLastFailedPrompt(text);
        setIsLoading(false);
        return;
      }

      // Append empty assistant bubble and stream text chunks into it
      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: "assistant", content: "" },
      ]);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        if (!chunk) continue;
        accumulated += chunk;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: accumulated } : m
          )
        );
      }

      const finalChunk = decoder.decode();
      if (finalChunk) {
        accumulated += finalChunk;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: accumulated } : m
          )
        );
      }

      if (!accumulated.trim()) {
        setMessages((prev) => prev.filter((m) => m.id !== assistantId));
        setError("No reply was returned. Please try again.");
        setLastFailedPrompt(text);
      }
    } catch (err) {
      if ((err as { name?: string })?.name === "AbortError") return;
      setMessages((prev) =>
        prev.filter((m) => !(m.id === assistantId && !m.content.trim()))
      );
      setError("Network error while reaching the assistant. Please try again.");
      setLastFailedPrompt(text);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleRetry = () => {
    if (!lastFailedPrompt) return;
    void sendQuestion(lastFailedPrompt, true);
  };

  return (
    <>
      {/* Trigger button at bottom right */}
      {!open && (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="portfolio-chat-panel"
          className="fixed right-6 bottom-6 z-40 inline-flex items-center gap-2 rounded-full border border-[#25282b] bg-accent px-4 py-2.5 text-sm font-semibold text-[#25282b] shadow-[0_10px_28px_rgba(37,40,43,0.18)] transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          <span>Ask about my work</span>
        </button>
      )}

      {/* Chat panel: full screen on mobile, docked card on desktop */}
      {open && (
        <div
          id="portfolio-chat-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Ask about Naveenkumar's work"
          className="fixed inset-0 z-50 flex flex-col bg-surface-elevated text-ink sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[540px] sm:max-h-[calc(100vh-3rem)] sm:w-[390px] sm:rounded-xl sm:border sm:border-border-strong sm:shadow-[0_24px_60px_rgba(37,40,43,0.22)] dark:sm:border-border-subtle dark:sm:shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border-subtle bg-canvas px-4 py-3 sm:rounded-t-xl">
            <div>
              <h2 className="text-sm font-bold text-ink">
                Ask about my work
              </h2>
              <p className="font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                Naveenkumar Adanapattu
              </p>
            </div>
            <button
              type="button"
              onClick={closePanel}
              aria-label="Close chat panel"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle bg-surface-elevated text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Messages area */}
          <div
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            aria-live="polite"
          >
            {messages.length === 0 && (
              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-ink-secondary">
                  Hi! Ask me anything about my projects, skills, internships,
                  education, certifications, or how to reach me.
                </p>

                <div className="space-y-2">
                  <p className="font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                    Suggested questions
                  </p>
                  <div className="flex flex-col items-start gap-2">
                    {SUGGESTED_QUESTIONS.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => void sendQuestion(question)}
                        className="w-full rounded-lg border border-border-subtle bg-surface px-3 py-2 text-left text-xs font-medium text-ink transition-colors hover:border-accent hover:bg-accent-soft"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex",
                  msg.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed",
                    msg.role === "user"
                      ? "bg-accent font-medium text-[#25282b] whitespace-pre-wrap"
                      : "border border-border-subtle bg-surface text-ink"
                  )}
                >
                  {msg.role === "assistant" ? (
                    msg.content ? (
                      <FormattedReply text={msg.content} />
                    ) : isLoading ? (
                      "Thinking..."
                    ) : (
                      ""
                    )
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            ))}

            {isLoading &&
              messages[messages.length - 1]?.role !== "assistant" && (
                <div className="flex justify-start">
                  <div className="rounded-lg border border-border-subtle bg-surface px-3.5 py-2.5 text-xs font-mono text-ink-muted">
                    Thinking...
                  </div>
                </div>
              )}

            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-300 bg-red-50 px-3.5 py-3 text-xs leading-relaxed text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
              >
                <p>{error}</p>
                {lastFailedPrompt && (
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="mt-2 inline-flex items-center gap-1.5 rounded border border-red-400/60 bg-white px-2.5 py-1 text-xs font-semibold text-red-900 transition-colors hover:bg-red-100 dark:bg-red-950 dark:text-red-200 dark:hover:bg-red-900/60"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Retry</span>
                  </button>
                )}
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input form */}
          <div className="border-t border-border-subtle bg-canvas px-4 pt-3 pb-3 sm:rounded-b-xl">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <label htmlFor="portfolio-chat-input" className="sr-only">
                Ask a question about Naveenkumar
              </label>
              <input
                ref={inputRef}
                id="portfolio-chat-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                maxLength={1000}
                placeholder="Ask a question..."
                className="flex-1 rounded-lg border border-border-strong bg-surface-elevated px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send question"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#25282b] bg-accent text-[#25282b] transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            <p className="mt-2 text-[11px] leading-snug text-ink-muted">
              AI answers can be wrong. Please check important details with me.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
