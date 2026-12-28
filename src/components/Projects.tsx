"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { Reveal, SectionHeading } from "./MotionPrimitives";
import { cn } from "@/lib/utils";

const SWIPE_THRESHOLD = 60;
const EASE = [0.22, 1, 0.36, 1] as const;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 72 : -72,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -72 : 72,
    opacity: 0,
  }),
};

function ProjectActions({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Link
        href={`/projects/${project.slug}`}
        className="group inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-xs font-semibold text-[#25282b] transition-colors hover:bg-accent-hover"
      >
        <span>Project Details</span>
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </Link>

      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface-elevated px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent-ink"
        >
          <Github className="h-3.5 w-3.5" aria-hidden="true" />
          <span>GitHub</span>
        </a>
      ) : (
        <span
          title="Add repository URL in src/data/portfolio.ts"
          className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-3.5 py-2 text-xs font-medium text-ink-muted"
        >
          <Github className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Repo pending</span>
        </span>
      )}

      {project.liveDemoUrl ? (
        <a
          href={project.liveDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface-elevated px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent-ink"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Live Demo</span>
        </a>
      ) : (
        <span
          title="Add live demo URL in src/data/portfolio.ts"
          className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-3.5 py-2 text-xs font-medium text-ink-muted"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Demo pending</span>
        </span>
      )}
    </div>
  );
}

function ProjectSlideCard({ project }: { project: ProjectItem }) {
  const [expanded, setExpanded] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <article className="select-none rounded-xl border border-border-subtle bg-surface-elevated p-6 shadow-[0_6px_28px_rgba(26,26,26,0.04)] sm:p-8 lg:p-10 dark:shadow-[0_6px_28px_rgba(0,0,0,0.3)]">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Overview & Narrative */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3 font-mono text-xs text-ink-muted">
            <span className="font-semibold text-accent-ink">
              {project.index}
            </span>
            <span className="h-px w-5 bg-border-strong" aria-hidden="true" />
            <span className="uppercase tracking-wider">{project.category}</span>
          </div>

          <h3 className="mt-4 font-serif text-3xl font-normal tracking-tight text-ink sm:text-[2.2rem]">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-accent-ink"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-1 text-base font-semibold text-accent-ink">
            {project.subtitle}
          </p>

          <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-[17px]">
            {project.summary}
          </p>

          <div className="mt-5 border-l-2 border-accent pl-4">
            <div className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">
              Problem Solved
            </div>
            <p className="mt-1 text-sm leading-relaxed text-ink-secondary sm:text-[15.5px]">
              {project.problem}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-border-subtle bg-surface px-3 py-1 font-mono text-xs text-ink-secondary"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-7">
            <ProjectActions project={project} />
          </div>
        </div>

        {/* Right: Architecture & Key Features */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-7">
          <div className="grid grid-cols-1 gap-3 border-b border-border-subtle pb-5 sm:grid-cols-3">
            {project.highlights.map((item) => (
              <div key={item.label}>
                <div className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                  {item.label}
                </div>
                <div className="mt-1 text-[15px] font-semibold text-ink sm:text-base">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <ArchitectureDiagram architecture={project.architecture} compact />

          <div>
            <div className="mb-3 flex items-center justify-between">
              <h4 className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                Key Capabilities ({project.features.length})
              </h4>
              {project.features.length > 6 && (
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  aria-expanded={expanded}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-accent-ink transition-opacity hover:opacity-80"
                >
                  <span>{expanded ? "Show fewer" : "View all features"}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      expanded && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>

            <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 text-[15px] leading-relaxed text-ink-secondary sm:grid-cols-2">
              {project.features.slice(0, 6).map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.ul
                  initial={
                    prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }
                  }
                  animate={{ opacity: 1, height: "auto" }}
                  exit={
                    prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }
                  }
                  transition={{ duration: 0.25, ease: EASE }}
                  className="mt-2.5 grid grid-cols-1 gap-x-6 gap-y-2.5 overflow-hidden text-[15px] leading-relaxed text-ink-secondary sm:grid-cols-2"
                >
                  {project.features.slice(6).map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([
    0, 0,
  ]);
  const prefersReduced = useReducedMotion();

  const goTo = useCallback(
    (nextIndex: number) => {
      const wrapped = (nextIndex + PROJECTS.length) % PROJECTS.length;
      setSlide(([current]) => {
        if (wrapped === current) return [current, 0];
        return [wrapped, wrapped > current ? 1 : -1];
      });
    },
    []
  );

  const step = useCallback((delta: number) => {
    setSlide(([current]) => [
      (current + delta + PROJECTS.length) % PROJECTS.length,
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

  const currentProject = PROJECTS[activeIndex];

  return (
    <section
      id="projects"
      className="flex min-h-screen w-full flex-col justify-center border-b border-border-subtle py-20"
    >
      <div className="w-full px-6 lg:px-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            eyebrow="Featured Projects"
            title="Selected AI engineering systems"
            description="Swipe horizontally or use the controls to explore agentic RAG pipelines, multi-agent repository tooling, and real-time computer vision."
            className="mb-0"
          />

          {/* Controls: Prev / Next + Index */}
          <Reveal delay={0.1} className="flex items-center gap-3 self-start lg:self-end">
            <span className="font-mono text-xs text-ink-muted">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(PROJECTS.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous project"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong bg-surface-elevated text-ink transition-colors hover:bg-accent hover:text-[#25282b]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next project"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong bg-surface-elevated text-ink transition-colors hover:bg-accent hover:text-[#25282b]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        {/* Interactive Project Selector Tabs */}
        <div
          role="tablist"
          aria-label="Select project"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goTo(idx)}
                className={cn(
                  "relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm",
                  isActive
                    ? "border-accent text-[#25282b]"
                    : "border-border-subtle bg-surface-elevated text-ink-secondary hover:border-border-strong hover:text-ink"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-tab-active"
                    transition={{
                      type: "spring",
                      stiffness: prefersReduced ? 1000 : 380,
                      damping: 34,
                    }}
                    className="absolute inset-0 -z-0 rounded-full bg-accent"
                  />
                )}
                <span className="relative z-10 font-mono text-[11px] opacity-80">
                  {project.index}
                </span>
                <span className="relative z-10">{project.title}</span>
              </button>
            );
          })}
        </div>

        {/* Swipeable Stage */}
        <div
          className="relative mt-6 overflow-hidden"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          <AnimatePresence initial={false} mode="wait" custom={direction}>
            <motion.div
              key={currentProject.slug}
              custom={direction}
              variants={prefersReduced ? undefined : slideVariants}
              initial={prefersReduced ? { opacity: 0 } : "enter"}
              animate={prefersReduced ? { opacity: 1 } : "center"}
              exit={prefersReduced ? { opacity: 0 } : "exit"}
              transition={{ duration: prefersReduced ? 0.15 : 0.38, ease: EASE }}
              drag={prefersReduced ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={handleDragEnd}
              className="cursor-grab active:cursor-grabbing"
            >
              <ProjectSlideCard project={currentProject} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Pagination Dots & Hint */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="group" aria-label="Project slides">
            {PROJECTS.map((project, idx) => (
              <button
                key={project.slug}
                type="button"
                aria-label={`Show ${project.title}`}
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
