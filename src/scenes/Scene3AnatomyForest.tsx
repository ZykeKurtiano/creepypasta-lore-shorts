import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { RakeRig } from "../components/stock/RakeRig";
import { AnalyticsMagnifier } from "../components/stock/RakeProps";
import { pinePath } from "../components/ForestParallax25D";
import { FONT_MONO } from "../components/SafeZone";

/**
 * Scene3AnatomyForest (frames 853–1089, 28.43–36.30s) — Anatomía de la
 * criatura en un claro de bosque nocturno minimalista.
 *
 * 3 planos de pinos vectoriales (#070b12, #0e1726, #18263b), luna llena fría
 * (#7e96b8), suelo oscuro y 2 capas lentas de niebla horizontal. The Rake
 * (shadow_closeup, gran presencia centrada en x=540) emerge de la niebla.
 * Zooms suaves SIN SHAKE (Easing.inOut cubic): medio-general → cuencas
 * (2.3x) → garras (2.3x).
 */

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// --- Layout del Rake (shadow_closeup, centrado en x=540) -------------
const RAKE = { left: 160, top: 200, width: 760 };
const RAKE_SCALE = RAKE.width / 420; // 1.8095
const EYES = { x: RAKE.left + 210 * RAKE_SCALE, y: RAKE.top + 140 * RAKE_SCALE }; // (540, 453)
const HANDS = { x: RAKE.left + 210 * RAKE_SCALE, y: RAKE.top + 430 * RAKE_SCALE }; // (540, 978)

const CAM_CENTER = { x: 540, y: 700 };
const CAM_ANCHOR_END = { x: 540, y: 900 };

// Pinos deterministas por capa.
const makePines = (seed: number, count: number, minH: number, maxH: number) =>
  Array.from({ length: count }, (_, i) => ({
    x: 30 + random(seed + i * 17.3) * 1020,
    w: 70 + random(seed + i * 7.1) * 100,
    h: minH + random(seed + i * 31.7) * (maxH - minH),
  }));

const BACK_PINES = makePines(11, 14, 380, 720);
const MID_PINES = makePines(23, 10, 620, 960);
const FRONT_PINES = makePines(37, 8, 860, 1180);

