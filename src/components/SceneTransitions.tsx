import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SCENES } from "../data/episodeConfig";

/**
 * SceneTransitions v11 — Transiciones Limpias Ancladas a Objetos (CERO SCREEN SHAKE).
 *
 * Sincronizadas automáticamente con los límites exactos de `SCENES`:
 *  - S1 -> S2: Corte negro de carga lenta N64 (8 frames).
 *  - S2 -> S3: Línea blanca de CRT apagándose abriendo monitor PC (10 frames).
 *  - S3 -> S4: Pulso rojo de alerta de foro (8 frames).
 *  - S4 -> S5: Destello cálido suave de hoja a crayón (8 frames).
 *  - S5 -> S6: Transición sepia/carpeta de archivo 1998 (8 frames).
 *  - S6 -> S7: Pulso azul frío de webcam encendiéndose (10 frames).
 *  - S7 -> S8: Estallido carmesí de invasión del foro (12 frames).
 */
export const SceneTransitions: React.FC = () => {
  const frame = useCurrentFrame();

  const envelope = (center: number, halfSpan: number): number => {
    if (frame < center - halfSpan || frame > center + halfSpan) return 0;
    return interpolate(
      frame,
      [center - halfSpan, center, center + halfSpan],
      [0, 1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
  };

  const t12 = envelope(SCENES.scene2.start, 4);
  const t23 = envelope(SCENES.scene3.start, 5);
  const t34 = envelope(SCENES.scene4.start, 4);
  const t45 = envelope(SCENES.scene5.start, 4);
  const t56 = envelope(SCENES.scene6.start, 4);
  const t67 = envelope(SCENES.scene7.start, 5);
  const t78 = envelope(SCENES.scene8.start, 6);

  return (
    <AbsoluteFill style={{ zIndex: 25, pointerEvents: "none" }}>
      {/* S1 -> S2: Corte a negro de carga N64 */}
      {t12 > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#020306", opacity: t12 }} />
      )}

      {/* S2 -> S3: Línea blanca CRT */}
      {t23 > 0.01 && (
        <AbsoluteFill>
          <AbsoluteFill style={{ backgroundColor: "#020408", opacity: t23 * 0.85 }} />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 956,
              height: 6,
              backgroundColor: "#f8fafc",
              boxShadow: "0 0 24px rgba(147,197,253,0.9)",
              opacity: t23,
            }}
          />
        </AbsoluteFill>
      )}

      {/* S3 -> S4: Alerta roja de hilo del foro */}
      {t34 > 0.01 && (
        <AbsoluteFill
          style={{ backgroundColor: "#7f1d1d", opacity: t34 * 0.55 }}
        />
      )}

      {/* S4 -> S5: Transición cálida de papel a crayón */}
      {t45 > 0.01 && (
        <AbsoluteFill
          style={{ backgroundColor: "#fefce8", opacity: t45 * 0.4 }}
        />
      )}

      {/* S5 -> S6: Carpeta de archivo 1998 */}
      {t56 > 0.01 && (
        <AbsoluteFill
          style={{ backgroundColor: "#451a03", opacity: t56 * 0.45 }}
        />
      )}

      {/* S6 -> S7: Luz azul de webcam encendiéndose */}
      {t67 > 0.01 && (
        <AbsoluteFill
          style={{ backgroundColor: "#0284c7", opacity: t67 * 0.48 }}
        />
      )}

      {/* S7 -> S8: Estallido carmesí de invasión del foro */}
      {t78 > 0.01 && (
        <AbsoluteFill>
          <AbsoluteFill
            style={{ backgroundColor: "#450a0a", opacity: t78 * 0.82 }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 520,
              height: 4,
              backgroundColor: "#ef4444",
              opacity: t78,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 980,
              height: 4,
              backgroundColor: "#f8fafc",
              opacity: t78,
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
