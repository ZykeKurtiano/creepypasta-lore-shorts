import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

/**
 * VhsPostProcess — Post-procesado analógico estilo cinta VHS (SIN SHAKE).
 *
 * Estándar v11 — únicamente tres capas, todas sutiles y deterministas:
 *  - grano de película fino (feTurbulence fractalNoise por seed determinista),
 *  - scanlines CRT estrictamente horizontales al 4% (opacity 0.04),
 *  - viñeta cinematográfica radial suave.
 *
 * CERO temblor/shake global, CERO desplazamientos RGB constantes molestos,
 * CERO textos o HUD que invadan zonas bloqueadas.
 */

const GrainLayer: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0, opacity: 0.05, pointerEvents: "none" }}
    >
      <defs>
        <filter id="vhs-grain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            seed={frame % 97}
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
      {/* Grano de película fino (feTurbulence determinista) */}
      <GrainLayer />

      {/* Scanlines CRT horizontales al 4% */}
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(to bottom, rgba(0,0,0,0.3) 0px, rgba(0,0,0,0.3) 1px, transparent 1px, transparent 3px)",
          opacity: 0.04,
        }}
      />

      {/* Viñeta cinematográfica radial suave */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 56%, rgba(2,3,5,0.42) 86%, rgba(0,0,0,0.88) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
