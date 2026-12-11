import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  useCurrentFrame,
} from "remotion";
import { AlphaHudOverlay } from "../components/stock/HerobrineProps";
import { HerobrineRig } from "../components/stock/HerobrineRig";
import {
  LeaflessForest,
  OceanSandPyramid,
  StevePlayerRig,
  Tunnel2x2,
} from "../components/stock/MinecraftWorldRigs";
/**
 * Scene2Anomalies — Escena 2 (frames locales 0..303)
 *
 *  Beat A  0..189   : Túnel perfecto 2x2 + Steve con antorcha, zoom 1.00 → 1.14.
 *  Beat B  189..246 : Pirámide de arena escalonada en el océano, zoom 1.03 → 1.18.
 *  Beat C  246..303 : Bosque sin hojas + Herobrine acechando entre sombras.
 *
 *  Todos los movimientos son zoom suave motivado (Easing.inOut(Easing.cubic)).
 */

const AnomalyBadge: React.FC<{
  text: string;
  accent: string;
  frame: number;
}> = ({ text, accent, frame }) => {
  const enter = interpolate(frame, [0, 16], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lift = interpolate(frame, [0, 16], [16, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 368,
        left: 64,
        width: 854,
        display: "flex",
        justifyContent: "center",
        opacity: enter,
        transform: `translateY(${lift}px)`,
      }}
    >
      <div
        style={{
          fontFamily: "monospace",
          fontSize: 23,
          letterSpacing: 4,
          fontWeight: 800,
          color: "#e2e8f0",
          background: "rgba(6,10,18,0.76)",
          border: `1px solid ${accent}88`,
          borderRadius: 6,
          padding: "9px 20px",
          boxShadow: `0 0 22px ${accent}44`,
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </div>
  );
};

/* ============================================================================
 * Beat A — Túnel 2x2 en la montaña
 * ========================================================================== */

const BeatTunnel: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 189], [1, 1.14], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          transformOrigin: "540px 900px",
          transform: `scale(${scale})`,
        }}
      >
        <Tunnel2x2 />
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <StevePlayerRig
            action="walk"
            tool="torch"
            x={110}
            y={740}
            scale={1.06}
          />
        </svg>
      </AbsoluteFill>

      <AlphaHudOverlay
        hotbarY={1076}
        selectedSlot={1}
        showRenderDistance={false}
      />
      <AnomalyBadge
        text="ANOMALY #01 · TUNNEL 2x2"
        accent="#f97316"
        frame={frame}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * Beat B — Pirámide de arena en el océano
 * ========================================================================== */

const BeatSandPyramid: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 57], [1.03, 1.18], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          transformOrigin: "540px 980px",
          transform: `scale(${scale})`,
        }}
      >
        <OceanSandPyramid />
      </AbsoluteFill>

      <AlphaHudOverlay
        hotbarY={1076}
        selectedSlot={0}
        showRenderDistance={false}
      />
      <AnomalyBadge
        text="ANOMALY #02 · OCEAN SAND PYRAMID"
        accent="#38bdf8"
        frame={frame}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * Beat C — Bosque sin hojas y presencia entre los troncos
 * ========================================================================== */

const BeatLeaflessForest: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 57], [1, 1.09], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rigOpacity = interpolate(frame, [0, 20], [0, 0.92], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          transformOrigin: "540px 900px",
          transform: `scale(${scale})`,
        }}
      >
        <LeaflessForest />
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <HerobrineRig
            mode="shadow_stalker"
            x={355}
            y={555}
            scale={1.06}
            opacity={rigOpacity}
          />
        </svg>
      </AbsoluteFill>

      <AnomalyBadge
        text="ANOMALY #03 · LEAFLESS TREES"
        accent="#a3e635"
        frame={frame}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * Maestro
 * ========================================================================== */

export const Scene2Anomalies: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#05080d" }}>
      <Sequence from={0} durationInFrames={189}>
        <BeatTunnel />
      </Sequence>
      <Sequence from={189} durationInFrames={57}>
        <BeatSandPyramid />
      </Sequence>
      <Sequence from={246} durationInFrames={57}>
        <BeatLeaflessForest />
      </Sequence>
    </AbsoluteFill>
  );
};
