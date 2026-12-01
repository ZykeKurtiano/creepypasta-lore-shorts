import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

/**
 * VhsPostProcess — Post-procesado analógico limpio y ESTABLE (CERO SHAKE).
 *
 * Reglas AGENTS.md §2 (CERO screen shake): PROHIBIDO aplicar translate/rotate
 * de temblor continuo. Aquí no hay desplazamientos, bandas rodantes ni
 * aberraciones cromáticas que muevan la pantalla. Solo:
 *   - viñeta cinematográfica radial oscura suave en bordes,
 *   - scanlines CRT horizontales sutiles al 4% de opacidad,
 *   - grano fílmico determinista muy sutil (opacity <= 0.05),
 *   - borde sutil de cristal CRT en las esquinas.
 */

const GrainLayer: React.FC = () => {
  const frame = useCurrentFrame();
  // Seed determinista que cicla (grano vivo, jamás temblor de pantalla).
  const seed = frame % 97;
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
            seed={seed}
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
      {/* Grano de película determinista muy sutil */}
      <GrainLayer />

      {/* Scanlines CRT horizontales sutiles (4% de opacidad) */}
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(to bottom, rgba(0,0,0,0.32) 0px, rgba(0,0,0,0.32) 1px, transparent 1px, transparent 3px)",
          opacity: 0.04,
        }}
      />

      {/* Viñeta cinematográfica radial oscura suave */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(2,3,5,0.48) 84%, rgba(0,0,0,0.94) 100%)",
        }}
      />

      {/* Borde sutil de cristal CRT (esquinas oscurecidas + marco interior) */}
      <AbsoluteFill
        style={{
          boxShadow: "inset 0 0 110px 16px rgba(0,0,0,0.55)",
        }}
      />
      {/* Reflejo tenue de cristal en la esquina superior */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 20% 14%, rgba(198,228,255,0.06), transparent 52%)",
        }}
      />
    </AbsoluteFill>
  );
};
