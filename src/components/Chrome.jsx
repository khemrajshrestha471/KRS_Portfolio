import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Reveal, SplitText } from "./Motion";

/* Thin gradient bar showing page scroll progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}

/* Fixed ambient background: aurora blobs, grid and grain. */
export function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg__blob bg__blob--1" />
      <div className="bg__blob bg__blob--2" />
      <div className="bg__blob bg__blob--3" />
      <div className="bg__grid" />
      <div className="bg__noise" />
    </div>
  );
}

/* Eyebrow + split-text title + optional lead paragraph. */
export function SectionHeading({ eyebrow, title, accent, lead, center = false, as = "h2" }) {
  const Tag = as;
  return (
    <div className={`section-head ${center ? "section-head--center" : ""}`}>
      {eyebrow && (
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      )}
      <Tag className="h2">
        <SplitText text={title} />
        {accent && (
          <>
            {" "}
            <SplitText text={accent} className="gradient-text" delay={0.12} />
          </>
        )}
      </Tag>
      {lead && (
        <Reveal delay={0.15}>
          <p className="lead">{lead}</p>
        </Reveal>
      )}
    </div>
  );
}

/* Infinite horizontal ticker. */
export function Marquee({ items, reverse = false }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee ${reverse ? "marquee--reverse" : ""}`}>
      <div className="marquee__track">
        {row.map((item, i) => (
          <span className="marquee__item" key={i}>
            {item}
            <span className="marquee__sep">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* Shared hero block at the top of inner pages. */
export function PageHero({ eyebrow, title, accent, lead, children }) {
  return (
    <section className="page-hero">
      <div className="container">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
        <h1 className="display page-hero__title">
          <SplitText text={title} animateOnMount delay={0.35} />
          {accent && (
            <>
              <br />
              <SplitText text={accent} className="gradient-text" animateOnMount delay={0.5} />
            </>
          )}
        </h1>
        {lead && (
          <Reveal delay={0.6}>
            <p className="lead">{lead}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
