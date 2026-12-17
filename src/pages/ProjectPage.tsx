import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, ExternalLink, PenTool } from "lucide-react";
import { projects } from "@/data/projects";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { ProjectCover } from "@/components/ProjectCover";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/usePageMeta";

const icon = { live: ExternalLink, source: Code2, design: PenTool } as const;

const Block = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <section data-reveal className="grid gap-4 border-t border-border py-12 md:grid-cols-12 md:gap-10 md:py-16">
    <h2 className="eyebrow md:col-span-3 md:pt-2">{label}</h2>
    <div className="md:col-span-9">{children}</div>
  </section>
);

const ProjectPage = () => {
  const { slug } = useParams();
  const idx = projects.findIndex((p) => p.slug === slug);
  const p = projects[idx];
  usePageMeta(p ? `${p.title} — case study | Eric Lartey` : "Not found", p?.summary ?? "");
  if (!p) return <Navigate to="/" replace />;
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <SiteHeader />
      <main id="main" className="pt-28 sm:pt-32">
        <div className="container">
          <Link to={{ pathname: "/", hash: "#work" }} className="link-underline inline-flex items-center gap-2 pb-0.5 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> All work</Link>
          <header className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <p data-reveal className="eyebrow">{p.kind}</p>
              <h1 data-reveal className="display-xl mt-4">{p.title}</h1>
              <p data-reveal className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">{p.summary}</p>
            </div>
            <dl data-reveal className="grid content-end gap-5 border-t border-border pt-5 text-sm lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div><dt className="eyebrow">Status</dt><dd className="mt-1">{p.status}</dd></div>
              <div><dt className="eyebrow">Role</dt><dd className="mt-1">{p.role}</dd></div>
              <div><dt className="eyebrow">Links</dt><dd className="mt-2 flex flex-wrap gap-2">
                {p.links.length === 0 && <span className="text-muted-foreground">Available on request</span>}
                {p.links.map((l) => { const I = icon[l.type]; return <Button key={l.href} asChild size="sm" variant={l.type === "live" ? "default" : "outline"}><a href={l.href} target="_blank" rel="noopener noreferrer"><I aria-hidden="true" />{l.label}<span className="sr-only"> (opens in a new tab)</span></a></Button>; })}
              </dd></div>
            </dl>
          </header>

          <div data-reveal className="mt-12"><div className="ticks"><ProjectCover project={p} label={false} className="aspect-[16/8]" /></div></div>
          {p.statusNote && <p data-reveal className="mt-6 border-l-2 border-ember pl-4 text-sm text-muted-foreground">{p.statusNote}</p>}

          <div className="mt-16">
            <Block label="The problem"><p className="font-display text-2xl leading-snug md:text-[1.9rem]">{p.problem}</p></Block>

            <Block label="What it does">
              <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {p.features.map((f, i) => (
                  <li key={f.title} className="flex gap-4">
                    <span className="font-display text-3xl leading-none text-signal-ink/70" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <div><h3 className="font-sans text-base font-semibold tracking-normal">{f.title}</h3><p className="mt-1 text-muted-foreground">{f.text}</p></div>
                  </li>
                ))}
              </ol>
            </Block>

            {p.architecture && <Block label="How it fits together"><ArchitectureDiagram columns={p.architecture} /></Block>}

            <Block label="How it's built">
              <ul className="space-y-4">{p.implementation.map((t) => <li key={t} className="flex gap-3 text-muted-foreground"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" /><span>{t}</span></li>)}</ul>
            </Block>

            {p.roadmap && <Block label="Roadmap"><ul className="flex flex-wrap gap-2">{p.roadmap.map((r) => <li key={r} className="chip border-dashed">{r}</li>)}</ul><p className="mt-4 text-sm text-muted-foreground">Planned features listed in the project's README. They are not built yet.</p></Block>}

            <Block label="Stack"><ul className="flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="chip !text-foreground">{s}</li>)}</ul></Block>
          </div>
        </div>

        <nav aria-label="Next project" className="mt-8 border-t border-border">
          <Link to={`/projects/${next.slug}`} className="group container flex items-center justify-between gap-6 py-12 md:py-16">
            <span><span className="eyebrow">Next case study</span><span className="display-lg mt-2 block group-hover:text-signal-ink">{next.title}</span></span>
            <ArrowRight className="h-8 w-8 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </nav>
      </main>
      <Footer />
    </>
  );
};
export default ProjectPage;
