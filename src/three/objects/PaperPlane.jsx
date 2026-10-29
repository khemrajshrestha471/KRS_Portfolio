import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Trail } from "@react-three/drei";
import { damp, PALETTE } from "../lib";
import { consume, store } from "../store";

/*
 * Paper plane (fits a 1×1 box). Hovers and banks toward the pointer, loops
 * as the page scrolls (ctrl.current.loop), and takes off when the
 * "message-sent" event fires, gliding back in a few seconds later.
 */
function planeGeometry() {
  const nose = [0, 0, 0.5];
  const tailL = [-0.36, 0.02, -0.38];
  const tailR = [0.36, 0.02, -0.38];
  const tailC = [0, 0, -0.38];
  const keel = [0, -0.13, -0.38];
  const tris = [nose, tailC, tailL, nose, tailR, tailC, nose, keel, tailC, nose, tailC, keel];
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(tris.flat(), 3));
  g.computeVertexNormals();
  return g;
}

export default function PaperPlane({ theme = "dark", ctrl }) {
  const root = useRef();
  const plane = useRef();
  const flight = useRef({ t: -1 });
  const geo = useMemo(() => planeGeometry(), []);
  const pal = PALETTE[theme] || PALETTE.dark;

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (consume("message-sent")) flight.current.t = 0;
    const f = flight.current;
    const p = plane.current;

    if (f.t >= 0) {
      // Take-off: climb out to the upper right, then glide back in.
      f.t += dt;
      const k = Math.min(f.t / 1.6, 1);
      if (f.t < 1.6) {
        p.position.set(k * k * 3, k * k * 1.6, -k * 2);
        p.rotation.set(-0.5 * k, 0.6, -0.8 * k);
      } else if (f.t < 3.2) {
        p.position.set(-3, 0.4, 0);
      } else {
        p.position.x = damp(p.position.x, 0, 2.5, dt);
        p.position.y = damp(p.position.y, 0, 2.5, dt);
        p.position.z = damp(p.position.z, 0, 2.5, dt);
        if (f.t > 6) f.t = -1;
      }
      return;
    }

    // Idle hover, banking toward the pointer; scroll adds a barrel roll.
    const loop = (ctrl?.current?.loop ?? 0) * Math.PI * 2;
    p.position.x = damp(p.position.x, store.pointer.x * 0.12, 3, dt);
    p.position.y = damp(p.position.y, Math.sin(t * 1.4) * 0.04 + store.pointer.y * 0.08, 3, dt);
    p.position.z = damp(p.position.z, 0, 3, dt);
    p.rotation.x = damp(p.rotation.x, 0.25 - store.pointer.y * 0.3, 3, dt);
    p.rotation.y = damp(p.rotation.y, -0.7 + store.pointer.x * 0.6, 3, dt);
    p.rotation.z = damp(p.rotation.z, -store.pointer.x * 0.6 + Math.sin(t * 1.1) * 0.08 + loop, 3, dt);
  });

  return (
    <group ref={root}>
      <Trail width={0.6} length={5} color={pal.accent2} attenuation={(w) => w * w} decay={1.5}>
        <group ref={plane}>
          <mesh geometry={geo} castShadow>
            <meshStandardMaterial color="#f7f7fb" roughness={0.75} metalness={0} side={THREE.DoubleSide} flatShading />
          </mesh>
        </group>
      </Trail>
      {/* Orbit rings for depth */}
      <mesh rotation={[1.2, 0.2, 0]}>
        <torusGeometry args={[0.46, 0.003, 8, 128]} />
        <meshBasicMaterial color={pal.accent} transparent opacity={0.5} toneMapped={false} />
      </mesh>
      <mesh rotation={[1.5, -0.4, 0.3]}>
        <torusGeometry args={[0.38, 0.002, 8, 128]} />
        <meshBasicMaterial color={pal.accent2} transparent opacity={0.4} toneMapped={false} />
      </mesh>
    </group>
  );
}
