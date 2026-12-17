import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { craft, type Piece } from "@/data/profile";
import { SectionHead } from "@/components/SectionHead";
import { Button } from "@/components/ui/button";

export const Craft = () => {
  const [open, setOpen] = useState<Piece | null>(null);
  return (
    <section id="craft" className="py-24 md:py-32">
      <div className="container">
        <SectionHead
          n="03" label="Craft"
          title={<>Selected visual work, <span className="accent-italic">from brand to print.</span></>}
          intro="Flyers, labels, social posts and banners across food, church, university and retail subjects. It is the same eye I bring to interfaces."
        />
        <ul className="columns-2 gap-4 md:columns-3 md:gap-5">
          {craft.map((p) => (
            <li key={p.title} className="mb-4 break-inside-avoid md:mb-5" data-reveal>
              <button type="button" onClick={() => setOpen(p)} className="group relative block w-full overflow-hidden rounded-sm border border-border text-left" aria-label={`View ${p.title} full size`}>
                <img src={p.thumb} width={p.w} height={p.h} alt={p.alt} loading="lazy" decoding="async" className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]" />
                <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-background/95 p-3 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <span className="block font-display text-lg leading-tight">{p.title}</span>
                  <span className="eyebrow">{p.client}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Dialog.Root open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-background/90 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-4 outline-none">
            {open && (
              <>
                <Dialog.Title className="sr-only">{open.title}</Dialog.Title>
                <Dialog.Description className="sr-only">{open.alt}</Dialog.Description>
                <img src={open.src} alt={open.alt} className="max-h-[80vh] max-w-full rounded-sm border border-border object-contain" />
                <p className="text-center"><span className="font-display text-2xl">{open.title}</span> <span className="eyebrow ml-2">{open.client}</span></p>
              </>
            )}
            <Dialog.Close asChild><Button variant="outline" size="icon" className="absolute right-4 top-4" aria-label="Close image"><X /></Button></Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
};
