import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";

/**
 * Camera25D — Cámara 2.5D cinematográfica SIN SHAKE (Estándar v11).
 *
 *  - Deriva de zoom cinematográfica suave y constante: de 1.0 a 1 + zoomDrift
 *    a lo largo de toda la escena (Easing.inOut cubic).
 *  - Viñeta radial sutil de profundidad de cámara.
 *
 * CERO balanceo handheld, CERO `translate/rotate(sin/cos)` de temblor continuo.
 * Recibe los límites globales de la escena para poder evaluar el progreso
 * aunque viva dentro de un <Sequence>.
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
  const global = frame + sceneStart;
  const sceneLen = Math.max(1, sceneEnd - sceneStart);
  const progress = Math.min(1, Math.max(0, (global - sceneStart) / sceneLen));

  // Deriva de zoom cinematográfica (sin shake, sin rotación).
  const scale = interpolate(progress, [0, 1], [1, 1 + zoomDrift], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
      {/* Viñeta radial de profundidad de cámara (bordes ligeramente más oscuros) */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 62%, rgba(2,3,5,0.32) 100%)",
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
