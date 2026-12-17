import type { ReactNode } from "react";

export const SectionHead = ({ n, label, title, intro }: { n: string; label: string; title: ReactNode; intro?: ReactNode }) => (
  <div className="mb-12 md:mb-16">
    <p data-reveal className="section-label"><span>{n}</span><span>{label}</span></p>
    <h2 data-reveal className="display-lg mt-6 max-w-3xl">{title}</h2>
    {intro && <p data-reveal className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>}
  </div>
);
