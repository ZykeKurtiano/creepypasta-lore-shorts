import React, { useEffect, useRef } from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";

/**
 * VhsPostProcess v11 — Post-procesado Cinematográfico LIMPIO (CERO SCREEN SHAKE).
 *
 * - Viñeta radial oscura suave en los bordes.
 * - Scanlines horizontales al 4% de opacidad.
 * - Grano fílmico determinista muy sutil.
 * - PROHIBIDO: vibración, temblor, translate(sin/cos) o rotate(sin).
 */
export const VhsPostProcess: React.FC = () => {
  const frame = useCurrentFrame();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 108;
    const h = 192;
    const img = ctx.createImageData(w, h);
    const seedBase = Math.floor(frame / 2) * 97;
    for (let i = 0; i < w * h; i++) {
      const v = Math.floor(random(seedBase + i) * 255);
      const idx = i * 4;
      img.data[idx] = v;
      img.data[idx + 1] = v;
      img.data[idx + 2] = v;
      img.data[idx + 3] = 28;
    }
    ctx.putImageData(img, 0, 0);
  }, [frame]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 30 }}>
      {/* Scanlines horizontales limpias al 4% */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.04) 0px, rgba(0,0,0,0.04) 2px, transparent 2px, transparent 5px)",
        }}
      />

      {/* Grano fílmico muy sutil (determinista) */}
      <canvas
        ref={canvasRef}
        width={108}
        height={192}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          imageRendering: "pixelated",
          opacity: 0.16,
          mixBlendMode: "overlay",
        }}
      />

      {/* Viñeta cinematográfica radial suave */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, transparent 56%, rgba(2, 4, 10, 0.36) 84%, rgba(1, 2, 6, 0.72) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
