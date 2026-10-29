import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { Chrome, damp, PALETTE } from "../lib";
import { store } from "../store";

/*
 * Ambient depth layer shared by every page: drifting dust and a few glass /
 * chrome shards near the screen edges. Both parallax with scroll (deeper =
 * slower) and wrap around, so the space feels endless as you scroll.
 */

const SPAN_Y = 14;
const wrap = (v) => ((((v + SPAN_Y / 2) % SPAN_Y) + SPAN_Y) % SPAN_Y) - SPAN_Y / 2;

const dustVert = /* glsl */ `
  attribute float aSize;
  uniform float uScroll;
  uniform float uTime;
  uniform float uPx;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float depth = (p.z + 7.0) / 9.0;              // 0 far .. 1 near
    p.y = mod(p.y + uScroll * (0.0006 + depth * 0.0016) + 7.0, 14.0) - 7.0;
    p.x += sin(uTime * 0.2 + p.y) * 0.08;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aSize * uPx / -mv.z;
    vAlpha = 0.25 + depth * 0.6;
    gl_Position = projectionMatrix * mv;
  }
`;
const dustFrag = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.0, d) * vAlpha * uOpacity);
  }
`;

function rand(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function Dust({ count, theme }) {
  const pal = PALETTE[theme] || PALETTE.dark;
  const { positions, sizes } = useMemo(() => {
    const r = rand(7);
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions.set([(r() - 0.5) * 20, (r() - 0.5) * SPAN_Y, -7 + r() * 9], i * 3);
      sizes[i] = 0.02 + r() * 0.05;
    }
    return { positions, sizes };
  }, [count]);

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uScroll: { value: 0 },
          uTime: { value: 0 },
          uPx: { value: 800 },
          uColor: { value: new THREE.Color() },
          uOpacity: { value: 1 },
        },
        vertexShader: dustVert,
        fragmentShader: dustFrag,
        transparent: true,
        depthWrite: false,
      }),
    []
  );
  mat.uniforms.uColor.value.set(theme === "light" ? pal.accent : "#c9ccff");
  mat.uniforms.uOpacity.value = theme === "light" ? 0.45 : 0.7;

  useFrame((state) => {
    mat.uniforms.uScroll.value = window.scrollY;
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    mat.uniforms.uPx.value = state.size.height * state.gl.getPixelRatio() * 1.6;
  });

  return (
    <points material={mat} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
      </bufferGeometry>
    </points>
  );
}

const SHAPES = ["octahedron", "tetrahedron", "icosahedron", "torus"];

function Shard({ seed, theme }) {
  const ref = useRef();
  const conf = useMemo(() => {
    const r = rand(seed * 97 + 13);
    const side = r() > 0.5 ? 1 : -1;
    return {
      shape: SHAPES[Math.floor(r() * SHAPES.length)],
      side,
      frac: 0.8 + r() * 0.17, // fraction of the visible half-width — keeps them in the margins
      x: side * 6,
      y: (r() - 0.5) * SPAN_Y,
      z: -4 + r() * 3.5,
      s: 0.12 + r() * 0.22,
      spin: [r() * 0.4 - 0.2, r() * 0.5 - 0.25],
      glass: r() > 0.45,
      depth: 0.0008 + r() * 0.0014,
    };
  }, [seed]);
  const pal = PALETTE[theme] || PALETTE.dark;

  useFrame((state, dt) => {
    const g = ref.current;
    g.rotation.x += conf.spin[0] * dt + store.velocity * 0.0004;
    g.rotation.y += conf.spin[1] * dt;
    const y = wrap(conf.y + window.scrollY * conf.depth + Math.sin(state.clock.elapsedTime * 0.4 + seed) * 0.15);
    g.position.y = y;
    const cam = state.camera;
    const halfW = (cam.position.z - conf.z) * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * (state.size.width / state.size.height);
    g.position.x = damp(g.position.x, conf.side * conf.frac * halfW + store.pointer.x * 0.1, 2, dt);
  });

  return (
    <mesh ref={ref} position={[conf.x, conf.y, conf.z]} scale={conf.s}>
      {conf.shape === "octahedron" && <octahedronGeometry args={[1, 0]} />}
      {conf.shape === "tetrahedron" && <tetrahedronGeometry args={[1, 0]} />}
      {conf.shape === "icosahedron" && <icosahedronGeometry args={[1, 0]} />}
      {conf.shape === "torus" && <torusGeometry args={[0.8, 0.28, 16, 48]} />}
      {conf.glass ? (
        <meshPhysicalMaterial
          color={pal.accent}
          roughness={0.1}
          metalness={0.2}
          clearcoat={1}
          iridescence={0.6}
          transparent
          opacity={0.6}
          flatShading
        />
      ) : (
        <Chrome flatShading />
      )}
    </mesh>
  );
}

export default function Atmosphere({ theme = "dark", density = 1 }) {
  // Narrow screens have no side margins — shards would cross the text, so keep only dust.
  const narrow = useThree((s) => s.size.width < 700);
  const shards = narrow ? 0 : Math.round(10 * density);
  return (
    <group>
      <Dust count={Math.round(420 * density)} theme={theme} />
      {Array.from({ length: shards }, (_, i) => (
        <Shard key={i} seed={i + 1} theme={theme} />
      ))}
    </group>
  );
}
