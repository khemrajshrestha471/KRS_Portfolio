import React, { useLayoutEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, RoundedBox, useTexture } from "@react-three/drei";
import { Aluminium, clamp, damp, PALETTE } from "../lib";
import { get, store } from "../store";

/*
 * Procedural laptop. Built ~3.4 units wide, then scaled to fit a 1×1 box.
 * ctrl (ref, written by the scene each frame):
 *   open   0..1  lid angle (closed → ~110°)
 *   screen float index into `screens` — crossfades between project shots
 *   turn   extra yaw in radians (camera-orbit feel)
 */
const W = 3.4;
const D = 2.3;
const T = 0.12;
const KEY_ROWS = 5;
const KEY_COLS = 13;

function Keyboard() {
  const count = KEY_ROWS * KEY_COLS;
  // Lay out the key grid once the instanced mesh mounts.
  const setup = (mesh) => {
    if (!mesh) return;
    const m = new THREE.Matrix4();
    let i = 0;
    const kw = 0.19;
    const gap = 0.03;
    const totalW = KEY_COLS * kw + (KEY_COLS - 1) * gap;
    for (let r = 0; r < KEY_ROWS; r++) {
      for (let c = 0; c < KEY_COLS; c++) {
        const x = -totalW / 2 + kw / 2 + c * (kw + gap);
        const z = -0.78 + r * (kw + gap);
        m.makeTranslation(x, T / 2 + 0.006, z);
        mesh.setMatrixAt(i++, m);
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
  return (
    <instancedMesh ref={setup} args={[null, null, count]} castShadow>
      <boxGeometry args={[0.19, 0.018, 0.19]} />
      <meshStandardMaterial color="#1c1e24" roughness={0.6} metalness={0.2} />
    </instancedMesh>
  );
}

function Screen({ screens, ctrl }) {
  const textures = useTexture(screens);
  const mats = useRef([]);
  const gl = useThree((s) => s.gl);
  textures.forEach((t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
  });
  // Upload the screenshots up front, not in the middle of a scroll.
  useLayoutEffect(() => {
    textures.forEach((t) => gl.initTexture(t));
  }, [textures, gl]);
  useFrame(() => {
    const idx = ctrl.current.screen ?? 0;
    mats.current.forEach((m, i) => {
      if (m) m.opacity = clamp(1 - Math.abs(idx - i));
    });
  });
  return textures.map((tex, i) => (
    <mesh key={i} position={[0, 0, 0.032 + i * 0.0005]}>
      <planeGeometry args={[W - 0.28, D - 0.3]} />
      <meshBasicMaterial ref={(m) => (mats.current[i] = m)} map={tex} transparent toneMapped={false} />
    </mesh>
  ));
}

/* The soft shadow re-renders the scene every frame, so only run it while the laptop is on screen. */
function Shadow({ theme }) {
  const [active, setActive] = useState(false);
  useFrame(() => {
    const on = get("home-laptop").inView > 0;
    if (on !== active) setActive(on);
  });
  return (
    <ContactShadows
      position={[0, -0.9, 0]}
      scale={7}
      blur={2.6}
      opacity={theme === "light" ? 0.35 : 0.6}
      far={3}
      frames={active ? Infinity : 0}
      resolution={256}
    />
  );
}

export default function Laptop({ theme = "dark", screens, ctrl }) {
  const body = useRef();
  const lid = useRef();
  const pal = PALETTE[theme] || PALETTE.dark;

  useFrame((state, dt) => {
    const c = ctrl.current;
    // Lid: closed = +90° (lying on the keyboard), open ≈ -20° past vertical.
    const angle = THREE.MathUtils.lerp(Math.PI / 2, -0.33, clamp(c.open ?? 0));
    lid.current.rotation.x = damp(lid.current.rotation.x, angle, 6, dt);
    const t = state.clock.elapsedTime;
    body.current.rotation.y = damp(body.current.rotation.y, (c.turn ?? 0) + store.pointer.x * 0.25, 3, dt);
    body.current.rotation.x = damp(body.current.rotation.x, 0.42 - store.pointer.y * 0.1, 3, dt);
    body.current.position.y = Math.sin(t * 0.9) * 0.03;
  });

  return (
    <group scale={1 / W}>
      <group ref={body}>
        {/* Base */}
        <RoundedBox args={[W, T, D]} radius={0.05} smoothness={4} castShadow receiveShadow>
          <Aluminium />
        </RoundedBox>
        <Keyboard />
        {/* Trackpad */}
        <RoundedBox args={[1.25, 0.01, 0.62]} radius={0.004} position={[0, T / 2, 0.72]}>
          <meshStandardMaterial color="#aeb3bc" metalness={0.9} roughness={0.18} />
        </RoundedBox>

        {/* Lid, hinged at the back edge */}
        <group ref={lid} position={[0, T / 2, -D / 2 + 0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <group position={[0, D / 2, 0]}>
            <RoundedBox args={[W, D, 0.06]} radius={0.05} smoothness={4} castShadow>
              <Aluminium />
            </RoundedBox>
            {/* Bezel + glass */}
            <mesh position={[0, 0, 0.031]}>
              <planeGeometry args={[W - 0.08, D - 0.08]} />
              <meshPhysicalMaterial color="#05060a" roughness={0.05} clearcoat={1} metalness={0} />
            </mesh>
            <React.Suspense fallback={null}>
              <Screen screens={screens} ctrl={ctrl} />
            </React.Suspense>
            {/* Glowing mark on the back of the lid */}
            <mesh position={[0, 0, -0.032]} rotation={[0, Math.PI, 0]}>
              <circleGeometry args={[0.16, 48]} />
              <meshStandardMaterial color={pal.accent} emissive={pal.accent} emissiveIntensity={1.2} toneMapped={false} />
            </mesh>
          </group>
        </group>
      </group>
      <Shadow theme={theme} />
    </group>
  );
}
