import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Anchored } from "../lib";
import LogoMark from "../objects/LogoMark";

/* 404: the logo, adrift — tumbling slowly in zero gravity. */
export default function NotFoundScene({ theme }) {
  const drift = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    drift.current.rotation.z = Math.sin(t * 0.3) * 0.5;
    drift.current.rotation.x = Math.cos(t * 0.21) * 0.35;
  });
  return (
    <Anchored slot="nf-slot" fill={0.75}>
      <group ref={drift}>
        <LogoMark theme={theme} />
      </group>
    </Anchored>
  );
}
