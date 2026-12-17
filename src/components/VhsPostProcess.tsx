import React from "react";
import { AbsoluteFill } from "remotion";

/**
 * VhsPostProcess — v12 (SIN SHAKE)
 * Solo viñeta cinematográfica suave radial, grano sutil SVG (opacity 0.035)
 * y scanlines al 4%. CERO translate, CERO rotate, CERO shake.
 */
export const VhsPostProcess: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 999 }}>
      {/* Scanlines al 4% */}
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(to bottom, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 3px, rgba(0,0,0,0.04) 3px, rgba(0,0,0,0.04) 4px)",
        }}
      />

      {/* Grano sutil SVG determinista */}
      <AbsoluteFill style={{ opacity: 0.035 }}>
        <svg width="100%" height="100%" style={{ display: "block" }}>
          <defs>
            <filter id="vhs-grain">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves="2"
                stitchTiles="stitch"
                seed={7}
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </defs>
          <rect width="100%" height="100%" filter="url(#vhs-grain)" />
        </svg>
      </AbsoluteFill>

      {/* Viñeta cinematográfica suave radial */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.32) 82%, rgba(0,0,0,0.62) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
