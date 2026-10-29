import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Aluminium, Chrome, damp, PALETTE, SmartGlass } from "../lib";
import { store } from "../store";

/*
 * Skills orbit (fits a 1×1 box): a glass core with "chips" circling it on
 * three tilted rings. Scrolling spins the rings faster; the ring for the
 * selected skill category (store.ui.skillTab) glows.
 */
const RINGS = [
  { r: 0.3, tilt: [0.5, 0, 0.2], count: 8, speed: 0.5 },
  { r: 0.4, tilt: [-0.35, 0, -0.5], count: 11, speed: -0.35 },
  { r: 0.48, tilt: [1.2, 0, 0.1], count: 14, speed: 0.25 },
];

function Ring({ conf, index, theme }) {
  const g = useRef();
  const line = useRef();
  const pal = PALETTE[theme] || PALETTE.dark;
  const color = [pal.accent, pal.accent2, pal.accent3][index];
  const chips = useMemo(
    () => Array.from({ length: conf.count }, (_, i) => (i / conf.count) * Math.PI * 2),
    [conf.count]
  );
  const circle = useMemo(() => {
    const pts = new THREE.EllipseCurve(0, 0, conf.r, conf.r).getPoints(96).map((p) => new THREE.Vector3(p.x, 0, p.y));
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [conf.r]);

  useFrame((_, dt) => {
    g.current.rotation.y += (conf.speed + store.velocity * 0.01 * Math.sign(conf.speed)) * dt;
    const active = (store.ui?.skillTab ?? 0) % RINGS.length === index;
    line.current.material.opacity = damp(line.current.material.opacity, active ? 0.9 : 0.25, 5, dt);
  });

  return (
    <group rotation={conf.tilt}>
      <lineLoop ref={line} geometry={circle}>
        <lineBasicMaterial color={color} transparent opacity={0.3} toneMapped={false} />
      </lineLoop>
      <group ref={g}>
        {chips.map((a, i) => (
          <mesh key={i} position={[Math.cos(a) * conf.r, 0, Math.sin(a) * conf.r]} rotation={[0, -a, 0]}>
            <boxGeometry args={[0.05, 0.016, 0.05]} />
            {i % 3 === 0 ? (
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} toneMapped={false} />
            ) : i % 2 ? (
              <Chrome />
            ) : (
              <Aluminium color="#30333c" />
            )}
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function TechOrbit({ theme = "dark", tier }) {
  const root = useRef();
  const pal = PALETTE[theme] || PALETTE.dark;
  useFrame((state, dt) => {
    root.current.rotation.x = damp(root.current.rotation.x, -store.pointer.y * 0.35, 3, dt);
    root.current.rotation.z = damp(root.current.rotation.z, store.pointer.x * 0.25, 3, dt);
  });
  return (
    <group ref={root}>
      <mesh>
        <icosahedronGeometry args={[0.16, 4]} />
        <SmartGlass tier={tier} color={pal.accent} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.07, 2]} />
        <meshStandardMaterial color={pal.accent2} emissive={pal.accent2} emissiveIntensity={2} toneMapped={false} />
      </mesh>
      {RINGS.map((r, i) => (
        <Ring key={i} conf={r} index={i} theme={theme} />
      ))}
    </group>
  );
}
