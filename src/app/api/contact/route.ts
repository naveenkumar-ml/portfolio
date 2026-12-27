import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const subject = (body.subject ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2) {
    return NextResponse.json(
      { error: "Please enter your full name (at least 2 characters)." },
      { status: 400 }
    );
  }
  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (subject.length < 3) {
    return NextResponse.json(
      { error: "Please provide a brief subject (at least 3 characters)." },
      { status: 400 }
    );
  }
  if (message.length < 10) {
    return NextResponse.json(
      { error: "Please write a message of at least 10 characters." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const recipientEmail = process.env.CONTACT_TO_EMAIL || "naveenkumaradanapattu@gmail.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  // Never pretend an email was sent when email delivery isn't configured.
  if (!resendApiKey || !fromEmail) {
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured yet on this deployment. Please configure RESEND_API_KEY and CONTACT_FROM_EMAIL, or email me directly at naveenkumaradanapattu@gmail.com.",
        code: "EMAIL_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipientEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Subject: ${subject}`,
          "",
          message,
        ].join("\n"),
      }),
    });

    if (!res.ok) {
      const errorText = await res.text().catch(() => "");
      console.error("Resend API error:", res.status, errorText);
      return NextResponse.json(
        {
          error:
            "Unable to deliver your message right now. Please try again shortly or reach out directly via email.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your message has been sent. Thank you for reaching out.",
    });
  } catch (err) {
    console.error("Contact route failure:", err);
    return NextResponse.json(
      {
        error:
          "A network error occurred while sending your message. Please reach out directly via email.",
      },
      { status: 500 }
    );
  }
}
