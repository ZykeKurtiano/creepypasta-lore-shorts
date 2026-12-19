import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SCENES } from "../data/episodeConfig";

/**
 * SceneTransitions — Transiciones narrativas motivadas entre las 8 escenas
 * (frames globales exactos de SCENES):
 *
 *  1 -> 2 (952)  : Cono cálido de linterna barriendo horizontalmente.
 *  2 -> 3 (1632) : Barrido vertical rocoso bajando hacia la grieta de 20 cm.
 *  3 -> 4 (1868) : Destello blanco limpio de flash de cámara Kodak.
 *  4 -> 5 (2242) : Obturador/lente de cámara cerrándose en iris oscuro.
 *  5 -> 6 (2480) : Línea amarilla de cable desenrollándose en diagonal.
 *  6 -> 7 (2872) : Barrido tenso verde químico (#3dff7a) hacia la roca iluminada.
 *  7 -> 8 (3328) : Latigazo oscuro de cuerda abriendo de nuevo la página web.
 *
 *  Todo SIN screen shake global. Cada transición dura 10–14 frames y usa
 *  `pointerEvents: "none"`.
 */

/** Envolvente centrada en `at`: 0 -> 1 -> 0 en la ventana [at-len/2, at+len/2]. */
const cover = (frame: number, at: number, len: number): number =>
  interpolate(frame, [at - len * 0.5, at, at + len * 0.5], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

/** Barrido horizontal (cono cálido de linterna / químico verde). */
const HorizontalSweep: React.FC<{
  at: number;
  len: number;
  color: string;
  glow: string;
  backdrop: string;
}> = ({ at, len, color, glow, backdrop }) => {
  const frame = useCurrentFrame();
  const c = cover(frame, at, len);
  const x = interpolate(frame, [at - len * 0.5, at + len * 0.5], [-440, 1520], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (c <= 0.001) {
    return null;
  }
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <AbsoluteFill style={{ background: backdrop, opacity: c }} />
      <div
        style={{
          position: "absolute",
          top: -140,
          left: x,
          width: 440,
          height: 2200,
          background: `linear-gradient(90deg, transparent 0%, ${glow} 40%, ${color} 50%, ${glow} 60%, transparent 100%)`,
          opacity: c,
          filter: "blur(4px)",
        }}
      />
    </AbsoluteFill>
  );
};

/** Barrido vertical rocoso descendiendo (hacia la grieta de 20 cm). */
const VerticalSweep: React.FC<{
  at: number;
  len: number;
  color: string;
  glow: string;
  backdrop: string;
}> = ({ at, len, color, glow, backdrop }) => {
  const frame = useCurrentFrame();
  const c = cover(frame, at, len);
  const y = interpolate(frame, [at - len * 0.5, at + len * 0.5], [-440, 2100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (c <= 0.001) {
    return null;
  }
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <AbsoluteFill style={{ background: backdrop, opacity: c }} />
      <div
        style={{
          position: "absolute",
          left: -140,
          top: y,
          width: 1360,
          height: 380,
          background: `linear-gradient(180deg, transparent 0%, ${glow} 40%, ${color} 50%, ${glow} 60%, transparent 100%)`,
          opacity: c,
          filter: "blur(4px)",
        }}
      />
    </AbsoluteFill>
  );
};

/** Destello blanco limpio de flash Kodak. */
const KodakFlash: React.FC<{ at: number; len: number }> = ({ at, len }) => {
  const frame = useCurrentFrame();
  const f = interpolate(frame, [at - 2, at + 1, at + len], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (f <= 0.001) {
    return null;
  }
  return (
    <AbsoluteFill style={{ background: "#FFFFFF", opacity: f, pointerEvents: "none" }} />
  );
};

/** Obturador de cámara cerrándose en iris oscuro hacia el túnel. */
const IrisClose: React.FC<{ at: number; len: number }> = ({ at, len }) => {
  const frame = useCurrentFrame();
  const c = cover(frame, at, len);
  const r = interpolate(frame, [at - len * 0.5, at + len * 0.5], [1400, 30], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (c <= 0.001) {
    return null;
  }
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        opacity: c,
        background: `radial-gradient(circle at 50% 50%, rgba(0,0,0,0) ${r}px, rgba(0,0,0,0.94) ${r + 30}px, rgba(0,0,0,1) 100%)`,
      }}
    />
  );
};

/** Línea amarilla de cable telefónico desenrollándose en diagonal. */
const CableUnroll: React.FC<{ at: number; len: number }> = ({ at, len }) => {
  const frame = useCurrentFrame();
  const c = cover(frame, at, len);
  const dash = interpolate(frame, [at - len * 0.5, at + len * 0.5], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (c <= 0.001) {
    return null;
  }
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "#05070a", opacity: c }} />
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, opacity: c }}
      >
        <line
          x1="80"
          y1="360"
          x2="1000"
          y2="1560"
          pathLength={1}
          stroke="#090c12"
          strokeWidth="26"
          strokeDasharray="1"
          strokeDashoffset={dash}
          strokeLinecap="round"
          opacity="0.4"
        />
        <line
          x1="80"
          y1="360"
          x2="1000"
          y2="1560"
          pathLength={1}
          stroke="#eab308"
          strokeWidth="15"
          strokeDasharray="1"
          strokeDashoffset={dash}
          strokeLinecap="round"
        />
      </svg>
    </AbsoluteFill>
  );
};

