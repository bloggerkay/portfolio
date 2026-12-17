import { ArrowDown, ArrowRight } from "lucide-react";
import type { ArchNode } from "@/data/projects";

export const ArchitectureDiagram = ({ columns }: { columns: ArchNode[][] }) => (
  <figure aria-label="Architecture overview" className="ticks rounded-sm border border-border bg-card p-5 md:p-8">
    <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center md:gap-4">
      {columns.map((col, ci) => (
        <div key={ci} className="contents">
          <ul className="flex flex-1 flex-col gap-3">
            {col.map((n) => (
              <li key={n.label} className="rounded-sm border border-border bg-background px-4 py-3.5">
                <p className="font-display text-xl leading-tight">{n.label}</p>
                {n.sub && <p className="eyebrow mt-1 normal-case tracking-normal">{n.sub}</p>}
              </li>
            ))}
          </ul>
          {ci < columns.length - 1 && (
            <>
              <ArrowDown className="mx-auto h-5 w-5 text-signal-ink md:hidden" aria-hidden="true" />
              <ArrowRight className="hidden h-5 w-5 shrink-0 text-signal-ink md:block" aria-hidden="true" />
            </>
          )}
        </div>
      ))}
    </div>
    <figcaption className="eyebrow mt-5">Request flow, left to right</figcaption>
  </figure>
);
