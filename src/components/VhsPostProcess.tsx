import React from "react";
import { AbsoluteFill } from "remotion";

/**
 * VhsPostProcess — Post-procesado analógico VHS (Estándar v11) SIN SHAKE.
 *
 * Renderiza ÚNICAMENTE una capa `pointerEvents: "none"` por encima de las
 * escenas con:
 *  - viñeta cinematográfica radial suave (rgba(2,3,8,0.68) en bordes),
 *  - scanlines CRT sutiles al 4% de opacidad (repeating-linear-gradient),
 *  - grano SVG determinista/estático al ~3.5% (feTurbulence, seed fijo).
 *
 * PROHIBIDO aplicar `transform: translate(...)` / `rotate(...)` o cualquier
 * vibración continua: esta capa es 100% estática y no mueve la cámara.
 */

/** Grano de película fino, estático y determinista (seed fijo, sin animación). */
const GrainLayer: React.FC = () => (
  <svg
    width="100%"
    height="100%"
    style={{ position: "absolute", inset: 0, opacity: 0.035, pointerEvents: "none" }}
  >
    <defs>
      <filter id="vhs-grain" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.9"
          numOctaves="2"
          seed={7}
          stitchTiles="stitch"
          result="noise"
        />
        <feColorMatrix in="noise" type="saturate" values="0" />
      </filter>
    </defs>
    <rect x="0" y="0" width="1080" height="1920" filter="url(#vhs-grain)" />
  </svg>
);

export const VhsPostProcess: React.FC = () => {
  return (
    <AbsoluteFill style={{ zIndex: 60, pointerEvents: "none" }}>
      {/* Grano SVG determinista (sin jitter, sin translate) */}
      <GrainLayer />

      {/* Scanlines CRT horizontales sutiles al 4% */}
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(to bottom, rgba(0,0,0,1) 0px, rgba(0,0,0,1) 1px, transparent 1px, transparent 4px)",
          opacity: 0.04,
        }}
      />

      {/* Viñeta cinematográfica radial suave */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 52%, rgba(2,3,8,0.42) 80%, rgba(2,3,8,0.68) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
