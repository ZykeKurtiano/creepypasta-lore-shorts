import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TRANSCRIPT_WORDS } from "../data/transcript";

/**
 * Camera25D v11 — Cámara 2.5D motivada (CERO SHAKE) que envuelve cada escena:
 *  - deriva de zoom lenta y continua (ningún plano es estático),
 *  - golpes suaves de escala con spring() de amortiguación alta sincronizados
 *    con las palabras clave (zoomPunch: true) del guion.
 *
 * PROHIBIDO vibrar o balancear con sin/cos: todo movimiento de cámara es
 * derivado de interpolate() + Easing. Recibe los límites globales de la
 * escena para evaluar el transcript en tiempo global aunque viva dentro de
 * un <Sequence>.
 */
interface Camera25DProps {
  sceneStart: number;
  sceneEnd: number;
  zoomDrift?: number;
  children: React.ReactNode;
}

export const Camera25D: React.FC<Camera25DProps> = ({
  sceneStart,
  sceneEnd,
  zoomDrift = 0.07,
  children,
}) => {
  const frame = useCurrentFrame(); // frame local de la escena
  const { fps } = useVideoConfig();

  const global = frame + sceneStart;
  const sceneLen = Math.max(1, sceneEnd - sceneStart);
  const progress = Math.min(1, Math.max(0, (global - sceneStart) / sceneLen));

  // Deriva de zoom continua suave (zoom-in lento motivado, SIN shake).
  const drift = 1 + Easing.inOut(Easing.cubic)(progress) * zoomDrift;

  // Golpes de escala por palabras clave (zoomPunch) del guion, con spring
  // de amortiguación alta (sin rebote agresivo).
  let punch = 0;
  for (const w of TRANSCRIPT_WORDS) {
    if (!w.zoomPunch) {
      continue;
    }
    const startFrame = w.start * fps;
    const d = global - startFrame;
    if (d >= 0 && d <= 20) {
      const p = spring({
        frame: d,
        fps,
        config: { damping: 200, mass: 0.6, stiffness: 120 },
      });
      punch = Math.max(punch, p);
    }
  }

  const scale = drift * (1 + punch * 0.05);

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        backgroundColor: "#040507",
      }}
    >
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "50% 50%",
        }}
      >
        {children}
      </AbsoluteFill>
      {/* Viñeta radial sutil de profundidad de cámara */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 60%, rgba(2,3,5,0.32) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/** Utilidad: envolvente de un destello (0→1→0) con pico temprano. */
export const flashEnvelope = (
  f: number,
  at: number,
  dur: number,
  peak = 1
): number => {
  const t = f - at;
  if (t < 0 || t > dur) {
    return 0;
  }
  return (
    peak *
    interpolate(
      t,
      [0, dur * 0.16, dur * 0.4, dur],
      [0, 1, 0.3, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    )
  );
};
