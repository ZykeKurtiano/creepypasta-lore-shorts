import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TreasureIslandBasementBg } from "../components/stock/AbandonedParkWorldRigs";
import { PoliceCaseFileOverlay } from "../components/stock/AbandonedDisneyProps";
import { HumanBase } from "../components/stock/HumanBase";
import { FONT_MONO, SafeCentered } from "../components/SafeZone";

/**
 * Scene4FloridaBasement2007 (frames globales 1658–1962, local 0–304).
 *
 * Beat A (0–105): fondo nocturno policial con destellos azul/rojo distantes y
 *   el expediente policial entrando con spring seco + ficha de fecha
 *   "TREASURE ISLAND, FLORIDA — 2007" en Zona Segura superior.
 * Beat B (105–250): sótano húmedo con tocadiscos girando solo y ondas sonoras
 *   doradas; Steven Jared (steven_jared) avanza grabando con su miniDV.
 * Beat C (250–304): en local 264, una palanca metálica vectorial golpea en
 *   primer plano el candado oxidado (padlockBroken 0 -> 1 en 22 frames) y la
 *   puerta trasera comienza a abrirse (backDoorOpen 0.12 -> 0.55).
 */

const BEAT_B = 105;
const BEAT_C = 250;
const PADLOCK_BREAK = 264; // BEATS.padlockBreakFrame (1922) - 1658

// Polvo determinista flotando en el haz de la cámara del sótano.
const BASEMENT_DUST = Array.from({ length: 8 }, (_, i) => ({
  x0: 120 + ((i * 157) % 760),
  r: 2 + (i % 3),
  speed: 0.4 + (i % 4) * 0.12,
  phase: i * 53,
}));

