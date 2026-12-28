import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import LAND from "../data/landDots.json";
import { damp, latLon, PALETTE, range } from "../lib";
import { store } from "../store";

/*
 * Dot-matrix globe (radius 0.5 → fits a 1×1 box) with fresnel atmosphere,
 * location pins and a Kathmandu → Karlsruhe flight arc.
 * Driven by `ctrl` (a ref the scene writes each frame):
 *   { lon, lat }   which point faces the camera (degrees)
 *   arc  0..1      how much of the flight arc is drawn
 *   pins 0..1      how many pins have popped in
 */
export const PLACES = [
  { id: "ktm", lat: 27.7172, lon: 85.324, home: true },
  { id: "IN", lat: 28.6139, lon: 77.209 },
  { id: "DE", lat: 49.0069, lon: 8.4037, home: true },
  { id: "FR", lat: 48.8566, lon: 2.3522 },
  { id: "CH", lat: 46.948, lon: 7.4474 },
  { id: "AT", lat: 48.2082, lon: 16.3738 },
  { id: "NL", lat: 52.3676, lon: 4.9041 },
  { id: "LU", lat: 49.6116, lon: 6.1319 },
  { id: "CZ", lat: 50.0755, lon: 14.4378 },
];

const R = 0.5;

const dotsVert = /* glsl */ `
  uniform float uSize;
  uniform float uScale;
  varying float vFace;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vec3 n = normalize(normalMatrix * position);
    vFace = dot(n, normalize(-mv.xyz));
    gl_PointSize = uSize * uScale / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;
const dotsFrag = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vFace;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float edge = smoothstep(0.5, 0.35, d);
    float face = smoothstep(-0.1, 0.45, vFace);
    gl_FragColor = vec4(uColor, edge * mix(0.12, 1.0, face) * uOpacity);
  }
`;
const atmoVert = /* glsl */ `
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;
const atmoFrag = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    float f = pow(clamp(abs(dot(vN, vV)), 0.0, 1.0), 4.0);
    gl_FragColor = vec4(uColor, f * uOpacity);
  }
`;

function useArc(from, to) {
  return useMemo(() => {
    const a = latLon(from.lat, from.lon, R);
    const b = latLon(to.lat, to.lon, R);
    const pts = [];
    for (let i = 0; i <= 64; i++) {
      const t = i / 64;
      const p = new THREE.Vector3().copy(a).lerp(b, t).normalize();
      p.multiplyScalar(R * (1 + Math.sin(Math.PI * t) * 0.22));
      pts.push(p);
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const geo = new THREE.TubeGeometry(curve, 128, 0.0055, 8, false);
    return { curve, geo, total: geo.index.count };
  }, [from, to]);
}

function Pin({ place, show, color }) {
  const g = useRef();
  const ring = useRef();
  const pos = useMemo(() => latLon(place.lat, place.lon, R), [place]);
  const quat = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pos.clone().normalize()), [pos]);

  useFrame((state, dt) => {
    const s = damp(g.current.scale.x, show() ? 1 : 0, 9, dt);
    g.current.scale.setScalar(s);
    g.current.visible = s > 0.01;
    const k = (state.clock.elapsedTime * 0.8 + place.lat * 0.1) % 1;
    ring.current.scale.setScalar(1 + k * 2.4);
    ring.current.material.opacity = (1 - k) * 0.8;
  });

  return (
    <group ref={g} position={pos} quaternion={quat} scale={0}>
      <mesh>
        <sphereGeometry args={[place.home ? 0.016 : 0.011, 16, 16]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <mesh ref={ring} position={[0, 0, 0.002]}>
        <ringGeometry args={[0.014, 0.019, 32]} />
        <meshBasicMaterial color={color} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      {place.home && (
        <mesh position={[0, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.0025, 0.0025, 0.1, 6]} />
          <meshBasicMaterial color={color} toneMapped={false} transparent opacity={0.7} />
        </mesh>
      )}
    </group>
  );
}

