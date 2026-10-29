/* Plain math helpers — no three.js import, so DOM code can use them
   without pulling the 3D bundle into the main chunk. */
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const range = (p, a, b) => clamp((p - a) / (b - a));
export const smooth = (p, a, b) => {
  const t = range(p, a, b);
  return t * t * (3 - 2 * t);
};
export const mix = (a, b, t) => a + (b - a) * t;
