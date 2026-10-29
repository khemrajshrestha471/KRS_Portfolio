import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { damp, Gold } from "../lib";
import { store } from "../store";

/*
 * Graduation cap (fits a 1×1 box). Velvet board and skull cap, gold button,
 * and a tassel that swings like a damped pendulum when the cap turns.
 * ctrl.current.turn — yaw driven by scroll.
 */
function Velvet(props) {
  return (
    <meshPhysicalMaterial
      color="#17171f"
      roughness={0.85}
      metalness={0}
      sheen={1}
      sheenColor="#6b6b8a"
      sheenRoughness={0.55}
      {...props}
    />
  );
}

export default function Mortarboard({ ctrl }) {
  const root = useRef();
  const tassel = useRef();
  const swing = useRef({ angle: 0, vel: 0, lastYaw: 0 });

  // Cord from the button to the board corner, then down.
  const cord = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.055, 0),
      new THREE.Vector3(0.2, 0.05, 0.2),
      new THREE.Vector3(0.39, 0.035, 0.39),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.006, 6, false);
  }, []);

  useFrame((state, dt) => {
    const g = root.current;
    const t = state.clock.elapsedTime;
    const yaw = (ctrl?.current?.turn ?? 0) + store.pointer.x * 0.35;
    g.rotation.y = damp(g.rotation.y, yaw, 3, dt);
    g.rotation.x = damp(g.rotation.x, 0.42 - store.pointer.y * 0.12, 3, dt);
    g.position.y = Math.sin(t * 1.1) * 0.02;

    // Pendulum: angular acceleration from yaw change, gravity restore, damping.
    const s = swing.current;
    const yawVel = (g.rotation.y - s.lastYaw) / Math.max(dt, 1e-3);
    s.lastYaw = g.rotation.y;
    const acc = -18 * Math.sin(s.angle) - 2.4 * s.vel - yawVel * 0.9;
    s.vel += acc * dt;
    s.angle += s.vel * dt;
    if (tassel.current) tassel.current.rotation.z = s.angle;
  });

  return (
    <group ref={root}>
      {/* Board (square, slightly rotated like a real cap) */}
      <group rotation={[0, Math.PI / 4, 0]}>
        <RoundedBox args={[0.78, 0.035, 0.78]} radius={0.012} smoothness={3} position={[0, 0.03, 0]} castShadow>
          <Velvet />
        </RoundedBox>
      </group>
      {/* Skull cap */}
      <mesh position={[0, -0.1, 0]} castShadow>
        <cylinderGeometry args={[0.25, 0.27, 0.24, 48, 1, true]} />
        <Velvet side={THREE.DoubleSide} />
      </mesh>
      {/* Button */}
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.022, 24]} />
        <Gold />
      </mesh>
      {/* Cord + tassel */}
      <mesh geometry={cord}>
        <Gold roughness={0.4} />
      </mesh>
      <group ref={tassel} position={[0.39, 0.035, 0.39]}>
        <mesh position={[0, -0.09, 0]}>
          <cylinderGeometry args={[0.006, 0.006, 0.16, 6]} />
          <Gold roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.2, 0]}>
          <coneGeometry args={[0.03, 0.1, 16, 1, true]} />
          <Gold roughness={0.55} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}
