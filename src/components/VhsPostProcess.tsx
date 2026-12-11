import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

/**
 * VhsPostProcess v11 — Post-procesado analógico SUAVE (CERO shake, CERO parpadeo):
 *  - Viñeta nocturna cinematográfica suave (radial, sin animación).
 *  - Scanlines retro muy sutiles al 3% de opacidad (repeating-linear-gradient).
 *  - Grano de película determinista mínimo (opacity 0.04).
 *  - SIN translate/rotate oscilatorios, SIN aberración cromática agresiva,
 *    SIN flashes estroboscópicos.
 */

interface VhsPostProcessProps {
  children?: React.ReactNode;
  intensity?: number;
}

const GrainLayer: React.FC<{ opacity: number }> = ({ opacity }) => {
  const frame = useCurrentFrame();
  return (
    <svg
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}
    >
      <defs>
        <filter id="vhs-grain-v11" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            seed={frame % 37}
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix in="noise" type="saturate" values="0" />
        </filter>
      </defs>
      <rect x="0" y="0" width="1080" height="1920" filter="url(#vhs-grain-v11)" />
    </svg>
  );
};

export const VhsPostProcess: React.FC<VhsPostProcessProps> = ({
  children,
  intensity = 1,
}) => {
  const i = Math.max(0, Math.min(1, intensity));

  return (
    <AbsoluteFill>
      {children}

      {/* Scanlines retro muy sutiles (3%) */}
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(to bottom, rgba(0,0,0,0.5) 0px, rgba(0,0,0,0.5) 1px, transparent 1px, transparent 4px)",
          opacity: 0.03,
          pointerEvents: "none",
        }}
      />

      {/* Grano de película determinista mínimo */}
      <GrainLayer opacity={0.04} />

      {/* Viñeta nocturna cinematográfica suave */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, transparent 54%, rgba(3,5,9,${0.5 * i}) 86%, rgba(0,0,0,${0.92 * i}) 100%)`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
