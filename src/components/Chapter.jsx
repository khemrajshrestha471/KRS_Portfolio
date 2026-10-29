import React, { createContext, useCallback, useContext, useRef } from "react";
import { useScroll } from "framer-motion";
import { useStage, useTracked } from "../three/StageContext";

const PinContext = createContext(null);

/*
 * A scroll chapter. With 3D on it becomes `length` screens tall and its
 * content sticks to the viewport while the chapter plays (pin 0 → 1).
 * Without 3D it's a normal, content-height section.
 */
export function Chapter({ name, length = 2.5, className = "", children }) {
  const { enabled } = useStage();
  const ref = useRef(null);
  const track = useTracked(name);
  const setRef = useCallback(
    (el) => {
      ref.current = el;
      track(el);
    },
    [track]
  );
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section
      ref={setRef}
      className={`chapter ${enabled ? "chapter--pinned" : ""} ${className}`}
      style={enabled ? { height: `${length * 100}vh` } : undefined}
    >
      <PinContext.Provider value={scrollYProgress}>
        <div className="chapter__pin">{children}</div>
      </PinContext.Provider>
    </section>
  );
}

/* Pin progress (MotionValue 0..1) of the enclosing chapter. */
export const useChapterPin = () => useContext(PinContext);

/*
 * Reserved space where a 3D object is drawn. Without 3D, renders the 2D
 * fallback (children) instead.
 */
export function Slot({ name, className = "", children }) {
  const { enabled } = useStage();
  const track = useTracked(name);
  if (!enabled) return children || null;
  return <div ref={track} className={`slot ${className}`} aria-hidden="true" />;
}
