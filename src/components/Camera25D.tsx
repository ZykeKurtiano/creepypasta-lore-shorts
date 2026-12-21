import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";

/**
 * Camera25D — Cámara 2.5D continua SIN SHAKE (Estándar v12).
 *
 * Solo permite un paneo/zoom cinematográfico ultrasuave y continuo:
 *  - zoom lento 1.0 -> 1.04 a lo largo de la escena (sin sin/cos de temblor),
 *  - deriva de paneo lineal constante (nada de vibración handheld).
 *
 * Recibe los límites de la escena para calcular el avance de la cámara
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
  zoomDrift = 0.04,
  children,
}) => {
  const frame = useCurrentFrame(); // frame local de la escena
  const sceneLen = Math.max(1, sceneEnd - sceneStart);
  const progress = Math.min(1, Math.max(0, frame / sceneLen));

  // Zoom cinematográfico ultrasuave y continuo (1.0 -> 1.04).
  const scale = 1 + progress * zoomDrift;

  // Paneo continuo de deriva (lineal, SIN sin/cos): muy sutil.
  const tx = interpolate(progress, [0, 1], [0, -8], {
    easing: Easing.inOut(Easing.sin),
  });
  const ty = interpolate(progress, [0, 1], [0, -5], {
    easing: Easing.inOut(Easing.sin),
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
          transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
          transformOrigin: "50% 50%",
        }}
      >
        {children}
      </AbsoluteFill>
      {/* Viñeta de profundidad de cámara (bordes ligeramente más oscuros) */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 58%, rgba(2,3,5,0.35) 100%)",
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
