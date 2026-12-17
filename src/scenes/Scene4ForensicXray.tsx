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
import { HumanBase } from "../components/stock/HumanBase";
import { RedMistSquidRig } from "../components/stock/RedMistSquidRig";
import { ForensicTimelineScrubber, TapeXrayScanner } from "../components/stock/RedMistProps";

const fade = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, from + 8, to - 5, to], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

const TechBadge: React.FC<{ y?: number; text: string }> = ({ y = 340, text }) => (
  <g transform={`translate(0 ${y})`}>
    <rect x={300} y={-26} width={480} height={52} rx={4} fill="rgba(4,8,14,0.72)" stroke="#3b82f6" strokeWidth={1.5} />
    <circle cx={322} cy={0} r={5} fill="#ef4444" />
    <text x={540} y={8} textAnchor="middle" fill="#93c5fd" fontSize={25} fontWeight={700} letterSpacing={3} fontFamily="monospace">
      {text}
    </text>
  </g>
);

const NodeBox: React.FC<{ y?: number; text: string; scale?: number }> = ({ y = 350, text, scale = 1 }) => {
  const w = 360;
  const h = 124;
  const n = 14;
  return (
    <g transform={`translate(540 ${y}) scale(${scale})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="rgba(0,0,0,0.55)" stroke="#ef4444" strokeWidth={2} rx={2} />
      {[
        [-w / 2, -h / 2],
        [w / 2, -h / 2],
        [-w / 2, h / 2],
        [w / 2, h / 2],
      ].map(([cx, cy], i) => (
        <rect key={i} x={cx - n / 2} y={cy - n / 2} width={n} height={n} fill="#ef4444" />
      ))}
      <text x={0} y={10} textAnchor="middle" fill="#ef4444" fontSize={66} fontWeight={900} letterSpacing={10} fontFamily="monospace">
        {text}
      </text>
    </g>
  );
};

export const Scene4ForensicXray: React.FC = () => {
  const globalFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fase A — parpadeo óptico de 2 frames.
  const flicker = interpolate(
    globalFrame,
    [BEATS.imageFlickerFrame, BEATS.imageFlickerFrame + 1, BEATS.imageFlickerFrame + 2],
    [1, 0.25, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Fase B — scrub forense con spring seco.
  const scrubEnter = spring({
    frame: Math.max(0, globalFrame - BEATS.frameScrubStartFrame),
    fps,
    config: { stiffness: 260, damping: 18 },
  });
  const frameStep = interpolate(globalFrame, [BEATS.frameScrubStartFrame, BEATS.photographerShadowFrame], [0, 5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const loupeProgress = interpolate(globalFrame, [BEATS.frameScrubStartFrame, BEATS.photographerShadowFrame], [0.12, 0.88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const scrubZoom = interpolate(globalFrame, [BEATS.frameScrubStartFrame, BEATS.photographerShadowFrame], [1, 1.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Fase C — stare carmesí + "HAZLO" + apagón CRT.
  const stareZoom = interpolate(globalFrame, [BEATS.redTearsStareFrame, 1765], [1, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const hazloEnter = spring({
    frame: Math.max(0, globalFrame - BEATS.doItVoiceFrame),
    fps,
    config: { stiffness: 220, damping: 16 },
  });
  const crtLineHeight = interpolate(globalFrame, [1748, 1765], [1920, 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const crtLineOpacity = interpolate(globalFrame, [1745, 1748, 1762, 1765], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fase D — escáner rayos X.
  const scanProgress = interpolate(globalFrame, [1765, SCENES.scene4.end], [0.05, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const phaseAOpacity = fade(globalFrame, SCENES.scene4.start, 1383);
  const phaseBOpacity = fade(globalFrame, 1383, BEATS.redTearsStareFrame);
  const phaseCOpacity = fade(globalFrame, BEATS.redTearsStareFrame, 1765);
  const phaseDOpacity = fade(globalFrame, 1765, SCENES.scene4.end);

  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #14101f 0%, #0a0710 50%, #030208 100%)" }}>
      {/* Fase A */}
      <AbsoluteFill style={{ opacity: phaseAOpacity * flicker }}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <HumanBase
            preset="lead_editor_2005"
            pose="operate_console_scrub"
            emotion="horrified"
            x={340}
            y={560}
            scale={1.25}
            rimLightColor="#ef4444"
          />
          <TechBadge y={340} text="PLAYBACK PAUSED · REVERSE" />
        </svg>
      </AbsoluteFill>

      {/* Fase B */}
      <AbsoluteFill style={{ opacity: phaseBOpacity, transform: `scale(${scrubZoom})`, transformOrigin: "50% 52%" }}>
        <AbsoluteFill style={{ opacity: scrubEnter }}>
          <ForensicTimelineScrubber frameStep={frameStep} loupeProgress={loupeProgress} />
        </AbsoluteFill>
      </AbsoluteFill>

      {/* Fase C */}
      <AbsoluteFill style={{ opacity: phaseCOpacity, transform: `scale(${stareZoom})`, transformOrigin: "18% 16%" }}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <RedMistSquidRig
            mode="redmist_stare"
            x={195}
            y={310}
            scale={1.42}
            redMistIntensity={1}
            backlightColor="#dc2626"
          />
          <NodeBox y={350} text="HAZLO" scale={hazloEnter} />
        </svg>
      </AbsoluteFill>

      {/* Fase D */}
      <AbsoluteFill style={{ opacity: phaseDOpacity }}>
        <TapeXrayScanner scanProgress={scanProgress} />
      </AbsoluteFill>

      {/* Apagón CRT — línea blanca horizontal cerrándose */}
      <AbsoluteFill
        style={{
          background: "#e5e7eb",
          height: crtLineHeight,
          top: (1920 - crtLineHeight) / 2,
          bottom: "auto",
          opacity: crtLineOpacity,
        }}
      />
    </AbsoluteFill>
  );
};
