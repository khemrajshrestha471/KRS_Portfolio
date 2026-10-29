import React, { Suspense, lazy } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";

import Navbar from "./components/Navbar";
import Cursor from "./components/Cursor";
import RouteTransition from "./components/RouteTransition";
import { Background, ScrollProgress } from "./components/Chrome";
import { ThemeProvider } from "./hooks/useTheme";
import { LanguageProvider, useLang } from "./i18n/LanguageContext";
import { navLinks } from "./data/profile";
import { StageProvider, useStage } from "./three/StageContext";
import { useSmoothScroll } from "./hooks/smoothScroll";


import Home from "./pages/Home";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// The WebGL stage (three.js + friends) is its own chunk, fetched only when 3D is on.
const Stage = lazy(() => import("./three/Stage"));

function Shell() {
  const location = useLocation();
  const { t, lang } = useLang();
  const { enabled: has3D } = useStage();
  useSmoothScroll();

  const labels = Object.fromEntries(navLinks.map((l) => [l.to, t(`nav.${l.key}`)]));
  const known = navLinks.some((l) => l.to === location.pathname);

  React.useEffect(() => {
    document.title = known ? t(`title.${location.pathname}`) : t("title.404");
    document.querySelector('meta[name="description"]')?.setAttribute("content", t("meta.description"));
  }, [location.pathname, known, lang, t]);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        {t("skip")}
      </a>
      <Background />
      <ScrollProgress />
      <Navbar />
      <RouteTransition labels={labels}>
        {(display) => (
          <>
            {has3D && (
              <Suspense fallback={null}>
                <Stage path={display.pathname} />
              </Suspense>
            )}
          <Routes location={display} key={display.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </>
        )}
      </RouteTransition>
      <Cursor />
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <StageProvider>
          <Shell />
        </StageProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
