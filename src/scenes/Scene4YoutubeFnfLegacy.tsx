import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_MONO } from "../components/SafeZone";
import { SuicideMouseRig } from "../components/stock/SuicideMouseRig";
import { Youtube2009PlayerCard } from "../components/stock/SuicidemouseProps";
import { FnfStageOverlay } from "../components/stock/VintageToonWorldRigs";

/**
 * Scene4YoutubeFnfLegacy — Escena 4 (frames locales 0..536).
 *
 * Fenómeno en YouTube, Juegos Indie y Mods de Friday Night Funkin'.
 * Beat A: reproductor YouTube 2009 con millones de visitas + insignias indie.
 * Beat B: corte rítmico a Friday Night Funkin' (SUNDAY NIGHT SUICIDE /
 * WEDNESDAY'S INFIDELITY) con el ratón cantando al compás.
 * Cierre: tinta sepia escurriendo desde arriba para revelar 1928.
 */

/** Corte a FNF anticipando el impacto visual (BEATS.fnfCutFrame - SCENES.scene4.start === 273). */
const FNF_CUT = 268;
const INDIE_BADGE_FRAME = 185;

const FNF_DIRS = ["left", "down", "up", "right"] as const;

export const Scene4YoutubeFnfLegacy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- Beat A: visitas / progreso / tiempo del reproductor YouTube 2009 ---
  const views = interpolate(frame, [0, FNF_CUT], [142_000, 12_850_000], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const playProgress = interpolate(frame, [0, FNF_CUT], [0.28, 0.76], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const currentTimeLabel = frame < 150 ? "02:30 / 09:04" : "06:18 / 09:04";

  // --- Insignias indie (entrada spring) ---
  const badgePop = spring({
    frame: Math.max(0, frame - INDIE_BADGE_FRAME),
    fps,
    config: { damping: 12, stiffness: 150, mass: 0.55 },
  });
  const badgeScale = badgePop;
  const badgeOpacity = Math.min(1, badgePop);

  // --- Salud FNF oscilando suavemente al ritmo (120 BPM = 15 frames) ---
  const healthRatio = 0.4 + Math.sin(frame * ((2 * Math.PI) / 15)) * 0.08;

  // --- Pose FNF cambiando cada 16 frames ---
  const fnfPose = FNF_DIRS[Math.floor(frame / 16) % FNF_DIRS.length];

  // --- Badge activo del overlay FNF ---
  let activeBadge: "none" | "sns" | "wi" | "both" = "none";
  if (frame >= 315 && frame < 367) activeBadge = "sns";
  else if (frame >= 367 && frame < 435) activeBadge = "wi";
  else if (frame >= 435) activeBadge = "both";

  // --- Tinta sepia escurriendo final (514..536) ---
  const sepiaCover = interpolate(frame, [514, 536], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const inBeatA = frame < FNF_CUT;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0c10", overflow: "hidden" }}>
      {inBeatA ? (
        <>
          {/* Capa 1 + 2 (Fondo / Plano medio): reproductor retro YouTube 2009 */}
          <Youtube2009PlayerCard
            views={views}
            playProgress={playProgress}
            currentTimeLabel={currentTimeLabel}
          />
          {/* Capa 3 (Primer plano): reflejo CRT, scanlines, polvo, cursor y badges */}
          <CrtPrimerPlano frame={frame} />
          <RetroCursor frame={frame} />
          <IndieBadges scale={badgeScale} opacity={badgeOpacity} />
        </>
      ) : (
        <>
          {/* Fondo + HUD del duelo rítmico FNF */}
          <FnfStageOverlay
            showBackdrop
            activeBadge={activeBadge}
            healthRatio={healthRatio}
          />
          {/* Ratón cantando con micrófono al compás */}
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          >
            <SuicideMouseRig
              mode="fnf_rhythm_pose"
              x={245}
              y={555}
              scale={1.45}
              facing="right"
              fnfPose={fnfPose}
              rimLightColor="#c9c9d4"
              showContactShadow
            />
          </svg>
          {/* Notas monocromáticas + haces de luz cruzando la parte superior */}
          <FnfForeground frame={frame} />
        </>
      )}

      {/* Viñeta vintage + rayas de celuloide */}
      <VintageFilmLayer frame={frame} />

      {/* Tinta sepia escurriendo desde arriba (cierre hacia 1928) */}
      {frame >= 514 && <SepiaInkWash cover={sepiaCover} />}
    </AbsoluteFill>
  );
};

/** Capa 3 (Primer plano): reflejo CRT, scanlines, rejilla de escritorio y motas de polvo. */
const CrtPrimerPlano: React.FC<{ frame: number }> = ({ frame }) => {
  const motes = [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const x = 90 + ((i * 137 + frame * 0.6) % 900);
    const y = 300 + ((i * 89 + frame * 0.22) % 820) + Math.sin(frame * 0.05 + i) * 14;
    const r = 1.6 + (i % 3);
    const o = 0.2 + ((i * 13) % 10) / 45;
    return { x, y, r, o };
  });
  return (
    <AbsoluteFill style={{ zIndex: 6, pointerEvents: "none" }}>
      {/* Reflejo diagonal suave de pantalla CRT */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(112deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 16%, rgba(255,255,255,0.05) 34%, rgba(255,255,255,0) 52%, rgba(255,255,255,0.04) 68%, rgba(255,255,255,0) 82%)",
        }}
      />
      {/* Scanlines tenues */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.05) 0px, rgba(0,0,0,0.05) 1px, transparent 1px, transparent 4px)",
        }}
      />
      {/* Resplandor ambiental + rejilla sutil del escritorio 2009 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 42%, rgba(70,74,96,0.16) 0%, rgba(20,20,28,0) 60%)",
        }}
      />
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={`gx-${i}`}
            x1={i * 96}
            y1="0"
            x2={i * 96}
            y2="1920"
            stroke="#ffffff"
            strokeWidth="1"
            opacity="0.02"
          />
        ))}
        {Array.from({ length: 20 }).map((_, i) => (
          <line
            key={`gy-${i}`}
            x1="0"
            y1={i * 96}
            x2="1080"
            y2={i * 96}
            stroke="#ffffff"
            strokeWidth="1"
            opacity="0.02"
          />
        ))}
        {/* Siluetas de íconos de escritorio (decorativos, sin texto) */}
        <g opacity="0.2">
          <rect x="56" y="380" width="34" height="30" rx="3" fill="#3a3d4c" stroke="#17181f" strokeWidth="2" />
          <rect x="56" y="466" width="34" height="30" rx="3" fill="#3a3d4c" stroke="#17181f" strokeWidth="2" />
          <rect x="56" y="552" width="34" height="30" rx="3" fill="#3a3d4c" stroke="#17181f" strokeWidth="2" />
        </g>
        {/* Motas de polvo */}
        {motes.map((m, i) => (
          <circle key={`dust-${i}`} cx={m.x} cy={m.y} r={m.r} fill="#e8e8ec" opacity={m.o} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

/** Cursor retro de ratón navegando hacia el reproductor. */
const RetroCursor: React.FC<{ frame: number }> = ({ frame }) => {
  const x = interpolate(frame, [20, 220], [300, 520], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(frame, [20, 220], [1480, 730], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const o = interpolate(frame, [8, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, zIndex: 10, pointerEvents: "none" }}
    >
      <g transform={`translate(${x}, ${y}) scale(1.6)`} opacity={o}>
        <path
          d="M 0 0 L 0 24 L 4.5 21 L 8 30 L 12.5 28.5 L 9 20 L 15 20 Z"
          fill="#f4f4f5"
          stroke="#18181b"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};

/** Insignias indie pixel-vintage a los costados superiores (Zona Segura). */
const IndieBadges: React.FC<{ scale: number; opacity: number }> = ({
  scale,
  opacity,
}) => (
  <svg
    viewBox="0 0 1080 1920"
    style={{ position: "absolute", inset: 0, zIndex: 12, pointerEvents: "none" }}
  >
    {/* Insignia izquierda: INDIE HORROR */}
    <g transform={`translate(220, 322) scale(${scale})`} opacity={opacity}>
      <rect x="-150" y="-26" width="300" height="52" rx="4" fill="#12131a" stroke="#d4d4dc" strokeWidth="2.5" />
      <rect x="-142" y="-18" width="284" height="36" fill="none" stroke="#8d8d94" strokeWidth="1.5" strokeDasharray="5 3" />
      <text
        x="0"
        y="8"
        textAnchor="middle"
        fill="#f2f2ec"
        fontSize="21"
        fontWeight="900"
        letterSpacing="2"
        fontFamily={FONT_MONO}
      >
        INDIE HORROR
      </text>
    </g>
    {/* Insignia derecha: FAN GAMES */}
    <g transform={`translate(760, 322) scale(${scale})`} opacity={opacity}>
      <rect x="-150" y="-26" width="300" height="52" rx="4" fill="#1a120b" stroke="#8f1d2c" strokeWidth="2.5" />
      <rect x="-142" y="-18" width="284" height="36" fill="none" stroke="#8d8d94" strokeWidth="1.5" strokeDasharray="5 3" />
      <text
        x="0"
        y="8"
        textAnchor="middle"
        fill="#f8e6e6"
        fontSize="21"
        fontWeight="900"
        letterSpacing="2"
        fontFamily={FONT_MONO}
      >
        FAN GAMES
      </text>
    </g>
  </svg>
);

/** Notas musicales monocromáticas + haces de luz suaves (primer plano FNF). */
const FnfForeground: React.FC<{ frame: number }> = ({ frame }) => (
  <svg
    viewBox="0 0 1080 1920"
    style={{ position: "absolute", inset: 0, zIndex: 8, pointerEvents: "none" }}
  >
    <defs>
      <linearGradient id="s4beamL" x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0%" stopColor="#e4e4ec" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#e4e4ec" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="s4beamR" x1="1" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stopColor="#d4d4e0" stopOpacity="0.26" />
        <stop offset="100%" stopColor="#d4d4e0" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Haces de luz suaves cruzando la parte superior */}
    <path d="M 120 0 L 300 0 L 560 880 L 220 880 Z" fill="url(#s4beamL)" />
    <path d="M 700 0 L 900 0 L 1060 800 L 780 800 Z" fill="url(#s4beamR)" />

    {/* Notas musicales monocromáticas flotando */}
    {[0, 1, 2, 3, 4].map((i) => {
      const x = 150 + i * 185;
      const y = 380 + Math.sin(frame * 0.08 + i * 1.7) * 22 + i * 150;
      const o = 0.22 + ((i * 17) % 10) / 40;
      return (
        <g key={`note-${i}`} opacity={o}>
          <ellipse cx={x} cy={y} rx="9" ry="7" fill="#c9c9d4" />
          <path
            d={`M ${x + 8} ${y} L ${x + 8} ${y - 34} L ${x + 24} ${y - 28}`}
            stroke="#c9c9d4"
            strokeWidth="3.2"
            fill="none"
          />
        </g>
      );
    })}
  </svg>
);

/** Viñeta vintage + rayas sutiles de celuloide (defecto de película sin shake). */
const VintageFilmLayer: React.FC<{ frame: number }> = ({ frame }) => (
  <>
    <AbsoluteFill
      style={{
        zIndex: 8,
        pointerEvents: "none",
        background:
          "radial-gradient(ellipse at center, rgba(0,0,0,0) 46%, rgba(0,0,0,0.42) 88%, rgba(0,0,0,0.82) 100%)",
      }}
    />
    {[0, 1, 2].map((i) => {
      const drift = (frame * (0.1 + i * 0.04) + i * 320) % 1080;
      return (
        <div
          key={`scr-${i}`}
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: drift,
            width: 2,
            background: "rgba(210,218,232,0.8)",
            opacity: 0.035,
            zIndex: 8,
            pointerEvents: "none",
          }}
        />
      );
    })}
  </>
);

/** Tinta sepia escurriendo desde arriba cubriendo la pantalla hacia 1928. */
const SepiaInkWash: React.FC<{ cover: number }> = ({ cover }) => (
  <AbsoluteFill style={{ zIndex: 45, pointerEvents: "none", opacity: cover }}>
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="s4sepiaWashGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4d3a26" />
          <stop offset="55%" stopColor="#2a1f14" />
          <stop offset="100%" stopColor="#1a140e" />
        </linearGradient>
      </defs>
      {/* Manto sepia cubriendo el cuadro */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#s4sepiaWashGrad)" />
      {/* Gotas vectoriales escurriendo desde arriba */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const x = 70 + i * 155;
        const len = 120 + cover * 620 + (i % 3) * 140;
        const tipX = x + 2;
        const tipY = len;
        return (
          <g key={`drop-${i}`}>
            <path
              d={`M ${x} 0 L ${x + 14} 0 L ${x + 5} ${tipY} L ${x - 4} ${tipY} Z`}
              fill="#1a120b"
              opacity={0.78}
            />
            <circle cx={tipX} cy={tipY} r={6 + (i % 3) * 3} fill="#1a120b" opacity={0.7} />
          </g>
        );
      })}
      {/* Fino brillo sepia en el borde superior */}
      <rect x="0" y="0" width="1080" height="6" fill="#b89c72" opacity={0.3 * cover} />
    </svg>
  </AbsoluteFill>
);
