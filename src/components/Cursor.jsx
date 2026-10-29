import React, { useEffect, useRef } from "react";

/*
 * Game-style pointer.
 * - Arrow follows the mouse exactly (no lag), tilts with horizontal speed and
 *   squashes on press.
 * - Hovering a link/button "target-locks" it: four corner brackets snap around
 *   the element (and stay locked while it scrolls). Large hover areas get a
 *   small spinning reticle at the pointer instead.
 * - data-cursor="…" labels show as a little HUD tag.
 * - Click → shockwave + sparks. Short dot trail behind the arrow.
 * Runs on one rAF loop writing styles directly — no React renders per move.
 * Fine pointers only; text fields get the native caret back.
 */

const INTERACTIVE = "a, button, [role='tab'], [data-cursor], label, summary, select";
const TEXT = "input:not([type='checkbox']):not([type='radio']):not([type='submit']), textarea, [contenteditable='true']";
const LOCK_MAX_W = 460;
const LOCK_MAX_H = 200;
const PAD = 7;
const TRAIL = 5;

export default function Cursor() {
  const root = useRef(null);
  const arrow = useRef(null);
  const reticle = useRef(null);
  const tag = useRef(null);
  const trail = useRef([]);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.classList.add("has-cursor");

    const s = {
      x: -100,
      y: -100,
      px: -100,
      tilt: 0,
      press: 0,
      pressed: false,
      visible: false,
      text: false,
      target: null,
      label: "",
      box: { x: -100, y: -100, w: 0, h: 0, o: 0 },
      dots: Array.from({ length: TRAIL }, () => ({ x: -100, y: -100 })),
    };

    const onMove = (e) => {
      s.x = e.clientX;
      s.y = e.clientY;
      if (!s.visible) {
        s.visible = true;
        s.dots.forEach((d) => Object.assign(d, { x: s.x, y: s.y }));
        s.box.x = s.x;
        s.box.y = s.y;
      }
    };
    const onOver = (e) => {
      const el = e.target instanceof Element ? e.target : null;
      s.text = Boolean(el && el.closest(TEXT));
      const t = el && !s.text ? el.closest(INTERACTIVE) : null;
      s.target = t;
      s.label = t?.getAttribute("data-cursor") || "";
      if (tag.current) {
        tag.current.textContent = s.label;
        tag.current.dataset.on = s.label ? "1" : "0";
      }
    };
    const onLeave = (e) => {
      if (!e.relatedTarget) s.visible = false;
    };
    const onDown = (e) => {
      s.pressed = true;
      if (!reduce && !s.text) burst(e.clientX, e.clientY);
    };
    const onUp = () => {
      s.pressed = false;
    };

    // Click effect: a shockwave ring + sparks, built with WAAPI and removed when done.
    const burst = (x, y) => {
      const host = root.current;
      if (!host) return;
      const ring = document.createElement("span");
      ring.className = "gc-wave";
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
      host.appendChild(ring);
      ring
        .animate(
          [
            { transform: "translate(-50%,-50%) scale(0.2)", opacity: 0.9 },
            { transform: "translate(-50%,-50%) scale(1.6)", opacity: 0 },
          ],
          { duration: 520, easing: "cubic-bezier(0.22,1,0.36,1)" }
        )
        .finished.then(() => ring.remove(), () => ring.remove());
      const n = 8;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.4;
        const dist = 22 + Math.random() * 18;
        const spark = document.createElement("span");
        spark.className = "gc-spark";
        spark.style.left = `${x}px`;
        spark.style.top = `${y}px`;
        host.appendChild(spark);
        spark
          .animate(
            [
              { transform: `translate(-50%,-50%) rotate(${a}rad) translateX(0) scaleX(1)`, opacity: 1 },
              { transform: `translate(-50%,-50%) rotate(${a}rad) translateX(${dist}px) scaleX(0.2)`, opacity: 0 },
            ],
            { duration: 420 + Math.random() * 160, easing: "cubic-bezier(0.22,1,0.36,1)" }
          )
          .finished.then(() => spark.remove(), () => spark.remove());
      }
    };

    let raf;
    const lerp = (a, b, k) => a + (b - a) * k;
    const loop = () => {
      // Arrow: exact position, tilt from horizontal speed, press squash.
      const vx = s.x - s.px;
      s.px = s.x;
      s.tilt = reduce ? 0 : lerp(s.tilt, Math.max(-14, Math.min(14, vx * 0.9)), 0.18);
      s.press = lerp(s.press, s.pressed ? 1 : 0, 0.35);
      const hovering = Boolean(s.target);
      const scale = (hovering ? 0.86 : 1) * (1 - s.press * 0.18);
      const aim = hovering ? -12 : 0;
      if (arrow.current) {
        arrow.current.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) rotate(${s.tilt + aim}deg) scale(${scale})`;
        arrow.current.style.opacity = s.visible && !s.text ? 1 : 0;
        arrow.current.dataset.hover = hovering ? "1" : "0";
      }

      // Reticle: lock onto small targets, small spinning sight for big ones, hidden otherwise.
      let tx = s.x;
      let ty = s.y;
      let tw = 0;
      let th = 0;
      let to = 0;
      let locked = false;
      if (s.target && s.visible) {
        const r = s.target.getBoundingClientRect();
        if (r.width <= LOCK_MAX_W && r.height <= LOCK_MAX_H && r.width > 0) {
          tx = r.left - PAD;
          ty = r.top - PAD;
          tw = r.width + PAD * 2;
          th = r.height + PAD * 2;
          locked = true;
        } else {
          tw = th = 34;
          tx = s.x - 17;
          ty = s.y - 17;
        }
        to = 1;
      } else {
        tw = th = 10;
        tx = s.x - 5;
        ty = s.y - 5;
      }
      const k = reduce ? 1 : 0.28;
      const b = s.box;
      b.x = lerp(b.x, tx, k);
      b.y = lerp(b.y, ty, k);
      b.w = lerp(b.w, tw, k);
      b.h = lerp(b.h, th, k);
      b.o = lerp(b.o, to, 0.25);
      if (reticle.current) {
        const el = reticle.current;
        el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;
        el.style.width = `${b.w}px`;
        el.style.height = `${b.h}px`;
        el.style.opacity = s.visible && !s.text ? b.o : 0;
        el.dataset.mode = locked ? "lock" : "sight";
        el.dataset.press = s.pressed ? "1" : "0";
      }

      // Trail: each dot eases toward the one ahead of it.
      if (!reduce) {
        let lead = { x: s.x, y: s.y };
        s.dots.forEach((d, i) => {
          d.x = lerp(d.x, lead.x, 0.42);
          d.y = lerp(d.y, lead.y, 0.42);
          const node = trail.current[i];
          if (node) {
            node.style.transform = `translate3d(${d.x}px, ${d.y}px, 0)`;
            node.style.opacity = s.visible && !s.text && !hovering ? (1 - i / TRAIL) * 0.55 : 0;
          }
          lead = d;
        });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove("has-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <div ref={root} className="gc" aria-hidden="true">
      {Array.from({ length: TRAIL }, (_, i) => (
        <span key={i} ref={(el) => (trail.current[i] = el)} className="gc-trail" />
      ))}
      <div ref={reticle} className="gc-reticle" data-mode="sight">
        <span className="gc-corners">
          <i className="gc-c gc-c--tl" />
          <i className="gc-c gc-c--tr" />
          <i className="gc-c gc-c--bl" />
          <i className="gc-c gc-c--br" />
        </span>
        <span ref={tag} className="gc-tag mono" data-on="0" />
      </div>
      <div ref={arrow} className="gc-arrow">
        <svg width="26" height="30" viewBox="0 0 26 30">
          <defs>
            <linearGradient id="gc-fill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="var(--accent)" />
              <stop offset="1" stopColor="var(--accent-2)" />
            </linearGradient>
          </defs>
          {/* Arrowhead with a notched tail, tip at (2,2) = the hotspot */}
          <path d="M2 2 L23 13.5 L13.6 15.8 L18.6 26 L14.6 27.9 L9.6 17.6 L2.8 24 Z" className="gc-arrow__body" />
          <path d="M5 6.5 L17.5 13.4 L11.6 14.8 Z" className="gc-arrow__shine" />
        </svg>
      </div>
    </div>
  );
}
