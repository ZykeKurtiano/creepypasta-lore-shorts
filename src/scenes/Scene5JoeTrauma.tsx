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
import { FistHoleWallBg } from "../components/stock/FloydTombWorldRigs";
import { HumanBase } from "../components/stock/HumanBase";
import { FONT_MONO } from "../components/SafeZone";

/**
 * Scene5JoeTrauma — Escena 5 (globales 2242..2480, locales 0..238).
 *
 *  Beat A (global < 2415): Joe emerge solo de la oscuridad. Luz trémula blanca
 *                          desde el agujero, luego Joe (emerge_traumatized,
 *                          shock_stare) sale del lado derecho hacia el centro
 *                          pálido y arañado, con zoom lento 1.0 -> 1.18.
 *  Beat B (global >= 2415): Micro-beat de llamadas perdidas con tarjetas
 *                          vectoriales (LLAMADA #1/#2 · SIN RESPUESTA y sello
 *                          rojo DESAPARECIDO / SIN CONTACTO) con spring seco
 *                          escalonado en la zona superior-media.
 */

const HUMAN_VIEWBOX = "0 0 1080 1920";

/** Auricular retro minimalista vectorial. */
const PhoneIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="28" height="28" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
    <path
      d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
      fill={color}
    />
  </svg>
);

const CallCard: React.FC<{
  title: string;
  status: string;
  accent: string;
  statusColor: string;
  progress: number;
  stamp?: boolean;
}> = ({ title, status, accent, statusColor, progress, stamp = false }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 14,
      fontFamily: FONT_MONO,
      background: "rgba(12,10,8,0.94)",
      border: stamp ? "2.5px dashed #ef4444" : `2px solid ${accent}`,
      borderRadius: 8,
      padding: "13px 22px",
      opacity: progress,
      transform: `translateY(${(1 - progress) * 26}px) scale(${
        0.94 + 0.06 * progress
      })${stamp ? " rotate(-2deg)" : ""}`,
      whiteSpace: "nowrap",
    }}
  >
    <PhoneIcon color={accent} />
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
      <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: 2, color: "#e5e7eb" }}>
        {title}
      </span>
      <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: 2, color: statusColor }}>
        {status}
      </span>
    </div>
  </div>
);

export const Scene5JoeTrauma: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = SCENES.scene5.start + frame;

  // Joe sale del lado derecho (junto al agujero) hacia el centro.
  const joeX = interpolate(
    globalFrame,
    [BEATS.joeIntroFrame - 20, BEATS.joeEmergesPaleFrame + 40],
    [480, 350],
    {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Emerge fundiéndose desde la oscuridad.
  const joeOpacity = interpolate(
    globalFrame,
    [SCENES.scene5.start, BEATS.joeIntroFrame],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // En Beat B Joe se atenúa al fondo dejando protagonismo a las llamadas.
  const joeDim = interpolate(globalFrame, [2412, 2430], [1, 0.16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Zoom lento acercando su rostro congelado 1.0 -> 1.18.
  const zoom = interpolate(
    globalFrame,
    [SCENES.scene5.start, 2400],
    [1.0, 1.18],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Luz trémula blanca del interior del agujero (determinista, sin shake).
  const flicker =
    0.5 + 0.5 * Math.sin(globalFrame * 0.9) * Math.sin(globalFrame * 0.23);

  // Badge superior (Beat A).
  const badgeOpacity = interpolate(
    globalFrame,
    [SCENES.scene5.start + 4, SCENES.scene5.start + 20, 2408, 2416],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Beat B: tarjetas de llamadas perdidas con spring seco escalonado.
  const call1Spring =
    globalFrame >= 2415
      ? spring({
          frame: globalFrame - 2415,
          fps,
          config: { damping: 16, stiffness: 170 },
        })
      : 0;
  const call2Spring =
    globalFrame >= 2432
      ? spring({
          frame: globalFrame - 2432,
          fps,
          config: { damping: 16, stiffness: 170 },
        })
      : 0;
  const call3Spring =
    globalFrame >= 2448
      ? spring({
          frame: globalFrame - 2448,
          fps,
          config: { damping: 14, stiffness: 180 },
        })
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#040507", overflow: "hidden" }}>
      {/* Escenario + Joe dentro del zoom de cámara */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "50% 42%",
        }}
      >
        <FistHoleWallBg
          holeProgress={0.95}
          windActive={false}
          barricadeProgress={0}
        />

        {/* Luz trémula blanca del interior del agujero */}
        <div
          style={{
            position: "absolute",
            left: 465,
            top: 715,
            width: 400,
            height: 400,
            background:
              "radial-gradient(circle, rgba(226,232,240,0.5) 0%, rgba(226,232,240,0) 70%)",
            opacity: flicker * (globalFrame >= BEATS.joeIntroFrame ? 1 : 0.35),
            pointerEvents: "none",
          }}
        />

        {/* Joe emergiendo pálido, arañado y con ojos desorbitados */}
        <svg
          viewBox={HUMAN_VIEWBOX}
          width="1080"
          height="1920"
          style={{
            position: "absolute",
            inset: 0,
            overflow: "visible",
            opacity: joeOpacity * joeDim,
          }}
        >
          <HumanBase
            preset="joe_caver"
            pose="emerge_traumatized"
            emotion="shock_stare"
            facing="left"
            rimLightColor="#cbd5e1"
            x={joeX}
            y={420}
            scale={1.2}
          />
        </svg>
      </div>

      {/* Badge superior seguro (Beat A) */}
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
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: 3,
            color: "#cbd5e1",
            background: "rgba(10,12,16,0.9)",
            border: "1.5px solid #94a3b8",
            padding: "8px 24px",
            borderRadius: 4,
            whiteSpace: "nowrap",
          }}
        >
          EXPEDICIÓN CON JOE · REGRESO EN SOLITARIO
        </span>
      </div>

      {/* Beat B: tarjetas de llamadas perdidas (zona superior-media) */}
      <div
        style={{
          position: "absolute",
          top: 360,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 26,
          paddingInline: 90,
          boxSizing: "border-box",
        }}
      >
        <CallCard
          title="LLAMADA #1"
          status="SIN RESPUESTA"
          accent="#f59e0b"
          statusColor="#fbbf24"
          progress={Math.min(1, call1Spring)}
        />
        <CallCard
          title="LLAMADA #2"
          status="SIN RESPUESTA"
          accent="#f59e0b"
          statusColor="#fbbf24"
          progress={Math.min(1, call2Spring)}
        />
        <CallCard
          title="DESAPARECIDO"
          status="SIN CONTACTO"
          accent="#ef4444"
          statusColor="#fca5a5"
          progress={Math.min(1, call3Spring)}
          stamp
        />
      </div>
    </AbsoluteFill>
  );
};
