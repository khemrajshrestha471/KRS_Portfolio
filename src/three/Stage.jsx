import React, { Suspense, lazy, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { useTheme } from "../hooks/useTheme";
import { damp, Studio } from "./lib";
import { measure, store } from "./store";
import { tickScroll } from "../hooks/smoothScroll";
import Atmosphere from "./objects/Atmosphere";
import { sceneFor } from "./scenes";
import Warmup from "./Warmup";

const Effects = lazy(() => import("./Effects"));

/*
 * The single, persistent WebGL canvas behind every page. It never remounts
 * between routes — only the scene inside it swaps (while the page-transition
 * overlay covers the screen).
 */

/*
 * Quality tiers. Start from a device guess, then step down if the FPS is low.
 * Never back up: every switch resizes the canvas, which itself causes a hitch.
 */
const TIERS = [
  { name: "low", dpr: 1, post: false, atmosphere: 0.4 },
  { name: "mid", dpr: 1.5, post: false, atmosphere: 0.7 },
  { name: "high", dpr: 2, post: true, atmosphere: 1 },
];

function initialTier() {
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const cores = navigator.hardwareConcurrency || 4;
  if (coarse) return cores >= 8 ? 1 : 0;
  return cores >= 6 ? 2 : 1;
}

/* Runs first every frame: advance the scroll, measure tracked DOM, then drift the camera with the pointer. */
function Rig() {
  useFrame((state, dt) => {
    tickScroll();
    measure();
    const cam = state.camera;
    cam.position.x = damp(cam.position.x, store.pointer.x * 0.22, 2.5, dt);
    cam.position.y = damp(cam.position.y, store.pointer.y * 0.14, 2.5, dt);
    cam.lookAt(0, 0, 0);
    store.velocity = damp(store.velocity, 0, 3, dt);
  }, -1);
  return null;
}

export default function Stage({ path }) {
  const { theme } = useTheme();
  const [tierIndex, setTierIndex] = useState(initialTier);
  const tier = TIERS[tierIndex];
  store.quality = tier.name;
  const Scene = useMemo(() => sceneFor(path), [path]);
  const eventSource = useMemo(() => document.getElementById("root"), []);

  return (
    <div className="stage" aria-hidden="true">
      <Canvas
        dpr={[1, tier.dpr]}
        gl={{ antialias: tierIndex > 0, alpha: true, powerPreference: "high-performance", stencil: false }}
        camera={{ position: [0, 0, 10], fov: 35, near: 0.1, far: 60 }}
        resize={{ scroll: false }}
        eventSource={eventSource}
        eventPrefix="client"
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          // Checking for errors forces a blocking wait on every shader.
          gl.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
        }}
      >
        <PerformanceMonitor
          onDecline={() => setTierIndex((i) => Math.max(0, i - 1))}
        />
        <Rig />
        <Studio theme={theme} />
        <Warmup key={path} post={tier.post}>
          <Atmosphere theme={theme} density={tier.atmosphere} />
          <Suspense fallback={null}>
            <Scene theme={theme} tier={tier.name} />
          </Suspense>
        </Warmup>
        {tier.post && (
          <Suspense fallback={null}>
            <Effects theme={theme} />
          </Suspense>
        )}
      </Canvas>
    </div>
  );
}
