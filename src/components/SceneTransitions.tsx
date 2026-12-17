import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { SCENES } from "../data/episodeConfig";

/**
 * SceneTransitions — v12 (SIN SHAKE)
 * Transiciones limpias de 10-14 frames centradas en los 6 cortes entre
 * las 7 escenas. CERO translate/rotate de cámara: solo overlays deterministas
 * que cubren el corte (destellos, telón, parpadeo, flash, acetato y barrido).
 */

/** Envolvente triangular con pico en `peak`, entre [a, b]. */
const envelope = (frame: number, a: number, peak: number, b: number) => {
  if (frame < a || frame > b) {
    return 0;
  }
  if (frame <= peak) {
    return interpolate(frame, [a, peak], [0, 1]);
  }
  return interpolate(frame, [peak, b], [1, 0]);
};

export const SceneTransitions: React.FC = () => {
  const frame = useCurrentFrame();

  const s2 = SCENES.scene2.start; // 632
  const s3 = SCENES.scene3.start; // 980
  const s4 = SCENES.scene4.start; // 1298
  const s5 = SCENES.scene5.start; // 1875
  const s6 = SCENES.scene6.start; // 2225
  const s7 = SCENES.scene7.start; // 2573

  // 1) scene1 -> 2 : destello cristalino CRT azul-rojo (626..640).
  const crtFlash = envelope(frame, 626, s2, 640);

  // 2) scene2 -> 3 : telón oscuro cayendo verticalmente (s3-6 .. s3+8).
  const curtainY = interpolate(frame, [s3 - 6, s3 + 8], [-1920, 1920], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const curtainOn = frame >= s3 - 6 && frame <= s3 + 8;

  // 3) scene3 -> 4 : parpadeo limpio de 3 frames de fotograma saltado (1297..1299).
  const skipBlink = envelope(frame, 1297, s4, 1299);

  // 4) scene4 -> 5 : flash carmesí hacia Chaos -> Snap (1869..1881).
  const crimsonFlash = envelope(frame, 1869, s5, 1881);

  // 5) scene5 -> 6 : hoja translúcida de acetato cayendo sobre el lente (s6-6 .. s6+8).
  const celY = interpolate(frame, [s6 - 6, s6 + 8], [-1920, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const celOn = frame >= s6 - 6 && frame <= s6 + 8;

  // 6) scene6 -> 7 : barrido divisor vertical de alto contraste desde x=540 (s7-6 .. s7+8).
  const splitHalf = interpolate(frame, [s7 - 6, s7 + 2], [0, 540], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const splitFade = interpolate(frame, [s7 + 2, s7 + 8], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const splitOn = frame >= s7 - 6 && frame <= s7 + 8;

  return (
    <AbsoluteFill style={{ zIndex: 600, pointerEvents: "none" }}>
      {/* 1) CRT azul-rojo */}
      {crtFlash > 0.004 ? (
        <AbsoluteFill style={{ mixBlendMode: "screen" }}>
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(120deg, rgba(59,130,246,0.85) 0%, rgba(255,255,255,0.95) 50%, rgba(239,68,68,0.85) 100%)",
              opacity: crtFlash,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              height: 3,
              background: "#f8fafc",
              boxShadow: "0 0 18px rgba(248,250,252,0.9)",
              opacity: crtFlash,
            }}
          />
        </AbsoluteFill>
      ) : null}

      {/* 2) Telón oscuro cayendo */}
      {curtainOn ? (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: curtainY,
              height: 1920,
              background:
                "linear-gradient(180deg, #02030a 0%, #05070f 60%, #080b16 100%)",
              boxShadow: "0 8px 30px rgba(0,0,0,0.8)",
            }}
          />
        </AbsoluteFill>
      ) : null}

      {/* 3) Parpadeo de fotograma saltado */}
      {skipBlink > 0.004 ? (
        <AbsoluteFill style={{ background: "#000000", opacity: skipBlink }} />
      ) : null}
      {skipBlink > 0.004 ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 956,
            height: 6,
            background: "#f8fafc",
            opacity: skipBlink * 0.9,
          }}
        />
      ) : null}

      {/* 4) Flash carmesí Chaos -> Snap */}
      {crimsonFlash > 0.004 ? (
        <AbsoluteFill style={{ background: "#7f1d1d", opacity: crimsonFlash }} />
      ) : null}
      {crimsonFlash > 0.004 ? (
        <AbsoluteFill
          style={{ background: "#ffffff", opacity: crimsonFlash * 0.35 }}
        />
      ) : null}

      {/* 5) Hoja translúcida de acetato cayendo sobre el lente */}
      {celOn ? (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: celY,
              height: 1920,
              background:
                "linear-gradient(180deg, rgba(148,163,184,0.34) 0%, rgba(203,213,225,0.22) 50%, rgba(148,163,184,0.34) 100%)",
              borderTop: "2px solid rgba(226,232,240,0.6)",
              mixBlendMode: "screen",
            }}
          />
        </AbsoluteFill>
      ) : null}

      {/* 6) Barrido divisor vertical de alto contraste desde x=540 */}
      {splitOn ? (
        <AbsoluteFill style={{ opacity: splitFade, mixBlendMode: "screen" }}>
          <div
            style={{
              position: "absolute",
              left: 540 - splitHalf,
              top: 0,
              bottom: 0,
              width: splitHalf,
              background: "#dc2626",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 540,
              top: 0,
              bottom: 0,
              width: splitHalf,
              background: "#2563eb",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 538,
              top: 0,
              bottom: 0,
              width: 4,
              background: "#ffffff",
              boxShadow: "0 0 30px rgba(255,255,255,0.95)",
            }}
          />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
