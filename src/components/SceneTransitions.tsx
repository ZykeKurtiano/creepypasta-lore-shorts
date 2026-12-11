import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { SCENES } from "../data/episodeConfig";

/**
 * SceneTransitions — Transiciones limpias y motivadas de Sonic.exe (Estándar v11).
 *
 * Seis cortes anclados a los límites exactos de SCENES (CERO screen shake):
 *  - scene1.end (975)  : destello carmesí + iris oscuro rápido (10 frames).
 *  - scene2.end (1352) : barrido denso de humo negro (14 frames).
 *  - scene3.end (1598) : apagón suave a negro (10 frames).
 *  - scene4.end (1845) : apagón CRT de monitor (línea blanca colapsando, 10 frames).
 *  - scene5.end (2064) : anillo dorado-esmeralda expandiéndose (12 frames).
 *  - scene6.end (2546) : barrido diagonal rojo/azul abriendo la pantalla dividida (10 frames).
 */

/** Guarda de rango explícita (evita extrapolateLeft filtrando frames previos). */
const inWindow = (frame: number, from: number, len: number): boolean =>
  frame >= from && frame <= from + len;

// Humo negro del teletransporte (offsets deterministas).
const SMOKE_SWEEP = [0, 1, 2, 3, 4];

export const SceneTransitions: React.FC = () => {
  const frame = useCurrentFrame();

  // -------------------------------------------------- 1) scene1.end (975)
  const c1 = SCENES.scene1.end;
  const crimson =
    inWindow(frame, c1, 10)
      ? interpolate(frame, [c1, c1 + 2, c1 + 7, c1 + 10], [0, 0.85, 0.35, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const irisR =
    inWindow(frame, c1, 10)
      ? interpolate(frame, [c1, c1 + 10], [60, 1500], {
          easing: Easing.in(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // -------------------------------------------------- 2) scene2.end (1352)
  const c2 = SCENES.scene2.end;
  const smokeOpacity =
    inWindow(frame, c2, 14)
      ? interpolate(frame, [c2, c2 + 4, c2 + 11, c2 + 14], [0, 0.9, 0.8, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // -------------------------------------------------- 3) scene3.end (1598)
  const c3 = SCENES.scene3.end;
  const blackout3 =
    inWindow(frame, c3, 10)
      ? interpolate(frame, [c3, c3 + 10], [0, 1], {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // -------------------------------------------------- 4) scene4.end (1845)
  const c4 = SCENES.scene4.end;
  const crtHeight =
    inWindow(frame, c4, 10)
      ? interpolate(frame, [c4, c4 + 10], [1920, 0], {
          easing: Easing.in(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const crtLine =
    inWindow(frame, c4, 10)
      ? interpolate(frame, [c4, c4 + 3, c4 + 8, c4 + 10], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // -------------------------------------------------- 5) scene5.end (2064)
  const c5 = SCENES.scene5.end;
  const ringOpacity =
    inWindow(frame, c5, 12)
      ? interpolate(frame, [c5, c5 + 3, c5 + 10, c5 + 12], [0, 0.95, 0.7, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const ringRadius =
    inWindow(frame, c5, 12)
      ? interpolate(frame, [c5, c5 + 12], [60, 1350], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // -------------------------------------------------- 6) scene6.end (2546)
  const c6 = SCENES.scene6.end;
  const diagTint =
    inWindow(frame, c6, 10)
      ? interpolate(frame, [c6, c6 + 4, c6 + 10], [0, 0.6, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const diagLine =
    inWindow(frame, c6, 10)
      ? interpolate(frame, [c6, c6 + 4, c6 + 10], [0, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill style={{ zIndex: 20, pointerEvents: "none" }}>
      {/* 1) Destello carmesí + iris oscuro (entrada al juego) */}
      {crimson > 0.004 ? (
        <AbsoluteFill style={{ background: "#7f1d1d", opacity: crimson }} />
      ) : null}
      {irisR > 0 ? (
        <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          <circle cx="540" cy="960" r={irisR} fill="#020308" />
        </svg>
      ) : null}

      {/* 2) Barrido denso de humo negro (YOU CAN'T RUN) */}
      {smokeOpacity > 0.004 ? (
        <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          {SMOKE_SWEEP.map((i) => {
            const x = interpolate(
              frame,
              [c2, c2 + 14],
              [-260 - i * 160, 1080 + i * 60],
              {
                easing: Easing.inOut(Easing.cubic),
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            );
            return (
              <ellipse
                key={i}
                cx={x}
                cy={720 + i * 220}
                rx={320 + i * 60}
                ry={260}
                fill="#05050a"
                opacity={smokeOpacity}
              />
            );
          })}
          <rect x="0" y="0" width="1080" height="1920" fill="#04040a" opacity={smokeOpacity * 0.6} />
        </svg>
      ) : null}

      {/* 3) Apagón suave a negro (velas de Robotnik) */}
      {blackout3 > 0.004 ? (
        <AbsoluteFill style={{ background: "#000000", opacity: blackout3 }} />
      ) : null}

      {/* 4) Apagón CRT de monitor (línea blanca colapsando) */}
      {crtHeight > 0 ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: (1920 - crtHeight) / 2,
            height: crtHeight,
            background: "#f8fafc",
            opacity: Math.min(1, crtHeight / 200),
          }}
        />
      ) : null}
      {crtLine > 0.004 ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 956,
            height: 8,
            background:
              "linear-gradient(180deg, transparent, #ffffff, transparent)",
            boxShadow: "0 0 22px rgba(255,255,255,0.9)",
            opacity: crtLine,
          }}
        />
      ) : null}

      {/* 5) Anillo dorado-esmeralda expandiéndose (líneas temporales) */}
      {ringOpacity > 0.004 ? (
        <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          <circle cx="540" cy="960" r={ringRadius} fill="none" stroke="#facc15" strokeWidth="18" opacity={ringOpacity} />
          <circle cx="540" cy="960" r={ringRadius * 0.82} fill="none" stroke="#22c55e" strokeWidth="8" opacity={ringOpacity * 0.8} />
          <circle cx="540" cy="960" r={ringRadius * 1.12} fill="none" stroke="#eab308" strokeWidth="5" opacity={ringOpacity * 0.5} />
          <circle cx="540" cy="960" r={ringRadius * 0.45} fill="#16a34a" opacity={ringOpacity * 0.12} />
        </svg>
      ) : null}

      {/* 6) Barrido diagonal rojo/azul (pantalla dividida final) */}
      {diagTint > 0.004 ? (
        <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          <polygon points="0,0 580,0 500,1920 0,1920" fill="#7f1d1d" opacity={diagTint} />
          <polygon points="580,0 1080,0 1080,1920 500,1920" fill="#1d4ed8" opacity={diagTint} />
          <line x1="580" y1="0" x2="500" y2="1920" stroke="#ffffff" strokeWidth="4" opacity={diagLine} />
          <line x1="585" y1="0" x2="505" y2="1920" stroke="#dc2626" strokeWidth="2" opacity={diagLine * 0.7} />
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};
