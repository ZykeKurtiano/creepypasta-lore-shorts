import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BEATS, SCENES } from "../data/episodeConfig";
import { RedMistSquidRig } from "../components/stock/RedMistSquidRig";
import { ChannelCtaCard } from "../components/stock/RedMistProps";

/** Cinta Betacam 2005 vectorial (reels + etiqueta) girando suavemente. */
const BetacamTape: React.FC<{ angle: number }> = ({ angle }) => (
  <g transform={`rotate(${angle})`}>
    <rect x={-95} y={-60} width={190} height={120} rx={9} fill="#0b1220" stroke="#334155" strokeWidth={3} />
    <rect x={-95} y={-60} width={190} height={32} rx={9} fill="#1e293b" />
    <rect x={-72} y={-44} width={74} height={17} rx={3} fill="#94a3b8" />
    <text x={-35} y={-31} textAnchor="middle" fill="#0f172a" fontSize={11} fontWeight={800} fontFamily="monospace">
      BETACAM
    </text>
    <circle cx={-45} cy={12} r={26} fill="none" stroke="#334155" strokeWidth={4} />
    <circle cx={-45} cy={12} r={9} fill="#475569" />
    <circle cx={45} cy={12} r={26} fill="none" stroke="#334155" strokeWidth={4} />
    <circle cx={45} cy={12} r={9} fill="#475569" />
    <rect x={-20} y={-6} width={40} height={12} rx={2} fill="#1e293b" />
    <rect x={-62} y={40} width={124} height={19} rx={3} fill="#1e293b" />
    <text x={0} y={54} textAnchor="middle" fill="#e2e8f0" fontSize={10} fontFamily="monospace" letterSpacing={2}>
      2005 · SIN EMITIR
    </text>
  </g>
);

/** Titular con marco de 4 nodos (zona segura superior). */
const FourNodeTitle: React.FC<{ y: number; opacity: number }> = ({ y, opacity }) => {
  const w = 760;
  const h = 110;
  const n = 14;
  const nodes: Array<[number, number]> = [
    [-w / 2, -h / 2],
    [w / 2, -h / 2],
    [-w / 2, h / 2],
    [w / 2, h / 2],
  ];
  return (
    <g transform={`translate(540 ${y})`} opacity={opacity}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={5} fill="rgba(4,8,14,0.7)" stroke="#f8fafc" strokeWidth={2} />
      {nodes.map(([cx, cy], i) => (
        <rect key={i} x={cx - n / 2} y={cy - n / 2} width={n} height={n} fill="#f8fafc" />
      ))}
      <text
        x={0}
        y={12}
        textAnchor="middle"
        fill="#f8fafc"
        fontSize={52}
        fontWeight={900}
        letterSpacing={4}
        fontFamily="monospace"
      >
        ¿EXISTIÓ UNA CINTA ASÍ?
      </text>
    </g>
  );
};

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  x: random(`outro-px-${i}`) * 1080,
  y: random(`outro-py-${i}`) * 1920,
  r: 2 + random(`outro-pr-${i}`) * 4,
  speed: 0.4 + random(`outro-ps-${i}`) * 0.9,
  wobble: random(`outro-pw-${i}`) * Math.PI * 2,
}));

export const Scene7OutroCta: React.FC = () => {
  const globalFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, globalFrame - SCENES.scene7.start);

  const cta = BEATS.youtubeCtaStartFrame;

  // Fondo dual -> atenuado a 0.18 en el beat 2.
  const bgOpacity = interpolate(globalFrame, [cta, BEATS.youtubeFollowFrame], [1, 0.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Contenido del beat 1 se desvanece al llegar la invitación.
  const beat1Opacity = interpolate(globalFrame, [cta - 22, cta], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Titular: entra con la pregunta final y sale antes del CTA.
  const titleOpacity = interpolate(
    globalFrame,
    [BEATS.finalQuestionFrame, BEATS.finalQuestionFrame + 16, cta - 22, cta],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  // Niebla roja tenue + partículas lentas (beat 2).
  const fogOpacity = interpolate(globalFrame, [cta, BEATS.youtubeFollowFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // ChannelCtaCard entra con spring seco desde BEATS.youtubeCtaStartFrame (2663).
  const ctaLocal = globalFrame - cta;
  const entryProgress =
    ctaLocal <= 0
      ? 0
      : spring({ frame: ctaLocal, fps, config: { stiffness: 260, damping: 18 } });

  // Cinta Betacam girando suavemente (micro-vida, no shake de cámara).
  const tapeAngle = Math.sin(localFrame * 0.04) * 5;
  const drift = Math.max(0, globalFrame - cta);

  return (
    <AbsoluteFill style={{ backgroundColor: "#030509" }}>
      {/* Fondo dual con Backlight Halo (carmesí izq + azul frío der) */}
      <AbsoluteFill style={{ opacity: bgOpacity }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 22% 42%, rgba(220,38,38,0.55) 0%, rgba(127,29,29,0.22) 38%, rgba(3,5,9,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 78% 42%, rgba(37,99,235,0.5) 0%, rgba(30,58,138,0.2) 38%, rgba(3,5,9,0) 70%)",
          }}
        />
        {/* Divisor vertical brillante en x=540 */}
        <div
          style={{
            position: "absolute",
            left: 538,
            top: 0,
            bottom: 0,
            width: 4,
            background: "#f8fafc",
            boxShadow: "0 0 26px rgba(248,250,252,0.9)",
          }}
        />
      </AbsoluteFill>

      {/* Beat 1 — pregunta final */}
      <AbsoluteFill style={{ opacity: beat1Opacity }}>
        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0, overflow: "visible" }}
        >
          <RedMistSquidRig
            mode="redmist_stare"
            x={40}
            y={435}
            scale={0.95}
            redMistIntensity={0.95}
            backlightColor="#dc2626"
            backlightIntensity={0.75}
          />
          <RedMistSquidRig
            mode="amateur_cel_retake"
            x={545}
            y={435}
            scale={0.95}
            backlightColor="#3b82f6"
            backlightIntensity={0.6}
          />
          <g transform="translate(540 760)">
            <BetacamTape angle={tapeAngle} />
          </g>
          <FourNodeTitle y={345} opacity={titleOpacity} />
        </svg>
      </AbsoluteFill>

      {/* Beat 2 — niebla roja tenue + partículas lentas */}
      <AbsoluteFill style={{ opacity: fogOpacity, pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 72%, rgba(127,29,29,0.4) 0%, rgba(127,29,29,0.1) 46%, rgba(3,5,9,0) 75%)",
          }}
        />
        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          {PARTICLES.map((p, i) => {
            const yy = ((p.y - drift * p.speed * 1.6) % 1920 + 1920) % 1920;
            const xx = p.x + Math.sin(drift * 0.02 + p.wobble) * 22;
            return (
              <circle
                key={i}
                cx={xx}
                cy={yy}
                r={p.r}
                fill="rgba(248,113,113,0.55)"
              />
            );
          })}
        </svg>
      </AbsoluteFill>

      {/* ChannelCtaCard — sin invadir subtítulos (y=1235) */}
      <ChannelCtaCard entryProgress={entryProgress} y={620} />
    </AbsoluteFill>
  );
};
