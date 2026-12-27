"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  Cloud,
  Database,
  Download,
  Info,
  Layers,
  Server,
  Sparkles,
  Workflow,
  X,
} from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/portfolio";
import { SocialLinksRow } from "./SocialLinksRow";

const EASE = [0.22, 1, 0.36, 1] as const;

const WAVE_PATH_A =
  "M308,-12C242,74,174,132,174,228C174,316,252,374,242,462C232,548,136,606,120,694C106,770,152,850,180,910L900,910L900,-12Z";
const WAVE_PATH_B =
  "M284,-12C212,86,158,154,186,250C212,338,274,398,236,486C200,568,112,626,132,718C148,790,182,854,210,910L900,910L900,-12Z";

interface FloatingBadge {
  id: string;
  label: string;
  icon: React.ElementType;
  positionClass: string;
  delay: number;
  floatY: number;
  floatDuration: number;
}

const LEFT_AND_AROUND_BADGES: FloatingBadge[] = [
  {
    id: "genai",
    label: "Generative AI & LLMs",
    icon: Sparkles,
    positionClass: "top-[6%] -left-6 sm:-left-10 lg:-left-14",
    delay: 0.35,
    floatY: -5,
    floatDuration: 4.8,
  },
  {
    id: "agentic",
    label: "Agentic AI - LangGraph",
    icon: Workflow,
    positionClass: "top-[42%] -left-8 sm:-left-12 lg:-left-16",
    delay: 0.45,
    floatY: 6,
    floatDuration: 5.4,
  },
  {
    id: "rag",
    label: "RAG - LangChain",
    icon: Layers,
    positionClass: "top-[30%] -right-4 sm:-right-8 lg:-right-10",
    delay: 0.4,
    floatY: -6,
    floatDuration: 5.1,
  },
  {
    id: "backend",
    label: "Backend - FastAPI & React",
    icon: Server,
    positionClass: "top-[58%] -right-6 sm:-right-10 lg:-right-14",
    delay: 0.5,
    floatY: 5,
    floatDuration: 4.6,
  },
  {
    id: "databases",
    label: "Databases - Supabase",
    icon: Database,
    positionClass: "bottom-[10%] -left-4 sm:-left-8 lg:-left-12",
    delay: 0.55,
    floatY: -4,
    floatDuration: 5.6,
  },
  {
    id: "deployment",
    label: "Deployment - Docker & Vercel",
    icon: Cloud,
    positionClass: "-bottom-3 right-0 sm:right-2 lg:-right-6",
    delay: 0.6,
    floatY: 5,
    floatDuration: 4.9,
  },
];

