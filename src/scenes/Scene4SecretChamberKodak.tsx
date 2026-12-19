import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BEATS, SCENES } from "../data/episodeConfig";
import { SecretChamberBg } from "../components/stock/FloydTombWorldRigs";
import { HumanBase } from "../components/stock/HumanBase";
import { KodakPhotoGrid } from "../components/stock/TedCaverProps";
import { FONT_MONO } from "../components/SafeZone";

/**
 * Scene4SecretChamberKodak — Escena 4 (globales 1868..2242, locales 0..374).
 *
 *  Beat A (global < 2085): Sala Virgen. SecretChamberBg en headlamp con el haz
 *                          barriendo del mural de jeroglíficos (izquierda) a la
 *                          roca redonda (derecha), paneo/zoom 1.0 -> 1.14, Ted
 *                          (stand_tense, curious) en la zona inferior izquierda y
 *                          dos callouts técnicos de evidencia (4 nodos).
 *  Beat B (global >= 2085): Fotos Kodak en blanco. Fondo atenúa a cuarto oscuro
 *                          de revelado y entra KodakPhotoGrid con Chaos -> Snap
 *                          (spring seco) + barrido de lupa forense sobre las 3
 *                          fotos [NEGATIVO EN BLANCO].
 */

const HUMAN_VIEWBOX = "0 0 1080 1920";

/** 4 nodos cuadrados técnicos en las esquinas (Marco de Evidencia). */
const CornerNodes: React.FC<{ color: string; size?: number }> = ({
  color,
  size = 7,
}) => {
  const pos: React.CSSProperties[] = [
    { top: -5, left: -5 },
    { top: -5, right: -5 },
    { bottom: -5, left: -5 },
    { bottom: -5, right: -5 },
  ];
  return (
    <>
      {pos.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: size,
            height: size,
            background: color,
            boxShadow: `0 0 10px ${color}`,
            ...p,
          }}
        />
      ))}
    </>
  );
};

export const Scene4SecretChamberKodak: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = SCENES.scene4.start + frame;

  // --- Beat A: Sala Virgen ---
  // Haz del casco barre del mural (izquierda) a la roca redonda (derecha).
  const headlampAim = interpolate(
    globalFrame,
    [BEATS.hieroglyphsFrame, BEATS.roundBoulderFrame],
    [0.1, 0.92],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Paneo/zoom suave de cámara 1.0 -> 1.14.
  const beatAZoom = interpolate(
    globalFrame,
    [BEATS.virginChamberFrame, 2080],
    [1.0, 1.14],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const beatAOpacity = interpolate(globalFrame, [2082, 2096], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Callout 1: MURAL · JEROGLÍFICOS ANTIGUOS (aparece en hieroglyphsFrame).
  const muralSpring =
    globalFrame >= BEATS.hieroglyphsFrame
      ? spring({
          frame: globalFrame - BEATS.hieroglyphsFrame,
          fps,
          config: { damping: 16, stiffness: 160 },
        })
      : 0;
  const muralOpacity = interpolate(
    globalFrame,
    [
      BEATS.hieroglyphsFrame,
      BEATS.hieroglyphsFrame + 8,
      BEATS.roundBoulderFrame - 6,
      BEATS.roundBoulderFrame + 2,
    ],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Callout 2: ROCA REDONDA · BLOQUEANDO MURO (aparece en roundBoulderFrame).
  const boulderSpring =
    globalFrame >= BEATS.roundBoulderFrame
      ? spring({
          frame: globalFrame - BEATS.roundBoulderFrame,
          fps,
          config: { damping: 16, stiffness: 160 },
        })
      : 0;
  const boulderOpacity = interpolate(
    globalFrame,
    [BEATS.roundBoulderFrame, BEATS.roundBoulderFrame + 8, 2082, 2085],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // --- Beat B: Fotos Kodak en Blanco (Chaos -> Snap) ---
  const darkRoomOpacity = interpolate(globalFrame, [2082, 2098], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Snap seco de las 6 fotos a cuadrícula (globalFrame 2090..2135).
  const snapProgress =
    globalFrame >= 2090
      ? spring({
          frame: globalFrame - 2090,
          fps,
          config: { damping: 16, stiffness: 140 },
        })
      : 0;

  // Barrido de la lupa forense sobre las 3 fotos en blanco (2140..2235).
  const lensProgress = interpolate(globalFrame, [2140, 2235], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#040507", overflow: "hidden" }}>
      {/* ================= BEAT A — Sala Virgen ================= */}
      <AbsoluteFill style={{ opacity: beatAOpacity }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${beatAZoom})`,
            transformOrigin: "50% 48%",
          }}
        >
          <SecretChamberBg
            lightMode="headlamp"
            boulderMoved={0}
            showPhoneCable={false}
            headlampAim={headlampAim}
          />

          {/* Ted iluminando con casco amarillo (abajo izquierda) */}
          <svg
            viewBox={HUMAN_VIEWBOX}
            width="1080"
            height="1920"
            style={{ position: "absolute", inset: 0, overflow: "visible" }}
          >
            <HumanBase
              preset="ted_caver"
              pose="stand_tense"
              emotion="curious"
              facing="right"
              x={140}
              y={380}
              scale={1.2}
            />
          </svg>
        </div>

        {/* Callout 1: MURAL · JEROGLÍFICOS ANTIGUOS */}
        <div
          style={{
            position: "absolute",
            top: 320,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            paddingInline: 90,
            boxSizing: "border-box",
            opacity: muralOpacity,
          }}
        >
          <div
            style={{
              position: "relative",
              display: "inline-block",
              fontFamily: FONT_MONO,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: 2,
              color: "#f3d5a5",
              background: "rgba(20,12,6,0.9)",
              border: "2px solid #f59e0b",
              borderRadius: 4,
              padding: "9px 24px",
              transform: `scale(${0.9 + 0.1 * Math.min(1, muralSpring)})`,
              whiteSpace: "nowrap",
            }}
          >
            MURAL · JEROGLÍFICOS ANTIGUOS
            <CornerNodes color="#f59e0b" />
          </div>
        </div>

        {/* Callout 2: ROCA REDONDA · BLOQUEANDO MURO */}
        <div
          style={{
            position: "absolute",
            top: 320,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            paddingInline: 90,
            boxSizing: "border-box",
            opacity: boulderOpacity,
          }}
        >
          <div
            style={{
              position: "relative",
              display: "inline-block",
              fontFamily: FONT_MONO,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: 2,
              color: "#e2e8f0",
              background: "rgba(10,14,20,0.9)",
              border: "2px solid #94a3b8",
              borderRadius: 4,
              padding: "9px 24px",
              transform: `scale(${0.9 + 0.1 * Math.min(1, boulderSpring)})`,
              whiteSpace: "nowrap",
            }}
          >
            ROCA REDONDA · BLOQUEANDO MURO
            <CornerNodes color="#94a3b8" />
          </div>
        </div>
      </AbsoluteFill>

      {/* ================= BEAT B — Fotos Kodak Chaos -> Snap ================= */}
      <AbsoluteFill style={{ opacity: darkRoomOpacity }}>
        {/* Cuarto oscuro de revelado atenuando la sala */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(8,7,10,0.86)",
          }}
        />
        {/* Cuadrícula Kodak 3x2 escalada limpiamente dentro de zona segura */}
        <div
          style={{
            position: "absolute",
            left: 110,
            top: 360,
            transform: "scale(0.92)",
            transformOrigin: "top left",
          }}
        >
          <KodakPhotoGrid
            snapProgress={snapProgress}
            lensProgress={lensProgress}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
