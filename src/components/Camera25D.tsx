import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

/**
 * Camera25D (Estándar v10 — CERO SCREEN SHAKE).
 *
 * Prohibido aplicar translate(sin/cos) o rotate(sin) de temblor handheld.
 * Únicamente aplica un zoom cinematográfico muy suave (Easing.inOut(cubic))
 * para mantener vida sin fatigar visualmente.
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
  zoomDrift = 0.035,
  children,
}) => {
  const frame = useCurrentFrame();
  const sceneLen = Math.max(1, sceneEnd - sceneStart);
  const scale = interpolate(frame, [0, sceneLen], [1, 1 + zoomDrift], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#141022" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "50% 48%",
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Utilidad: envolvente de un destello suave (0→1→0). */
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
    interpolate(t, [0, dur * 0.2, dur * 0.5, dur], [0, 1, 0.35, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
};
