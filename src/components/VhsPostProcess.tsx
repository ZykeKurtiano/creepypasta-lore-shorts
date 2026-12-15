import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

/**
 * VhsPostProcess v11 — Post-procesado analógico estilo cinta VHS (SIN SHAKE):
 *  - grano de película ULTRA-fino y sutil (SVG feTurbulence fractalNoise,
 *    animado por seed determinista, opacity 0.045 — jamás lava los negros),
 *  - líneas de escaneo estrictamente horizontales (opacity 0.04),
 *  - una línea de tracking muy tenue rodando lentamente,
 *  - viñeta cinematográfica radial limpia en bordes.
 *
 * CERO texto "SMILE.JPG", CERO HUD invasivo en la zona de tarjetas y
 * CERO temblor global (sin translate/rotate con sin/cos).
 */

const GrainLayer: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg
      width="100%"
      height="100%"
      style={{
        position: "absolute",
        inset: 0,
        opacity: 0.045,
        pointerEvents: "none",
      }}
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
  const frame = useCurrentFrame();

  // Línea de tracking que rueda muy lentamente (sutil, sin sacudidas).
  const rollY = (frame * 0.55) % 1920;

  return (
    <AbsoluteFill style={{ zIndex: 60, pointerEvents: "none" }}>
      {/* Grano de película ultra-fino (feTurbulence) */}
      <GrainLayer />

      {/* Líneas de escaneo horizontales limpias */}
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(to bottom, rgba(0,0,0,0.32) 0px, rgba(0,0,0,0.32) 1px, transparent 1px, transparent 3px)",
          opacity: 0.04,
        }}
      />

      {/* Banda de interferencia rodante (muy tenue) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: rollY - 120,
          height: 120,
          background:
            "linear-gradient(to bottom, transparent, rgba(190,220,240,0.03), transparent)",
        }}
      />

      {/* Viñeta cinematográfica radial limpia */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(2,3,5,0.5) 88%, rgba(0,0,0,0.9) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
