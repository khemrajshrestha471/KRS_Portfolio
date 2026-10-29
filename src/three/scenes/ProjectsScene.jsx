import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Anchored } from "../lib";
import { get } from "../store";
import ProjectRing from "../objects/ProjectRing";
import { projects } from "../../data/profile";

/* Projects: a carousel of every project screenshot that turns as you scroll. */
export default function ProjectsScene() {
  const ring = useRef({ turn: 0 });
  const images = useMemo(() => projects.map((p) => p.image), []);
  useFrame(() => {
    ring.current.turn = get("proj-hero").travel * Math.PI * 2.2;
  });
  return (
    <Anchored slot="proj-hero" fill={1}>
      <ProjectRing images={images} ctrl={ring} />
    </Anchored>
  );
}
