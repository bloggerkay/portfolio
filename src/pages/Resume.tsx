import { Printer } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { SITE } from "@/data/site";
import { education, experience, skills, ventures } from "@/data/profile";
import { usePageMeta } from "@/hooks/usePageMeta";

const H = ({ children }: { children: React.ReactNode }) => <h2 className="eyebrow mb-3 mt-10 border-b border-border pb-2 print:mt-6">{children}</h2>;

const Resume = () => {
  usePageMeta(`Résumé — ${SITE.name}`, "Printable résumé for Eric Owiredu Akumia Lartey, Full-Stack Developer.");
  return (
    <>
      <SiteHeader />
      <main id="main" className="pt-28 sm:pt-32 print:pt-0">
        <div className="container max-w-3xl pb-20">
          <div className="no-print mb-8 flex items-center justify-between gap-4">
            <p className="eyebrow">Résumé</p>
            <Button onClick={() => window.print()} variant="outline" size="sm"><Printer /> Print or save as PDF</Button>
          </div>
          <h1 className="display-lg">{SITE.name}</h1>
          <p className="mt-2 text-lg text-muted-foreground">{SITE.role} · {SITE.location}</p>
          <p className="mt-2 text-sm">{SITE.email} · {SITE.phones.map((p) => p.label).join(" · ")}<br />{SITE.github.replace("https://", "")} · {SITE.linkedin.replace("https://www.", "")}</p>

          <H>Profile</H>
          <p className="text-[0.95rem] leading-relaxed">Full-stack developer building web and mobile products with React, TypeScript and Node.js, with a background in UI/UX and brand design. Founder of PingedPort, Kayrico Creative Studio and Erkis Prints.</p>

          <H>Toolkit</H>
          <dl className="space-y-1.5 text-sm">{skills.map((s) => <div key={s.group} className="grid grid-cols-[9rem_1fr] gap-3"><dt className="font-medium">{s.group}</dt><dd className="text-muted-foreground">{s.items.join(", ")}</dd></div>)}</dl>

          <H>Ventures</H>
          <ul className="space-y-2 text-sm">{ventures.map((v) => <li key={v.name}><span className="font-medium">{v.name}</span>, {v.role} ({v.since} – present). <span className="text-muted-foreground">{v.blurb}</span></li>)}</ul>

          <H>Experience</H>
          <ul className="space-y-5">{experience.map((r) => (
            <li key={r.title + r.org} className="break-inside-avoid text-sm">
              <p className="flex flex-wrap justify-between gap-x-4"><span className="font-medium">{r.title}, {r.org}</span><span className="text-muted-foreground">{r.period} · {r.where}</span></p>
              <ul className="mt-1 list-disc space-y-0.5 pl-5 text-muted-foreground">{r.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </li>))}</ul>

          <H>Education & certification</H>
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">{education.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
      </main>
      <Footer />
    </>
  );
};
export default Resume;
