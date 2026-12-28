import { clamp, mix, range, smooth } from "./math";

/*
 * Scroll choreography shared by the DOM (captions, chips) and the 3D scenes,
 * so text and objects always agree. Inputs are chapter `pin` progress 0..1.
 */

/*
 * Home · Hero on phones: 0 = logo, 1 = photo. `bottom` is where the tile ends
 * on the unscrolled page; the turn is done while most of it is still on screen.
 */
export const heroTurn = (scrollY, bottom) => smooth(scrollY, bottom * 0.03, bottom * 0.3);

/* Home · Journey: Kathmandu → Karlsruhe, then the countries light up. */
export function journey(pin) {
  const fly = smooth(pin, 0.08, 0.62);
  return {
    lon: mix(85.3, 42, fly),
    lat: mix(27.7, 40, fly),
    arc: smooth(pin, 0.12, 0.62),
    pins: range(pin, 0.62, 0.95),
  };
}

/* Home · Craft: laptop opens, then holds on each project and crossfades. */
export function craft(pin, count) {
  const u = range(pin, 0.16, 0.9) * count;
  const i = Math.min(count - 1, Math.floor(u));
  const f = u - i;
  return {
    open: smooth(pin, 0.02, 0.16) * (1 - smooth(pin, 0.93, 1)),
    index: i,
    screen: i < count - 1 ? i + smooth(f, 0.78, 1) : i,
    turn: mix(-0.55, 0.45, clamp(pin)),
  };
}
