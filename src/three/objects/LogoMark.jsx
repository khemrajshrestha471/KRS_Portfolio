import React, { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Image, RoundedBox, useTexture } from "@react-three/drei";
import { Capsule, Chrome, damp, PALETTE, useGradientTexture } from "../lib";
import { store } from "../store";

/*
 * The KRS mark as a physical object, built from the same 64-unit geometry
 * as favicon.svg: enamel gradient tile, chrome "K" strokes, circuit nodes
 * and the terminal cursor. Modelled to fit a 1×1 box.
 * Click → angular impulse that decays (spin with momentum); hover → glow.
 * Optional `photo` is inlaid on the back of the tile, seen as the mark turns.
 */
const S = 1 / 64;
const P = (x, y, z = 0) => [(x - 32) * S, (32 - y) * S, z];

function Photo({ url }) {
  // Sample the full-size photo directly: the default mipmaps blend in a
  // half-size copy, which looks soft at the size the tile is shown.
  const texture = useTexture(url, (t) => {
    t.generateMipmaps = false;
    t.minFilter = THREE.LinearFilter;
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
  });
  return (
    <Image
      texture={texture}
      position={[0, 0, -5 * S - 0.002]}
      rotation={[0, Math.PI, 0]}
      scale={[50 * S, 50 * S]}
      radius={0.12}
      transparent
      toneMapped={false}
    />
  );
}

export default function LogoMark({ theme = "dark", float = true, glow, photo }) {
  const root = useRef();
  const spin = useRef({ v: 0, angle: 0 });
  const hover = useRef(0);
  const cursor = useRef();
  const pal = PALETTE[theme] || PALETTE.dark;
  const tile = useGradientTexture([
    [0, "#8b7bff"],
    [1, "#22d3ee"],
  ]);
  const zK = 5 * S + 2.6 * S;
  const r = 3 * S;

  const nodes = useMemo(() => [P(42, 15, zK), P(42, 49, zK)], [zK]);

  useFrame((state, dt) => {
    const g = root.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    // Momentum spin from clicks, decaying like friction.
    spin.current.angle += spin.current.v * dt;
    spin.current.v = damp(spin.current.v, 0, 1.6, dt);
    // Pointer parallax tilt + scroll inertia.
    const tx = -store.pointer.y * 0.35 + store.velocity * 0.004;
    const ty = store.pointer.x * 0.5 + spin.current.angle;
    g.rotation.x = damp(g.rotation.x, tx, 4, dt);
    g.rotation.y = damp(g.rotation.y, ty + (float ? Math.sin(t * 0.6) * 0.12 : 0), 4, dt);
    g.position.y = float ? Math.sin(t * 1.1) * 0.025 : 0;
    hover.current = damp(hover.current, (glow?.current || 0) > 0 ? 1 : 0, 6, dt);
    if (cursor.current) cursor.current.emissiveIntensity = (Math.sin(t * 5.5) > 0 ? 1.4 : 0.15) + hover.current;
  });

  const onClick = (e) => {
    const target = e.nativeEvent?.target;
    if (target && target.closest && target.closest("a,button,input,textarea,label")) return;
    e.stopPropagation();
    spin.current.v += 14;
  };

  return (
    <group ref={root} onClick={onClick}>
      {/* Enamel tile */}
      <RoundedBox args={[60 * S, 60 * S, 10 * S]} radius={14 * S} smoothness={6} castShadow>
        <meshPhysicalMaterial
          map={tile}
          roughness={0.28}
          metalness={0.15}
          clearcoat={1}
          clearcoatRoughness={0.08}
          iridescence={0.35}
          iridescenceIOR={1.3}
          envMapIntensity={0.9}
        />
      </RoundedBox>

      {/* Photo inlaid in the back of the tile (rounded, slightly inset from the edge) */}
      {photo && (
        <Suspense fallback={null}>
          <Photo url={photo} />
        </Suspense>
      )}

      {/* Chrome K */}
      <Capsule from={P(19, 15, zK)} to={P(19, 49, zK)} radius={r} castShadow>
        <Chrome />
      </Capsule>
      <Capsule from={P(42, 15, zK)} to={P(27, 32, zK)} radius={r} castShadow>
        <Chrome />
      </Capsule>
      <Capsule from={P(27, 32, zK)} to={P(42, 49, zK)} radius={r} castShadow>
        <Chrome />
      </Capsule>

      {/* Circuit nodes */}
      {nodes.map((p, i) => (
        <group key={i} position={p}>
          <mesh castShadow>
            <sphereGeometry args={[4.6 * S, 32, 32]} />
            <Chrome />
          </mesh>
          <mesh position={[0, 0, 3.2 * S]}>
            <sphereGeometry args={[1.9 * S, 24, 24]} />
            <meshStandardMaterial color={pal.accent} emissive={pal.accent} emissiveIntensity={1.6} toneMapped={false} />
          </mesh>
        </group>
      ))}

      {/* Terminal cursor */}
      <RoundedBox args={[8 * S, 4 * S, 4 * S]} radius={1.5 * S} position={P(52, 47.5, zK)}>
        <meshStandardMaterial ref={cursor} color="#ffffff" emissive="#ffffff" emissiveIntensity={1} toneMapped={false} />
      </RoundedBox>
    </group>
  );
}
