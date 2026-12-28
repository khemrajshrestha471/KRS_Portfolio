import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { get } from "./store";

/* ---------------- math ---------------- */

export { clamp, range, smooth, mix } from "./math";
export const damp = THREE.MathUtils.damp;

/* lat/lon (degrees) -> point on a unit sphere; lon 0 faces +z (the camera) */
export function latLon(lat, lon, r = 1) {
  const la = THREE.MathUtils.degToRad(lat);
  const lo = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(r * Math.cos(la) * Math.sin(lo), r * Math.sin(la), r * Math.cos(la) * Math.cos(lo));
}

/* ---------------- DOM slot -> world ---------------- */

/*
 * Converts a tracked DOM element's screen rect into world units on the z=0
 * plane. `s` is the slot's smaller side, so objects modelled to fit a
 * 1×1 box fill the slot when scaled by it. Objects that are wider than tall
 * can pass their `aspect` (width / height) to make full use of a flat slot.
 */
export function slotToWorld(rect, viewport, size, aspect = 1) {
  const kx = viewport.width / size.width;
  const ky = viewport.height / size.height;
  return {
    x: (rect.cx - size.width / 2) * kx,
    y: -(rect.cy - size.height / 2) * ky,
    s: Math.min(rect.w * kx, rect.h * ky * aspect),
  };
}

/* Pick which slot an object should live in: the last one whose top has scrolled past 55% of the screen. */
function activeSlot(names) {
  const vh = window.innerHeight;
  let pick = null;
  for (const n of names) {
    const r = get(n);
    if (!r.present) continue;
    if (!pick || r.top < vh * 0.55) pick = r;
  }
  return pick;
}

/*
 * Group that sits exactly on a DOM slot (so it scrolls with the page, without
 * trailing behind) and glides across only when it changes to another slot.
 * `fill` = fraction of the slot the 1×1 object should occupy.
 * `presence` (0..1, ref) lets scenes fade an object in/out by scale.
 */
export function Anchored({ slot, fill = 0.9, aspect = 1, lambda = 7, presence, children, ...props }) {
  const ref = useRef();
  const { viewport, size } = useThree();
  const names = useMemo(() => (Array.isArray(slot) ? slot : [slot]), [slot]);
  const current = useRef(null); // slot we're attached to
  const offset = useRef({ x: 0, y: 0 }); // remaining glide from the previous slot

  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    const r = activeSlot(names);
    const vp = viewport.getCurrentViewport(undefined, [0, 0, 0]);
    let tx = g.position.x;
    let ty = g.position.y;
    let ts = 0;
    if (r) {
      const w = slotToWorld(r, vp, size, aspect);
      tx = w.x;
      ty = w.y;
      ts = w.s * fill * (presence ? presence.current : 1);
    }
    const o = offset.current;
    if (r && r !== current.current) {
      // Don't fly in from the origin on first frame — start in place.
      o.x = current.current ? g.position.x - tx : 0;
      o.y = current.current ? g.position.y - ty : 0;
      current.current = r;
    }
    o.x = damp(o.x, 0, lambda, dt);
    o.y = damp(o.y, 0, lambda, dt);
    g.position.set(tx + o.x, ty + o.y, 0);
    const s = damp(g.scale.x, ts, lambda * 0.8, dt);
    g.scale.setScalar(s);
    // Skip drawing when invisible or off screen (`s` = generous margin for its size).
    g.visible = s > 0.002 && Math.abs(g.position.y) < vp.height / 2 + s;
  });

  return (
    <group ref={ref} scale={0} {...props}>
      {children}
    </group>
  );
}

/* ---------------- geometry helpers ---------------- */

const UP = new THREE.Vector3(0, 1, 0);

/* Rounded stroke between two points (like an SVG line with round caps). */
export function Capsule({ from, to, radius, children, ...props }) {
  const { position, quaternion, length } = useMemo(() => {
    const a = new THREE.Vector3(...from);
    const b = new THREE.Vector3(...to);
    const dir = b.clone().sub(a);
    return {
      length: dir.length(),
      position: a.clone().add(b).multiplyScalar(0.5),
      quaternion: new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize()),
    };
  }, [from, to]);
  return (
    <mesh position={position} quaternion={quaternion} {...props}>
      <capsuleGeometry args={[radius, length, 8, 24]} />
      {children}
    </mesh>
  );
}

/* Vertical gradient as a texture (used for the logo tile and glows). */
export function useGradientTexture(stops, size = 256) {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 4;
    c.height = size;
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, 0, size);
    stops.forEach(([o, col]) => g.addColorStop(o, col));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 4, size);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(stops), size]);
}

/* ---------------- materials ---------------- */

export const PALETTE = {
  dark: { accent: "#8b7bff", accent2: "#22d3ee", accent3: "#f472b6", ink: "#eceef6", dots: "#aeb5ff", base: "#0d0f17" },
  light: { accent: "#5b3df5", accent2: "#0891b2", accent3: "#db2777", ink: "#0e1124", dots: "#4f46e5", base: "#e9ebf3" },
};

export function Chrome(props) {
  return <meshStandardMaterial color="#f2f3f7" metalness={1} roughness={0.1} envMapIntensity={1.25} {...props} />;
}

export function Aluminium(props) {
  return <meshStandardMaterial color="#9a9fa8" metalness={1} roughness={0.42} envMapIntensity={0.9} {...props} />;
}

export function Gold(props) {
  return <meshStandardMaterial color="#f1b545" metalness={1} roughness={0.24} envMapIntensity={1.05} {...props} />;
}

/* Real refractive glass on mid/high tiers; a cheap translucent stand-in on low. */
export function SmartGlass({ tier, color = "#ffffff", ...props }) {
  if (tier === "low") {
    return <meshPhysicalMaterial color={color} roughness={0.1} clearcoat={1} iridescence={0.4} transparent opacity={0.55} {...props} />;
  }
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={0.08}
      metalness={0}
      transmission={0.92}
      thickness={0.4}
      ior={1.4}
      clearcoat={1}
      transparent
      {...props}
    />
  );
}

/* ---------------- studio lighting ---------------- */

/*
 * Image-based lighting built from glowing panels (no HDR download):
 * a big overhead softbox, two coloured side strips and a front ring that
 * gives chrome and glass their crisp highlights.
 */
export function Studio({ theme }) {
  const p = PALETTE[theme] || PALETTE.dark;
  return (
    <>
      <ambientLight intensity={theme === "light" ? 0.6 : 0.25} />
      <directionalLight position={[4, 7, 6]} intensity={theme === "light" ? 1.4 : 1.8} />
      <directionalLight position={[-6, -2, -4]} intensity={0.5} color={p.accent2} />
      <Environment resolution={256} frames={1}>
        <color attach="background" args={[theme === "light" ? "#dfe3ee" : "#05060a"]} />
        <Lightformer form="rect" intensity={4} position={[0, 6, -4]} rotation-x={Math.PI / 2} scale={[14, 6, 1]} />
        <Lightformer form="rect" intensity={3} position={[-7, 1, 1]} rotation-y={Math.PI / 2} scale={[10, 3, 1]} color={p.accent} />
        <Lightformer form="rect" intensity={3} position={[7, -1, 1]} rotation-y={-Math.PI / 2} scale={[10, 3, 1]} color={p.accent2} />
        <Lightformer form="ring" intensity={2.5} position={[0, 1, 9]} scale={5} />
        <Lightformer form="rect" intensity={1.5} position={[0, -6, 2]} rotation-x={-Math.PI / 2} scale={[10, 4, 1]} color={p.accent3} />
      </Environment>
    </>
  );
}
