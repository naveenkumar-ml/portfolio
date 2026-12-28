"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function GitHubLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path
        d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75 0 4.307 2.794 7.962 6.668 9.252.487.09.666-.212.666-.47 0-.232-.009-.846-.013-1.66-2.712.59-3.284-1.307-3.284-1.307-.443-1.126-1.083-1.426-1.083-1.426-.885-.605.067-.593.067-.593.979.069 1.494 1.005 1.494 1.005.87 1.49 2.282 1.06 2.838.81.088-.63.34-1.06.619-1.304-2.165-.246-4.442-1.083-4.442-4.82 0-1.065.38-1.936 1.004-2.618-.101-.246-.435-1.238.095-2.581 0 0 .819-.262 2.681.999a9.33 9.33 0 0 1 2.44-.328c.828.004 1.663.112 2.441.328 1.861-1.261 2.679-.999 2.679-.999.532 1.343.198 2.335.097 2.581.625.682 1.003 1.553 1.003 2.618 0 3.747-2.281 4.571-4.453 4.812.35.302.662.898.662 1.81 0 1.307-.012 2.36-.012 2.681 0 .261.176.565.671.469 3.87-1.292 6.662-4.946 6.662-9.251 0-5.385-4.365-9.75-9.75-9.75Z"
        fill="currentColor"
      />
    </svg>
  );
}

function LinkedInLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <rect x="3.5" y="9.25" width="3.1" height="10.75" rx="0.8" fill="currentColor" />
      <circle cx="5.05" cy="5.75" r="1.9" fill="currentColor" />
      <path
        d="M10.1 9.25h2.95v1.53c.5-.87 1.62-1.83 3.43-1.83 3.22 0 4.02 2.02 4.02 4.98V20h-3.1v-5.38c0-1.56-.34-2.82-1.88-2.82-1.64 0-2.32 1.15-2.32 2.75V20h-3.1V9.25Z"
        fill="currentColor"
      />
    </svg>
  );
}

function MailLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <rect
        x="2.75"
        y="5.25"
        width="18.5"
        height="13.5"
        rx="2.6"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="M3.75 7.25 11.12 12.6a1.5 1.5 0 0 0 1.76 0l7.37-5.35"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="origin-top transition-transform duration-300 ease-out group-hover:-translate-y-[1px] group-hover:scale-y-90"
      />
    </svg>
  );
}

interface SocialBadgeItem {
  id: "github" | "linkedin" | "mail";
  label: string;
  sublabel: string;
  href: string | null;
  external: boolean;
  icon: React.ReactNode;
  hoverRing: string;
  hoverIconBg: string;
}

interface SocialLinksRowProps {
  variant?: "hero" | "compact";
  className?: string;
}

export function SocialLinksRow({
  variant = "hero",
  className,
}: SocialLinksRowProps) {
  const prefersReduced = useReducedMotion();

  const items: SocialBadgeItem[] = [
    {
      id: "github",
      label: "GitHub",
      sublabel: SOCIAL_LINKS.github ? "View repositories" : "Link pending",
      href: SOCIAL_LINKS.github,
      external: true,
      icon: <GitHubLogo className={variant === "compact" ? "h-4 w-4" : "h-5 w-5"} />,
      hoverRing: "hover:border-[#25282b] dark:hover:border-accent",
      hoverIconBg:
        "group-hover:bg-[#25282b] group-hover:text-[#fdc435] dark:group-hover:bg-accent dark:group-hover:text-[#25282b]",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      sublabel: SOCIAL_LINKS.linkedin ? "Connect on LinkedIn" : "Link pending",
      href: SOCIAL_LINKS.linkedin,
      external: true,
      icon: <LinkedInLogo className={variant === "compact" ? "h-4 w-4" : "h-5 w-5"} />,
      hoverRing: "hover:border-[#0A66C2] dark:hover:border-[#58a6ff]",
      hoverIconBg:
        "group-hover:bg-[#0A66C2] group-hover:text-white dark:group-hover:bg-[#0A66C2] dark:group-hover:text-white",
    },
    {
      id: "mail",
      label: "Email",
      sublabel: SOCIAL_LINKS.email,
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SOCIAL_LINKS.email)}`,
      external: true,
      icon: <MailLogo className={variant === "compact" ? "h-4 w-4" : "h-5 w-5"} />,
      hoverRing: "hover:border-accent",
      hoverIconBg:
        "group-hover:bg-accent group-hover:text-[#25282b]",
    },
  ];

  if (variant === "compact") {
    return (
      <div className={cn("flex items-center gap-2.5", className)}>
        {items.map((item) => {
          const content = (
            <motion.span
              whileHover={prefersReduced ? undefined : { y: -3, scale: 1.06 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className={cn(
                "group relative flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated text-ink shadow-xs transition-all duration-300",
                item.hoverRing,
                item.hoverIconBg
              )}
            >
              {item.icon}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 -right-1 h-2.5 w-2.5 scale-0 rounded-full bg-accent ring-2 ring-canvas transition-transform duration-200 group-hover:scale-100"
              />
            </motion.span>
          );

          if (item.href) {
            return (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                aria-label={item.label}
                title={item.label}
              >
                {content}
              </a>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              aria-label={`${item.label} (${item.sublabel})`}
              title={`${item.label} — add URL in src/data/portfolio.ts`}
              className="cursor-pointer"
            >
              {content}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {items.map((item) => {
        const inner = (
          <motion.div
            whileHover={prefersReduced ? undefined : { y: -3 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
            className={cn(
              "group relative flex items-center gap-3 overflow-hidden rounded-xl border border-border-subtle bg-surface-elevated py-2 pr-4 pl-2 shadow-[0_2px_10px_rgba(26,26,26,0.04)] transition-all duration-300 hover:shadow-[0_10px_26px_rgba(26,26,26,0.10)] dark:shadow-[0_2px_10px_rgba(0,0,0,0.3)]",
              item.hoverRing
            )}
          >
            {/* Unique icon square with animated color inversion & subtle tilt */}
            <span
              className={cn(
                "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface text-ink transition-all duration-300 ease-out group-hover:-rotate-6 group-hover:scale-105 group-hover:border-transparent",
                item.hoverIconBg
              )}
            >
              {item.icon}
            </span>

            <div className="min-w-0 text-left">
              <div className="flex items-center gap-1 text-sm font-semibold text-ink">
                <span>{item.label}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 -translate-x-0.5 text-ink-muted opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:-translate-y-0.5 group-hover:text-accent-ink group-hover:opacity-100"
                />
              </div>
              <div className="truncate font-mono text-[10px] text-ink-muted">
                {item.sublabel}
              </div>
            </div>

            {/* Subtle sliding bottom accent bar on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
            />
          </motion.div>
        );

        if (item.href) {
          return (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              aria-label={item.label}
              className="inline-block"
            >
              {inner}
            </a>
          );
        }

        return (
          <div
            key={item.id}
            role="button"
            tabIndex={0}
            aria-label={`${item.label} (${item.sublabel})`}
            title={`${item.label} URL pending — update src/data/portfolio.ts`}
            className="inline-block cursor-pointer"
          >
            {inner}
          </div>
        );
      })}
    </div>
  );
}
