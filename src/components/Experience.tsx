"use client";

import { useCallback, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import { Briefcase, ChevronLeft, ChevronRight } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";
import { cn } from "@/lib/utils";

const SWIPE_THRESHOLD = 60;
const EASE = [0.22, 1, 0.36, 1] as const;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 64 : -64,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -64 : 64,
    opacity: 0,
  }),
};

export function Experience() {
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([
    0, 0,
  ]);
  const prefersReduced = useReducedMotion();

  const goTo = useCallback((nextIndex: number) => {
    const wrapped = (nextIndex + EXPERIENCES.length) % EXPERIENCES.length;
    setSlide(([current]) => {
      if (wrapped === current) return [current, 0];
      return [wrapped, wrapped > current ? 1 : -1];
    });
  }, []);

  const step = useCallback((delta: number) => {
    setSlide(([current]) => [
      (current + delta + EXPERIENCES.length) % EXPERIENCES.length,
      delta,
    ]);
  }, []);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -450) {
      step(1);
    } else if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > 450) {
      step(-1);
    }
  };

  const currentExp = EXPERIENCES[activeIndex];

  return (
    <section
      id="experience"
      className="flex min-h-screen w-full flex-col justify-center border-b border-border-subtle bg-surface/40 py-20"
    >
      <div className="w-full px-6 lg:px-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="05"
            eyebrow="Experience"
            title="Internship experience"
            description="Swipe through hands-on engineering roles across machine learning, Django backend development, and business intelligence analytics."
            className="mb-0"
          />

          <Reveal delay={0.1} className="flex items-center gap-3 self-start lg:self-end">
            <span className="font-mono text-xs text-ink-muted">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(EXPERIENCES.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous internship"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong bg-surface-elevated text-ink transition-colors hover:bg-accent hover:text-[#25282b]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next internship"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong bg-surface-elevated text-ink transition-colors hover:bg-accent hover:text-[#25282b]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        {/* Interactive Timeline Step Bar */}
        <div
          role="tablist"
          aria-label="Select internship"
          className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {EXPERIENCES.map((exp, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={exp.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goTo(idx)}
                className={cn(
                  "relative flex flex-col items-start rounded-lg border px-4 py-3.5 text-left transition-colors",
                  isActive
                    ? "border-accent bg-surface-elevated shadow-xs"
                    : "border-border-subtle bg-surface-elevated/60 hover:border-border-strong hover:bg-surface-elevated"
                )}
              >
                <span className="font-mono text-xs text-ink-muted">
                  {exp.duration}
                </span>
                <span
                  className={cn(
                    "mt-1 text-[15px] font-semibold transition-colors",
                    isActive ? "text-ink" : "text-ink-secondary"
                  )}
                >
                  {exp.company}
                </span>
                <span className="mt-0.5 text-sm text-ink-muted line-clamp-1">
                  {exp.role}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="experience-tab-bar"
                    transition={{
                      type: "spring",
                      stiffness: prefersReduced ? 1000 : 380,
                      damping: 34,
                    }}
                    className="absolute right-0 bottom-0 left-0 h-[3px] rounded-b-lg bg-accent"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Swipeable Internship Card Stage */}
        <div
          className="relative mt-6 overflow-hidden"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          <AnimatePresence initial={false} mode="wait" custom={direction}>
            <motion.div
              key={currentExp.id}
              custom={direction}
              variants={prefersReduced ? undefined : slideVariants}
              initial={prefersReduced ? { opacity: 0 } : "enter"}
              animate={prefersReduced ? { opacity: 1 } : "center"}
              exit={prefersReduced ? { opacity: 0 } : "exit"}
              transition={{ duration: prefersReduced ? 0.15 : 0.35, ease: EASE }}
              drag={prefersReduced ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={handleDragEnd}
              className="cursor-grab select-none active:cursor-grabbing"
            >
              <article className="rounded-xl border border-border-subtle bg-surface-elevated p-6 shadow-[0_6px_28px_rgba(26,26,26,0.04)] sm:p-8 lg:p-10 dark:shadow-[0_6px_28px_rgba(0,0,0,0.28)]">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                  {/* Left Summary */}
                  <div className="lg:col-span-4">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent-border bg-accent-soft text-accent-ink">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="mt-4 font-mono text-xs font-medium text-accent-ink uppercase tracking-wider">
                      {currentExp.type}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-normal text-ink sm:text-3xl">
                      {currentExp.role}
                    </h3>
                    <p className="mt-1.5 text-lg font-semibold text-accent-ink">
                      {currentExp.company}
                    </p>
                    <p className="mt-3 font-mono text-sm text-ink-muted">
                      {currentExp.duration}
                    </p>
                  </div>

                  {/* Right Responsibilities & Stack */}
                  <div className="flex flex-col justify-between gap-6 border-t border-border-subtle pt-6 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                    <div>
                      <h4 className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                        Key Responsibilities
                      </h4>
                      <ul className="mt-4 space-y-3.5 text-[17px] leading-relaxed text-ink-secondary sm:text-lg">
                        {currentExp.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span
                              className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-border-subtle pt-5">
                      <h4 className="mb-3 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                        Technologies &amp; Focus
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {currentExp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-border-subtle bg-surface px-3.5 py-1.5 font-mono text-xs text-ink-secondary sm:text-[13px]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Pagination Dots & Hint */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="group" aria-label="Internship slides">
            {EXPERIENCES.map((exp, idx) => (
              <button
                key={exp.id}
                type="button"
                aria-label={`Show ${exp.company} — ${exp.role}`}
                onClick={() => goTo(idx)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  idx === activeIndex
                    ? "w-7 bg-accent"
                    : "w-2 bg-border-subtle hover:bg-ink-muted"
                )}
              />
            ))}
          </div>
          <span className="font-mono text-[11px] text-ink-muted">
            Drag / swipe card or use arrows
          </span>
        </div>
      </div>
    </section>
  );
}
