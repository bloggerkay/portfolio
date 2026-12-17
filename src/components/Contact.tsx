import { useRef, useState, type FormEvent } from "react";
import { z } from "zod";
import { ArrowUpRight, Github, Linkedin, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/data/site";
import { SectionHead } from "@/components/SectionHead";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  topic: z.string().min(1),
  message: z.string().trim().min(10, "Please write at least a sentence (10 characters).").max(4000, "Please keep it under 4,000 characters."),
});
type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "sending" | "sent" | "error";

const topics = ["Full-time role", "Freelance project", "Collaboration", "Something else"];

export const Contact = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [errorMsg, setErrorMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const configured = SITE.contactEndpoint.trim().length > 0;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("_honey")) return; // honeypot: bots only
    const parsed = schema.safeParse({ name: fd.get("name"), email: fd.get("email"), topic: fd.get("topic"), message: fd.get("message") });
    if (!parsed.success) {
      const fieldErrors: Errors = {};
      parsed.error.issues.forEach((i) => { const k = i.path[0] as keyof Errors; if (k in { name: 1, email: 1, message: 1 } && !fieldErrors[k]) fieldErrors[k] = i.message; });
      setErrors(fieldErrors);
      const first = (["name", "email", "message"] as const).find((k) => fieldErrors[k]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({}); setStatus("sending"); setErrorMsg("");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch(SITE.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...parsed.data, _subject: `Portfolio enquiry: ${parsed.data.topic}`, _template: "table", _captcha: "false" }),
        signal: ctrl.signal,
      });
      const data = await res.json().catch(() => ({}));
      // Only report success when the provider explicitly confirms it.
      if (res.ok && (data.success === true || data.success === "true")) { setStatus("sent"); formRef.current?.reset(); }
      else { setStatus("error"); setErrorMsg(typeof data.message === "string" && data.message ? data.message : "The message service did not accept the request."); }
    } catch (err) {
      setStatus("error");
      setErrorMsg((err as Error).name === "AbortError" ? "The request timed out." : "A network error stopped the message from sending.");
    } finally { clearTimeout(timer); }
  }

  const field = "w-full rounded-sm border border-input bg-background px-3.5 py-3 text-[0.95rem] outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary aria-[invalid=true]:border-destructive";

  return (
    <section id="contact" className="border-t border-border bg-muted/40 py-24 md:py-32">
      <div className="container">
        <SectionHead n="05" label="Contact" title={<>Have something to build? <span className="accent-italic">Let's talk.</span></>} intro="For roles, freelance projects or collaborations, send a note with what you're working on. I reply by email." />
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5" data-reveal>
            <ul className="divide-y divide-border border-y border-border">
              <li><a href={`mailto:${SITE.email}`} className="flex items-center gap-4 py-4 hover:text-signal-ink"><Mail className="h-4 w-4 text-signal-ink" aria-hidden="true" /><span><span className="eyebrow block">Email</span>{SITE.email}</span></a></li>
              {SITE.phones.map((p) => <li key={p.href}><a href={p.href} className="flex items-center gap-4 py-4 hover:text-signal-ink"><Phone className="h-4 w-4 text-signal-ink" aria-hidden="true" /><span><span className="eyebrow block">Phone</span>{p.label}</span></a></li>)}
              <li className="flex items-center gap-4 py-4"><MapPin className="h-4 w-4 text-signal-ink" aria-hidden="true" /><span><span className="eyebrow block">Based in</span>{SITE.location}</span></li>
              <li><a href={SITE.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 py-4 hover:text-signal-ink"><Github className="h-4 w-4 text-signal-ink" aria-hidden="true" /><span><span className="eyebrow block">GitHub</span>EricKirikou<span className="sr-only"> (opens in a new tab)</span></span><ArrowUpRight className="ml-auto h-4 w-4" aria-hidden="true" /></a></li>
              <li><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 py-4 hover:text-signal-ink"><Linkedin className="h-4 w-4 text-signal-ink" aria-hidden="true" /><span><span className="eyebrow block">LinkedIn</span>eric-lartey<span className="sr-only"> (opens in a new tab)</span></span><ArrowUpRight className="ml-auto h-4 w-4" aria-hidden="true" /></a></li>
            </ul>
          </div>

          <div className="lg:col-span-7" data-reveal>
            {!configured ? (
              <p role="status" className="rounded-sm border border-border bg-background p-6">The contact form is not connected yet. Please email <a className="text-signal-ink underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> directly.</p>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5 rounded-sm border border-border bg-background p-6 md:p-8" aria-describedby="form-status">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="eyebrow mb-2 block">Name</label>
                    <input id="name" name="name" autoComplete="name" required className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
                    {errors.name && <p id="name-err" className="mt-1.5 text-sm text-destructive">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="eyebrow mb-2 block">Email</label>
                    <input id="email" name="email" type="email" autoComplete="email" required className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
                    {errors.email && <p id="email-err" className="mt-1.5 text-sm text-destructive">{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="topic" className="eyebrow mb-2 block">What's this about?</label>
                  <select id="topic" name="topic" className={field} defaultValue={topics[0]}>{topics.map((t) => <option key={t}>{t}</option>)}</select>
                </div>
                <div>
                  <label htmlFor="message" className="eyebrow mb-2 block">Message</label>
                  <textarea id="message" name="message" rows={6} required className={field + " resize-y"} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
                  {errors.message && <p id="message-err" className="mt-1.5 text-sm text-destructive">{errors.message}</p>}
                </div>
                <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
                <div className="flex flex-wrap items-center gap-4">
                  <Button type="submit" size="lg" disabled={status === "sending"}>{status === "sending" ? <><Loader2 className="animate-spin" /> Sending…</> : <>Send message <ArrowUpRight /></>}</Button>
                  <p id="form-status" role="status" aria-live="polite" className="text-sm">
                    {status === "sent" && <span className="text-signal-ink">Message sent. Thank you, I'll reply by email.</span>}
                    {status === "error" && <span className="text-destructive">Your message was not sent. {errorMsg} Please email <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> instead.</span>}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
