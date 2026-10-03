import React, { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useLang } from "../i18n/LanguageContext";

export const EASE = [0.22, 1, 0.36, 1];

/* Fade + rise + un-blur when scrolled into view. */
export function Reveal({ children, delay = 0, y = 32, as = "div", className, once = true, ...rest }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/* Container that staggers its <StaggerItem> children. */
export function Stagger({ children, className, stagger = 0.08, delay = 0, as = "div", ...rest }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export const itemVariants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } },
};

export function StaggerItem({ children, className, as = "div", ...rest }) {
  const Comp = motion[as];
  return (
    <Comp className={className} variants={itemVariants} {...rest}>
      {children}
    </Comp>
  );
}

/* Word-by-word masked reveal for headings. */
export function SplitText({ text, className, as = "span", delay = 0, stagger = 0.06, animateOnMount = false }) {
  const Comp = motion[as];
  const words = text.split(" ");

  // Once the text has changed (e.g. language switch), render words in their
  // final state. Word spans that mount after the one-shot reveal has fired
  // would otherwise stay hidden behind their mask.
  const lastText = useRef(text);
  const settled = useRef(false);
  if (lastText.current !== text) {
    lastText.current = text;
    settled.current = true;
  }

  const trigger = settled.current
    ? { initial: "show", animate: "show" }
    : animateOnMount
    ? { initial: "hidden", animate: "show" }
    : { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-40px" } };

  return (
    <Comp
      // New text => fresh word spans, never a mix of old (shown) and new (hidden) ones.
      key={text}
      className={className}
      aria-label={text}
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((word, i) => (
        <span className="split-line" key={i} aria-hidden="true">
          <motion.span
            className="split-word"
            variants={{
              hidden: { y: "110%", rotate: 4 },
              show: { y: "0%", rotate: 0, transition: { duration: 1, ease: EASE } },
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Comp>
  );
}

/* Animated number counter. */
export function Counter({ value, suffix = "", duration = 2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);
  const { locale } = useLang();

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration,
      ease: EASE,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, duration]);

  return (
    <span ref={ref}>
      {display.toLocaleString(locale)}
      {suffix}
    </span>
  );
}

/* Pulls its child toward the pointer. */
export function Magnetic({ children, strength = 0.35, className }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.3 });

  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy, display: "inline-flex" }}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  );
}

/* Card whose glow follows the pointer, with optional 3D tilt. */
export function SpotlightCard({ children, className = "", tilt = false, as = "div", ...rest }) {
  const ref = useRef(null);
  const rx = useSpring(0, { stiffness: 150, damping: 18 });
  const ry = useSpring(0, { stiffness: 150, damping: 18 });
  const Comp = motion[as];

  const onMove = (e) => {
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    el.style.setProperty("--mx", `${px}px`);
    el.style.setProperty("--my", `${py}px`);
    if (tilt) {
      rx.set(((py / rect.height) - 0.5) * -8);
      ry.set(((px / rect.width) - 0.5) * 8);
    }
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <Comp
      ref={ref}
      className={`card spotlight ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={tilt ? { rotateX: rx, rotateY: ry, transformPerspective: 900 } : undefined}
      {...rest}
    >
      {children}
    </Comp>
  );
}
