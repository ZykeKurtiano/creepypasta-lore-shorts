import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { BEATS, SCENES } from "../data/episodeConfig";
import { FloydTombTightCrawl } from "../components/stock/CaveCrossSectionRig";
import { FONT_MONO } from "../components/SafeZone";

/**
 * Scene3Squeeze20cm — Escena 3 (globales 1632..1868, locales 0..236).
 *
 * Corte lateral claustrofóbico (FloydTombTightCrawl). Las cotas técnicas se
 * cierran 34 CM -> 20 CM (squeezeCaliper 0->1) presionando pecho y espalda de
 * Ted, mientras crawlProgress avanza centímetro a centímetro (0.1->0.92) y
 * exhaleIntensity=1 muestra su vaho frío y caja torácica comprimiéndose.
 * En los últimos 55 frames se aplica un macro-zoom inmersivo continuo
 * (scale 1 -> 2.15) hacia el haz de su linterna delante del rostro.
 */

export const Scene3Squeeze20cm: React.FC = () => {
  const frame = useCurrentFrame();

  // Frame local del cierre de cotas (scene3.start = 1632).
  const squeezeLocal = BEATS.squeeze20cmFrame - SCENES.scene3.start; // 172

  // Cierre de cotas técnicas: 34 CM -> 20 CM.
  const squeezeCaliper = interpolate(
    frame,
    [squeezeLocal - 132, squeezeLocal],
    [0, 1],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Avance centímetro a centímetro dentro de la grieta.
  const crawlProgress = interpolate(frame, [0, 236], [0.1, 0.92], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Macro-zoom inmersivo en los últimos ~55 frames.
  const macroZoom = interpolate(frame, [176, 236], [1, 2.15], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Badge "ABRIL 2001".
  const badgeOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#040507", overflow: "hidden" }}>
      {/* Corte lateral claustrofóbico con macro-zoom continuo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${macroZoom})`,
          transformOrigin: "74% 48%",
        }}
      >
        <FloydTombTightCrawl
          crawlProgress={crawlProgress}
          squeezeCaliper={squeezeCaliper}
          exhaleIntensity={1}
        />
      </div>

      {/* Badge superior seguro "ABRIL 2001" */}
      <div
        style={{
          position: "absolute",
          top: 315,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          paddingInline: 90,
          boxSizing: "border-box",
          opacity: badgeOpacity,
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: 3,
            color: "#fde68a",
            background: "rgba(24,17,5,0.9)",
            border: "1.5px solid #f59e0b",
            padding: "8px 24px",
            borderRadius: 4,
            whiteSpace: "nowrap",
          }}
        >
          ABRIL 2001 · LA TUMBA DE FLOYD
        </span>
      </div>

      {/* Indicador de cota técnica (sincronizado al cierre) */}
      <div
        style={{
          position: "absolute",
          top: 392,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          paddingInline: 90,
          boxSizing: "border-box",
          opacity: interpolate(frame, [30, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: 2,
            color: "#f59e0b",
            background: "rgba(16,10,4,0.9)",
            border: "2px solid #f59e0b",
            padding: "8px 22px",
            borderRadius: 4,
            whiteSpace: "nowrap",
          }}
        >
          CRUZANDO LOS {Math.round(interpolate(squeezeCaliper, [0, 1], [34, 20]))} CM
        </span>
      </div>
    </AbsoluteFill>
  );
};
