import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { damp, PALETTE } from "../lib";
import { store } from "../store";

/*
 * Community network (fits a 1×1 box): nodes on a sphere, each linked to its
 * nearest neighbours, four larger hubs (the leadership roles) and pulses of
 * light travelling along the links.
 */
const N = 34;
const HUBS = [0, 9, 18, 27];

export default function Constellation({ theme = "dark", ctrl }) {
  const root = useRef();
  const pulses = useRef();
  const pal = PALETTE[theme] || PALETTE.dark;

  const { nodes, edges, linePositions } = useMemo(() => {
    const golden = Math.PI * (3 - Math.sqrt(5));
    const nodes = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      const jitter = 0.85 + ((i * 37) % 10) / 50;
      nodes.push(new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r).multiplyScalar(0.42 * jitter));
    }
    const edges = [];
    const seen = new Set();
    nodes.forEach((a, i) => {
      nodes
        .map((b, j) => [j, a.distanceTo(b)])
        .filter(([j]) => j !== i)
        .sort((x, y) => x[1] - y[1])
        .slice(0, 3)
        .forEach(([j]) => {
          const key = i < j ? `${i}-${j}` : `${j}-${i}`;
          if (!seen.has(key)) {
            seen.add(key);
            edges.push([i, j]);
          }
        });
    });
    const linePositions = new Float32Array(edges.length * 6);
    edges.forEach(([i, j], k) => {
      linePositions.set([...nodes[i].toArray(), ...nodes[j].toArray()], k * 6);
    });
    return { nodes, edges, linePositions };
  }, []);

  const pulseEdges = useMemo(() => edges.filter((_, i) => i % 3 === 0), [edges]);
  const pulsePositions = useMemo(() => new Float32Array(pulseEdges.length * 3), [pulseEdges]);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const g = root.current;
    g.rotation.y = damp(g.rotation.y, (ctrl?.current?.turn ?? 0) + t * 0.08 + store.pointer.x * 0.4, 2.5, dt);
    g.rotation.x = damp(g.rotation.x, -store.pointer.y * 0.3, 2.5, dt);
    // Move each pulse along its edge.
    pulseEdges.forEach(([i, j], k) => {
      const f = (t * 0.35 + k * 0.137) % 1;
      tmp.copy(nodes[i]).lerp(nodes[j], f);
      pulsePositions.set([tmp.x, tmp.y, tmp.z], k * 3);
    });
    if (pulses.current) pulses.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <group ref={root}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={pal.accent} transparent opacity={theme === "light" ? 0.45 : 0.35} />
      </lineSegments>
      {nodes.map((p, i) => {
        const hub = HUBS.includes(i);
        const color = hub ? [pal.accent, pal.accent2, pal.accent3, "#ffffff"][HUBS.indexOf(i)] : pal.dots;
        return (
          <mesh key={i} position={p}>
            <sphereGeometry args={[hub ? 0.04 : 0.014, hub ? 24 : 10, hub ? 24 : 10]} />
            {hub ? (
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} toneMapped={false} />
            ) : (
              <meshStandardMaterial color={color} metalness={0.6} roughness={0.3} />
            )}
          </mesh>
        );
      })}
      <points ref={pulses}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pulsePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color={pal.accent2} size={0.022} sizeAttenuation transparent opacity={0.95} toneMapped={false} />
      </points>
    </group>
  );
}
