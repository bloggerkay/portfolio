import { Link } from "react-router-dom";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/usePageMeta";

const NotFound = () => {
  usePageMeta("Page not found — Eric Lartey", "This page does not exist.");
  return (
    <>
      <SiteHeader />
      <main id="main" className="container flex min-h-screen flex-col items-start justify-center gap-6 pt-20">
        <p className="eyebrow">404</p>
        <h1 className="display-xl">This page <span className="accent-italic">doesn't exist.</span></h1>
        <Button asChild size="lg"><Link to="/">Back to the portfolio</Link></Button>
      </main>
    </>
  );
};
export default NotFound;
