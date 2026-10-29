import { createContext, createElement, useCallback, useContext, useMemo } from "react";
import { track } from "./store";

/*
 * Decides once, at boot, whether the immersive 3D layer runs:
 * WebGL available, no reduced-motion preference, and not disabled via ?3d=0.
 */
function detect3D() {
  if (typeof window === "undefined") return false;
  try {
    const param = new URLSearchParams(window.location.search).get("3d");
    if (param === "0") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches && param !== "1") return false;
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch (e) {
    return false;
  }
}

const ENABLED = detect3D();
if (ENABLED && typeof document !== "undefined") document.documentElement.classList.add("has-3d");

const StageContext = createContext({ enabled: false });

export function StageProvider({ children }) {
  const value = useMemo(() => ({ enabled: ENABLED }), []);
  return createElement(StageContext.Provider, { value }, children);
}

export const useStage = () => useContext(StageContext);

/*
 * Ref callback that registers a DOM element under `name` so the 3D scene can
 * follow it (slot) or read its scroll progress (chapter).
 */
export function useTracked(name) {
  return useCallback((el) => track(name, el), [name]);
}
