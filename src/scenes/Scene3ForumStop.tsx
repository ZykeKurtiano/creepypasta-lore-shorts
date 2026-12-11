import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Desk2010Bg,
  Forum2010Panel,
} from "../components/stock/HerobrineProps";
import { HumanBase } from "../components/stock/HumanBase";

/**
 * Scene3ForumStop — Escena 3 (frames locales 0..285)
 *
 *  · Fondo: cuarto 2010 con monitor en modo forum_stop (brillo rojo).
 *  · alpha_player_2010 horrified frente al PC (visible al inicio, luego tenue
 *    detrás del navegador).
 *  · Los posts se borran uno a uno (0 → 1 → 2 → 3) y el popup STOP entra con
 *    spring suave: zoom 1.00 → 1.07. Después aparece la tarjeta 404.
 */

const deletedFor = (frame: number): number => {
  if (frame < 60) {
    return 0;
  }
  if (frame < 120) {
    return 1;
  }
  if (frame < 180) {
    return 2;
  }
  return 3;
};

export const Scene3ForumStop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const deletedCount = deletedFor(frame);

  const humanOpacity = interpolate(frame, [0, 46, 74], [1, 0.85, 0.32], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const baseZoom = interpolate(frame, [0, 285], [1, 1.03], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stopSpring = spring({
    frame: frame - 240,
    fps,
    config: { damping: 15, stiffness: 110, mass: 0.8 },
  });
  const popupZoom = Math.max(0, Math.min(1, stopSpring)) * 0.04;
  const zoom = baseZoom + popupZoom;

  const panelEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 90, mass: 0.9 },
  });
  const panelLift = (1 - panelEnter) * 38;

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070c" }}>
      {/* Fondo del cuarto 2010 con el monitor en rojo */}
      <Desk2010Bg monitorMode="forum_stop" screenGlowColor="#dc2626" />

      {/* Jugador frente al PC */}
      <AbsoluteFill style={{ opacity: humanOpacity }}>
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <HumanBase
            preset="alpha_player_2010"
            pose="sit_pc_chilled"
            emotion="horrified"
            x={80}
            y={840}
            scale={0.92}
            showChair
            rimLightColor="#ef4444"
          />
        </svg>
      </AbsoluteFill>

      {/* Oscurecimiento atmosférico para que el foro domine */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(4,6,11,0.18) 0%, rgba(3,5,9,0.78) 100%)",
        }}
      />

      {/* Navegador 2010 con los posts borrándose */}
      <AbsoluteFill
        style={{
          opacity: panelEnter,
          transformOrigin: "540px 728px",
          transform: `translateY(${panelLift}px) scale(${zoom})`,
        }}
      >
        <Forum2010Panel
          deletedCount={deletedCount}
          showStopPopup={frame >= 240}
          show404Card={frame >= 262}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
