"use client";

import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";
import { SectionHeading, StaggerGroup, StaggerItem } from "./MotionPrimitives";

export function Education() {
  return (
    <section
      id="education"
      className="flex min-h-screen w-full flex-col justify-center border-b border-border-subtle py-20"
    >
      <div className="w-full px-6 lg:px-20">
        <SectionHeading
          index="06"
          eyebrow="Education"
          title="Academic background"
        />

        <StaggerGroup
          staggerDelay={0.08}
          className="divide-y divide-border-subtle border-y border-border-subtle"
        >
          {EDUCATION.map((edu) => (
            <StaggerItem key={edu.id}>
              <article className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                <div className="flex items-center gap-2 font-mono text-sm text-ink-muted sm:col-span-3">
                  <GraduationCap
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                  <span>{edu.period}</span>
                </div>

                <div className="sm:col-span-6">
                  <h3 className="font-serif text-xl font-normal text-ink sm:text-2xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-ink-secondary">
                    {edu.institution}
                  </p>
                  <p className="mt-0.5 text-sm text-ink-muted">
                    {edu.university}
                  </p>
                </div>

                <div className="sm:col-span-3 sm:text-right">
                  {edu.score ? (
                    <span className="inline-flex rounded border border-accent-border bg-accent-soft px-3 py-1 font-mono text-sm font-semibold text-accent-ink">
                      {edu.score}
                    </span>
                  ) : (
                    <span className="font-mono text-sm text-ink-muted">
                      Postgraduate
                    </span>
                  )}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