export function Hero() {
  const prefersReduced = useReducedMotion();
  const [resumeNoticeOpen, setResumeNoticeOpen] = useState(false);

  const handleResumeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!SITE_CONFIG.resumeAvailable) {
      e.preventDefault();
      setResumeNoticeOpen(true);
    }
  };

  const reveal = (delay: number) =>
    prefersReduced
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: EASE },
        };

  return (
    <>
      <section
        id="home"
        className="relative flex min-h-screen w-full items-center overflow-hidden border-b border-border-subtle bg-canvas lg:h-screen"
      >
        {/* Animated organic marigold yellow background wave */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] overflow-hidden lg:block xl:w-[54%]"
        >
          <svg
            viewBox="0 0 900 900"
            preserveAspectRatio="none"
            className="animate-wave-float h-full w-full"
          >
            <motion.path
              fill="var(--accent)"
              initial={{ d: WAVE_PATH_A }}
              animate={
                prefersReduced
                  ? { d: WAVE_PATH_A }
                  : { d: [WAVE_PATH_A, WAVE_PATH_B, WAVE_PATH_A] }
              }
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </svg>
        </div>

        {/* Soft mobile/tablet curved accent wave */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/85 blur-[1px] lg:hidden dark:bg-accent/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 -bottom-20 h-48 w-[75%] rounded-tl-[120px] bg-accent/35 lg:hidden dark:bg-accent/15"
        />

        <div className="relative z-10 w-full px-6 py-20 lg:px-20">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-10">
            {/* Left column: primary centered editorial introduction */}
            <div className="flex flex-col items-center text-center lg:col-span-6 xl:col-span-7">
              <motion.h1
                {...reveal(0.06)}
                className="font-serif text-4xl leading-[1.12] font-bold tracking-tight text-ink sm:text-5xl xl:text-[3.5rem]"
              >
                Hello, my name is{" "}
                <br className="hidden sm:block" />
                <span className="italic sm:whitespace-nowrap">
                  Naveenkumar Adanapattu
                </span>
              </motion.h1>

              <motion.p
                {...reveal(0.14)}
                className="mt-4 font-mono text-xs tracking-wide text-ink-secondary uppercase sm:text-[13px]"
              >
                {SITE_CONFIG.roleLine}
              </motion.p>

              <motion.p
                {...reveal(0.22)}
                className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-secondary sm:text-[1.15rem]"
              >
                {SITE_CONFIG.heroIntro}
              </motion.p>

              <motion.div
                {...reveal(0.3)}
                className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
              >
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-base font-semibold text-[#25282b] shadow-sm transition-colors hover:bg-accent-hover"
                >
                  <span>View My Projects</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={SITE_CONFIG.resumePath}
                  download
                  onClick={handleResumeClick}
                  className="inline-flex items-center gap-2 rounded-md border-[1.5px] border-ink bg-surface-elevated/90 px-6 py-2.5 text-base font-semibold text-ink transition-colors hover:bg-ink hover:text-canvas"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </motion.div>

              <motion.div
                {...reveal(0.38)}
                className="mt-9 w-full border-t border-border-subtle pt-6"
              >
                <SocialLinksRow variant="hero" className="justify-center" />
              </motion.div>
            </div>

            {/* Right column: 3D Pixar-style avatar portrait with floating white pill badges */}
            <motion.div
              {...reveal(0.24)}
              className="flex justify-center lg:col-span-6 lg:justify-end xl:col-span-5"
            >
              <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[390px] lg:mr-10 lg:max-w-[400px]">
                {/* Rounded rectangle avatar frame */}
                <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border-4 border-white/90 bg-[#FFFBF2] shadow-[0_24px_60px_rgba(37,40,43,0.20)] dark:border-white/15 dark:bg-[#1e2023]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/avatar-3d.jpg"
                    alt="3D Pixar-style avatar portrait of Naveenkumar Adanapattu"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* Top-right speech bubble */}
                <motion.a
                  href="#contact"
                  initial={
                    prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.88, y: 8 }
                  }
                  animate={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 1, scale: 1, y: [0, -5, 0] }
                  }
                  transition={
                    prefersReduced
                      ? undefined
                      : {
                          opacity: { duration: 0.45, delay: 0.32 },
                          scale: { duration: 0.45, delay: 0.32, ease: EASE },
                          y: {
                            duration: 4.4,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 0.7,
                          },
                        }
                  }
                  className="absolute -top-4 -right-2 z-20 hidden rounded-2xl border border-[#25282b]/10 bg-white px-4 py-2.5 text-[13px] font-semibold text-[#1A1A1A] shadow-[0_10px_28px_rgba(26,26,26,0.14)] transition-transform hover:scale-105 sm:flex sm:items-center sm:gap-1.5 lg:-right-8"
                >
                  <span>Hi, ask me anything</span>
                  <span aria-hidden="true">👋</span>
                  {/* Speech bubble tail */}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-5 h-3 w-3 rotate-45 border-r border-b border-[#25282b]/10 bg-white"
                  />
                </motion.a>

                {/* Floating white rounded pill badges (desktop/tablet absolute positioning) */}
                {LEFT_AND_AROUND_BADGES.map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <motion.div
                      key={badge.id}
                      initial={
                        prefersReduced
                          ? { opacity: 1 }
                          : { opacity: 0, scale: 0.9, y: 10 }
                      }
                      animate={
                        prefersReduced
                          ? { opacity: 1 }
                          : {
                              opacity: 1,
                              scale: 1,
                              y: [0, badge.floatY, 0],
                            }
                      }
                      transition={
                        prefersReduced
                          ? undefined
                          : {
                              opacity: { duration: 0.45, delay: badge.delay },
                              scale: {
                                duration: 0.45,
                                delay: badge.delay,
                                ease: EASE,
                              },
                              y: {
                                duration: badge.floatDuration,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: badge.delay + 0.3,
                              },
                            }
                      }
                      className={`absolute z-20 hidden items-center gap-2 whitespace-nowrap rounded-full border border-[#25282b]/10 bg-white px-3.5 py-2 text-[12px] font-semibold text-[#1A1A1A] shadow-[0_10px_28px_rgba(26,26,26,0.13)] transition-transform hover:scale-105 sm:inline-flex ${badge.positionClass}`}
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FDC435]/25 text-[#9C6F00]">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{badge.label}</span>
                    </motion.div>
                  );
                })}

                {/* Compact mobile badge grid below portrait */}
                <div className="mt-5 flex flex-wrap justify-center gap-2 sm:hidden">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#25282b]/10 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#1A1A1A] shadow-sm">
                    <span>Hi, ask me anything 👋</span>
                  </span>
                  {LEFT_AND_AROUND_BADGES.map((badge) => {
                    const Icon = badge.icon;
                    return (
                      <span
                        key={badge.id}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#25282b]/10 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#1A1A1A] shadow-sm"
                      >
                        <Icon
                          className="h-3 w-3 text-[#9C6F00]"
                          aria-hidden="true"
                        />
                        <span>{badge.label}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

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
            aria-labelledby="hero-resume-notice-title"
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
                    id="hero-resume-notice-title"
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
                Place your actual resume PDF at the path below to activate
                downloads:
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
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
