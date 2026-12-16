import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

/**
 * VhsPostProcess v11 — Post-procesado de celuloide SIN SHAKE (Estándar v11).
 *
 * CERO translate, CERO rotate, CERO temblor/shake sobre la cámara o el cuadro.
 * Solo tres capas sutiles y limpias apiladas sobre `AbsoluteFill`
 * (`pointerEvents: "none"`, `zIndex: 30`):
 *
 *   1. Viñeta vintage radial suave (transparente al centro → negro 0.48 en bordes).
 *   2. Grano de película determinista muy ligero (SVG `feTurbulence`, máx 0.055).
 *   3. Exactamente 3 rayas finas verticales de celuloide desplazándose suavemente
 *      con opacidad máxima 0.04 (4%), sin sacudir jamás el cuadro.
 *
 * Los defectos de película son únicamente polvo tenue, grano suave y rayas
 * verticales sutiles; no hay vibración constante en ningún punto.
 */

const GRAIN_OPACITY = 0.055;
const STRIPE_OPACITIES = [0.04, 0.03, 0.04];
const STRIPE_DRIFT = [0.16, 0.11, 0.21];

const GrainLayer: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg
      width="100%"
      height="100%"
      style={{
        position: "absolute",
        inset: 0,
        opacity: GRAIN_OPACITY,
        pointerEvents: "none",
      }}
    >
      <defs>
        <filter id="vhs-grain-v11" x="0%" y="0%" width="100%" height="100%">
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
      <rect x="0" y="0" width="1080" height="1920" filter="url(#vhs-grain-v11)" />
    </svg>
  );
};

export const VhsPostProcess: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ zIndex: 30, pointerEvents: "none" }}>
      {/* 1. Viñeta vintage radial limpia */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 44%, rgba(0,0,0,0.18) 70%, rgba(0,0,0,0.48) 100%)",
        }}
      />

      {/* 2. Grano de película determinista muy ligero */}
      <GrainLayer />

      {/* 3. Rayas finas verticales de celuloide (2–3, desplazamiento suave) */}
      {STRIPE_OPACITIES.map((opacity, i) => {
        // Desplazamiento lento y continuo hacia la izquierda, sin sacudida.
        const drift = (frame * STRIPE_DRIFT[i] + i * 360) % 1080;
        const width = 2 + (i % 2);
        return (
          <div
            key={`cell-${i}`}
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: drift - width / 2,
              width,
              background:
                i === 1
                  ? "rgba(210,218,232,0.9)"
                  : "rgba(8,8,10,0.9)",
              opacity,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