/** Latigazo oscuro de cuerda abriendo de nuevo la página web de 2001. */
const RopeWhip: React.FC<{ at: number; len: number }> = ({ at, len }) => {
  const frame = useCurrentFrame();
  const c = cover(frame, at, len);
  const dash = interpolate(frame, [at - len * 0.5, at + len * 0.5], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (c <= 0.001) {
    return null;
  }
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "#04050a", opacity: c }} />
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, opacity: c }}
      >
        <path
          d="M -120 720 C 220 180, 900 300, 1200 1420"
          pathLength={1}
          stroke="#090c12"
          strokeWidth="24"
          fill="none"
          strokeDasharray="1"
          strokeDashoffset={dash}
          strokeLinecap="round"
          opacity="0.42"
        />
        <path
          d="M -120 720 C 220 180, 900 300, 1200 1420"
          pathLength={1}
          stroke="#d6c5a3"
          strokeWidth="13"
          fill="none"
          strokeDasharray="1"
          strokeDashoffset={dash}
          strokeLinecap="round"
        />
      </svg>
    </AbsoluteFill>
  );
};

export const SceneTransitions: React.FC = () => {
  return (
    <AbsoluteFill style={{ zIndex: 20, pointerEvents: "none" }}>
      {/* 1 -> 2 : cono cálido de linterna barriendo hacia la oscuridad */}
      <HorizontalSweep
        at={SCENES.scene2.start}
        len={12}
        color="#fde68a"
        glow="#f59e0b"
        backdrop="#160d03"
      />
      {/* 2 -> 3 : barrido vertical rocoso bajando hacia la grieta de 20 cm */}
      <VerticalSweep
        at={SCENES.scene3.start}
        len={12}
        color="#4a403a"
        glow="#6b5d50"
        backdrop="#0a080c"
      />
      {/* 3 -> 4 : destello blanco limpio de flash Kodak */}
      <KodakFlash at={SCENES.scene4.start} len={10} />
      {/* 4 -> 5 : obturador cerrándose en iris oscuro hacia el túnel */}
      <IrisClose at={SCENES.scene5.start} len={14} />
      {/* 5 -> 6 : cable amarillo desenrollándose en diagonal */}
      <CableUnroll at={SCENES.scene6.start} len={12} />
      {/* 6 -> 7 : barrido tenso verde químico hacia la roca iluminada */}
      <HorizontalSweep
        at={SCENES.scene7.start}
        len={12}
        color="#3dff7a"
        glow="#86efac"
        backdrop="#052e16"
      />
      {/* 7 -> 8 : latigazo oscuro de cuerda abriendo la página web de 2001 */}
      <RopeWhip at={SCENES.scene8.start} len={14} />
    </AbsoluteFill>
  );
};
