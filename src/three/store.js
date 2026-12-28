/*
 * Shared, non-React state between the DOM and the WebGL stage.
 * Written by DOM hooks / listeners, read every frame by the 3D scenes.
 * Nothing here triggers React renders — it's all mutable on purpose.
 */

export const store = {
  pointer: { x: 0, y: 0 }, // -1..1, from window pointer
  velocity: 0, // smoothed scroll velocity (px/frame-ish), from Lenis
  tracked: new Map(), // name -> { el, rect: {...} } for chapters & slots
  events: new Set(), // one-shot events, e.g. "message-sent"
  ui: { skillTab: 0 }, // small bits of page UI state the scenes react to
  // Rotation of the hero tile in half turns (even = logo, odd = photo).
  // `turn` is where the visitor dragged/tapped it to; null = scrolling decides.
  heroFlip: { now: 0, v: 0, turn: null, dragging: false },
  quality: "high", // current render tier: low | mid | high
};

/* ---------- tracked DOM elements (chapters + slots) ---------- */

const EMPTY = Object.freeze({
  present: false,
  cx: 0,
  cy: 0,
  w: 0,
  h: 0,
  top: 0,
  height: 0,
  pin: 0, // 0..1 while a tall (sticky) section is pinned
  travel: 0, // 0..1 from entering at the bottom to leaving at the top
  inView: 0, // 0..1 how much of the element is on screen
});

export function track(name, el) {
  if (el) store.tracked.set(name, { el, rect: { ...EMPTY } });
  else store.tracked.delete(name);
}

export const get = (name) => store.tracked.get(name)?.rect || EMPTY;

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

/* Measure all tracked elements. Called once per frame by the stage. */
export function measure() {
  const vh = window.innerHeight;
  store.tracked.forEach((entry) => {
    const r = entry.el.getBoundingClientRect();
    const o = entry.rect;
    o.present = r.height > 0 || r.width > 0;
    o.cx = r.left + r.width / 2;
    o.cy = r.top + r.height / 2;
    o.w = r.width;
    o.h = r.height;
    o.top = r.top;
    o.height = r.height;
    o.pin = r.height > vh ? clamp01(-r.top / (r.height - vh)) : clamp01((vh - r.top) / (vh + r.height));
    o.travel = clamp01((vh - r.top) / (vh + r.height));
    o.inView = clamp01((Math.min(r.bottom, vh) - Math.max(r.top, 0)) / Math.min(r.height || 1, vh));
  });
}

/* ---------- one-shot events (DOM -> 3D) ---------- */

export const emit = (name) => store.events.add(name);
export const consume = (name) => store.events.delete(name);

/* ---------- pointer ---------- */

if (typeof window !== "undefined") {
  window.addEventListener(
    "pointermove",
    (e) => {
      store.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      store.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    },
    { passive: true }
  );
}
