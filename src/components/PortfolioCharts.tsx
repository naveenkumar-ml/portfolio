"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { BarChart3, CalendarRange, Layers, RotateCcw } from "lucide-react";
import { PROJECTS, SKILL_CATEGORIES } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

interface TimelineBar {
  id: string;
  label: string;
  org: string;
  period: string;
  kind: "education" | "internship";
  startYear: number;
  endYear: number;
}

const TIMELINE_START = 2021;
const TIMELINE_END = 2026.5;
const TIMELINE_SPAN = TIMELINE_END - TIMELINE_START;
const YEAR_TICKS = [2021, 2022, 2023, 2024, 2025, 2026];

const TIMELINE_BARS: TimelineBar[] = [
  {
    id: "bca",
    label: "Bachelor of Computer Applications (BCA)",
    org: "SDHR Degree & PG College · CGPA 8.2 / 10",
    period: "2021 – 2024",
    kind: "education",
    startYear: 2021.0,
    endYear: 2024.4,
  },
  {
    id: "mca",
    label: "Master of Computer Applications (MCA)",
    org: "RIIMS, Sri Venkateswara University",
    period: "2024 – 2026",
    kind: "education",
    startYear: 2024.5,
    endYear: 2026.4,
  },
  {
    id: "sattva-data",
    label: "Data Analyst Intern",
    org: "Sattva Infotech · Power BI",
    period: "Aug 2023 – Sep 2023",
    kind: "internship",
    startYear: 2023.58,
    endYear: 2023.78,
  },
  {
    id: "sattva-fullstack",
    label: "Python Full Stack Intern",
    org: "Sattva Infotech · Django & REST APIs",
    period: "Jan 2024 – May 2024",
    kind: "internship",
    startYear: 2024.0,
    endYear: 2024.42,
  },
  {
    id: "codealpha",
    label: "Python & Machine Learning Intern",
    org: "CodeAlpha · Scikit-learn & EDA",
    period: "Dec 2025 – Jan 2026",
    kind: "internship",
    startYear: 2025.92,
    endYear: 2026.14,
  },
];

function AnimatedCount({
  value,
  duration = 900,
  replayKey = 0,
  className,
}: {
  value: number;
  duration?: number;
  replayKey?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView && replayKey === 0) return;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    let frameId = 0;
    const start = performance.now();
    setDisplay(0);

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, duration, inView, replayKey, prefersReduced]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

