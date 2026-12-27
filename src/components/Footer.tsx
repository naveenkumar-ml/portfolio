import Link from "next/link";
import { NAV_ITEMS, SITE_CONFIG, SOCIAL_LINKS } from "@/data/portfolio";
import { SocialLinksRow } from "./SocialLinksRow";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border-subtle bg-surface/60">
      <div className="w-full px-6 py-12 lg:px-20">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-sm font-medium text-ink"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border-strong bg-surface-elevated font-mono text-xs font-semibold text-ink">
                A<span className="ml-px h-1 w-1 rounded-full bg-accent" />
              </span>
              <span className="font-serif text-base font-medium">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              AI Engineer focused on Generative AI, Retrieval-Augmented Generation,
              and Agentic AI workflows. Based in {SOCIAL_LINKS.location}.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-secondary md:max-w-xs md:justify-end">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={`/${item.href}`}
                className="transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-ink-muted">
            © {year} {SITE_CONFIG.name}. Built with Next.js, TypeScript &amp; Tailwind CSS.
          </p>

          <SocialLinksRow variant="compact" />
        </div>
      </div>
    </footer>
  );
}
