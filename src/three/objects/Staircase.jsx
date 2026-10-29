import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { damp, PALETTE, SmartGlass } from "../lib";
import { store } from "../store";

/*
 * Career staircase (fits a 1×1 box): one glass step per role, oldest at the
 * bottom. The step for the role being read lights up and lifts; the top
 * step (current role) has a pulsing core.
 * ctrl.current: { active: index from the bottom (float), turn }
 */
export default function Staircase({ theme = "dark", steps = 4, ctrl, tier }) {
  const root = useRef();
  const refs = useRef([]);
  const pal = PALETTE[theme] || PALETTE.dark;
  const colors = [pal.accent3, pal.accent2, pal.accent, "#ffffff"];

  useFrame((state, dt) => {
    const c = ctrl?.current || {};
    const t = state.clock.elapsedTime;
    const g = root.current;
    g.rotation.y = damp(g.rotation.y, -0.6 + (c.turn ?? 0) + store.pointer.x * 0.35, 3, dt);
    g.rotation.x = damp(g.rotation.x, 0.32 - store.pointer.y * 0.12, 3, dt);
    refs.current.forEach((r, i) => {
      if (!r) return;
      const on = 1 - Math.min(1, Math.abs((c.active ?? steps - 1) - i));
      r.group.position.y = damp(r.group.position.y, r.baseY + on * 0.1, 6, dt);
      r.group.scale.setScalar(damp(r.group.scale.x, 0.9 + on * 0.18, 6, dt));
      r.edge.emissiveIntensity = damp(r.edge.emissiveIntensity, 0.08 + on * 3 + (i === steps - 1 ? Math.sin(t * 3) * 0.3 : 0), 6, dt);
    });
  });

  return (
    <group ref={root}>
      {Array.from({ length: steps }, (_, i) => {
        const baseY = -0.36 + i * 0.22;
        const x = -0.3 + i * 0.2;
        return (
          <group
            key={i}
            ref={(el) => {
              if (el) refs.current[i] = { ...(refs.current[i] || {}), group: el, baseY };
            }}
            position={[x, baseY, 0]}
          >
            <RoundedBox args={[0.42, 0.1, 0.42]} radius={0.025} smoothness={4} castShadow>
              <SmartGlass tier={tier} color={theme === "light" ? "#ffffff" : "#c9ccff"} />
            </RoundedBox>
            {/* Glowing core strip */}
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.3, 0.018, 0.3]} />
              <meshStandardMaterial
                ref={(m) => {
                  if (m) refs.current[i] = { ...(refs.current[i] || {}), edge: m };
                }}
                color={colors[i % colors.length]}
                emissive={colors[i % colors.length]}
                emissiveIntensity={0.3}
                toneMapped={false}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
