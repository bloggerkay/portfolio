import { Link } from "react-router-dom";
import { education, experience, skills } from "@/data/profile";
import { SectionHead } from "@/components/SectionHead";

export const About = () => (
  <section id="about" className="border-t border-border py-24 md:py-32">
    <div className="container">
      <SectionHead n="04" label="About" title={<>A developer who designs, <span className="accent-italic">and ships what he starts.</span></>} />
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-6 self-start text-lg leading-relaxed text-muted-foreground lg:sticky lg:top-28 lg:col-span-5" data-reveal>
          <p className="text-foreground">I'm a full-stack developer based in Kumasi, Ghana. My recent work spans React and TypeScript front ends, Node and Express APIs, and Expo mobile apps, backed by MongoDB, MySQL and Supabase.</p>
          <p>My background also includes graphic design, UI/UX and brand work, which shapes how I build: I care about hierarchy, typography and how a product feels, as well as whether the endpoints are well structured.</p>
          <p>I run three ventures, PingedPort, Kayrico Creative Studio and Erkis Prints, so I work across product, design and delivery as well as code. Alongside development I work in IT support at KNUST.</p>
          <p><Link to="/resume" className="link-underline pb-0.5 text-[0.95rem] font-medium text-foreground">View printable résumé →</Link></p>
        </div>

        <div className="space-y-14 lg:col-span-7">
          <div data-reveal>
            <h3 className="eyebrow mb-4">Toolkit</h3>
            <dl className="border-t border-border">
              {skills.map((s) => (
                <div key={s.group} className="grid gap-2 border-b border-border py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="font-display text-xl">{s.group}</dt>
                  <dd className="flex flex-wrap gap-1.5">{s.items.map((i) => <span key={i} className="chip">{i}</span>)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div data-reveal>
            <h3 className="eyebrow mb-4">Experience</h3>
            <ol className="border-t border-border">
              {experience.filter((r) => r.featured).map((r) => (
                <li key={r.title + r.org} className="grid gap-1 border-b border-border py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <p className="eyebrow pt-1">{r.period}</p>
                  <div>
                    <p className="font-display text-xl leading-snug">{r.title}</p>
                    <p className="text-sm text-muted-foreground">{r.org} · {r.where}</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground marker:text-primary">{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ol>
            <details className="group mt-4">
              <summary className="link-underline inline-block cursor-pointer pb-0.5 text-sm font-medium text-signal-ink">Earlier and ongoing practice</summary>
              <ul className="mt-4 space-y-4">
                {experience.filter((r) => !r.featured).map((r) => (
                  <li key={r.title + r.org} className="grid gap-1 text-sm sm:grid-cols-[9rem_1fr] sm:gap-6">
                    <span className="eyebrow">{r.period}</span>
                    <span><span className="font-medium">{r.title}</span>, <span className="text-muted-foreground">{r.org}. {r.points[0]}</span></span>
                  </li>
                ))}
              </ul>
            </details>
          </div>

          <div data-reveal>
            <h3 className="eyebrow mb-4">Education & certification</h3>
            <ul className="grid gap-x-8 border-t border-border sm:grid-cols-2">
              {education.map((e) => <li key={e} className="border-b border-border py-3 text-sm text-muted-foreground">{e}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);
