"use client";

import { Compass, Sparkles } from "lucide-react";
import { LEARNING_ROADMAP } from "@/data/portfolio";
import {
  Reveal,
  SectionHeading,
  StaggerGroup,
  StaggerItem,
} from "./MotionPrimitives";

export function Learning() {
  const currentItems = LEARNING_ROADMAP.filter((i) => i.status === "current");
  const futureItems = LEARNING_ROADMAP.filter((i) => i.status === "future");

  return (
    <section
      id="learning"
      className="flex min-h-screen w-full flex-col justify-center border-b border-border-subtle py-20"
    >
      <div className="w-full px-6 lg:px-20">
        <SectionHeading
          index="03"
          eyebrow="Continuous Learning"
          title="Current & future AI learning roadmap"
          description="Hands-on multi-agent frameworks I am actively exploring now, alongside advanced AI engineering skills planned next."
        />

        {/* Currently Learning */}
        <div className="mb-12">
          <Reveal>
            <div className="mb-5 flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-accent-border bg-accent-soft text-accent-ink">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-ink">Currently Learning</h3>
              <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#25282b] uppercase">
                Active
              </span>
            </div>
          </Reveal>

          <StaggerGroup
            staggerDelay={0.07}
            className="grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {currentItems.map((item) => (
              <StaggerItem key={item.id} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-xl border border-accent-border bg-surface-elevated p-6 shadow-[0_6px_24px_rgba(26,26,26,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent dark:shadow-[0_6px_24px_rgba(0,0,0,0.25)]">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-accent-ink uppercase">
                        {item.category}
                      </span>
                      <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent-ink">
                        In Progress
                      </span>
                    </div>
                    <h4 className="mt-3 text-xl font-bold text-ink">
                      {item.title}
                    </h4>
                    <p className="mt-2.5 text-base leading-relaxed text-ink-secondary">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-border-subtle pt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-border-subtle bg-surface px-2.5 py-1 font-mono text-xs text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Future Advanced AI Skills */}
        <div>
          <Reveal>
            <div className="mb-5 flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-subtle bg-surface text-ink-secondary">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-ink">
                Future Advanced AI Skills
              </h3>
              <span className="rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-ink-muted uppercase">
                Next Up
              </span>
            </div>
          </Reveal>

          <StaggerGroup
            staggerDelay={0.05}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {futureItems.map((item) => (
              <StaggerItem key={item.id} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-xl border border-border-subtle bg-surface/60 p-5 transition-colors duration-200 hover:border-border-strong hover:bg-surface-elevated">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                        {item.category}
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-ink-muted">
                        Planned
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-lg font-bold text-ink">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border-subtle pt-3.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-border-subtle bg-surface-elevated px-2.5 py-0.5 font-mono text-xs text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
