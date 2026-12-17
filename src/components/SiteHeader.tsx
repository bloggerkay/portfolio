import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV, SITE } from "@/data/site";
import { Wordmark } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const SiteHeader = () => {
  const { pathname } = useLocation();
  const home = pathname === "/";
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => { setScrolled(window.scrollY > 12); if (window.scrollY < 240) setActive(""); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!home) { setActive(""); return; }
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [home]);

  const linkTo = (id: string) => ({ pathname: "/", hash: `#${id}` });

  return (
    <header className={cn("no-print fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300", scrolled || open ? "border-border bg-background/95 backdrop-blur-sm" : "border-transparent")}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-sm focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:text-primary-foreground">Skip to content</a>
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" aria-label="Eric Lartey, home" className="text-foreground"><Wordmark /></Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link key={n.id} to={linkTo(n.id)} aria-current={active === n.id ? "location" : undefined}
              className={cn("relative px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground", active === n.id && "text-foreground")}>
              {n.label}
              <span className={cn("absolute inset-x-3 -bottom-px h-px origin-left bg-primary transition-transform duration-300", active === n.id ? "scale-x-100" : "scale-x-0")} />
            </Link>
          ))}
          <div className="ml-2 flex items-center gap-1"><ThemeToggle /></div>
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu"><Menu /></Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-background/80 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
              <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-[min(86vw,22rem)] flex-col border-l border-border bg-background p-6 data-[state=open]:animate-in data-[state=open]:slide-in-from-right">
                <Dialog.Title className="sr-only">Site menu</Dialog.Title>
                <Dialog.Description className="sr-only">Navigate to a section of the portfolio.</Dialog.Description>
                <div className="flex items-center justify-between">
                  <span className="eyebrow">Menu</span>
                  <Dialog.Close asChild><Button variant="ghost" size="icon" aria-label="Close menu"><X /></Button></Dialog.Close>
                </div>
                <nav aria-label="Mobile" className="mt-8 flex flex-col">
                  {NAV.map((n, i) => (
                    <Dialog.Close asChild key={n.id}>
                      <Link to={linkTo(n.id)} className="flex items-baseline gap-4 border-b border-border py-4 font-display text-3xl">
                        <span className="eyebrow w-6">{String(i + 1).padStart(2, "0")}</span>{n.label}
                      </Link>
                    </Dialog.Close>
                  ))}
                </nav>
                <a href={`mailto:${SITE.email}`} className="mt-auto inline-flex items-center gap-2 pt-8 text-sm text-signal-ink">{SITE.email}<ArrowUpRight className="h-4 w-4" /></a>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
};
