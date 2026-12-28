import React, { useEffect, useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { useProgress } from "@react-three/drei";

/*
 * Compiles every shader of the page up front, in the background.
 *
 * Without this, three.js compiles a material the first time it is drawn — i.e.
 * the moment its object scrolls into view — and the page freezes until the GPU
 * driver is done. Children stay hidden until their shaders are ready.
 *
 * Shaders differ between drawing straight to the screen and drawing into a
 * post-processing buffer, so both sets are prepared. That way dropping to a
 * lighter quality tier mid-scroll doesn't recompile everything either.
 */
const MAX_WAIT = 4000;

function compileFor(gl, scene, camera, toBuffer) {
  const prevTarget = gl.getRenderTarget();
  const prevTone = gl.toneMapping;
  const buffer = toBuffer ? new THREE.WebGLRenderTarget(1, 1) : null;
  gl.setRenderTarget(buffer);
  if (!toBuffer) gl.toneMapping = THREE.ACESFilmicToneMapping; // r3f's default, switched off while post-processing
  const materials = gl.compile(scene, camera);
  const programs = new Set([...materials].map((m) => gl.properties.get(m).currentProgram).filter(Boolean));
  gl.toneMapping = prevTone;
  gl.setRenderTarget(prevTarget);
  buffer?.dispose();
  return programs;
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function untilReady(programs, isLive) {
  const end = performance.now() + MAX_WAIT;
  while (isLive() && performance.now() < end) {
    programs.forEach((p) => p.isReady() && programs.delete(p));
    if (!programs.size) return;
    await wait(30);
  }
}

function usesTransmission(scene) {
  let found = false;
  scene.traverse((o) => {
    if (o.material?.transmission > 0) found = true;
  });
  return found;
}

/* Remount (via `key`) for every page. */
export default function Warmup({ post, children }) {
  const group = useRef();
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  const loading = useProgress((s) => s.active); // textures arriving can bring new materials

  useLayoutEffect(() => {
    group.current.visible = false;
  }, []);

  useEffect(() => {
    let live = true;
    const isLive = () => live;
    (async () => {
      await untilReady(compileFor(gl, scene, camera, post), isLive);
      if (!live) return;
      group.current.visible = true;
      // Then the other set: a fallback for `post`, or the buffer that glass refracts.
      if (post || usesTransmission(scene)) await untilReady(compileFor(gl, scene, camera, !post), isLive);
    })();
    return () => {
      live = false;
    };
  }, [gl, scene, camera, post, loading]);

  return <group ref={group}>{children}</group>;
}
