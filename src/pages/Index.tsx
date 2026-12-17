import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { Ventures } from "@/components/Ventures";
import { Craft } from "@/components/Craft";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { usePageMeta } from "@/hooks/usePageMeta";
import { SITE } from "@/data/site";

const Index = () => {
  usePageMeta(`${SITE.name} — ${SITE.role}`, "Full-stack developer in Kumasi, Ghana building web and mobile products with React, TypeScript and Node.js, with a background in UI/UX and brand design.");
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Work />
        <Ventures />
        <Craft />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
};
export default Index;
