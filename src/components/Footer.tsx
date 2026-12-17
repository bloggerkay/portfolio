import { Link } from "react-router-dom";
import { LogoMark } from "@/components/Logo";
import { NAV, SITE } from "@/data/site";

export const Footer = () => (
  <footer className="no-print border-t border-border py-12">
    <div className="container flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <div>
        <LogoMark className="h-9 w-9" />
        <p className="mt-4 font-display text-2xl">{SITE.name}</p>
        <p className="eyebrow mt-1">{SITE.role} · {SITE.location}</p>
      </div>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
        {NAV.map((n) => <Link key={n.id} to={{ pathname: "/", hash: `#${n.id}` }} className="link-underline hover:text-foreground">{n.label}</Link>)}
        <Link to="/resume" className="link-underline hover:text-foreground">Résumé</Link>
      </nav>
    </div>
    <div className="container mt-10 border-t border-border pt-6"><p className="eyebrow">© {new Date().getFullYear()} {SITE.name}. Designed and built by me.</p></div>
  </footer>
);
