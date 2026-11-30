import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FONT_MONO } from "./SafeZone";

/**
 * VhsPostProcess — Post-procesado analógico estilo cinta VHS (Estándar v10 — CERO SHAKE).
 *
 * PROHIBIDO translate(sin/cos) o rotate(sin) de temblor global. Únicamente:
 *  - viñeta radial suave en bordes (rgba(4,3,10,0.65) en los extremos),
 *  - grano estático determinista ligerísimo (opacity 0.035),
 *  - scanlines horizontales muy sutiles al 4% (opacity 0.04),
 *  - HUD minimalista centrado en top: 296 (paddingInline 90):
 *      ● REC  HH:MM:SS:FF  LAVENDER // 1996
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
        opacity: 0.035,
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

const pad = (n: number): string => String(n).padStart(2, "0");

export const VhsPostProcess: React.FC = () => {
  const frame = useCurrentFrame();

  // Timecode HH:MM:SS:FF.
  const totalSec = Math.floor(frame / 30);
  const hh = Math.floor(totalSec / 3600);
  const mm = Math.floor((totalSec % 3600) / 60);
  const ss = totalSec % 60;
  const ff = frame % 30;
  const timecode = `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
  const recBlink = Math.floor(frame / 9) % 2 === 0 ? 1 : 0.28;

  return (
    <AbsoluteFill style={{ zIndex: 60, pointerEvents: "none" }}>
      {/* Grano de película estático y determinista (muy sutil) */}
      <GrainLayer />

      {/* Líneas de escaneo horizontales sutiles (4%) */}
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(to bottom, rgba(0,0,0,0.3) 0px, rgba(0,0,0,0.3) 1px, transparent 1px, transparent 3px)",
          opacity: 0.04,
        }}
      />

      {/* Viñeta radial limpia en bordes */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 56%, rgba(4,3,10,0.65) 88%, rgba(0,0,0,0.9) 100%)",
        }}
      />

      {/* HUD diegético mínimo: ● REC + timecode + LAVENDER // 1996 */}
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
          <span style={{ color: "#A78BFA", opacity: 0.7 }}>
            &nbsp;&nbsp;LAVENDER&nbsp;//&nbsp;1996
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
