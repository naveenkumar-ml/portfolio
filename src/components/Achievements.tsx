"use client";

import { Award } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-label="Achievements"
      className="flex min-h-screen w-full flex-col justify-center border-b border-border-subtle py-20"
    >
      <div className="w-full px-6 lg:px-20">
        <Reveal>
          <div className="flex flex-col gap-6 rounded-xl border border-accent-border bg-accent-soft/50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-accent-border bg-surface-elevated text-accent">
                <Award className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <div className="font-mono text-[11px] font-medium tracking-wider text-accent-ink uppercase">
                  Achievement · {ACHIEVEMENTS[0].category}
                </div>
                <h2 className="mt-1 font-serif text-xl font-normal text-ink sm:text-2xl">
                  {ACHIEVEMENTS[0].title}
                </h2>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-secondary">
                  {ACHIEVEMENTS[0].summary}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
