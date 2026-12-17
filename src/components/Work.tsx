import { Link } from "react-router-dom";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { projects, workshop } from "@/data/projects";
import { ProjectCover } from "@/components/ProjectCover";
import { SectionHead } from "@/components/SectionHead";

const num = (i: number) => String(i + 1).padStart(2, "0");

export const Work = () => {
  const [lead, ...rest] = projects;
  return (
    <section id="work" className="py-24 md:py-32">
      <div className="container">
        <SectionHead
          n="01" label="Selected work"
          title={<>Products, and the thinking <span className="accent-italic">behind how they're built.</span></>}
          intro="Each case study covers the problem, the build and the stack. Everything is described from the code and documentation in the repositories, with nothing added for effect."
        />

        <article data-reveal className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <Link to={`/projects/${lead.slug}`} className="group block lg:col-span-7" aria-hidden="true" tabIndex={-1}>
            <div className="ticks transition-transform duration-500 group-hover:-translate-y-1"><ProjectCover project={lead} /></div>
          </Link>
          <div className="lg:col-span-5">
            <p className="eyebrow">{num(0)} · {lead.kind}</p>
            <h3 className="display-lg mt-3">{lead.title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{lead.summary}</p>
            <p className="mt-5 flex flex-wrap items-center gap-2"><span className="chip border-primary/50 text-signal-ink">{lead.status}</span>{lead.stack.slice(0, 5).map((s) => <span key={s} className="chip">{s}</span>)}</p>
            <Link to={`/projects/${lead.slug}`} className="link-underline mt-7 inline-flex items-center gap-2 pb-0.5 text-[0.95rem] font-medium">Read the case study <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </article>

        <ol className="mt-20 border-t border-border">
          {rest.map((p, i) => (
            <li key={p.slug} data-reveal className="border-b border-border">
              <Link to={`/projects/${p.slug}`} className="group grid items-center gap-5 py-7 transition-colors hover:bg-muted/50 md:grid-cols-12 md:gap-8 md:px-4">
                <span className="eyebrow md:col-span-1">{num(i + 1)}</span>
                <div className="md:col-span-5">
                  <h3 className="display-md group-hover:text-signal-ink">{p.title}</h3>
                  <p className="mt-2 text-muted-foreground">{p.tagline}</p>
                </div>
                <p className="flex flex-wrap gap-1.5 md:col-span-4">{p.stack.slice(0, 4).map((s) => <span key={s} className="chip">{s}</span>)}</p>
                <span className="flex items-center justify-between gap-3 md:col-span-2 md:justify-end">
                  <span className="eyebrow">{p.kind.split(" · ")[0]}</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-24">
          <p data-reveal className="section-label"><span>Also in the workshop</span></p>
          <p data-reveal className="mt-4 max-w-2xl text-muted-foreground">Smaller builds and client sites. Each lists only what its repository shows; full write-ups are added as the projects mature.</p>
          <ul className="mt-8 grid border-t border-border sm:grid-cols-2">
            {workshop.map((w, i) => (
              <li key={w.name} data-reveal className={`flex flex-col gap-3 border-b border-border py-6 sm:px-0 ${i % 2 === 0 ? "sm:pr-8" : "sm:border-l sm:pl-8"}`}>
                <h3 className="font-display text-2xl">{w.name}</h3>
                <p className="text-muted-foreground">{w.line}</p>
                {w.stack.length > 0 && <p className="flex flex-wrap gap-1.5">{w.stack.map((s) => <span key={s} className="chip">{s}</span>)}</p>}
                <p className="mt-auto flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  {w.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex min-h-6 items-center gap-1.5 py-0.5 text-signal-ink">
                      {l.type === "live" ? <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> : <Code2 className="h-3.5 w-3.5" aria-hidden="true" />}
                      {l.label}<span className="sr-only"> for {w.name} (opens in a new tab)</span>
                    </a>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