function SkillsDistributionChart({ replayKey }: { replayKey: number }) {
  const prefersReduced = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const data = useMemo(() => {
    const sorted = [...SKILL_CATEGORIES]
      .map((cat) => ({
        id: cat.id,
        title: cat.title,
        count: cat.skills.length,
        skills: cat.skills,
      }))
      .sort((a, b) => b.count - a.count);
    const maxCount = Math.max(...sorted.map((d) => d.count), 1);
    const total = sorted.reduce((sum, d) => sum + d.count, 0);
    return { sorted, maxCount, total };
  }, []);

  const activeItem = data.sorted.find((d) => d.id === hoveredId) ?? null;

  return (
    <div className="flex h-full flex-col rounded-xl border border-border-subtle bg-surface-elevated p-6 shadow-[0_6px_24px_rgba(26,26,26,0.03)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.24)]">
      <div className="mb-5 flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
            <BarChart3
              className="h-3.5 w-3.5 text-accent-ink"
              aria-hidden="true"
            />
            <span>Skills Breakdown</span>
          </div>
          <h3 className="mt-1 text-xl font-bold text-ink">
            Technologies listed per category
          </h3>
        </div>
        <span className="shrink-0 rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent-ink">
          <AnimatedCount value={data.total} replayKey={replayKey} /> total
        </span>
      </div>

      <div key={replayKey} className="space-y-3.5">
        {data.sorted.map((item, idx) => {
          const widthPct = (item.count / data.maxCount) * 100;
          const isHovered = hoveredId === item.id;

          return (
            <motion.div
              key={item.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: prefersReduced ? 0 : 0.45,
                delay: prefersReduced ? 0 : idx * 0.05,
                ease: EASE,
              }}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(item.id)}
              onBlur={() => setHoveredId(null)}
              tabIndex={0}
              className="group -m-1.5 cursor-default rounded-md p-1.5 transition-colors hover:bg-surface/70 focus-visible:bg-surface/70"
            >
              <div className="mb-1.5 flex items-baseline justify-between gap-3 text-xs">
                <span className="font-medium text-ink transition-colors group-hover:text-accent-ink">
                  {item.title}
                </span>
                <span className="font-mono text-[11px] font-semibold text-ink-secondary">
                  <AnimatedCount
                    value={item.count}
                    duration={750}
                    replayKey={replayKey}
                  />{" "}
                  {item.count === 1 ? "item" : "items"}
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-surface">
                <motion.div
                  initial={
                    prefersReduced
                      ? { scaleX: 1 }
                      : { scaleX: 0 }
                  }
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    type: prefersReduced ? "tween" : "spring",
                    stiffness: 120,
                    damping: 20,
                    delay: prefersReduced ? 0 : idx * 0.06,
                  }}
                  style={{
                    width: `${widthPct}%`,
                    transformOrigin: "left center",
                  }}
                  className={cn(
                    "relative h-full overflow-hidden rounded-full transition-colors duration-200",
                    isHovered ? "bg-ink dark:bg-[#ffcf54]" : "bg-accent"
                  )}
                >
                  {/* Subtle shimmer sweep on bar fill */}
                  {!prefersReduced && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ x: "-100%" }}
                      animate={isHovered ? { x: "200%" } : { x: "-100%" }}
                      transition={{ duration: 0.75, ease: "easeOut" }}
                      className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    />
                  )}
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Animated live hover readout */}
      <div className="mt-auto pt-5">
        <div className="min-h-[52px] overflow-hidden rounded-lg border border-border-subtle bg-surface/70 px-3.5 py-2.5 text-xs text-ink-secondary">
          <AnimatePresence mode="wait">
            {activeItem ? (
              <motion.p
                key={activeItem.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                <span className="font-semibold text-ink">
                  {activeItem.title}:
                </span>{" "}
                {activeItem.skills.join(" · ")}
              </motion.p>
            ) : (
              <motion.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="text-ink-muted"
              >
                Hover or focus any bar to inspect the exact tools in that
                category.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function ProjectScopeChart({ replayKey }: { replayKey: number }) {
  const prefersReduced = useReducedMotion();
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const maxValue = useMemo(
    () =>
      Math.max(
        ...PROJECTS.flatMap((p) => [p.features.length, p.stack.length]),
        12
      ),
    []
  );

  const gridLines = [0, 3, 6, 9, 12];

  return (
    <div className="flex h-full flex-col rounded-xl border border-border-subtle bg-surface-elevated p-6 shadow-[0_6px_24px_rgba(26,26,26,0.03)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.24)]">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
            <Layers
              className="h-3.5 w-3.5 text-accent-ink"
              aria-hidden="true"
            />
            <span>Project Scope</span>
          </div>
          <h3 className="mt-1 text-xl font-bold text-ink">
            Features vs. technology stack size
          </h3>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px] text-ink-secondary">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-accent" />
            Features
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-ink dark:bg-ink-secondary" />
            Tech Stack
          </span>
        </div>
      </div>

      {/* Grouped Vertical Bar Chart */}
      <div key={replayKey} className="relative flex-1 pt-4">
        <div className="relative h-60 w-full pl-7">
          {gridLines.map((val) => {
            const bottomPct = (val / maxValue) * 100;
            return (
              <div
                key={val}
                style={{ bottom: `${bottomPct}%` }}
                className="pointer-events-none absolute right-0 left-0 flex items-center"
              >
                <span className="absolute -left-7 w-5 text-right font-mono text-[10px] text-ink-muted">
                  {val}
                </span>
                <div className="w-full border-t border-dashed border-border-subtle" />
              </div>
            );
          })}

          <div className="relative z-10 grid h-full grid-cols-3 items-end gap-4 px-2 sm:gap-8 sm:px-6">
            {PROJECTS.map((project, idx) => {
              const featPct = (project.features.length / maxValue) * 100;
              const stackPct = (project.stack.length / maxValue) * 100;
              const isHovered = hoveredSlug === project.slug;

              return (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  onMouseEnter={() => setHoveredSlug(project.slug)}
                  onMouseLeave={() => setHoveredSlug(null)}
                  className="group flex h-full flex-col items-center justify-end"
                >
                  <div className="flex h-full w-full items-end justify-center gap-2 sm:gap-3">
                    {/* Features Bar */}
                    <div className="relative flex h-full w-7 flex-col justify-end sm:w-10">
                      <motion.span
                        initial={
                          prefersReduced
                            ? { opacity: 1 }
                            : { opacity: 0, y: 8 }
                        }
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          delay: prefersReduced ? 0 : idx * 0.1 + 0.35,
                          duration: 0.35,
                        }}
                        className="mb-1 text-center font-mono text-[11px] font-semibold text-ink"
                      >
                        <AnimatedCount
                          value={project.features.length}
                          duration={850}
                          replayKey={replayKey}
                        />
                      </motion.span>
                      <motion.div
                        initial={
                          prefersReduced
                            ? { scaleY: 1 }
                            : { scaleY: 0 }
                        }
                        whileInView={{ scaleY: 1 }}
                        whileHover={prefersReduced ? undefined : { scaleY: 1.04 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          type: prefersReduced ? "tween" : "spring",
                          stiffness: 130,
                          damping: 18,
                          delay: prefersReduced ? 0 : idx * 0.1,
                        }}
                        style={{
                          height: `${featPct}%`,
                          transformOrigin: "bottom center",
                        }}
                        className={cn(
                          "w-full rounded-t-md bg-accent transition-opacity",
                          hoveredSlug && !isHovered && "opacity-45"
                        )}
                      />
                    </div>

                    {/* Stack Bar */}
                    <div className="relative flex h-full w-7 flex-col justify-end sm:w-10">
                      <motion.span
                        initial={
                          prefersReduced
                            ? { opacity: 1 }
                            : { opacity: 0, y: 8 }
                        }
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          delay: prefersReduced ? 0 : idx * 0.1 + 0.42,
                          duration: 0.35,
                        }}
                        className="mb-1 text-center font-mono text-[11px] font-semibold text-ink-secondary"
                      >
                        <AnimatedCount
                          value={project.stack.length}
                          duration={850}
                          replayKey={replayKey}
                        />
                      </motion.span>
                      <motion.div
                        initial={
                          prefersReduced
                            ? { scaleY: 1 }
                            : { scaleY: 0 }
                        }
                        whileInView={{ scaleY: 1 }}
                        whileHover={prefersReduced ? undefined : { scaleY: 1.04 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          type: prefersReduced ? "tween" : "spring",
                          stiffness: 130,
                          damping: 18,
                          delay: prefersReduced ? 0 : idx * 0.1 + 0.08,
                        }}
                        style={{
                          height: `${stackPct}%`,
                          transformOrigin: "bottom center",
                        }}
                        className={cn(
                          "w-full rounded-t-md bg-ink transition-opacity dark:bg-ink-secondary",
                          hoveredSlug && !isHovered && "opacity-40"
                        )}
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-4 pl-7 text-center sm:gap-8 sm:px-6 sm:pl-[3.25rem]">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="text-xs font-semibold text-ink transition-colors hover:text-accent-ink sm:text-[13px]"
            >
              {project.title}
            </Link>
          ))}
        </div>
      </div>

      <p className="mt-5 rounded-lg border border-border-subtle bg-surface/70 px-3.5 py-2.5 text-xs text-ink-muted">
        Counts are computed directly from each project&apos;s documented features
        and tech stack. Click any project column to open its detail page.
      </p>
    </div>
  );
}

