import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";

import Navbar from "./components/Navbar";
import Cursor from "./components/Cursor";
import RouteTransition from "./components/RouteTransition";
import { Background, ScrollProgress } from "./components/Chrome";
import { ThemeProvider } from "./hooks/useTheme";

import Home from "./pages/Home";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const PAGES = {
  "/": { label: "Home", title: "Khem Raj Shrestha — Software Engineer · M.Sc. CS @ KIT" },
  "/about": { label: "About", title: "About — Khem Raj Shrestha" },
  "/experience": { label: "Experience", title: "Experience — Khem Raj Shrestha" },
  "/projects": { label: "Projects", title: "Projects — Khem Raj Shrestha" },
  "/contact": { label: "Contact", title: "Contact — Khem Raj Shrestha" },
};

const LABELS = Object.fromEntries(Object.entries(PAGES).map(([path, p]) => [path, p.label]));

export default function App() {
  const location = useLocation();

  React.useEffect(() => {
    document.title = PAGES[location.pathname]?.title || "Page not found — Khem Raj Shrestha";
  }, [location.pathname]);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Background />
        <ScrollProgress />
        <Navbar />
        <RouteTransition labels={LABELS}>
          {(display) => (
            <Routes location={display} key={display.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          )}
        </RouteTransition>
        <Cursor />
      </MotionConfig>
    </ThemeProvider>
  );
}
