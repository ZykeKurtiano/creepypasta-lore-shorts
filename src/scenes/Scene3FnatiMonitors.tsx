import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FnatiMonitorWall } from "../components/stock/AbandonedParkWorldRigs";
import { PoliceCaseFileOverlay } from "../components/stock/AbandonedDisneyProps";
import { FONT_MONO, SafeCentered } from "../components/SafeZone";

/**
 * Scene3FnatiMonitors (frames globales 1378–1658, local 0–280).
 *
 * Beat A (0–185): muro de monitores CRT FNaTI en caos rotado que hace
 *   "Chaos -> Snap" a cuadrícula bloqueada (local 85), con Photo-Negative
 *   Mickey saltando de cámara entre parpadeos de señal.
 * Beat B (185–280): consola oscura con carpeta de archivo policial que
 *   desliza desde abajo/derecha y banner "2007·2012 · RETAKE POLICIAL".
 */

const SNAP_FRAME = 85;
const BEAT_B = 185;

export const Scene3FnatiMonitors: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- Beat A: Chaos -> Snap ---
  const snapSpring = spring({
    frame: frame - SNAP_FRAME,
    fps,
    config: { damping: 12, stiffness: 200, mass: 0.8 },
  });
  const snapProgress = Math.max(0, Math.min(1, snapSpring));

  // Photo-Negative Mickey salta de habitación cada ~36 frames (1 -> 2 -> 3 -> 4).
  const activeCam = (Math.floor(frame / 36) % 4 + 1) as 1 | 2 | 3 | 4;

  // --- Beat B: carpeta policial deslizando desde abajo/derecha ---
  const caseProg = interpolate(frame, [BEAT_B, BEAT_B + 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const caseX = interpolate(caseProg, [0, 1], [820, 540]);
  const caseY = interpolate(caseProg, [0, 1], [1060, 760]);
  const caseOpacity = interpolate(caseProg, [0, 0.35, 1], [0, 1, 1]);
  const bannerOpacity = interpolate(frame, [BEAT_B + 18, BEAT_B + 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Luz de patrulla roja/azul parpadeante sutil (determinista).
  const redPulse = Math.floor(frame / 9) % 2 === 0 ? 0.3 : 0.12;
  const bluePulse = Math.floor(frame / 9) % 2 === 0 ? 0.12 : 0.3;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, overflow: "hidden" }}
      >
        <defs>
          <linearGradient id="s3-consoleBg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#050b10" />
            <stop offset="55%" stopColor="#091520" />
            <stop offset="100%" stopColor="#04080c" />
          </linearGradient>
          <radialGradient id="s3-redPatrol" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="s3-bluePatrol" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </radialGradient>
        </defs>

        {frame < BEAT_B ? (
          /* ------------------------- BEAT A: Chaos -> Snap ------------------------- */
          <FnatiMonitorWall snapProgress={snapProgress} activeCam={activeCam} />
        ) : (
          /* ------------------------- BEAT B: consola oscura + carpeta policial ------------------------- */
          <g>
            <rect x="0" y="0" width="1080" height="1920" fill="url(#s3-consoleBg)" />

            {/* Paneles de consola oscura */}
            <g stroke="#112233" strokeWidth="3" opacity="0.85">
              <line x1="0" y1="470" x2="1080" y2="470" />
              <line x1="0" y1="1260" x2="1080" y2="1260" />
              <path d="M 140 240 Q 220 430 180 540" stroke="#0f172a" strokeWidth="10" fill="none" />
              <path d="M 930 220 Q 860 410 900 540" stroke="#0f172a" strokeWidth="10" fill="none" />
            </g>

            {/* Luces de patrulla roja/azul sutiles en el fondo */}
            <ellipse cx="180" cy="900" rx="340" ry="420" fill="url(#s3-redPatrol)" opacity={redPulse} />
            <ellipse cx="900" cy="900" rx="340" ry="420" fill="url(#s3-bluePatrol)" opacity={bluePulse} />

            {/* Carpeta de archivo policial deslizando desde abajo/derecha */}
            <g opacity={caseOpacity}>
              <PoliceCaseFileOverlay
                showUnsolvedStamp
                stampFrame={BEAT_B + 40}
                x={caseX}
                y={caseY}
                scale={1}
              />
            </g>
          </g>
        )}
      </svg>

      {/* Banner superior seguro: RETAKE POLICIAL */}
      {frame >= BEAT_B && (
        <SafeCentered top={325} zIndex={6}>
          <div
            style={{
              display: "inline-block",
              opacity: bannerOpacity,
              fontFamily: FONT_MONO,
              fontSize: 23,
              fontWeight: 700,
              letterSpacing: 4,
              color: "#f8fafc",
              textShadow: "0 2px 14px rgba(0,0,0,0.95)",
              border: "1px solid rgba(239,68,68,0.5)",
              borderLeft: "5px solid #ef4444",
              borderRight: "5px solid #3b82f6",
              borderRadius: 6,
              padding: "10px 26px",
              background: "rgba(4,6,10,0.66)",
            }}
          >
            2007·2012 · RETAKE POLICIAL
          </div>
        </SafeCentered>
      )}
    </AbsoluteFill>
  );
};
