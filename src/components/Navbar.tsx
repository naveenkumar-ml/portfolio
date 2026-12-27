"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, Info, Menu, Moon, Sun, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

const SANS_LINK_FONT =
  "font-[ui-sans-serif,system-ui,-apple-system,Segoe_UI,Roboto,Helvetica,Arial,sans-serif]";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { theme, toggleTheme, mounted } = useTheme();
  const prefersReduced = useReducedMotion();

  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeNoticeOpen, setResumeNoticeOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = NAV_ITEMS.map((item) => item.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!resumeNoticeOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setResumeNoticeOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [resumeNoticeOpen]);

  const handleResumeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!SITE_CONFIG.resumeAvailable) {
      e.preventDefault();
      setResumeNoticeOpen(true);
    }
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!isHome) return;
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();
    setActiveSection(id);
    setMobileOpen(false);
    target.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <>
      {/* Fixed floating navbar so it stays pinned at top while scrolling */}
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 w-full px-6 pt-4 pb-2 lg:px-20">
        <div className="flex w-full flex-col items-center">
          {/* Full-Width Floating Pill Capsule Navbar */}
          <div
            className={cn(
              "pointer-events-auto flex w-full items-center justify-between gap-2 rounded-full border border-[#1A1A1A]/12 bg-[#FFFBF2]/95 px-2 py-1.5 backdrop-blur-md transition-shadow duration-300 lg:gap-4 dark:border-white/15 dark:bg-[#1B1E21]/95",
              scrolled
                ? "shadow-[0_18px_40px_rgba(26,26,26,0.16)] dark:shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
                : "shadow-[0_12px_30px_rgba(26,26,26,0.10)] dark:shadow-[0_12px_30px_rgba(0,0,0,0.4)]"
            )}
          >
            {/* Left Cap: Circular Monogram Badge */}
            <Link
              href={isHome ? "#home" : "/"}
              onClick={(e) => handleNavClick(e, "#home")}
              aria-label="Naveenkumar Adanapattu Home"
              className="group flex shrink-0 items-center gap-2.5 pr-1 lg:pr-0"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1A1A1A]/15 bg-[#F6B500] font-serif text-base font-bold text-[#1A1A1A] transition-transform duration-200 group-hover:scale-105">
                N
              </span>
              <span className="font-serif text-[18px] font-semibold tracking-tight text-[#1A1A1A] dark:text-[#F4F5F7]">
                Naveenkumar
              </span>
            </Link>

            {/* Center: Single-row Navigation Links */}
            <nav
              aria-label="Primary navigation"
              className={cn(
                "hidden items-center gap-1 whitespace-nowrap px-2 lg:flex xl:gap-1.5",
                SANS_LINK_FONT
              )}
            >
              {NAV_ITEMS.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = isHome && activeSection === id;
                const href = isHome ? item.href : `/${item.href}`;

                return (
                  <Link
                    key={item.href}
                    href={href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={cn(
                      "group relative rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-200",
                      isActive
                        ? "text-[#1A1A1A] dark:text-[#1A1A1A]"
                        : "text-[#4A4A4A] hover:text-[#1A1A1A] dark:text-[#C5C8CE] dark:hover:text-white"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="pill-nav-active"
                        transition={{
                          type: "spring",
                          stiffness: prefersReduced ? 1000 : 400,
                          damping: 34,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#F6B500]/28 dark:bg-[#F6B500]"
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Cap: Theme Toggle + Pill Resume Button + Mobile Toggle */}
            <div className={cn("flex shrink-0 items-center gap-1.5", SANS_LINK_FONT)}>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  mounted && theme === "dark"
                    ? "Switch to light theme"
                    : "Switch to dark theme"
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1A1A1A]/12 bg-white text-[#1A1A1A] transition-colors duration-200 hover:bg-[#F6B500]/20 dark:border-white/15 dark:bg-[#25282B] dark:text-[#F4F5F7] dark:hover:border-[#F6B500]"
              >
                {mounted && theme === "dark" ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <a
                href={SITE_CONFIG.resumePath}
                download
                onClick={handleResumeClick}
                className="hidden h-10 items-center gap-2 rounded-full bg-[#F6B500] px-5 text-[13.5px] font-semibold text-[#1A1A1A] transition-colors duration-200 hover:bg-[#E5A900] lg:inline-flex"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label="Toggle navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1A1A1A]/12 bg-white text-[#1A1A1A] transition-colors duration-200 hover:bg-[#F6B500]/20 lg:hidden dark:border-white/15 dark:bg-[#25282B] dark:text-[#F4F5F7]"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Floating Dropdown Card */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.nav
                aria-label="Mobile navigation"
                initial={
                  prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.98 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }
                }
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "pointer-events-auto mt-2.5 w-full overflow-hidden rounded-3xl border border-[#1A1A1A]/12 bg-[#FFFBF2]/95 p-3 shadow-[0_18px_40px_rgba(26,26,26,0.14)] backdrop-blur-md lg:hidden dark:border-white/15 dark:bg-[#1B1E21]/95 dark:shadow-[0_18px_40px_rgba(0,0,0,0.5)]",
                  SANS_LINK_FONT
                )}
              >
                <div className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => {
                    const id = item.href.replace("#", "");
                    const isActive = isHome && activeSection === id;
                    const href = isHome ? item.href : `/${item.href}`;

                    return (
                      <Link
                        key={item.href}
                        href={href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className={cn(
                          "rounded-2xl px-4 py-2.5 text-[14px] font-medium transition-colors",
                          isActive
                            ? "bg-[#F6B500]/30 text-[#1A1A1A] dark:bg-[#F6B500] dark:text-[#1A1A1A]"
                            : "text-[#4A4A4A] hover:bg-[#1A1A1A]/5 hover:text-[#1A1A1A] dark:text-[#C5C8CE] dark:hover:bg-white/5 dark:hover:text-white"
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-3 border-t border-[#1A1A1A]/10 pt-3 dark:border-white/10">
                  <a
                    href={SITE_CONFIG.resumePath}
                    download
                    onClick={(e) => {
                      handleResumeClick(e);
                      setMobileOpen(false);
                    }}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#F6B500] px-5 text-[14px] font-semibold text-[#1A1A1A] transition-colors hover:bg-[#E5A900]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Resume</span>
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Honest modal when resume PDF is not yet added */}
      <AnimatePresence>
        {resumeNoticeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
            onClick={() => setResumeNoticeOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-notice-title"
          >
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, y: 12, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 8, scale: 0.98 }
              }
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-lg border border-border-subtle bg-surface-elevated p-6 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2.5 text-accent-ink">
                  <Info className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h3
                    id="resume-notice-title"
                    className="text-base font-semibold text-ink"
                  >
                    Resume PDF Not Uploaded Yet
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setResumeNoticeOpen(false)}
                  aria-label="Close modal"
                  className="rounded p-1 text-ink-muted hover:bg-surface hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                No resume PDF is currently attached. To enable one-click downloads,
                place your actual PDF at:
              </p>
              <code className="mt-2.5 block rounded border border-border-subtle bg-surface px-3 py-2 font-mono text-xs text-ink">
                public/resume/Naveenkumar_Adanapattu_Resume.pdf
              </code>
              <p className="mt-2.5 text-xs text-ink-muted">
                Then set <code className="font-mono">resumeAvailable: true</code>{" "}
                in <code className="font-mono">src/data/portfolio.ts</code>.
              </p>
              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setResumeNoticeOpen(false)}
                  className="rounded-md bg-ink px-4 py-1.5 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
                >
                  Understood
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