export const Scene4FloridaBasement2007: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- Beat A: entrada con spring seco del expediente policial ---
  const caseEnter = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 230, mass: 0.7 },
  });
  const caseScale = interpolate(caseEnter, [0, 1], [0.86, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const caseY = interpolate(caseEnter, [0, 1], [820, 760], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const caseOpacity = Math.min(1, caseEnter * 1.6);
  const datePlateOpacity = interpolate(frame, [10, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Destellos de patrulla rojo/azul distantes (alternancia determinista).
  const redPulse = Math.floor(frame / 9) % 2 === 0 ? 0.5 : 0.14;
  const bluePulse = Math.floor(frame / 9) % 2 === 0 ? 0.14 : 0.5;

  // --- Beat B/C: Steven avanza grabando y rompe el candado ---
  const stevenX = interpolate(frame, [BEAT_B, BEAT_B + 130], [150, 310], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // El candado roto cae por gravedad y suelta chispas (lo anima el stock).
  const padlockBroken = interpolate(
    frame,
    [PADLOCK_BREAK, PADLOCK_BREAK + 22],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const backDoorOpen = interpolate(
    frame,
    [PADLOCK_BREAK + 6, PADLOCK_BREAK + 40],
    [0.12, 0.55],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Palanca metálica vectorial en primer plano golpeando el candado (spring seco).
  const strike = spring({
    frame: Math.max(0, frame - (PADLOCK_BREAK - 8)),
    fps,
    config: { damping: 10, stiffness: 300, mass: 0.85 },
  });
  const crowbarRot = interpolate(strike, [0, 1], [-64, 10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const crowbarX = interpolate(strike, [0, 1], [700, 845], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const crowbarY = interpolate(strike, [0, 1], [1078, 1140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const impactFlash = interpolate(
    frame,
    [PADLOCK_BREAK, PADLOCK_BREAK + 5, PADLOCK_BREAK + 18],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const goldenPulse = 0.55 + 0.45 * Math.sin(frame * 0.1);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, overflow: "hidden" }}
      >
        <defs>
          <linearGradient id="s4-night" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#060a14" />
            <stop offset="50%" stopColor="#0a1220" />
            <stop offset="100%" stopColor="#04060b" />
          </linearGradient>
          <radialGradient id="s4-redPatrol" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="s4-bluePatrol" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="s4-goldWaves" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </radialGradient>
        </defs>

        {frame < BEAT_B ? (
          /* ------------------------- BEAT A: expediente policial nocturno ------------------------- */
          <g>
            <rect x="0" y="0" width="1080" height="1920" fill="url(#s4-night)" />

            {/* Ruinas lejanas silueteadas al fondo */}
            <g fill="#0b111c" opacity="0.85">
              <path d="M 0 1180 L 0 880 Q 90 820 170 880 L 170 1180 Z" />
              <path d="M 360 1180 L 360 720 Q 540 560 720 720 L 720 1180 Z" />
              <path d="M 900 1180 L 900 900 Q 990 840 1080 900 L 1080 1180 Z" />
            </g>
            <rect x="0" y="1180" width="1080" height="740" fill="#070a11" />

            {/* Destellos de patrulla rojo/azul distantes */}
            <ellipse cx="180" cy="860" rx="360" ry="430" fill="url(#s4-redPatrol)" opacity={redPulse} />
            <ellipse cx="900" cy="860" rx="360" ry="430" fill="url(#s4-bluePatrol)" opacity={bluePulse} />

            {/* Expediente policial entrando con spring seco */}
            <g
              transform={`translate(540, ${caseY}) scale(${0.95 * caseScale})`}
              opacity={caseOpacity}
            >
              <PoliceCaseFileOverlay
                x={0}
                y={0}
                scale={1}
                showUnsolvedStamp={false}
                stampFrame={18}
              />
            </g>
          </g>
        ) : (
          /* ------------------------- BEAT B + C: sótano húmedo, tocadiscos y candado ------------------------- */
          <g>
            <TreasureIslandBasementBg
              vinylSpin
              padlockBroken={padlockBroken}
              backDoorOpen={backDoorOpen}
              showForensicTape={false}
              showCamcorderHud
            />

            {/* Énfasis dorado de las ondas sonoras saliendo del tocadiscos */}
            <ellipse cx="287" cy="1112" rx="190" ry="150" fill="url(#s4-goldWaves)" opacity={goldenPulse} />

            {/* Polvo flotando en el haz de la cámara */}
            {BASEMENT_DUST.map((d, i) => {
              const y = 620 + ((i * 173 + frame * d.speed) % 620);
              const x = d.x0 + Math.sin(frame * 0.05 + i) * 30;
              return (
                <circle
                  key={`s4d-${i}`}
                  cx={x}
                  cy={y}
                  r={d.r}
                  fill="#fef3c7"
                  opacity={0.14 + 0.18 * Math.abs(Math.sin(frame * 0.09 + i))}
                />
              );
            })}

            <HumanBase
              preset="steven_jared"
              pose="film_ruins"
              emotion="intense"
              facing="right"
              x={stevenX}
              y={935}
              scale={0.96}
              showContactShadow
              rimLightColor="#fde68a"
            />

            {/* Palanca metálica vectorial en primer plano golpeando el candado */}
            {frame >= BEAT_C && (
              <g transform={`translate(${crowbarX}, ${crowbarY}) rotate(${crowbarRot})`}>
                <rect x="-10" y="-172" width="20" height="176" rx="7" fill="#475569" stroke="#090c12" strokeWidth="3.5" />
                <path d="M -10 -172 Q -12 -202 -36 -194 L -38 -172 L -18 -168 Z" fill="#b91c1c" stroke="#090c12" strokeWidth="2.6" />
                <line x1="-3" y1="-160" x2="-3" y2="-8" stroke="#94a3b8" strokeWidth="2.4" opacity="0.6" />
                <rect x="-15" y="-4" width="30" height="16" rx="5" fill="#1f2937" stroke="#090c12" strokeWidth="2.8" />
              </g>
            )}

            {/* Destello de impacto al romper el candado */}
            {impactFlash > 0 && (
              <g>
                <circle cx="855" cy="985" r="130" fill="#fef9c3" opacity={impactFlash * 0.85} />
                <circle cx="855" cy="985" r="60" fill="#ffffff" opacity={impactFlash * 0.9} />
              </g>
            )}
          </g>
        )}
      </svg>

      {/* Ficha de fecha en Zona Segura superior */}
      {frame < BEAT_B && (
        <SafeCentered top={325} zIndex={6}>
          <div
            style={{
              display: "inline-block",
              opacity: datePlateOpacity,
              fontFamily: FONT_MONO,
              fontSize: 23,
              fontWeight: 700,
              letterSpacing: 4,
              color: "#f8fafc",
              textShadow: "0 2px 14px rgba(0,0,0,0.95)",
              border: "1px solid rgba(56,189,248,0.4)",
              borderLeft: "5px solid #3b82f6",
              borderRight: "5px solid #ef4444",
              borderRadius: 6,
              padding: "10px 26px",
              background: "rgba(4,6,10,0.66)",
            }}
          >
            TREASURE ISLAND, FLORIDA — 2007
          </div>
        </SafeCentered>
      )}
    </AbsoluteFill>
  );
};