function JourneyTimelineChart({ replayKey }: { replayKey: number }) {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeBar = TIMELINE_BARS.find((b) => b.id === activeId) ?? null;

  return (
    <div className="rounded-xl border border-border-subtle bg-surface-elevated p-6 shadow-[0_6px_24px_rgba(26,26,26,0.03)] sm:p-7 dark:shadow-[0_6px_24px_rgba(0,0,0,0.24)]">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
            <CalendarRange
              className="h-3.5 w-3.5 text-accent-ink"
              aria-hidden="true"
            />
            <span>Career &amp; Education Timeline</span>
          </div>
          <h3 className="mt-1 text-xl font-bold text-ink">
            2021 – 2026 academic &amp; internship progression
          </h3>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px] text-ink-secondary">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-ink dark:bg-ink-secondary" />
            Education
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-accent" />
            Internship
          </span>
        </div>
      </div>

      {/* Horizontal Gantt Chart */}
      <div key={replayKey} className="overflow-x-auto pb-2">
        <div className="min-w-[640px]">
          <div className="relative mb-3 ml-[220px] h-5 border-b border-border-subtle">
            {YEAR_TICKS.map((year) => {
              const leftPct = ((year - TIMELINE_START) / TIMELINE_SPAN) * 100;
              return (
                <span
                  key={year}
                  style={{ left: `${leftPct}%` }}
                  className="absolute bottom-1 -translate-x-1/2 font-mono text-[11px] font-medium text-ink-muted"
                >
                  {year}
                </span>
              );
            })}
          </div>

          <div className="relative space-y-3">
            {/* Subtle animated sweep line across timeline */}
            {!prefersReduced && (
              <motion.div
                aria-hidden="true"
                initial={{ left: "220px", opacity: 0.7 }}
                whileInView={{ left: "98%", opacity: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 1.35, ease: EASE }}
                className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] bg-accent/60"
              />
            )}

            {TIMELINE_BARS.map((bar, idx) => {
              const leftPct =
                ((bar.startYear - TIMELINE_START) / TIMELINE_SPAN) * 100;
              const rawWidthPct =
                ((bar.endYear - bar.startYear) / TIMELINE_SPAN) * 100;
              const widthPct = Math.max(rawWidthPct, 4.2);
              const isSelected = activeId === bar.id;

              return (
                <motion.div
                  key={bar.id}
                  initial={
                    prefersReduced ? { opacity: 1 } : { opacity: 0, x: -10 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.4,
                    delay: prefersReduced ? 0 : idx * 0.08,
                    ease: EASE,
                  }}
                  onMouseEnter={() => setActiveId(bar.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onFocus={() => setActiveId(bar.id)}
                  onBlur={() => setActiveId(null)}
                  tabIndex={0}
                  className="grid grid-cols-[220px_1fr] items-center rounded-md py-1 transition-colors hover:bg-surface/60"
                >
                  <div className="pr-4">
                    <p className="truncate text-xs font-semibold text-ink">
                      {bar.label}
                    </p>
                    <p className="truncate font-mono text-[10px] text-ink-muted">
                      {bar.period}
                    </p>
                  </div>

                  <div className="relative h-7">
                    {YEAR_TICKS.map((year) => {
                      const tickLeft =
                        ((year - TIMELINE_START) / TIMELINE_SPAN) * 100;
                      return (
                        <span
                          key={year}
                          aria-hidden="true"
                          style={{ left: `${tickLeft}%` }}
                          className="absolute inset-y-0 w-px bg-border-subtle/70"
                        />
                      );
                    })}

                    <motion.div
                      initial={
                        prefersReduced
                          ? { scaleX: 1, opacity: 1 }
                          : { scaleX: 0, opacity: 0.4 }
                      }
                      whileInView={{ scaleX: 1, opacity: 1 }}
                      whileHover={
                        prefersReduced ? undefined : { scaleY: 1.15 }
                      }
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        type: prefersReduced ? "tween" : "spring",
                        stiffness: 120,
                        damping: 20,
                        delay: prefersReduced ? 0 : idx * 0.1,
                      }}
                      style={{
                        left: `${leftPct}%`,
                        width: `${widthPct}%`,
                        transformOrigin: "left center",
                      }}
                      className={cn(
                        "absolute top-1 bottom-1 rounded-md transition-shadow",
                        bar.kind === "internship"
                          ? "bg-accent"
                          : "bg-ink dark:bg-ink-secondary",
                        isSelected &&
                          "ring-2 ring-accent-border ring-offset-2 ring-offset-surface-elevated"
                      )}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 min-h-[44px] overflow-hidden rounded-lg border border-border-subtle bg-surface/70 px-3.5 py-2.5 text-xs text-ink-secondary">
        <AnimatePresence mode="wait">
          {activeBar ? (
            <motion.p
              key={activeBar.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -5 }}
              transition={{ duration: 0.18 }}
            >
              <span className="font-semibold text-ink">{activeBar.label}</span>{" "}
              — {activeBar.org} ({activeBar.period})
            </motion.p>
          ) : (
            <motion.p
              key="timeline-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="text-ink-muted"
            >
              Hover or focus any timeline bar to view organization and duration
              details.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function PortfolioCharts() {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <section
      id="insights"
      className="flex min-h-screen w-full flex-col justify-center border-b border-border-subtle bg-surface/35 py-20"
    >
      <div className="w-full px-6 lg:px-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="06"
            eyebrow="Visual Snapshot"
            title="Skills, project scope & timeline overview"
            description="Interactive animated charts generated strictly from the documented skills, project specifications, internships, and degrees on this page."
            className="mb-0"
          />

          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-border-strong bg-surface-elevated px-4 py-2 font-mono text-[11px] font-semibold text-ink transition-colors hover:bg-accent hover:text-[#25282b] lg:self-end"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Replay Animations</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal>
            <SkillsDistributionChart replayKey={replayKey} />
          </Reveal>
          <Reveal delay={0.08}>
            <ProjectScopeChart replayKey={replayKey} />
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-6">
          <JourneyTimelineChart replayKey={replayKey} />
        </Reveal>
      </div>
    </section>
  );
}
