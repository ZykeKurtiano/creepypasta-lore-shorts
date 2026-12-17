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
import { RedMistSquidRig } from "../components/stock/RedMistSquidRig";
import { TrueCrimeArchiveOverlay } from "../components/stock/RedMistProps";

/**
 * Badge documental limpio con marco de 4 nodos:
 * "PARANORMAL" tachado en rojo -> reemplazado con spring seco por
 * "METRAJE ARTESANAL ROBADO".
 */
const DocumentaryBadge: React.FC<{
  y: number;
  paranormalOpacity: number;
  strikeProgress: number;
  robbedProgress: number;
}> = ({ y, paranormalOpacity, strikeProgress, robbedProgress }) => {
  const w = 680;
  const h = 96;
  const n = 14;
  const nodes: Array<[number, number]> = [
    [-w / 2, -h / 2],
    [w / 2, -h / 2],
    [-w / 2, h / 2],
    [w / 2, h / 2],
  ];
  return (
    <g transform={`translate(540 ${y})`}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={4}
        fill="rgba(4,8,14,0.82)"
        stroke="#94a3b8"
        strokeWidth={1.8}
      />
      {nodes.map(([cx, cy], i) => (
        <rect key={i} x={cx - n / 2} y={cy - n / 2} width={n} height={n} fill="#94a3b8" />
      ))}

      {/* PARANORMAL tachado en rojo */}
      <g opacity={paranormalOpacity}>
        <text
          x={0}
          y={10}
          textAnchor="middle"
          fill="#e2e8f0"
          fontSize={36}
          fontWeight={800}
          letterSpacing={7}
          fontFamily="monospace"
        >
          PARANORMAL
        </text>
        <line
          x1={-165 * strikeProgress}
          y1={0}
          x2={165 * strikeProgress}
          y2={0}
          stroke="#ef4444"
          strokeWidth={7}
          strokeLinecap="round"
        />
      </g>

      {/* METRAJE ARTESANAL ROBADO (reemplazo con spring seco) */}
      <g
        opacity={robbedProgress}
        transform={`scale(${0.9 + 0.1 * robbedProgress})`}
        style={{ transformOrigin: "0 0" }}
      >
        <text
          x={0}
          y={9}
          textAnchor="middle"
          fill="#f8fafc"
          fontSize={30}
          fontWeight={800}
          letterSpacing={3}
          fontFamily="monospace"
        >
          METRAJE ARTESANAL ROBADO
        </text>
      </g>
    </g>
  );
};

export const Scene6RaroyArchive: React.FC = () => {
  const globalFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, globalFrame - SCENES.scene6.start);

  // Acetato robado se desliza sobre la mesa de luz al iniciar la escena.
  const celSlideProgress = spring({
    frame: localFrame,
    fps,
    config: { stiffness: 260, damping: 18 },
  });

  // Sello IMPUNE estampado en BEATS.realCriminalImpuneFrame (2507).
  const stampLocal = globalFrame - BEATS.realCriminalImpuneFrame;
  const stampProgress =
    stampLocal <= 0
      ? 0
      : spring({ frame: stampLocal, fps, config: { stiffness: 340, damping: 16 } });

  // Badge documental: tachado y reemplazo en BEATS.noParanormalFrame (2370).
  const np = BEATS.noParanormalFrame;
  const strikeProgress = interpolate(globalFrame, [np, np + 7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const paranormalOpacity = interpolate(globalFrame, [np + 5, np + 13], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const robbedLocal = globalFrame - (np + 5);
  const robbedProgress =
    robbedLocal <= 0
      ? 0
      : spring({ frame: robbedLocal, fps, config: { stiffness: 300, damping: 20 } });

  // Lupa documental deslizándose por el acetato y bajando hacia el sello IMPUNE.
  const loupeX = interpolate(
    globalFrame,
    [BEATS.stolenCelFrame, BEATS.realCriminalImpuneFrame],
    [320, 540],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );
  const loupeY = interpolate(
    globalFrame,
    [BEATS.stolenCelFrame, BEATS.realCriminalImpuneFrame],
    [620, 970],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );
  const loupeScale = interpolate(
    globalFrame,
    [BEATS.stolenCelFrame, BEATS.realCriminalImpuneFrame],
    [1, 1.08],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  // El squid se desliza junto con el acetato (celSlideProgress).
  const celTranslateX = interpolate(celSlideProgress, [0, 1], [260, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#05080d" }}>
      {/* Mesa de luz del archivo documental + acetato + sello IMPUNE */}
      <TrueCrimeArchiveOverlay
        celSlideProgress={celSlideProgress}
        stampProgress={stampProgress}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, overflow: "visible" }}
      >
        {/* Squid sobre la mesa de luz, deslizándose junto al acetato */}
        <g transform={`translate(${celTranslateX} 0)`}>
          <RedMistSquidRig
            mode="amateur_cel_retake"
            x={350}
            y={505}
            scale={0.75}
            backlightColor="#94a3b8"
            backlightIntensity={0.6}
          />
        </g>

        {/* Lupa documental vectorial */}
        <g transform={`translate(${loupeX} ${loupeY}) scale(${loupeScale})`}>
          <circle cx={0} cy={0} r={88} fill="rgba(226,232,240,0.10)" stroke="#cbd5e1" strokeWidth={7} />
          <circle cx={0} cy={0} r={70} fill="none" stroke="rgba(148,163,184,0.6)" strokeWidth={2.5} />
          <circle cx={0} cy={0} r={92} fill="none" stroke="rgba(148,163,184,0.18)" strokeWidth={2} />
          <line x1={60} y1={60} x2={132} y2={132} stroke="#94a3b8" strokeWidth={14} strokeLinecap="round" />
          <line x1={60} y1={60} x2={132} y2={132} stroke="#e2e8f0" strokeWidth={3} strokeLinecap="round" />
        </g>

        {/* Badge documental limpio */}
        <DocumentaryBadge
          y={405}
          paranormalOpacity={paranormalOpacity}
          strikeProgress={strikeProgress}
          robbedProgress={robbedProgress}
        />
      </svg>
    </AbsoluteFill>
  );
};
