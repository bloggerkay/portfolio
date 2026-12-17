import { useState } from "react";
import type { CoverPattern, Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const localImages = import.meta.glob("/src/assets/projects/*.{webp,png,jpg,jpeg}", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const findLocal = (slug: string) => Object.entries(localImages).find(([p]) => p.split("/").pop()!.startsWith(slug + "."))?.[1];

const P = "hsl(var(--primary))";
const L = "hsl(var(--foreground) / .22)";

const patterns: Record<CoverPattern, JSX.Element> = {
  orbit: (
    <g fill="none" stroke={L} strokeWidth="1.2">
      {[60, 120, 180, 250, 330].map((r) => <circle key={r} cx="560" cy="250" r={r} />)}
      <circle cx="560" cy="250" r="6" fill={P} stroke="none" />
      <circle cx="440" cy="250" r="5" fill={P} stroke="none" />
      <circle cx="560" cy="70" r="5" fill={P} stroke="none" />
      <circle cx="790" cy="330" r="5" fill={P} stroke="none" />
      <path d="M0 410 H800" stroke={P} strokeWidth="1.5" />
    </g>
  ),
  nodes: (
    <g fill="none" stroke={L} strokeWidth="1.2">
      <path d="M120 120 L330 210 L520 110 L690 230 L560 380 L330 210 M330 210 L240 390 L560 380" />
      {[[120,120],[330,210],[520,110],[690,230],[560,380],[240,390]].map(([x,y],i)=> <circle key={i} cx={x} cy={y} r={i===1?9:6} fill={i===1?P:"hsl(var(--card))"} stroke={i===1?"none":P} strokeWidth="1.6" />)}
    </g>
  ),
  grid: (
    <g>
      <g fill="hsl(var(--foreground) / .18)">{Array.from({length:12*7}).map((_,i)=> <circle key={i} cx={60+(i%12)*62} cy={60+Math.floor(i/12)*62} r="1.8" />)}</g>
      <g fill={P}>{[70,130,100,190,150,240,210].map((h,i)=> <rect key={i} x={140+i*70} y={420-h} width="34" height={h} opacity={0.35+i*0.09} />)}</g>
      <path d="M100 420 H700" stroke={L} strokeWidth="1.2" />
    </g>
  ),
  layers: (
    <g fill="none" stroke={L} strokeWidth="1.2">
      {[0,1,2,3,4].map((i)=> <path key={i} d={`M${160+i*30} ${300-i*40} L400 ${180-i*40} L${640-i*30} ${300-i*40} L400 ${420-i*40} Z`} stroke={i===4?P:L} strokeWidth={i===4?2:1.2} />)}
    </g>
  ),
  blocks: (
    <g>
      <rect x="90" y="80" width="300" height="190" fill="none" stroke={L} strokeWidth="1.2" />
      <rect x="90" y="80" width="300" height="190" fill={P} opacity=".16" />
      <rect x="420" y="80" width="140" height="90" fill="none" stroke={L} strokeWidth="1.2" />
      <rect x="580" y="80" width="130" height="190" fill={P} />
      <rect x="420" y="190" width="140" height="80" fill="none" stroke={L} strokeWidth="1.2" />
      <rect x="90" y="300" width="620" height="14" fill="hsl(var(--foreground) / .2)" />
      <rect x="90" y="330" width="420" height="14" fill="hsl(var(--foreground) / .12)" />
      <rect x="90" y="360" width="250" height="14" fill="hsl(var(--foreground) / .12)" />
    </g>
  ),
};

export const ProjectCover = ({ project, className, label = true }: { project: Project; className?: string; label?: boolean }) => {
  const [broken, setBroken] = useState(false);
  const img = findLocal(project.slug) ?? (!broken ? project.legacyImage : undefined);
  return (
    <div className={cn("relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-border bg-card", className)}>
      {img ? (
        <img src={img} alt={`${project.title} interface preview`} loading="lazy" decoding="async" onError={() => setBroken(true)} className="h-full w-full object-cover object-top" />
      ) : (
        <>
          <svg viewBox="0 0 800 500" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${project.title} cover artwork`}>
            <rect width="800" height="500" fill="hsl(var(--card))" />
            {patterns[project.pattern]}
          </svg>
          {label && (
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
              <span className="font-display text-2xl leading-none sm:text-3xl">{project.title}</span>
              <span className="eyebrow hidden sm:block">{project.kind}</span>
            </div>
          )}
        </>
      )}
    </div>
  );
};
