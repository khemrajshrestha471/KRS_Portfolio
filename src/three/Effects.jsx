import React from "react";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";

/* Post-processing — its own chunk, only fetched on the high quality tier. */
export default function Effects({ theme }) {
  return (
    <EffectComposer multisampling={0} disableNormalPass>
      <Bloom mipmapBlur intensity={theme === "light" ? 0.35 : 0.7} luminanceThreshold={0.9} luminanceSmoothing={0.2} />
      <Vignette offset={0.3} darkness={theme === "light" ? 0.12 : 0.4} />
    </EffectComposer>
  );
}
