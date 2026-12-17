import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { BEATS } from "../data/episodeConfig";
import { MoaiBedroomBg } from "../components/stock/BikiniHorrorWorldRigs";
import { RedMistSquidRig } from "../components/stock/RedMistSquidRig";

const WIND_LINES = [
  { x1: -40, y1: 420, x2: 260, y2: 400 },
  { x1: 120, y1: 560, x2: 460, y2: 540 },
  { x1: 40, y1: 700, x2: 380, y2: 690 },
  { x1: -60, y1: 860, x2: 280, y2: 850 },
  { x1: 160, y1: 980, x2: 520, y2: 960 },
];

export const Scene3MoaiBedroomZoom: React.FC = () => {
  const frame = useCurrentFrame();
  const wind = BEATS.windStormFrame;

  // Fondo: reloj acelerando y niebla densificándose (980 -> 1219).
  const clockSpeed = interpolate(frame, [980, wind], [1.2, 3.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const mistLevel = interpolate(frame, [980, wind], [0.45, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Manos abriéndose en el llanto (1069 -> 1210).
  const handsOpenProgress = interpolate(frame, [1069, 1210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Macro-zoom continuo suave (1069 -> 1219).
  const bedZoom = interpolate(frame, [1069, wind], [1, 2.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Crossfade limpio en el viento (1219 -> 1234).
  const bedOpacity = interpolate(frame, [wind, wind + 15], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stareOpacity = interpolate(frame, [wind, wind + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fase redmist_stare: continúa el zoom hasta 2.6x y la niebla roja sube.
  const stareZoom = interpolate(frame, [wind, 1298], [2.45, 2.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const redMistIntensity = interpolate(frame, [wind, 1298], [0.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Líneas de viento vectoriales.
  const windOpacity = interpolate(frame, [wind, wind + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const windDrift = interpolate(frame, [wind, 1298], [0, 90], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#02040a" }}>
      {/* Capa 1: dormitorio + llanto */}
      <AbsoluteFill
        style={{
          opacity: bedOpacity,
          transform: `scale(${bedZoom})`,
          transformOrigin: "50% 48%",
        }}
      >
        <MoaiBedroomBg clockSpeed={clockSpeed} mistLevel={mistLevel} />
        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0, overflow: "visible" }}
        >
          <RedMistSquidRig
            mode="bed_weeping"
            x={540}
            y={960}
            scale={1.05}
            handsOpenProgress={handsOpenProgress}
            redMistIntensity={mistLevel * 0.4}
            backlightColor="#7f1d1d"
            backlightIntensity={0.4}
          />
        </svg>
      </AbsoluteFill>

      {/* Capa 2: mirada redmist_stare + viento */}
      <AbsoluteFill
        style={{
          opacity: stareOpacity,
          transform: `scale(${stareZoom})`,
          transformOrigin: "50% 45%",
        }}
      >
        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0, overflow: "visible" }}
        >
          {WIND_LINES.map((l, i) => (
            <line
              key={i}
              x1={l.x1 + windDrift}
              y1={l.y1}
              x2={l.x2 + windDrift}
              y2={l.y2}
              stroke={i % 2 === 0 ? "rgba(248,113,113,0.4)" : "rgba(248,250,252,0.28)"}
              strokeWidth={2.2}
              strokeLinecap="round"
              opacity={windOpacity}
            />
          ))}

          <RedMistSquidRig
            mode="redmist_stare"
            x={195}
            y={320}
            scale={1.45}
            redMistIntensity={redMistIntensity}
            backlightColor="#7f1d1d"
            backlightIntensity={0.65}
          />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
