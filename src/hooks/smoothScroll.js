import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { store } from "../three/store";

/*
 * Site-wide smooth (momentum) scrolling via Lenis. Lenis drives the native
 * window scroll, so framer-motion's useScroll and all sticky layouts keep working.
 */
let lenis = null;
let locks = 0;
let lastTick = -1;

/*
 * Advance the scroll once per frame. Called by our own loop and, first thing in
 * its frame, by the 3D stage — whichever runs first — so the page and the
 * objects drawn on top of it always use the same scroll position.
 */
export function tickScroll() {
  const now = document.timeline?.currentTime ?? performance.now();
  if (!lenis || now === lastTick) return;
  lastTick = now;
  lenis.raf(now);
}

export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    lenis = new Lenis({ lerp: 0.125, smoothWheel: true, wheelMultiplier: 1 });
    lenis.on("scroll", (l) => {
      store.velocity = l.velocity;
    });
    let id;
    const raf = () => {
      tickScroll();
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    if (locks > 0) lenis.stop();
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      lenis = null;
    };
  }, []);
}

export function scrollToTop({ immediate = false } = {}) {
  if (lenis) lenis.scrollTo(0, { immediate, force: true });
  else window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
}

/* Reference-counted scroll lock for modals and the mobile menu. */
export function lockScroll() {
  locks += 1;
  document.body.style.overflow = "hidden";
  lenis?.stop();
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks === 0) {
    document.body.style.overflow = "";
    lenis?.start();
  }
}
