import { cn } from "@/lib/utils";

/** EL monogram: an E whose base runs on as the foot of an L, ending in the signal dot. */
export const LogoMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 32 32" className={cn("h-7 w-7", className)} aria-hidden="true" focusable="false">
    <g fill="currentColor">
      <rect x="4" y="4" width="3.6" height="24" />
      <rect x="4" y="4" width="19" height="3.6" />
      <rect x="4" y="14.2" width="12.5" height="3.6" />
      <rect x="4" y="24.4" width="18" height="3.6" />
    </g>
    <circle cx="27.4" cy="26.2" r="2.7" fill="hsl(var(--primary))" />
  </svg>
);

export const Wordmark = () => (
  <span className="flex items-center gap-2.5">
    <LogoMark />
    <span className="font-display text-xl leading-none tracking-tight">Eric Lartey</span>
  </span>
);
