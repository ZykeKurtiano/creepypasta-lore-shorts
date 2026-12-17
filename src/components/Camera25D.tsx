import React from "react";
import { AbsoluteFill } from "remotion";

/**
 * Camera25D — contenedor limpio 100% estable (SIN handheld shake).
 * Solo agrupa hijos dentro de un AbsoluteFill absoluto; los zooms/paneos
 * se aplican de forma motivada en cada escena (Easing.inOut(Easing.cubic)).
 */
export const Camera25D: React.FC<{
  children: React.ReactNode;
  sceneStart?: number;
  sceneEnd?: number;
}> = ({ children }) => {
  return (
    <AbsoluteFill
      style={{
        width: 1080,
        height: 1920,
        overflow: "hidden",
        transform: "none",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
