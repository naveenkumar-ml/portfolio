"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";
import { SocialLinksRow } from "./SocialLinksRow";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState<string>("");

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      next.subject = "Please enter a brief subject.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please write at least 10 characters.";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.success) {
        setStatus("error");
        setFeedback(
          data.error ||
            "Unable to send message right now. Please email me directly."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Your message has been delivered. Thank you."
      );
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while submitting your message. Please try again or reach out directly via email."
      );
    }
  };

  return (
    <section id="contact" className="flex min-h-screen w-full flex-col justify-center py-20">
      <div className="w-full px-6 lg:px-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: direct contact details */}
          <div className="lg:col-span-5">
            <SectionHeading
              index="09"
              eyebrow="Contact"
              title="Let's Connect and Build Something Meaningful"
              description="I'm interested in AI engineering opportunities, Generative AI projects, Agentic AI development, and collaboration on innovative technical solutions."
              className="mb-8"
            />

            <Reveal delay={0.08} className="space-y-4 text-base">
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SOCIAL_LINKS.email)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-lg border border-border-subtle bg-surface-elevated p-3.5 transition-colors hover:border-accent-border"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-surface text-accent">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                    Email
                  </div>
                  <div className="truncate font-medium text-ink group-hover:text-accent">
                    {SOCIAL_LINKS.email}
                  </div>
                </div>
              </a>

              <a
                href={SOCIAL_LINKS.phoneHref}
                className="group flex items-center gap-3.5 rounded-lg border border-border-subtle bg-surface-elevated p-3.5 transition-colors hover:border-accent-border"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-surface text-accent">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                    Phone
                  </div>
                  <div className="font-medium text-ink group-hover:text-accent">
                    {SOCIAL_LINKS.phone}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-3.5 rounded-lg border border-border-subtle bg-surface-elevated p-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-surface text-accent">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                    Location
                  </div>
                  <div className="font-medium text-ink">
                    {SOCIAL_LINKS.location}
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <SocialLinksRow variant="compact" />
              </div>
            </Reveal>
          </div>

          {/* Right column: validated contact form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-border-subtle bg-surface-elevated p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder="Your full name"
                    className="w-full rounded-md border border-border-strong bg-canvas px-4 py-3 text-base text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-md border border-border-strong bg-canvas px-4 py-3 text-base text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-sm font-medium text-ink"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) {
                      setErrors((prev) => ({ ...prev, subject: undefined }));
                    }
                  }}
                  placeholder="AI Engineering Opportunity / Collaboration"
                  className="w-full rounded-md border border-border-strong bg-canvas px-4 py-3 text-base text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-medium text-ink"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="w-full resize-y rounded-md border border-border-strong bg-canvas px-4 py-3 text-base text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-md border border-accent-border bg-accent-soft px-4 py-3 text-xs leading-relaxed text-accent"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-md border border-red-300 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    {feedback}{" "}
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SOCIAL_LINKS.email)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline underline-offset-2"
                    >
                      Open in Gmail
                    </a>
                  </span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-2.5 text-sm font-semibold text-[#25282b] transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
