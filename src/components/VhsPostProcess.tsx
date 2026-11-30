import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FONT_MONO } from "./SafeZone";

/**
 * VhsPostProcess — Post-procesado analógico estilo cinta VHS (Estándar v10):
 *  - grano de película ULTRA-fino y ESTÁTICO (SVG feTurbulence con seed fijo
 *    17, opacity 0.035 — jamás lava los negros ni parpadea),
 *  - líneas de escaneo estrictamente horizontales (opacity 0.04, sin moiré),
 *  - viñeta radial nocturna limpia en bordes,
 *  - HUD diegético mínimo (● REC + timecode + SP // THE RAKE) en zona segura.
 *
 * CERO SCREEN SHAKE: no hay translate/rotate de temblor, ni banda rodante,
 * ni aberración cromática agresiva. Todo movimiento de cámara vive en las
 * escenas con Easing.inOut(Easing.cubic).
 */

const GRAIN_SEED = 17;

/** Grano de película estático (seed fijo → patrón idéntico en cada frame). */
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
          baseFrequency="0.85"
          numOctaves="2"
          seed={GRAIN_SEED}
          stitchTiles="stitch"
          result="noise"
        />
        <feColorMatrix in="noise" type="saturate" values="0" />
      </filter>
    </defs>
    <rect x="0" y="0" width="1080" height="1920" filter="url(#vhs-grain)" />
  </svg>
);

const pad = (n: number): string => String(n).padStart(2, "0");

export const VhsPostProcess: React.FC = () => {
  const frame = useCurrentFrame();

  // Timecode HH:MM:SS:FF.
  const totalSec = Math.floor(frame / 30);
  const mm = Math.floor(totalSec / 60);
  const ss = totalSec % 60;
  const ff = frame % 30;
  const timecode = `00:00:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
  const recBlink = Math.floor(frame / 9) % 2 === 0 ? 1 : 0.28;

  return (
    <AbsoluteFill style={{ zIndex: 60, pointerEvents: "none" }}>
      {/* Grano de película ultra-fino estático (feTurbulence seed fijo) */}
      <GrainLayer />

      {/* Líneas de escaneo horizontales sutiles (4%) */}
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(to bottom, rgba(0,0,0,0.3) 0px, rgba(0,0,0,0.3) 1px, transparent 1px, transparent 3px)",
          opacity: 0.04,
        }}
      />

      {/* Viñeta radial nocturna limpia */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 52%, rgba(2,3,5,0.5) 86%, rgba(0,0,0,0.92) 100%)",
        }}
      />

      {/* HUD diegético mínimo: ● REC + timecode (zona segura, top 296) */}
      <div
        style={{
          position: "absolute",
          top: 296,
          left: 0,
          right: 0,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          textAlign: "center",
          paddingInline: 90,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 600,
            letterSpacing: 2,
            color: "rgba(242,239,233,0.92)",
            textShadow: "0 0 8px rgba(0,0,0,0.9)",
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ color: "#DC2626", opacity: recBlink }}>●</span>
          <span style={{ opacity: 0.75 }}> REC&nbsp;&nbsp;</span>
          <span>{timecode}</span>
          <span style={{ opacity: 0.55 }}>&nbsp;&nbsp;SP&nbsp;//&nbsp;THE RAKE</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
