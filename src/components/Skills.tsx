"use client";

import {
  Cloud,
  Code2,
  Database,
  Layers,
  Server,
  Sparkles,
  Workflow,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";
import { SectionHeading, StaggerGroup, StaggerItem } from "./MotionPrimitives";

const ICON_MAP: Record<SkillCategory["icon"], React.ElementType> = {
  code: Code2,
  sparkles: Sparkles,
  layers: Layers,
  workflow: Workflow,
  server: Server,
  database: Database,
  cloud: Cloud,
  wrench: Wrench,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="flex min-h-screen w-full flex-col justify-center border-b border-border-subtle bg-surface/40 py-20"
    >
      <div className="w-full px-6 lg:px-20">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title="Tools, frameworks, and AI architecture stack"
          description="Grouped by engineering domain across foundation models, retrieval systems, agentic orchestration, backend services, and deployment."
        />

        <StaggerGroup
          staggerDelay={0.05}
          className="grid grid-cols-1 border-t border-l border-border-subtle md:grid-cols-2 lg:grid-cols-4"
        >
          {SKILL_CATEGORIES.map((category) => {
            const Icon = ICON_MAP[category.icon];
            return (
              <StaggerItem
                key={category.id}
                className="group border-r border-b border-border-subtle bg-canvas/80 p-6 transition-colors duration-200 hover:bg-surface-elevated"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle bg-surface text-accent transition-colors group-hover:border-accent-border group-hover:bg-accent-soft">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold leading-snug text-ink">
                    {category.title}
                  </h3>
                </div>

                <p className="mb-5 text-xs leading-relaxed text-ink-muted">
                  {category.description}
                </p>

                <ul className="flex flex-wrap gap-1.5" aria-label={category.title}>
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded border border-border-subtle bg-surface-elevated px-2.5 py-1 font-mono text-[11px] text-ink-secondary transition-colors group-hover:border-border-strong group-hover:text-ink"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