export default function Globe({ theme = "dark", ctrl }) {
  const spin = useRef();
  const head = useRef();
  const arcMesh = useRef();
  const { size, camera } = useThree();
  const pal = PALETTE[theme] || PALETTE.dark;
  const dark = theme !== "light";

  const positions = useMemo(() => {
    const arr = new Float32Array((LAND.length / 2) * 3);
    for (let i = 0; i < LAND.length; i += 2) {
      const v = latLon(LAND[i] / 10, LAND[i + 1] / 10, R);
      arr.set([v.x, v.y, v.z], (i / 2) * 3);
    }
    return arr;
  }, []);

  const dotsMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uColor: { value: new THREE.Color() }, uOpacity: { value: 1 }, uSize: { value: 0.0095 }, uScale: { value: 1 } },
        vertexShader: dotsVert,
        fragmentShader: dotsFrag,
        transparent: true,
        depthWrite: false,
      }),
    []
  );
  const atmoMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uColor: { value: new THREE.Color() }, uOpacity: { value: 1 } },
        vertexShader: atmoVert,
        fragmentShader: atmoFrag,
        transparent: true,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );
  dotsMat.uniforms.uColor.value.set(pal.dots);
  atmoMat.uniforms.uColor.value.set(pal.accent);
  atmoMat.uniforms.uOpacity.value = dark ? 0.85 : 0.55;

  const arc = useArc(PLACES[0], PLACES[2]);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const c = ctrl?.current || {};
    const g = spin.current;
    // Rotate so (lat, lon) faces the camera, plus pointer parallax.
    const ry = -THREE.MathUtils.degToRad(c.lon ?? 40) + store.pointer.x * 0.25;
    const rx = THREE.MathUtils.degToRad(c.lat ?? 20) - store.pointer.y * 0.15;
    g.rotation.y = damp(g.rotation.y, ry, 3, dt);
    g.rotation.x = damp(g.rotation.x, rx, 3, dt);

    // Point size in pixels, independent of DPR and object scale.
    g.getWorldScale(tmp);
    const pxPerUnit = size.height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    dotsMat.uniforms.uScale.value = pxPerUnit * tmp.x * state.gl.getPixelRatio();

    // Flight arc draws with progress; a glowing head rides its tip.
    const a = THREE.MathUtils.clamp(c.arc ?? 0, 0, 1);
    const step = 8 * 6; // indices per tube segment
    arcMesh.current.geometry.setDrawRange(0, Math.floor((arc.total / step) * a) * step);
    head.current.visible = a > 0.01 && a < 0.995;
    head.current.position.copy(arc.curve.getPoint(Math.min(a, 1)));
  });

  const pinCount = PLACES.length;

  return (
    <group ref={spin}>
      {/* Core sphere — dark glossy (or pearl in light theme) */}
      <mesh>
        <sphereGeometry args={[R * 0.985, 64, 64]} />
        <meshPhysicalMaterial
          color={dark ? "#0b0d16" : "#f4f5fb"}
          roughness={0.45}
          metalness={0.05}
          clearcoat={0.6}
          clearcoatRoughness={0.45}
          envMapIntensity={dark ? 0.18 : 0.5}
        />
      </mesh>
      <points material={dotsMat}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
      </points>
      <mesh material={atmoMat} scale={1.12}>
        <sphereGeometry args={[R, 64, 64]} />
      </mesh>

      <mesh ref={arcMesh} geometry={arc.geo}>
        <meshBasicMaterial color={pal.accent2} toneMapped={false} />
      </mesh>
      <mesh ref={head}>
        <sphereGeometry args={[0.014, 16, 16]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>

      {PLACES.map((p, i) => (
        <Pin
          key={p.id}
          place={p}
          color={p.home ? pal.accent2 : pal.accent3}
          // Homes appear with the arc; travels pop in one by one.
          show={() => {
            const c = ctrl?.current || {};
            if (p.home) return (c.arc ?? 0) > (p.id === "ktm" ? 0.01 : 0.97);
            return (c.pins ?? 0) > range(i, 0, pinCount) * 0.95;
          }}
        />
      ))}
    </group>
  );
}
