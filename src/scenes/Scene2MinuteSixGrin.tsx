import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { FONT_MONO } from "../components/SafeZone";
import { SuicideMouseRig } from "../components/stock/SuicideMouseRig";
import { SixBuildingsLoopBg } from "../components/stock/VintageToonWorldRigs";
import { BEATS, SCENES } from "../data/episodeConfig";

/**
 * Scene2MinuteSixGrin — Escena 2 (frames locales 0..279).
 *
 * Minuto 6 y 7 · La Deformación y la Sonrisa.
 * Los muros se retuercen, estallan gritos, el ratón muta en una sonrisa
 * perturbadora, macro-zoom hipnótico (SIN shake) y cierre iris-out.
 */

const S2 = SCENES.scene2.start;

const SCREAMS_BURST = BEATS.screamsBurstFrame - S2; // 101

/** Recorte de un círculo sobre negro (iris-out de caricatura clásica). */
function irisHolePath(cx: number, cy: number, r: number): string {
  const rr = Math.max(0.0001, r);
  return `M 0 0 H 1080 V 1920 H 0 Z M ${cx - rr} ${cy} A ${rr} ${rr} 0 1 0 ${
    cx + rr
  } ${cy} A ${rr} ${rr} 0 1 0 ${cx - rr} ${cy} Z`;
}

/** Etiqueta de contador de tiempo de película según el tramo. */
function filmCounter(frame: number): string {
  if (frame < 60) return "06:00";
  if (frame < 150) return "07:00";
  return "07:42";
}

export const Scene2MinuteSixGrin: React.FC = () => {
  const frame = useCurrentFrame();

  // --- Distorsión del mundo: 0.30 -> 1.0 (edificios fracturándose) ---
  const worldDistortion = interpolate(frame, [0, 145], [0.3, 1.0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Transición sad_walk -> twisted_grin (crossfade 90..100) ---
  const sadOpacity = interpolate(frame, [90, 100], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const grinOpacity = interpolate(frame, [90, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sadDistortion = interpolate(frame, [0, 90], [0.3, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Macro-zoom suave (Beat B): 1.0 -> 2.35 enfocando el rostro ---
  const macroZoom = interpolate(frame, [145, 279], [1.0, 2.35], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Ondas acústicas concéntricas durante los gritos (101..145) ---
  const screamPhase = interpolate(frame, [SCREAMS_BURST, SCREAMS_BURST + 45], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Iris-out final (259..279) ---
  const irisClose = interpolate(frame, [259, 279], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const irisRadius = interpolate(irisClose, [0, 1], [1700, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Gotas de tinta en primer plano (Beat B) ---
  const inkOpacity = interpolate(frame, [145, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#050507", overflow: "hidden" }}>
      {/* Cámara con macro-zoom hipnótico (CERO shake) */}
      <AbsoluteFill
        style={{
          transform: `scale(${macroZoom})`,
          transformOrigin: "50% 42%",
        }}
      >
        <SixBuildingsLoopBg
          distortion={worldDistortion}
          scrollSpeed={3.4}
        />
        <svg
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        >
          {/* Ratón transicionando de triste a sonrisa perturbadora */}
          <g opacity={sadOpacity}>
            <SuicideMouseRig
              mode="sad_walk"
              x={225}
              y={685}
              scale={1.5}
              facing="right"
              distortion={sadDistortion}
              showContactShadow
            />
          </g>
          <g opacity={grinOpacity}>
            <SuicideMouseRig
              mode="twisted_grin"
              x={225}
              y={685}
              scale={1.5}
              facing="right"
              distortion={1}
              showContactShadow
            />
          </g>
        </svg>
      </AbsoluteFill>

      {/* Contador de tiempo de película (Zona Segura superior y=310) */}
      <div
        style={{
          position: "absolute",
          top: 310,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 44,
            fontWeight: 900,
            letterSpacing: 6,
            color: "#ecece6",
            textShadow: "0 2px 14px rgba(0,0,0,0.9)",
            padding: "6px 24px",
            border: "2px solid rgba(236,230,230,0.35)",
            borderRadius: 8,
            background: "rgba(11,11,13,0.5)",
          }}
        >
          {filmCounter(frame)}
        </div>
      </div>

      {/* Ondas acústicas concéntricas durante los gritos desgarradores */}
      {frame >= SCREAMS_BURST && frame < SCREAMS_BURST + 45 && (
        <svg
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, zIndex: 6, pointerEvents: "none" }}
        >
          {[0, 1, 2, 3].map((i) => {
            const local = screamPhase * 4 - i;
            if (local < 0 || local > 1) return null;
            const r = 60 + local * 560;
            return (
              <circle
                key={`wave-${i}`}
                cx="540"
                cy="900"
                r={r}
                fill="none"
                stroke={i % 2 === 0 ? "#8d8d94" : "#8f1d2c"}
                strokeWidth={3 - i * 0.5}
                opacity={(1 - local) * 0.5}
              />
            );
          })}
        </svg>
      )}

      {/* Gotas de tinta en primer plano (Beat B) */}
      {frame >= 145 && (
        <svg
          viewBox="0 0 1080 1920"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 8,
            pointerEvents: "none",
            opacity: inkOpacity,
          }}
        >
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 150 + i * 190;
            const y = ((frame * (0.9 + i * 0.35) + i * 260) % 1920);
            return (
              <path
                key={`ink-${i}`}
                d={`M ${x} ${y} C ${x + 10} ${y + 34}, ${x - 10} ${y + 52}, ${x} ${y + 70} Z`}
                fill="#0b0b0d"
                opacity={0.5}
              />
            );
          })}
        </svg>
      )}

      {/* Iris-out circular clásica cerrando hacia el centro oscuro */}
      {frame >= 259 && (
        <svg
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, zIndex: 30, pointerEvents: "none" }}
        >
          <path d={irisHolePath(540, 960, irisRadius)} fill="#000000" fillRule="evenodd" />
        </svg>
      )}
    </AbsoluteFill>
  );
};
