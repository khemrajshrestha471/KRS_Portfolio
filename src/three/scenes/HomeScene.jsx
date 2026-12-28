import React, { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Anchored } from "../lib";
import { springTo } from "../math";
import { get, store } from "../store";
import { craft, heroTurn, journey } from "../story";
import LogoMark from "../objects/LogoMark";
import Globe from "../objects/Globe";
import Laptop from "../objects/Laptop";
import { projects } from "../../data/profile";
import PHOTO from "../../assets/me-tile.jpg";

/*
 * Home: logo (intro) → globe flight (journey) →
 * laptop showing featured projects (craft). Each object lives in a DOM slot
 * inside its sticky chapter, so it stays on screen while the chapter plays.
 */
export default function HomeScene({ theme }) {
  const globe = useRef({ lon: 85.3, lat: 27.7, arc: 0, pins: 0 });
  const laptop = useRef({ open: 0, screen: 0, turn: -0.55 });
  const logoGroup = useRef();
  const narrow = useThree((s) => s.size.width <= 900);
  const phone = useThree((s) => s.size.width <= 600);
  const screens = useMemo(() => projects.filter((p) => p.featured).map((p) => p.image), []);

  useFrame((_, dt) => {
    Object.assign(globe.current, journey(get("home-journey").pin));
    const c = craft(get("home-craft").pin, screens.length);
    Object.assign(laptop.current, c);
    const logo = logoGroup.current;
    if (!logo) return;
    // Scrolling turns the logo to the photo: over the pinned intro on laptops,
    // over a short scroll on phones (which have no pinned intro).
    const intro = get("home-intro");
    const slot = get("home-logo");
    const byScroll = intro.present ? intro.pin * 0.9 : heroTurn(window.scrollY, slot.top + window.scrollY + slot.h);
    const flip = store.heroFlip;
    if (flip.turn !== null && !flip.dragging && Math.abs(flip.now - flip.turn) < 0.02) {
      // Settled on the face scrolling would show anyway → let scrolling take over again.
      const photo = Math.abs(flip.turn % 2) === 1;
      if (photo ? byScroll > 0.88 : byScroll < 0.02) {
        flip.now -= 2 * Math.round((flip.now - byScroll) / 2);
        flip.turn = null;
      }
    }
    if (flip.turn === null) springTo(flip, byScroll, intro.present ? 12 : 5, 1.6, dt);
    else springTo(flip, flip.turn, flip.dragging ? 9 : 2.8, 0.8, dt); // by hand: slow and smooth
    logo.rotation.y = flip.now * Math.PI;
  });

  return (
    <>
      <Anchored slot="home-logo" fill={0.8}>
        <group ref={logoGroup}>
          <LogoMark theme={theme} photo={PHOTO} />
        </group>
      </Anchored>
      <Anchored slot="home-globe" fill={0.96}>
        <Globe theme={theme} ctrl={globe} />
      </Anchored>
      {/* Stacked layout: centre the open lid in its slot; on phones that slot is a flat strip, so fill its width. */}
      <Anchored slot="home-laptop" fill={0.95} aspect={phone ? 1.25 : 1}>
        <group position-y={narrow ? -0.2 : 0}>
          <Laptop theme={theme} screens={screens} ctrl={laptop} />
        </group>
      </Anchored>
    </>
  );
}
