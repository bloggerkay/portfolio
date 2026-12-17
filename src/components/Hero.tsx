import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from "lucide-react";
import portrait from "@/assets/eric-photo.webp";
import { SITE } from "@/data/site";
import { Button } from "@/components/ui/button";

const pillars = [
  { label: "Front end", text: "React, TypeScript, Tailwind, Expo" },
  { label: "Back end", text: "Node, Express, tRPC, MongoDB, MySQL" },
  { label: "Design", text: "Figma, design systems, brand identity" },
];

export const Hero = () => (
  <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
    <div className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_60%_at_30%_30%,black,transparent)]" aria-hidden="true" />
    <div className="container relative grid items-end gap-12 pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
      <div className="lg:col-span-8">
        <p data-reveal className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-ember" aria-hidden="true" />
            Available for new work
          </span>
          <span aria-hidden="true">/</span>
          <span>{SITE.role}</span>
          <span aria-hidden="true">/</span>
          <span>{SITE.location}</span>
        </p>
        <h1 data-reveal style={{ ["--reveal-delay" as string]: "80ms" }} className="display-xl mt-6">
          I design and build <span className="whitespace-nowrap">full-stack</span> products, <span className="accent-italic">from interface to database.</span>
        </h1>
        <p data-reveal style={{ ["--reveal-delay" as string]: "160ms" }} className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          I'm Eric Owiredu Akumia Lartey, a full-stack developer in Kumasi, Ghana. I build web and mobile products with React, TypeScript and Node.js, and bring a designer's eye and a founder's sense of what is worth shipping.
        </p>
        <div data-reveal style={{ ["--reveal-delay" as string]: "240ms" }} className="mt-10 flex flex-wrap items-center gap-3">
          <Button asChild size="lg"><Link to={{ pathname: "/", hash: "#work" }}>See selected work <ArrowDownRight /></Link></Button>
          <Button asChild size="lg" variant="outline"><Link to={{ pathname: "/", hash: "#contact" }}>Get in touch</Link></Button>
          <div className="ml-1 flex items-center gap-1">
            <Button asChild variant="ghost" size="icon"><a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)"><Github /></a></Button>
            <Button asChild variant="ghost" size="icon"><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)"><Linkedin /></a></Button>
            <Button asChild variant="ghost" size="sm"><Link to="/resume">Résumé <ArrowUpRight /></Link></Button>
          </div>
        </div>
      </div>

      <figure data-reveal style={{ ["--reveal-delay" as string]: "200ms" }} className="mx-auto w-full max-w-[19rem] lg:col-span-4 lg:max-w-none">
        <div className="ticks">
          <img src={portrait} width={640} height={635} alt="Portrait of Eric Owiredu Akumia Lartey" className="aspect-[4/5] w-full object-cover object-top grayscale-[.15]" fetchPriority="high" />
        </div>
        <figcaption className="eyebrow mt-3 flex justify-between"><span>EL — Full-stack</span><span>6.69°N 1.62°W</span></figcaption>
      </figure>
    </div>

    <div className="container relative">
      <ul className="grid border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-border">
        {pillars.map((p) => (
          <li key={p.label} className="px-0 py-5 sm:px-6 sm:first:pl-0">
            <p className="eyebrow">{p.label}</p>
            <p className="mt-1.5 text-[0.95rem]">{p.text}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
