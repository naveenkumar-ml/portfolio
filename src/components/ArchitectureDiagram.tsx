import { ArrowRight } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ArchitectureDiagramProps {
  architecture: ProjectItem["architecture"];
  compact?: boolean;
}

const GROUP_STYLES: Record<
  ProjectItem["architecture"]["nodes"][number]["group"],
  string
> = {
  input: "border-border-strong bg-surface-elevated",
  core: "border-accent-border bg-accent-soft/70",
  tool: "border-border-subtle bg-surface",
  output: "border-border-strong bg-surface-elevated",
};

export function ArchitectureDiagram({
  architecture,
  compact = false,
}: ArchitectureDiagramProps) {
  return (
    <div className="rounded-lg border border-border-subtle bg-surface/60 p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-2 font-mono text-[10px] tracking-wider text-ink-muted uppercase">
        <span>Architecture Flow</span>
        <span className="truncate">{architecture.caption}</span>
      </div>

      <div
        className={cn(
          "grid grid-cols-1 gap-2.5 sm:grid-cols-4 sm:gap-2",
          compact && "sm:grid-cols-2 lg:grid-cols-4"
        )}
      >
        {architecture.nodes.map((node, index) => (
          <div key={node.id} className="relative flex items-center">
            <div
              className={cn(
                "w-full rounded-md border px-3 py-2.5 transition-colors",
                GROUP_STYLES[node.group]
              )}
            >
              <div className="font-mono text-[10px] font-semibold text-accent-ink">
                0{index + 1}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-ink">
                {node.label}
              </div>
              <div className="mt-0.5 text-[11px] leading-snug text-ink-muted">
                {node.detail}
              </div>
            </div>
            {index < architecture.nodes.length - 1 && (
              <ArrowRight
                aria-hidden="true"
                className="mx-0.5 hidden h-3.5 w-3.5 shrink-0 text-ink-muted/70 sm:block"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
