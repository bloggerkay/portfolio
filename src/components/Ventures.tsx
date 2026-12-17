import { ventures } from "@/data/profile";
import { SectionHead } from "@/components/SectionHead";

const numerals = ["I", "II", "III"];

export const Ventures = () => (
  <section id="ventures" className="border-y border-border bg-muted/40 py-24 md:py-32">
    <div className="container">
      <SectionHead
        n="02" label="Ventures"
        title={<>Beyond the codebase: <span className="accent-italic">three companies I started.</span></>}
        intro="Building products and running businesses are different skills. I do both, and each informs the other."
      />
      <ul className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
        {ventures.map((v, i) => (
          <li key={v.name} data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }} className="flex flex-col bg-background p-7 md:p-8">
            <div className="flex items-baseline justify-between">
              <span className="font-display text-5xl text-signal-ink/70" aria-hidden="true">{numerals[i]}</span>
              <span className="eyebrow">Since {v.since}</span>
            </div>
            <h3 className="mt-10 font-display text-3xl">{v.name}</h3>
            <p className="eyebrow mt-2 !text-ember-ink">{v.kind}</p>
            <p className="mt-4 text-muted-foreground">{v.blurb}</p>
            <p className="mt-8 border-t border-border pt-4 text-sm">{v.role}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
