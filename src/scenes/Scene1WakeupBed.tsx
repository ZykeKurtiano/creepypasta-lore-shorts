import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { HumanBase } from "../components/stock/HumanBase";
import { RakeRig } from "../components/stock/RakeRig";
import {
  BedBackLayer,
  BedFrontBlanket,
} from "../components/stock/RakeProps";
import { FONT_MONO } from "../components/SafeZone";

/**
 * Scene1WakeupBed (frames 0–177, 0.00–5.90s) — El Despertar al Pie de la Cama.
 *
 * Dormitorio nocturno 100% vectorial (#0a0e16 / #131c2e): pared con zócalo y
 * piso de madera, gran ventana con persianas que proyecta franjas diagonales
 * de luz lunar fría (#7e96b8), y mesita de noche con reloj digital rojo
 * 03:14. La madre (izquierda) despierta sobresaltada dentro de la cama 2.5D
 * mientras The Rake acecha agazapado al pie del colchón (derecha).
 *
 * Cámara fluida SIN SHAKE: Plano General (scale 1.0 → 1.08) → Zoom
 * cinematográfico suave (1.08 → 2.2) hacia las cuencas vacías del Rake,
 * todo con Easing.inOut(Easing.cubic).
 */

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// --- Layout de mundo (lienzo 1080×1920) ------------------------------
const BED_TOP = 1120;
const BED_WIDTH = 960;
const BED_LEFT = (1080 - BED_WIDTH) / 2; // 60

const MOTHER = { left: 200, top: 920, width: 340 }; // escala = 604/640

// The Rake (facing="left" → cabeza a la izquierda, mirando a la madre).
const RAKE = { left: 590, top: 920, width: 420 }; // alto = 460, pies en 1340
const RAKE_EYE = { x: 702, y: 1108 }; // cuencas en coordenadas de mundo

const CAM_CENTER = { x: 540, y: 960 };
const CAM_ANCHOR_END = { x: 540, y: 900 };

// Motas de polvo iluminadas por la luna (deterministas).
const DUST = Array.from({ length: 26 }, (_, i) => ({
  x: 80 + random(i * 3 + 1) * 900,
  y0: 320 + random(i * 7 + 2) * 1080,
  r: 1.4 + random(i * 5 + 3) * 2.4,
  speed: 0.06 + random(i * 9 + 4) * 0.14,
  phase: random(i * 13 + 5) * 1200,
  sway: (random(i * 11 + 7) - 0.5) * 26,
}));

/** Mesita de noche vectorial con reloj digital rojo 03:14 (zona segura). */
const Nightstand: React.FC = () => (
  <div style={{ position: "absolute", left: 60, top: 1006, width: 132, height: 200 }}>
    {/* Reloj digital rojo diegético */}
    <div
      style={{
        position: "absolute",
        left: 6,
        top: -64,
        width: 120,
        textAlign: "center",
        fontFamily: FONT_MONO,
        fontWeight: 700,
        fontSize: 30,
        letterSpacing: 2,
        color: "#DC2626",
        textShadow: "0 0 16px rgba(220,38,38,0.65), 0 0 34px rgba(220,38,38,0.3)",
      }}
    >
      03:14
    </div>
    <svg viewBox="0 0 132 200" width="100%" height="100%" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="s1-nightwood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A1D16" />
          <stop offset="100%" stopColor="#120C08" />
        </linearGradient>
      </defs>
      {/* Tablero */}
      <rect x="2" y="0" width="128" height="20" rx="4" fill="url(#s1-nightwood)" stroke="#05070C" strokeWidth="3" />
      <rect x="8" y="18" width="116" height="6" rx="2" fill="#0A0705" opacity="0.8" />
      {/* Cajón */}
      <rect x="12" y="30" width="108" height="46" rx="5" fill="#1B110A" stroke="#05070C" strokeWidth="2.6" />
      <circle cx="66" cy="53" r="5" fill="#7E96B8" opacity="0.35" />
      {/* Patas */}
      <rect x="12" y="84" width="12" height="116" rx="4" fill="#140D08" stroke="#05070C" strokeWidth="2.4" />
      <rect x="108" y="84" width="12" height="116" rx="4" fill="#140D08" stroke="#05070C" strokeWidth="2.4" />
    </svg>
  </div>
);

