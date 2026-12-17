import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Index from "@/pages/Index";
import ProjectPage from "@/pages/ProjectPage";
import Resume from "@/pages/Resume";
import NotFound from "@/pages/NotFound";
import { useReveal } from "@/hooks/useReveal";

/** Scrolls to a #hash on navigation, otherwise to the top; also wires scroll reveals. */
const RouteEffects = () => {
  const { pathname, hash } = useLocation();
  useReveal();
  useEffect(() => {
    if (hash) {
      // Run twice: the second pass catches links clicked inside the mobile menu, whose scroll lock is still releasing.
      const go = () => document.getElementById(hash.slice(1))?.scrollIntoView();
      const timers = [setTimeout(go, 30), setTimeout(go, 450)];
      return () => timers.forEach(clearTimeout);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="el-theme">
    <BrowserRouter>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </ThemeProvider>
);
export default App;
