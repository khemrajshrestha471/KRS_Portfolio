/* Plain math helpers — no three.js import, so DOM code can use them
   without pulling the 3D bundle into the main chunk. */
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const range = (p, a, b) => clamp((p - a) / (b - a));
export const smooth = (p, a, b) => {
  const t = range(p, a, b);
  return t * t * (3 - 2 * t);
};
/* Critically damped spring with a speed limit: eases `o.now` to `target` without overshoot. */
export function springTo(o, target, stiffness, maxSpeed, dt) {
  const time = Math.min(dt, 0.25);
  const steps = Math.max(1, Math.ceil(time * 120)); // small steps keep it frame-rate independent
  const h = time / steps;
  for (let i = 0; i < steps; i++) {
    o.v += ((target - o.now) * stiffness * stiffness - 2 * stiffness * o.v) * h;
    o.v = clamp(o.v, -maxSpeed, maxSpeed);
    o.now += o.v * h;
  }
}
export const mix = (a, b, t) => a + (b - a) * t;
