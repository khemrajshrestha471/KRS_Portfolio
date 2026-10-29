import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Anchored, smooth } from "../lib";
import { get } from "../store";
import PaperPlane from "../objects/PaperPlane";

/* Contact: a paper plane that takes off when a message is sent. */
export default function ContactScene({ theme }) {
  const plane = useRef({ loop: 0 });
  useFrame(() => {
    plane.current.loop = smooth(get("contact-hero").travel, 0.62, 0.95);
  });
  return (
    <Anchored slot="contact-hero" fill={0.95}>
      <PaperPlane theme={theme} ctrl={plane} />
    </Anchored>
  );
}
