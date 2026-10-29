import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Anchored } from "../lib";
import { get } from "../store";
import Globe from "../objects/Globe";
import Mortarboard from "../objects/Mortarboard";
import Medal from "../objects/Medal";
import Constellation from "../objects/Constellation";

/*
 * About: globe beside the hero (Nepal → Germany), graduation cap beside
 * education, the NEC medal in place of the 2D seal, and the community
 * constellation beside leadership. Each turns as its section scrolls by.
 */
export default function AboutScene({ theme }) {
  const globe = useRef({ lon: 85, lat: 28, arc: 1, pins: 1 });
  const cap = useRef({ turn: 0 });
  const medal = useRef({ turn: 0 });
  const network = useRef({ turn: 0 });

  useFrame(() => {
    const h = get("about-hero").travel;
    globe.current.lon = 85 - h * 70;
    globe.current.lat = 30 + h * 12;
    cap.current.turn = get("about-edu").travel * Math.PI * 1.4 - 0.7;
    medal.current.turn = get("about-medal").travel * Math.PI * 2;
    network.current.turn = get("about-leaders").travel * Math.PI;
  });

  return (
    <>
      <Anchored slot="about-hero" fill={0.92}>
        <Globe theme={theme} ctrl={globe} />
      </Anchored>
      <Anchored slot="about-edu" fill={0.95}>
        <Mortarboard ctrl={cap} />
      </Anchored>
      <Anchored slot="about-medal" fill={1}>
        <Medal theme={theme} ctrl={medal} />
      </Anchored>
      <Anchored slot="about-leaders" fill={0.95}>
        <Constellation theme={theme} ctrl={network} />
      </Anchored>
    </>
  );
}