export const Scene3AnatomyForest: React.FC = () => {
  const frame = useCurrentFrame();

  // --- Cámara fluida SIN SHAKE ---------------------------------------
  let scale: number;
  let fx: number;
  let fy: number;
  let ax: number;
  let ay: number;

  if (frame <= 98) {
    const k = interpolate(frame, [0, 98], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      ...CLAMP,
    });
    scale = 1 + 0.12 * k;
    fx = CAM_CENTER.x;
    fy = CAM_CENTER.y;
    ax = CAM_CENTER.x;
    ay = CAM_CENTER.y;
  } else if (frame <= 156) {
    const k = interpolate(frame, [98, 156], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      ...CLAMP,
    });
    scale = 1.12 + (2.3 - 1.12) * k;
    fx = CAM_CENTER.x + (EYES.x - CAM_CENTER.x) * k;
    fy = CAM_CENTER.y + (EYES.y - CAM_CENTER.y) * k;
    ax = CAM_CENTER.x + (CAM_ANCHOR_END.x - CAM_CENTER.x) * k;
    ay = CAM_CENTER.y + (CAM_ANCHOR_END.y - CAM_CENTER.y) * k;
  } else {
    const k = interpolate(frame, [156, 236], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      ...CLAMP,
    });
    scale = 2.3;
    fx = EYES.x + (HANDS.x - EYES.x) * k;
    fy = EYES.y + (HANDS.y - EYES.y) * k;
    ax = CAM_ANCHOR_END.x;
    ay = CAM_ANCHOR_END.y;
  }

  const TX = ax - fx * scale;
  const TY = ay - fy * scale;

  // Posición en pantalla de un punto de mundo (para retículas ancladas).
  const toScreen = (wx: number, wy: number) => ({
    x: (wx - fx) * scale + ax,
    y: (wy - fy) * scale + ay,
  });

  const eyesScreen = toScreen(EYES.x, EYES.y);
  const handsScreen = toScreen(HANDS.x, HANDS.y);
  const bodyScreen = toScreen(540, 700);

  // --- Ventanas de los planos ----------------------------------------
  const calloutOp = interpolate(frame, [8, 40, 90, 100], [0, 1, 1, 0], { ...CLAMP });
  const opticOp = interpolate(frame, [98, 112, 148, 158], [0, 1, 1, 0], { ...CLAMP });
  const clawOp = interpolate(frame, [156, 172], [0, 1], { ...CLAMP });

  // --- Emergencia del Rake desde la niebla ---------------------------
  const rakeOpacity = interpolate(frame, [0, 40], [0, 1], { ...CLAMP });

  // --- Parallax de niebla (2 capas lentas) ---------------------------
  const fogFarX = Math.sin(frame * 0.004) * 160 - 300;
  const fogNearX = Math.sin(frame * 0.007 + 1.7) * 240 - 380;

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
        {/* 1. Cielo nocturno + luna llena fría */}
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <linearGradient id="s3-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#040507" />
              <stop offset="55%" stopColor="#070B12" />
              <stop offset="100%" stopColor="#0A0E16" />
            </linearGradient>
            <radialGradient id="s3-moon" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#A8C2E0" />
              <stop offset="60%" stopColor="#7E96B8" />
              <stop offset="100%" stopColor="#7E96B8" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="1080" height="1920" fill="url(#s3-sky)" />
          {/* Luna llena */}
          <circle cx="360" cy="300" r="210" fill="url(#s3-moon)" opacity="0.5" />
          <circle cx="360" cy="300" r="92" fill="#7E96B8" opacity="0.9" />
          <circle cx="340" cy="280" r="86" fill="#A8C2E0" opacity="0.55" />
          {/* Cráteres sutiles */}
          <circle cx="330" cy="320" r="22" fill="#5E7690" opacity="0.4" />
          <circle cx="392" cy="290" r="14" fill="#5E7690" opacity="0.35" />
          <circle cx="360" cy="340" r="16" fill="#5E7690" opacity="0.3" />

          {/* 2. Plano trasero de pinos (#070b12) */}
          {BACK_PINES.map((p, i) => (
            <path key={`b${i}`} d={pinePath(p.x, 560 - p.h * 0.6, p.w, p.h)} fill="#070B12" />
          ))}
          {/* 3. Plano medio de pinos (#0e1726) */}
          {MID_PINES.map((p, i) => (
            <path key={`m${i}`} d={pinePath(p.x, 700 - p.h * 0.55, p.w * 1.1, p.h)} fill="#0E1726" />
          ))}
          {/* 4. Plano frontal de pinos (#18263b) en los bordes */}
          {FRONT_PINES.map((p, i) => (
            <path key={`f${i}`} d={pinePath(p.x, 900 - p.h * 0.5, p.w * 1.25, p.h)} fill="#18263B" />
          ))}
          {/* 5. Suelo de bosque oscuro */}
          <rect x="0" y="1560" width="1080" height="360" fill="#06090F" />
        </svg>

        {/* 6. Niebla lejana (lenta) */}
        <div
          style={{
            position: "absolute",
            top: 640,
            left: fogFarX,
            width: 1800,
            height: 320,
            background: "radial-gradient(ellipse, rgba(43,58,66,0.2), transparent 70%)",
            filter: "blur(24px)",
          }}
        />

        {/* 7. The Rake emergiendo de la niebla (gran presencia centrada) */}
        <RakeRig
          mode="shadow_closeup"
          facing="right"
          eyeGlint={0.7}
          rimColor="#7E96B8"
          idPrefix="s3-rake"
          style={{
            position: "absolute",
            left: RAKE.left,
            top: RAKE.top,
            width: RAKE.width,
            height: RAKE.width * (460 / 420),
            opacity: rakeOpacity,
          }}
        />

        {/* 8. Niebla cercana (más rápida, envuelve las garras) */}
        <div
          style={{
            position: "absolute",
            top: 1040,
            left: fogNearX,
            width: 1900,
            height: 380,
            background: "radial-gradient(ellipse, rgba(43,58,66,0.24), transparent 70%)",
            filter: "blur(28px)",
          }}
        />
        {/* Velo inferior de niebla de suelo */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 420,
            background:
              "linear-gradient(180deg, transparent 0%, rgba(22,33,41,0.4) 60%, rgba(4,5,7,0.8) 100%)",
          }}
        />
      </div>

      {/* --- Plano 1: etiquetas limpias PIEL PÁLIDA — ENCORVADO --- */}
      <div style={{ opacity: calloutOp, pointerEvents: "none" }}>
        <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <path
            d={`M 200 600 L ${bodyScreen.x} ${bodyScreen.y}`}
            stroke="rgba(242,239,233,0.5)"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d={`M 880 580 L ${bodyScreen.x} ${bodyScreen.y}`}
            stroke="rgba(242,239,233,0.5)"
            strokeWidth="1.5"
            fill="none"
          />
          <circle cx={bodyScreen.x} cy={bodyScreen.y} r="5" fill="#F2EFE9" opacity="0.7" />
        </svg>
        <div
          style={{
            position: "absolute",
            left: 64,
            top: 540,
            textAlign: "left",
            fontFamily: FONT_MONO,
            fontWeight: 700,
            fontSize: 26,
            letterSpacing: 2,
            color: "#F2EFE9",
            textShadow: "0 2px 10px rgba(0,0,0,0.9)",
          }}
        >
          PIEL PÁLIDA
        </div>
        <div
          style={{
            position: "absolute",
            right: 64,
            top: 520,
            textAlign: "right",
            fontFamily: FONT_MONO,
            fontWeight: 700,
            fontSize: 26,
            letterSpacing: 2,
            color: "#F2EFE9",
            textShadow: "0 2px 10px rgba(0,0,0,0.9)",
          }}
        >
          ENCORVADO
        </div>
      </div>

      {/* --- Plano 2: lupa CUENCAS NEGRAS (2.3x) --- */}
      <div style={{ opacity: opticOp, pointerEvents: "none" }}>
        <div style={{ position: "absolute", left: eyesScreen.x - 115, top: eyesScreen.y - 115 }}>
          <AnalyticsMagnifier accentColor="#DC2626" size={230} />
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: eyesScreen.y + 130,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: 3,
              color: "#F2EFE9",
              textShadow: "0 2px 10px rgba(0,0,0,0.9)",
              background: "rgba(4,5,7,0.55)",
              padding: "10px 22px",
              borderRadius: 10,
              border: "1px solid rgba(220,38,38,0.5)",
            }}
          >
            CUENCAS NEGRAS
          </div>
        </div>
      </div>

      {/* --- Plano 3: lupa GARRAS (2.3x) + badge --- */}
      <div style={{ opacity: clawOp, pointerEvents: "none" }}>
        <div style={{ position: "absolute", left: handsScreen.x - 115, top: handsScreen.y - 115 }}>
          <AnalyticsMagnifier accentColor="#7E96B8" size={230} />
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: handsScreen.y - 195,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: 3,
              color: "#F2EFE9",
              textShadow: "0 2px 10px rgba(0,0,0,0.9)",
              background: "rgba(4,5,7,0.55)",
              padding: "10px 22px",
              borderRadius: 10,
              border: "1px solid rgba(126,150,184,0.4)",
            }}
          >
            GARRAS DESPROPORCIONADAS
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
