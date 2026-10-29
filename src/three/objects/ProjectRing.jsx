import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { damp } from "../lib";
import { store } from "../store";

/*
 * Carousel of project screenshots on curved glass panels (fits a 1×1 box).
 * Turns with scroll (ctrl.current.turn) plus a slow idle drift; the panel
 * facing the camera steps forward.
 */
const R = 0.47;
const H = 0.3;

export default function ProjectRing({ images, ctrl }) {
  const root = useRef();
  const spin = useRef();
  const panels = useRef([]);
  const textures = useTexture(images);
  const n = images.length;
  const step = (Math.PI * 2) / n;
  const arc = step * 0.86;

  textures.forEach((t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    // Map the image across the outside of the curved panel, unmirrored.
    t.wrapS = THREE.RepeatWrapping;
    t.repeat.x = -1;
    t.offset.x = 1;
  });

  const geos = useMemo(
    () => textures.map(() => new THREE.CylinderGeometry(R, R, H, 24, 1, true, -arc / 2, arc)),
    [textures, arc]
  );

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const turn = (ctrl?.current?.turn ?? 0) + t * 0.06;
    spin.current.rotation.y = damp(spin.current.rotation.y, -turn, 4, dt);
    root.current.rotation.x = damp(root.current.rotation.x, 0.12 - store.pointer.y * 0.15, 3, dt);
    root.current.rotation.z = damp(root.current.rotation.z, store.pointer.x * 0.08, 3, dt);
    // Panel closest to the front pops out a little.
    panels.current.forEach((p, i) => {
      if (!p) return;
      const a = i * step - spin.current.rotation.y;
      const front = (Math.cos(a) + 1) / 2;
      const s = 1 + Math.pow(front, 8) * 0.12;
      p.scale.set(s, s, s);
    });
  });

  return (
    <group ref={root}>
      <group ref={spin}>
        {textures.map((tex, i) => (
          <group key={i} rotation={[0, i * step, 0]} ref={(el) => (panels.current[i] = el)}>
            <mesh geometry={geos[i]}>
              <meshStandardMaterial map={tex} side={THREE.DoubleSide} roughness={0.35} metalness={0.1} emissiveMap={tex} emissive="#ffffff" emissiveIntensity={0.35} />
            </mesh>
          </group>
        ))}
      </group>
      {/* Reflective floor disc */}
      <mesh position={[0, -H / 2 - 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[R * 1.15, 64]} />
        <meshStandardMaterial color="#0c0d14" metalness={1} roughness={0.25} transparent opacity={0.55} />
      </mesh>
    </group>
  );
}
