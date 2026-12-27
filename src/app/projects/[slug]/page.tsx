import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Github, ImageIcon } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((item) => item.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = PROJECTS[currentIndex];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen w-full px-6 py-14 lg:px-20 sm:py-20">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        {/* Header */}
        <header className="mt-8 border-b border-border-subtle pb-10">
          <div className="flex items-center gap-3 font-mono text-xs text-ink-muted">
            <span className="font-semibold text-accent">{project.index}</span>
            <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
            <span className="uppercase tracking-wider">{project.category}</span>
          </div>

          <h1 className="mt-4 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg font-medium text-accent">
            {project.subtitle}
          </p>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-secondary">
            {project.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-medium text-canvas transition-colors hover:bg-accent hover:text-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View Source on GitHub</span>
              </a>
            ) : (
              <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-md border border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-ink-muted">
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub Repository URL Pending</span>
              </span>
            )}

            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface-elevated px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open Live Demo</span>
              </a>
            ) : (
              <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-md border border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-ink-muted">
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Live Demo URL Pending</span>
              </span>
            )}
          </div>
        </header>

        {/* Highlights strip */}
        <section className="grid grid-cols-1 gap-4 border-b border-border-subtle py-8 sm:grid-cols-3">
          {project.highlights.map((item) => (
            <div key={item.label}>
              <div className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                {item.label}
              </div>
              <div className="mt-1 text-base font-medium text-ink">
                {item.value}
              </div>
            </div>
          ))}
        </section>

        {/* Problem & Approach */}
        <section className="grid grid-cols-1 gap-10 border-b border-border-subtle py-12 md:grid-cols-2">
          <div>
            <h2 className="font-mono text-xs tracking-wider text-ink-muted uppercase">
              The Problem
            </h2>
            <p className="mt-3 text-sm leading-[1.8] text-ink-secondary sm:text-[15px]">
              {project.problem}
            </p>
          </div>
          <div>
            <h2 className="font-mono text-xs tracking-wider text-ink-muted uppercase">
              Engineering Approach
            </h2>
            <p className="mt-3 text-sm leading-[1.8] text-ink-secondary sm:text-[15px]">
              {project.approach}
            </p>
          </div>
        </section>

        {/* Architecture */}
        <section className="border-b border-border-subtle py-12">
          <h2 className="mb-5 font-mono text-xs tracking-wider text-ink-muted uppercase">
            System Architecture
          </h2>
          <ArchitectureDiagram architecture={project.architecture} />
          <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {project.architecture.edges.map((edge, idx) => (
              <li
                key={edge}
                className="flex items-start gap-3 rounded-md border border-border-subtle bg-surface-elevated p-3.5 text-sm text-ink-secondary"
              >
                <span className="font-mono text-xs font-semibold text-accent">
                  0{idx + 1}
                </span>
                <span>{edge}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Features & Stack */}
        <section className="grid grid-cols-1 gap-10 border-b border-border-subtle py-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="font-mono text-xs tracking-wider text-ink-muted uppercase">
              Main Features
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 text-sm leading-relaxed text-ink-secondary sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 rounded-md border border-border-subtle bg-surface-elevated px-3.5 py-2.5"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="font-mono text-xs tracking-wider text-ink-muted uppercase">
              Technology Stack
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded border border-border-subtle bg-surface-elevated px-3 py-1.5 font-mono text-xs text-ink-secondary"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Screenshot slot (honest empty state until real screenshots are supplied) */}
        <section className="border-b border-border-subtle py-12">
          <h2 className="font-mono text-xs tracking-wider text-ink-muted uppercase">
            Project Screenshots
          </h2>
          {project.screenshotPath ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.screenshotPath}
              alt={`${project.title} screenshot`}
              className="mt-4 w-full rounded-lg border border-border-subtle"
            />
          ) : (
            <div className="mt-4 flex flex-col items-center justify-center rounded-lg border border-dashed border-border-strong bg-surface/60 px-6 py-12 text-center">
              <ImageIcon className="h-8 w-8 text-ink-muted" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium text-ink">
                Real screenshots not supplied yet
              </p>
              <p className="mt-1 max-w-md text-xs text-ink-muted">
                Add authentic captures to{" "}
                <code className="font-mono">public/projects/</code> and set{" "}
                <code className="font-mono">screenshotPath</code> for{" "}
                <code className="font-mono">{project.slug}</code> in{" "}
                <code className="font-mono">src/data/portfolio.ts</code>.
              </p>
            </div>
          )}
        </section>

        {/* Next project link */}
        <div className="pt-10">
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex items-center justify-between rounded-lg border border-border-subtle bg-surface-elevated p-5 transition-colors hover:border-accent-border"
          >
            <div>
              <div className="font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                Next Project
              </div>
              <div className="mt-1 font-serif text-xl text-ink group-hover:text-accent">
                {nextProject.title} — {nextProject.subtitle}
              </div>
            </div>
            <ArrowRight
              className="h-5 w-5 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-accent"
              aria-hidden="true"
            />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
