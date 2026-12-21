import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

/**
 * VhsPostProcess — Post-procesado cinematográfico SIN SHAKE (Estándar v12).
 *
 * Aplica únicamente:
 *  - viñeta cinematográfica suave (radial-gradient),
 *  - grano de película sutil SVG determinista (feTurbulence, opacity 0.035),
 *  - scanlines finas al 4%.
 *
 * PROHIBIDO cualquier translate/rotate/skew global o parpadeo agresivo.
 */

const GrainLayer: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0, opacity: 0.035, pointerEvents: "none" }}
    >
      <defs>
        <filter id="vhs-grain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="2"
            seed={frame % 61}
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix in="noise" type="saturate" values="0" />
        </filter>
      </defs>
      <rect x="0" y="0" width="1080" height="1920" filter="url(#vhs-grain)" />
    </svg>
  );
};

export const VhsPostProcess: React.FC = () => {
  return (
    <AbsoluteFill style={{ zIndex: 60, pointerEvents: "none" }}>
      {/* Grano de película sutil determinista */}
      <GrainLayer />

      {/* Scanlines finas al 4% */}
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(to bottom, rgba(0,0,0,0.35) 0px, rgba(0,0,0,0.35) 1px, transparent 1px, transparent 4px)",
          opacity: 0.04,
        }}
      />

      {/* Viñeta cinematográfica suave */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 52%, rgba(2,3,5,0.5) 86%, rgba(0,0,0,0.92) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
