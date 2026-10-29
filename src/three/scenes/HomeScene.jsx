import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Anchored } from "../lib";
import { get } from "../store";
import { craft, journey } from "../story";
import LogoMark from "../objects/LogoMark";
import Globe from "../objects/Globe";
import Laptop from "../objects/Laptop";
import { projects } from "../../data/profile";
import PHOTO from "../../assets/me-3d.jpg";

/*
 * Home: logo (intro, returns in the outro) → globe flight (journey) →
 * laptop showing featured projects (craft). Each object lives in a DOM slot
 * inside its sticky chapter, so it stays on screen while the chapter plays.
 */
export default function HomeScene({ theme }) {
  const globe = useRef({ lon: 85.3, lat: 27.7, arc: 0, pins: 0 });
  const laptop = useRef({ open: 0, screen: 0, turn: -0.55 });
  const logoGroup = useRef();
  const screens = useMemo(() => projects.filter((p) => p.featured).map((p) => p.image), []);

  useFrame(() => {
    Object.assign(globe.current, journey(get("home-journey").pin));
    const c = craft(get("home-craft").pin, screens.length);
    Object.assign(laptop.current, c);
    // The logo makes a half turn as the intro scrolls away.
    if (logoGroup.current) logoGroup.current.rotation.y = get("home-intro").pin * Math.PI * 0.9;
  });

  return (
    <>
      <Anchored slot={["home-logo", "home-outro-logo"]} fill={0.8}>
        <group ref={logoGroup}>
          <LogoMark theme={theme} photo={PHOTO} />
        </group>
      </Anchored>
      <Anchored slot="home-globe" fill={0.96}>
        <Globe theme={theme} ctrl={globe} />
      </Anchored>
      <Anchored slot="home-laptop" fill={0.95}>
        <Laptop theme={theme} screens={screens} ctrl={laptop} />
      </Anchored>
    </>
  );
}
