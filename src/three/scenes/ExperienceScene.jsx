import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Anchored } from "../lib";
import { get } from "../store";
import Staircase from "../objects/Staircase";
import TechOrbit from "../objects/TechOrbit";
import { experience } from "../../data/profile";

/*
 * Experience: the career staircase sits beside the hero, then glides into
 * the sticky aside next to the timeline, where the step for the role being
 * read lights up. The skills section gets the tech orbit.
 */
export default function ExperienceScene({ theme, tier }) {
  const stairs = useRef({ active: experience.length - 1, turn: 0 });
  const n = experience.length;

  useFrame(() => {
    // The role card nearest 45% of the viewport is the one "being read".
    const target = window.innerHeight * 0.45;
    let best = -1;
    let bestDist = Infinity;
    for (let i = 0; i < n; i++) {
      const r = get(`exp-job-${i}`);
      if (!r.present) continue;
      const d = Math.abs(r.cy - target);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    }
    const inTimeline = get("exp-timeline").inView > 0.2;
    // Data is newest-first; steps are oldest-at-the-bottom.
    stairs.current.active = inTimeline && best >= 0 ? n - 1 - best : n - 1;
    stairs.current.turn = get("exp-timeline").travel * 0.9;
  });

  return (
    <>
      <Anchored slot={["exp-hero", "exp-aside"]} fill={0.9}>
        <Staircase theme={theme} steps={n} ctrl={stairs} tier={tier} />
      </Anchored>
      <Anchored slot="exp-skills" fill={0.95}>
        <TechOrbit theme={theme} tier={tier} />
      </Anchored>
    </>
  );
}
