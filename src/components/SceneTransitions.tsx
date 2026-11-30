import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

/**
 * SceneTransitions — Transiciones ancladas a objetos del Estándar v10
 * (CERO SHAKE) sincronizadas con SCENES (frames globales):
 *  - 177  (Scene 1→2): Barrido limpio de franjas negras (Media Blackout) → 169–185.
 *  - 853  (Scene 2→3): Page-Flip shadow glow suave → 845–861.
 *  - 1089 (Scene 3→4): Barrido limpio de sombra diagonal oscura → 1081–1097.
 *  - 1605 (Scene 4→5): Waveform Dive radial limpio → 1597–1615.
 *  - 2078 (Scene 5→6): Divisor diagonal limpio (azul nocturno vs. verde clínico) → 2070–2088.
 */

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const WAVE_RINGS = Array.from({ length: 10 }, (_, k) => k);

/** Barrido de Franjas Negras (Media Blackout): 6 franjas de censura. */
const MediaBlackout: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [from, to], [0, 1], { ...CLAMP });
  if (t <= 0 || t >= 1) {
    return null;
  }
  const cover = interpolate(t, [0, 0.5, 1], [0, 1, 0], { ...CLAMP });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {Array.from({ length: 6 }).map((_, i) => {
        const center = i * 320 + 160;
        const h = cover * 336;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: center - h / 2,
              height: h,
              background: "#000000",
              borderTop: "2px solid rgba(220,38,38,0.75)",
              borderBottom: "2px solid rgba(220,38,38,0.75)",
              boxShadow: "0 0 22px rgba(0,0,0,0.85)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Page-Flip Match-Cut: sombra vertical de hoja girando + destello de luna. */
const PageFlip: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const frame = useCurrentFrame();
  const mid = (from + to) / 2;
  const t = interpolate(frame, [from, to], [0, 1], { ...CLAMP });
  if (t <= 0 || t >= 1) {
    return null;
  }
  const sweep = interpolate(t, [0, 1], [1200, -320], { ...CLAMP });
  const flash = interpolate(frame, [from, mid, to], [0, 1, 0], { ...CLAMP });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: -80,
          bottom: -80,
          left: sweep,
          width: 260,
          background:
            "linear-gradient(90deg, transparent, rgba(2,3,5,0.92) 40%, rgba(2,3,5,0.95) 60%, transparent)",
          filter: "blur(10px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#DCEBFF",
          opacity: flash * 0.5,
          mixBlendMode: "screen",
        }}
      />
    </AbsoluteFill>
  );
};

/** Barrido limpio de sombra diagonal oscura (Scene 3→4). */
const DiagonalShadowSweep: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [from, to], [0, 1], { ...CLAMP });
  if (t <= 0 || t >= 1) {
    return null;
  }
  const x = interpolate(t, [0, 1], [-900, 1980], {
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <line
          x1={x}
          y1={-100}
          x2={x - 700}
          y2={2020}
          stroke="#020305"
          strokeWidth="380"
          style={{ filter: "blur(60px)" }}
        />
        <line
          x1={x}
          y1={-100}
          x2={x - 700}
          y2={2020}
          stroke="#020305"
          strokeWidth="70"
          style={{ filter: "blur(18px)" }}
        />
      </svg>
    </AbsoluteFill>
  );
};

/** Waveform Dive-Through: túnel radial de anillos cian-carmesí + flash frío. */
const WaveformDive: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const frame = useCurrentFrame();
  const mid = (from + to) / 2;
  const t = interpolate(frame, [from, to], [0, 1], { ...CLAMP });
  if (t <= 0 || t >= 1) {
    return null;
  }
  const flash = interpolate(frame, [from, mid, to], [0, 1, 0], { ...CLAMP });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#BDEBFF",
          opacity: flash * 0.45,
          mixBlendMode: "screen",
        }}
      />
      {WAVE_RINGS.map((k) => {
        const rr = interpolate(
          t,
          [0, 1],
          [80 + k * 30, 900 + k * 140],
          { easing: Easing.in(Easing.cubic) }
        );
        const o = (1 - t) * (0.7 - k * 0.05);
        return (
          <div
            key={k}
            style={{
              position: "absolute",
              left: "50%",
              top: "56%",
              width: rr * 2,
              height: rr * 2,
              transform: "translate(-50%,-50%)",
              borderRadius: "50%",
              border: `3px solid ${
                k % 2 === 0 ? "rgba(34,211,238,0.8)" : "rgba(220,38,38,0.8)"
              }`,
              opacity: Math.max(0, o),
              filter: "blur(0.5px)",
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "56%",
          width: 160,
          height: 160,
          transform: `translate(-50%,-50%) scale(${(1 + t * 2).toFixed(3)})`,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(200,245,255,0.9), rgba(34,211,238,0.4) 55%, transparent 75%)",
          opacity: 1 - t,
        }}
      />
    </AbsoluteFill>
  );
};

/** Divisor diagonal limpio: azul nocturno vs. verde clínico (Scene 5→6). */
const DiagonalSplit: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const frame = useCurrentFrame();
  const mid = (from + to) / 2;
  const t = interpolate(frame, [from, to], [0, 1], { ...CLAMP });
  if (t <= 0 || t >= 1) {
    return null;
  }
  const flash = interpolate(frame, [from, mid, to], [0, 1, 0], { ...CLAMP });
  const beamX = interpolate(t, [0, 1], [-420, 1500], { ...CLAMP });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#E6F2FF",
          opacity: flash * 0.5,
          mixBlendMode: "screen",
        }}
      />
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <line
          x1={beamX}
          y1={-100}
          x2={beamX - 200}
          y2={2020}
          stroke="#7E96B8"
          strokeWidth="44"
          opacity={0.5}
          style={{ filter: "blur(20px)" }}
        />
        <line
          x1={beamX}
          y1={-100}
          x2={beamX - 200}
          y2={2020}
          stroke="#2DD4BF"
          strokeWidth="44"
          opacity={0.5}
          style={{ filter: "blur(20px)" }}
        />
        <line
          x1={beamX}
          y1={-100}
          x2={beamX - 200}
          y2={2020}
          stroke="#F2EFE9"
          strokeWidth="10"
          opacity={0.92}
          style={{ filter: "blur(2px)" }}
        />
      </svg>
    </AbsoluteFill>
  );
};

export const SceneTransitions: React.FC = () => {
  return (
    <AbsoluteFill style={{ zIndex: 20, pointerEvents: "none" }}>
      <MediaBlackout from={169} to={185} />
      <PageFlip from={845} to={861} />
      <DiagonalShadowSweep from={1081} to={1097} />
      <WaveformDive from={1597} to={1615} />
      <DiagonalSplit from={2070} to={2088} />
    </AbsoluteFill>
  );
};