export const Scene1WakeupBed: React.FC = () => {
  const frame = useCurrentFrame();

  // --- Cámara fluida SIN SHAKE ---------------------------------------
  let scale: number;
  let fx: number;
  let fy: number;
  let ax: number;
  let ay: number;

  if (frame <= 90) {
    const k = interpolate(frame, [0, 90], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      ...CLAMP,
    });
    scale = 1 + 0.08 * k;
    fx = CAM_CENTER.x;
    fy = CAM_CENTER.y;
    ax = CAM_CENTER.x;
    ay = CAM_CENTER.y;
  } else {
    const k = interpolate(frame, [90, 177], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      ...CLAMP,
    });
    scale = 1.08 + (2.2 - 1.08) * k;
    fx = CAM_CENTER.x + (RAKE_EYE.x - CAM_CENTER.x) * k;
    fy = CAM_CENTER.y + (RAKE_EYE.y - CAM_CENTER.y) * k;
    ax = CAM_CENTER.x + (CAM_ANCHOR_END.x - CAM_CENTER.x) * k;
    ay = CAM_CENTER.y + (CAM_ANCHOR_END.y - CAM_CENTER.y) * k;
  }

  const TX = ax - fx * scale;
  const TY = ay - fy * scale;

  // --- Actuación de la madre -----------------------------------------
  const emotion = frame < 55 ? "startled" : "panic";
  const headTurnOffset = interpolate(frame, [0, 55], [0, 0.8], { ...CLAMP });
  const eyeLookX = interpolate(frame, [30, 70], [0, 0.9], { ...CLAMP });

  // --- The Rake agazapado al pie -------------------------------------
  const rakeOpacity = interpolate(frame, [0, 26], [0.55, 0.96], { ...CLAMP });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      {/* Mundo 2.5D bajo la cámara */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${TX.toFixed(2)}px, ${TY.toFixed(
            2
          )}px) scale(${scale.toFixed(4)})`,
          transformOrigin: "0 0",
        }}
      >
        {/* 1. Dormitorio nocturno 100% vectorial */}
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient id="s1-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0A0E16" />
              <stop offset="78%" stopColor="#101A2A" />
              <stop offset="100%" stopColor="#131C2E" />
            </linearGradient>
            <linearGradient id="s1-floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#241A10" />
              <stop offset="100%" stopColor="#0A0E16" />
            </linearGradient>
            <linearGradient id="s1-glass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7E96B8" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#7E96B8" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Pared */}
          <rect x="0" y="0" width="1080" height="1480" fill="url(#s1-wall)" />
          {/* Zócalo */}
          <rect x="0" y="1432" width="1080" height="48" fill="#0E1726" />
          <line x1="0" y1="1432" x2="1080" y2="1432" stroke="#7E96B8" strokeWidth="2" opacity="0.25" />
          {/* Piso de madera */}
          <rect x="0" y="1480" width="1080" height="440" fill="url(#s1-floor)" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line
              key={i}
              x1="0"
              y1={1530 + i * 68}
              x2="1080"
              y2={1530 + i * 68}
              stroke="#0A0705"
              strokeWidth="2.5"
              opacity="0.55"
            />
          ))}
          {/* Vetas verticales del piso */}
          {[150, 320, 470, 610, 760, 900].map((x, i) => (
            <line
              key={i}
              x1={x}
              y1="1480"
              x2={x + (i % 2 ? -18 : 22)}
              y2="1920"
              stroke="#120C08"
              strokeWidth="3"
              opacity="0.4"
            />
          ))}

          {/* Ventana con marco */}
          <rect x="368" y="238" width="344" height="500" rx="8" fill="#05070C" stroke="#1B2434" strokeWidth="10" />
          <rect x="384" y="254" width="312" height="468" fill="url(#s1-glass)" />
          {/* Resplandor lunar en el vidrio */}
          <ellipse cx="520" cy="360" rx="130" ry="120" fill="#A8C2E0" opacity="0.12" />
          {/* Travesaño central */}
          <rect x="384" y="478" width="312" height="10" fill="#05070C" />
          {/* Persianas (laminillas horizontales) */}
          {Array.from({ length: 11 }, (_, i) => (
            <rect
              key={i}
              x="384"
              y={262 + i * 42}
              width="312"
              height="8"
              rx="3"
              fill="#05070C"
              opacity="0.88"
            />
          ))}
          {/* Pared circundante oscura */}
          <rect x="0" y="0" width="1080" height="238" fill="#0A0E16" />
        </svg>

        {/* 2. Haz de luz lunar diagonal desde la ventana */}
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <polygon
            points="420,738 660,738 950,1600 210,1600"
            fill="#7E96B8"
            opacity="0.07"
            style={{ mixBlendMode: "screen" }}
          />
        </svg>

        {/* 3. Cama 2.5D (capa trasera) */}
        <div
          style={{
            position: "absolute",
            left: BED_LEFT,
            top: BED_TOP,
            width: BED_WIDTH,
            height: BED_WIDTH * (420 / 920),
          }}
        >
          <BedBackLayer style={{ width: "100%", height: "100%" }} />
        </div>

        {/* 4. Madre sentada dentro de la cama (izquierda) */}
        <HumanBase
          variant="mother"
          outfit="pajama"
          pose="sit_bed_alert"
          emotion={emotion}
          facing="right"
          hideLowerLegs
          showShadow={false}
          headTurnOffset={headTurnOffset}
          eyeLookX={eyeLookX}
          rimColor="#7E96B8"
          idPrefix="s1-mother"
          style={{
            position: "absolute",
            left: MOTHER.left,
            top: MOTHER.top,
            width: MOTHER.width,
            height: MOTHER.width * (640 / 360),
          }}
        />

        {/* 5. Colcha delantera cubriendo sus piernas */}
        <div
          style={{
            position: "absolute",
            left: BED_LEFT,
            top: BED_TOP,
            width: BED_WIDTH,
            height: BED_WIDTH * (420 / 920),
          }}
        >
          <BedFrontBlanket style={{ width: "100%", height: "100%" }} />
        </div>

        {/* 6. Mesita de noche con reloj digital (primer plano izquierdo) */}
        <Nightstand />

        {/* 7. The Rake agazapado al pie del colchón (derecha) */}
        <RakeRig
          mode="perched_bed"
          facing="left"
          eyeGlint={0.75}
          rimColor="#7E96B8"
          idPrefix="s1-rake"
          style={{
            position: "absolute",
            left: RAKE.left,
            top: RAKE.top,
            width: RAKE.width,
            height: RAKE.width * (460 / 420),
            opacity: rakeOpacity,
          }}
        />

        {/* 8. Franjas diagonales de luz lunar sobre cama y piso */}
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <polygon
              key={i}
              points={`${520 + i * 66},1120 ${560 + i * 66},1120 ${300 + i * 66},1920 ${260 + i * 66},1920`}
              fill="#7E96B8"
              opacity={0.05 + i * 0.012}
              style={{ mixBlendMode: "screen" }}
            />
          ))}
        </svg>

        {/* 9. Polvo iluminado por la luna */}
        {DUST.map((d, i) => {
          const y = d.y0 - ((frame * d.speed + d.phase) % 1200);
          const x = d.x + Math.sin(frame * 0.02 + i * 1.3) * d.sway;
          const op = 0.06 + 0.18 * Math.abs(Math.sin(frame * 0.05 + i * 1.1));
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                top: y,
                left: x,
                width: d.r * 2,
                height: d.r * 2,
                borderRadius: d.r,
                background: "#CFE3F5",
                opacity: op,
                boxShadow: "0 0 6px rgba(190,220,245,0.5)",
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
