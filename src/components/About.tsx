"use client";

import { AREAS_OF_INTEREST, SITE_CONFIG } from "@/data/portfolio";
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from "./MotionPrimitives";

export function About() {
  return (
    <section id="about" className="flex min-h-screen w-full flex-col justify-center border-b border-border-subtle py-20">
      <div className="w-full px-6 lg:px-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              index="01"
              eyebrow="About"
              title="Engineering practical AI systems from concept to API"
              className="mb-8"
            />
            <Reveal delay={0.08}>
              <p className="text-base leading-[1.8] text-ink-secondary sm:text-[17px]">
                {SITE_CONFIG.aboutBio}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pt-14">
            <Reveal delay={0.12}>
              <h3 className="mb-4 font-mono text-xs tracking-wider text-ink-muted uppercase">
                Areas of Interest
              </h3>
            </Reveal>
            <StaggerGroup
              staggerDelay={0.045}
              className="divide-y divide-border-subtle border-y border-border-subtle"
            >
              {AREAS_OF_INTEREST.map((interest, idx) => (
                <StaggerItem key={interest}>
                  <div className="group flex items-center justify-between py-3 text-sm transition-colors hover:text-accent">
                    <span className="font-medium text-ink transition-colors group-hover:text-accent">
                      {interest}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
