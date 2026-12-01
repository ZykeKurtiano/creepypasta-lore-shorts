import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SCENES } from "../data/episodeConfig";

/**
 * SceneTransitions — Transiciones temáticas limpias alineadas a los cortes exactos
 * de las 7 escenas (Estándar v11 — CERO screen shake).
 *
 *  1 -> 2 (681)  : Espiral/vórtice oscuro carmesí girando hacia Valley of Bowser.
 *  2 -> 3 (1037) : Barrido rápido de derecha a izquierda (Banzai Bill rush).
 *  3 -> 4 (1476) : Inmersión vertical submarina con burbujas hacia la fortaleza azul.
 *  4 -> 5 (1773) : Apertura de puerta roja hacia resplandor infernal de lava.
 *  5 -> 6 (2177) : Corte dramático a negro absoluto con eco de fanfarria.
 *  6 -> 7 (2465) : Destello tenue de cristal CRT hacia el cuarto de 1996.
 */

export const SceneTransitions: React.FC = () => {
  const frame = useCurrentFrame();

  // 1 -> 2: Espiral / vórtice oscuro (669..693)
  const s2 = SCENES.scene2.start;
  const vortexOp =
    frame >= s2 - 12 && frame <= s2 + 12
      ? interpolate(frame, [s2 - 12, s2, s2 + 12], [0, 1, 0])
      : 0;
  const vortexScale =
    frame >= s2 - 12 && frame <= s2 + 12
      ? interpolate(frame, [s2 - 12, s2, s2 + 12], [0.25, 2.2, 3.0])
      : 0;
  const vortexRot = (frame - (s2 - 12)) * 18;

  // 2 -> 3: Barrido direccional rápido de derecha a izquierda (1031..1045)
  const s3 = SCENES.scene3.start;
  const swipeOp =
    frame >= s3 - 6 && frame <= s3 + 8
      ? interpolate(frame, [s3 - 6, s3, s3 + 8], [0, 0.96, 0])
      : 0;
  const swipeX =
    frame >= s3 - 6 && frame <= s3 + 8
      ? interpolate(frame, [s3 - 6, s3 + 8], [1160, -1240])
      : 1200;

  // 3 -> 4: Inmersión vertical submarina (1468..1486)
  const s4 = SCENES.scene4.start;
  const diveOp =
    frame >= s4 - 8 && frame <= s4 + 10
      ? interpolate(frame, [s4 - 8, s4, s4 + 10], [0, 0.95, 0])
      : 0;
  const diveY =
    frame >= s4 - 8 && frame <= s4 + 10
      ? interpolate(frame, [s4 - 8, s4 + 10], [1920, -1920])
      : 1920;

  // 4 -> 5: Apertura de puerta roja hacia lava (1765..1783)
  const s5 = SCENES.scene5.start;
  const doorOp =
    frame >= s5 - 8 && frame <= s5 + 10
      ? interpolate(frame, [s5 - 8, s5, s5 + 10], [0, 1, 0])
      : 0;

  // 5 -> 6: Corte dramático a negro absoluto (2168..2188)
  const s6 = SCENES.scene6.start;
  const blackCutOp =
    frame >= s6 - 9 && frame <= s6 + 11
      ? interpolate(frame, [s6 - 9, s6 - 1, s6 + 3, s6 + 11], [0, 1, 1, 0])
      : 0;

  // 6 -> 7: Destello tenue de cristal CRT (2460..2472)
  const s7 = SCENES.scene7.start;
  const crtGlintOp =
    frame >= s7 - 5 && frame <= s7 + 7
      ? interpolate(frame, [s7 - 5, s7, s7 + 7], [0, 0.55, 0])
      : 0;

  return (
    <AbsoluteFill style={{ zIndex: 32, pointerEvents: "none" }}>
      {/* 1 -> 2: Espiral / vórtice oscuro */}
      {vortexOp > 0.01 && (
        <AbsoluteFill style={{ opacity: vortexOp }}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            <rect x="0" y="0" width="1080" height="1920" fill="rgba(4, 3, 8, 0.88)" />
            <g transform={`translate(540, 900) scale(${vortexScale}) rotate(${vortexRot})`}>
              <circle cx="0" cy="0" r="240" fill="#050308" stroke="#dc2626" strokeWidth="14" />
              <circle cx="0" cy="0" r="170" fill="none" stroke="#ef4444" strokeWidth="10" strokeDasharray="48 28" />
              <circle cx="0" cy="0" r="100" fill="none" stroke="#facc15" strokeWidth="7" strokeDasharray="24 20" />
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* 2 -> 3: Barrido rápido de derecha a izquierda */}
      {swipeOp > 0.01 && (
        <AbsoluteFill style={{ opacity: swipeOp, overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: swipeX,
              width: 1180,
              height: 1920,
              background:
                "linear-gradient(90deg, transparent 0%, rgba(15,23,42,0.92) 25%, rgba(127,29,29,0.96) 52%, rgba(8,10,18,0.95) 78%, transparent 100%)",
            }}
          />
        </AbsoluteFill>
      )}

      {/* 3 -> 4: Inmersión vertical submarina con burbujas */}
      {diveOp > 0.01 && (
        <AbsoluteFill style={{ opacity: diveOp, overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: diveY * 0.25,
              width: 1080,
              height: 1920,
              background:
                "linear-gradient(180deg, rgba(6,24,48,0.92) 0%, rgba(14,116,144,0.85) 50%, rgba(4,12,26,0.95) 100%)",
            }}
          />
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {[120, 290, 460, 650, 820, 940].map((bx, i) => (
              <circle
                key={i}
                cx={bx}
                cy={1200 + diveY * 0.28 + (i % 3) * 140}
                r={14 + (i % 4) * 6}
                fill="rgba(186,230,253,0.45)"
                stroke="#e0f2fe"
                strokeWidth="3"
              />
            ))}
          </svg>
        </AbsoluteFill>
      )}

      {/* 4 -> 5: Apertura de puerta roja hacia cámara de lava */}
      {doorOp > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: doorOp,
            background:
              "radial-gradient(circle at 50% 54%, rgba(234,88,12,0.55) 0%, rgba(127,29,29,0.88) 45%, rgba(4,2,5,0.98) 100%)",
          }}
        />
      )}

      {/* 5 -> 6: Corte dramático a negro absoluto */}
      {blackCutOp > 0.01 && (
        <AbsoluteFill style={{ background: "#000000", opacity: blackCutOp }} />
      )}

      {/* 6 -> 7: Destello tenue de cristal CRT */}
      {crtGlintOp > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: crtGlintOp,
            background:
              "radial-gradient(ellipse at 65% 48%, rgba(226,232,240,0.65) 0%, rgba(15,23,42,0.5) 55%, rgba(0,0,0,0.9) 100%)",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
