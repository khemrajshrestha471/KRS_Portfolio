import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Capsule, Chrome, damp, Gold, PALETTE, useGradientTexture } from "../lib";
import { store } from "../store";

/*
 * Credential medal (fits a 1×1 box): gold coin with bevelled rim and studs,
 * brand-gradient enamel centre with a chrome check mark, and a ribbon.
 * Hangs from the ribbon and swings on a spring when the pointer moves.
 * ctrl.current.turn — yaw driven by scroll.
 */
const R = 0.3;

function coinProfile() {
  // Lathe profile (x = radius, y = thickness) for a coin with a raised rim.
  const pts = [
    [0, 0.03],
    [R * 0.78, 0.03],
    [R * 0.8, 0.045],
    [R * 0.94, 0.05],
    [R, 0.03],
    [R, -0.03],
    [R * 0.94, -0.05],
    [R * 0.8, -0.045],
    [R * 0.78, -0.03],
    [0, -0.03],
  ];
  return pts.map(([x, y]) => new THREE.Vector2(x, y));
}

export default function Medal({ theme = "dark", ctrl }) {
  const hang = useRef();
  const coin = useRef();
  const spring = useRef({ x: 0, vx: 0 });
  const pal = PALETTE[theme] || PALETTE.dark;
  const enamel = useGradientTexture([
    [0, pal.accent],
    [1, pal.accent2],
  ]);
  const profile = useMemo(() => coinProfile(), []);
  const studs = useMemo(
    () => Array.from({ length: 36 }, (_, i) => {
      const a = (i / 36) * Math.PI * 2;
      return [Math.cos(a) * R * 0.87, Math.sin(a) * R * 0.87, 0.05];
    }),
    []
  );
  const S = 1 / 64;
  const P = (x, y) => [(x - 32) * S * 0.62, (32 - y) * S * 0.62, 0.075];

  useFrame((state, dt) => {
    // Spring swing toward the pointer, like a medal hanging on a ribbon.
    const s = spring.current;
    const target = store.pointer.x * 0.25;
    s.vx += ((target - s.x) * 30 - s.vx * 4) * dt;
    s.x += s.vx * dt;
    hang.current.rotation.z = -s.x * 0.6;
    const yaw = (ctrl?.current?.turn ?? 0) + Math.sin(state.clock.elapsedTime * 0.7) * 0.25;
    coin.current.rotation.y = damp(coin.current.rotation.y, yaw, 3, dt);
  });

  return (
    <group position={[0, 0.12, 0]}>
      <group ref={hang} position={[0, 0.4, 0]}>
        {/* Ribbon (two crossed bands) */}
        <mesh position={[-0.07, -0.14, -0.02]} rotation={[0, 0, 0.32]}>
          <boxGeometry args={[0.13, 0.32, 0.01]} />
          <meshStandardMaterial color={pal.accent} roughness={0.55} />
        </mesh>
        <mesh position={[0.07, -0.14, -0.01]} rotation={[0, 0, -0.32]}>
          <boxGeometry args={[0.13, 0.32, 0.01]} />
          <meshStandardMaterial color={pal.accent2} roughness={0.55} />
        </mesh>
        {/* Ring */}
        <mesh position={[0, -0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.035, 0.01, 12, 32]} />
          <Gold />
        </mesh>

        <group ref={coin} position={[0, -0.3 - R - 0.03, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <latheGeometry args={[profile, 96]} />
            <Gold />
          </mesh>
          {studs.map((p, i) => (
            <mesh key={i} position={p}>
              <sphereGeometry args={[0.009, 10, 10]} />
              <Gold />
            </mesh>
          ))}
          {/* Enamel centre */}
          <mesh position={[0, 0, 0.035]}>
            <circleGeometry args={[R * 0.72, 64]} />
            <meshPhysicalMaterial map={enamel} clearcoat={1} clearcoatRoughness={0.05} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0, -0.035]} rotation={[0, Math.PI, 0]}>
            <circleGeometry args={[R * 0.72, 64]} />
            <meshPhysicalMaterial map={enamel} clearcoat={1} clearcoatRoughness={0.05} roughness={0.25} />
          </mesh>
          {/* Check mark, front and back */}
          {[1, -1].map((side) => (
            <group key={side} scale={[side, 1, side]}>
              <Capsule from={P(20, 33)} to={P(28, 41)} radius={0.022}>
                <Chrome />
              </Capsule>
              <Capsule from={P(28, 41)} to={P(45, 22)} radius={0.022}>
                <Chrome />
              </Capsule>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}
