import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

/**
 * VhsPostProcess — Post-procesado analógico v12 (SIN SHAKE):
 *  - Viñeta cavernosa radial profunda (pointerEvents: none).
 *  - Grano cinematográfico SVG sutil determinista (opacity 0.045).
 *  - Scanlines horizontales mínimas al 3% de opacidad (opacity 0.03).
 *
 *  CERO `translate`, CERO `rotate`, CERO temblor/shake global,
 *  CERO aberración cromática global y CERO HUD invasivo.
 *  Todo el movimiento de cámara lo ejecutan las escenas mediante
 *  zooms y paneos suaves motivados (`Easing.inOut(Easing.cubic)`).
 */

const GrainLayer: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0, opacity: 0.045, pointerEvents: "none" }}
    >
      <defs>
        <filter id="tc-grain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            seed={frame % 97}
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix in="noise" type="saturate" values="0" />
        </filter>
      </defs>
      <rect x="0" y="0" width="1080" height="1920" filter="url(#tc-grain)" />
    </svg>
  );
};

export const VhsPostProcess: React.FC = () => {
  return (
    <AbsoluteFill style={{ zIndex: 60, pointerEvents: "none" }}>
      {/* Grano cinematográfico sutil determinista */}
      <GrainLayer />

      {/* Scanlines horizontales mínimas al 3% */}
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(to bottom, rgba(0,0,0,0.5) 0px, rgba(0,0,0,0.5) 1px, transparent 1px, transparent 3px)",
          opacity: 0.03,
        }}
      />

      {/* Viñeta cavernosa radial profunda */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 46%, rgba(3,4,7,0.55) 78%, rgba(0,0,0,0.94) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
