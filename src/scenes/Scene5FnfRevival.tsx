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
import { CreepyRevivalGrid } from "../components/stock/RedMistProps";
import { RedMistSquidRig } from "../components/stock/RedMistSquidRig";
import { MistfulFnfStage } from "../components/stock/BikiniHorrorWorldRigs";

const fade = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, from + 8, to - 5, to], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

const POSE_SEQUENCE = ["left", "down", "up", "right", "up", "left", "right", "down"] as const;

export const Scene5FnfRevival: React.FC = () => {
  const globalFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, globalFrame - SCENES.scene5.start);

  // Acto 1 — Chaos -> Snap de la cuadrícula de creepypastas.
  const snapProgress = spring({
    frame: Math.max(0, localFrame - 4),
    fps,
    config: { stiffness: 220, damping: 17 },
  });

  // Zoom suave hacia RED MIST (1975 -> 2014).
  const redMistZoom = interpolate(globalFrame, [1975, BEATS.fnfRevivalFrame], [1, 1.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Acto 2 — pose rítmica cada 12 frames.
  const poseIndex =
    Math.floor(Math.max(0, globalFrame - BEATS.fnfRevivalFrame) / 12) % POSE_SEQUENCE.length;
  const fnfPose = POSE_SEQUENCE[poseIndex];

  const healthRatio = 0.32 + Math.sin(localFrame * 0.14) * 0.08;

  const act1Opacity = fade(globalFrame, SCENES.scene5.start, BEATS.fnfRevivalFrame);
  const act2Opacity = fade(globalFrame, BEATS.fnfRevivalFrame, SCENES.scene5.end);

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 40%, #1b0a15 0%, #0a0512 48%, #04020a 100%)",
      }}
    >
      <AbsoluteFill
        style={{
          opacity: act1Opacity,
          transform: `scale(${redMistZoom})`,
          transformOrigin: "50% 49%",
        }}
      >
        <CreepyRevivalGrid snapProgress={snapProgress} />
      </AbsoluteFill>

      <AbsoluteFill style={{ opacity: act2Opacity }}>
        <MistfulFnfStage beatFrame={localFrame} healthRatio={healthRatio} />
        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0, overflow: "visible" }}
        >
          <RedMistSquidRig
            mode="fnf_doomsday"
            x={285}
            y={415}
            scale={1.0}
            fnfPose={fnfPose}
            backlightColor="#ef4444"
            backlightIntensity={0.95}
          />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
