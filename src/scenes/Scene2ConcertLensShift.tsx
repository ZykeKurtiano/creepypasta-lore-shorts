import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BEATS } from "../data/episodeConfig";
import { AudienceStageBg } from "../components/stock/BikiniHorrorWorldRigs";
import { RedMistSquidRig } from "../components/stock/RedMistSquidRig";

const MusicalNote: React.FC<{
  x: number;
  y: number;
  s?: number;
  o?: number;
  fill?: string;
}> = ({ x, y, s = 1, o = 1, fill = "#fde047" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={-6} cy={4} rx={12} ry={9} fill={fill} transform="rotate(-18)" />
    <rect x={4} y={-38} width={3.5} height={42} rx={1.5} fill={fill} />
    <path d="M7.5 -38 C 26 -34, 26 -16, 7.5 -20 Z" fill={fill} />
  </g>
);

export const Scene2ConcertLensShift: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // El clarinete cae (rebota) en BEATS.clarinetFailFrame (788).
  const dropLocal = frame - BEATS.clarinetFailFrame;
  const clarinetDropProgress =
    dropLocal <= 0 ? 0 : spring({ frame: dropLocal, fps, config: { stiffness: 220, damping: 14 } });

  // Notas musicales desaparecen al fallar la nota (770..788).
  const notesOpacity = interpolate(frame, [770, 788], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cambio de lente: ojos rojos del público + figura amarilla central (829 -> 980).
  const lensShift = interpolate(frame, [BEATS.audienceLensShiftFrame, 980], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const booIntensity = lensShift;

  // Cámara: zoom/paneo suave motivado (829 -> 980).
  const camScale = interpolate(frame, [BEATS.audienceLensShiftFrame, 980], [1, 1.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const camPanY = interpolate(frame, [BEATS.audienceLensShiftFrame, 980], [0, -34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#05030a" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${camScale}) translateY(${camPanY}px)`,
          transformOrigin: "50% 42%",
        }}
      >
        <AudienceStageBg lensShift={lensShift} booIntensity={booIntensity} />

        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0, overflow: "visible" }}
        >
          <MusicalNote x={150} y={300} s={1.15} o={notesOpacity} />
          <MusicalNote x={240} y={240} s={0.95} o={notesOpacity} />
          <MusicalNote x={430} y={320} s={1.05} o={notesOpacity} />
          <MusicalNote x={190} y={170} s={0.8} o={notesOpacity} />

          <RedMistSquidRig
            mode="clarinet_stage"
            x={300}
            y={355}
            scale={1}
            clarinetDropProgress={clarinetDropProgress}
            backlightColor="#7f1d1d"
            backlightIntensity={0.35}
          />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
