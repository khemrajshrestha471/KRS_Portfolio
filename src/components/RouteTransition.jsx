import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { stagger, useAnimate, useReducedMotion } from "framer-motion";
import Logo from "./Logo";
import { scrollToTop } from "../hooks/smoothScroll";

const COLUMNS = 5;
const EASE = [0.76, 0, 0.24, 1];
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

/*
 * Drives page changes without AnimatePresence: when the URL's pathname
 * changes, staggered columns cover the screen, the new page is swapped in
 * underneath, then the columns lift away. Every navigation gets a run id
 * and only the latest run may swap/reveal, so rapid clicks, back/forward
 * and StrictMode double-effects can never leave the overlay stuck.
 *
 * `children` is a render function receiving the location to display.
 */
export default function RouteTransition({ labels, children }) {
  const location = useLocation();
  const [display, setDisplay] = useState(location);
  const [label, setLabel] = useState(labels[location.pathname] || "404");
  const [scope, animate] = useAnimate();
  const reduce = useReducedMotion();

  const run = useRef(0);
  const stage = useRef("covered"); // covered | revealing | idle | covering
  const latest = useRef(location);
  const shown = useRef(location);
  latest.current = location;

  const t = (s) => (reduce ? 0 : s);

  const reveal = async (id) => {
    stage.current = "revealing";
    animate(".stairs__label", { opacity: 0, y: -40 }, { duration: t(0.4), ease: EASE, delay: t(0.15) });
    await animate(
      ".stairs__col",
      { top: "-100%" },
      { duration: t(0.6), ease: EASE, delay: reduce ? 0 : stagger(0.05, { startDelay: 0.25 }) }
    );
    if (id === run.current) stage.current = "idle";
  };

  const cover = async () => {
    // Columns parked above the screen jump below it first, then rise.
    // If they're mid-cover or mid-reveal they continue from where they are.
    if (stage.current === "idle") {
      await animate(".stairs__col", { top: "100%" }, { duration: 0 });
      await animate(".stairs__label", { opacity: 0, y: 40 }, { duration: 0 });
    }
    stage.current = "covering";
    animate(".stairs__label", { opacity: 1, y: 0 }, { duration: t(0.4), ease: EASE, delay: t(0.3) });
    await animate(".stairs__col", { top: "0%" }, { duration: t(0.55), ease: EASE, delay: reduce ? 0 : stagger(0.05) });
  };

  // Intro: overlay starts covering the screen, then reveals the first page.
  useLayoutEffect(() => {
    const id = ++run.current;
    reveal(id).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (location.pathname === shown.current.pathname) {
      // Same page, only search/hash changed (e.g. opening a project modal).
      shown.current = location;
      setDisplay(location);
      return;
    }

    const id = ++run.current;
    setLabel(labels[location.pathname] || "404");

    (async () => {
      await cover();
      if (id !== run.current) return; // a newer navigation took over

      const target = latest.current;
      shown.current = target;
      setDisplay(target);
      scrollToTop({ immediate: true });
      await nextFrame();
      if (id !== run.current) return;

      await reveal(id);
    })().catch(() => {
      // An interrupted animation must never strand the overlay.
      if (id === run.current) {
        shown.current = latest.current;
        setDisplay(latest.current);
        reveal(id).catch(() => {});
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  return (
    <>
      <div className="stairs" ref={scope} aria-hidden="true">
        {Array.from({ length: COLUMNS }).map((_, i) => (
          <div key={i} className="stairs__col" />
        ))}
        <div className="stairs__label">
          <span className="stairs__brand">
            <Logo size={64} animated={false} />
            {label}
          </span>
        </div>
      </div>
      {children(display)}
    </>
  );
}
