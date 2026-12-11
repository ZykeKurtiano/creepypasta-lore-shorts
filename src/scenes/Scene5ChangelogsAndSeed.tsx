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
import {
  AlphaHudOverlay,
  MojangChangelogPanel,
  SeedCard2021,
} from "../components/stock/HerobrineProps";
import { HerobrineRig } from "../components/stock/HerobrineRig";
import { AlphaFogLandscape } from "../components/stock/MinecraftWorldRigs";

/**
 * Scene5ChangelogsAndSeed — Escena 5 (frames locales 0..318 · globales 1863..2181)
 *
 *  · Micro-beat 1 (0..158): Launcher oscuro de Minecraft en 3 capas (mosaico de
 *    cobblestone/dirt en paralaje + luz fría superior + viñeta). El panel oficial
 *    de changelogs va acumulando versiones (visibleCount 1 -> 6) y "Removed
 *    Herobrine" se repite en blanco brillante; en localFrame 99 (global 1962)
 *    entra un zoom limpio 1.00 -> 1.08.
 *  · Micro-beat 2 (158..318): Corte a la reconstrucción bloque por bloque de la
 *    colina de 2010 bajo niebla (revelado vertical escalonado). Herobrine mira
 *    desde la niebla, la tarjeta SEED 478868574082066804 y el HUD Alpha quedan
 *    dentro de Zona Segura.
 *
 *  CERO shake: sólo zooms/paneos suaves motivados.
 */

const BEAT2_START = 158;
const CHANGELOG_ZOOM_FRAME = 99;

const MOSAIC_COLS = 9;
const MOSAIC_ROWS = 12;

/* ============================================================================
 * Fondo 1 — Launcher oscuro con mosaico de bloques en paralaje
 * ========================================================================== */

const LauncherMosaicBg: React.FC<{ frame: number }> = ({ frame }) => {
  const driftFar = (frame * 0.16) % 132;
  const driftNear = -((frame * 0.26) % 168);
  const lightPulse = 0.88 + 0.12 * Math.sin(frame * 0.05);

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="1080"
      height="1920"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="s5_launcher_base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#060b13" />
          <stop offset="52%" stopColor="#0a111c" />
          <stop offset="100%" stopColor="#04070c" />
        </linearGradient>
        <radialGradient id="s5_launcher_cold" cx="50%" cy="8%" r="66%">
          <stop offset="0%" stopColor="#7dd3fc" stopOpacity={0.2 * lightPulse} />
          <stop offset="46%" stopColor="#1d4ed8" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#02040a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="s5_launcher_vignette" cx="50%" cy="50%" r="68%">
          <stop offset="0%" stopColor="#02040a" stopOpacity="0" />
          <stop offset="66%" stopColor="#02040a" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#010206" stopOpacity="0.9" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="1080" height="1920" fill="url(#s5_launcher_base)" />

      {/* CAPA 1 — Mosaico lejano de cobblestone apagado */}
      <g transform={`translate(${-60 + driftFar}, -40)`} opacity={0.3}>
        {Array.from({ length: MOSAIC_ROWS }).map((_, r) =>
          Array.from({ length: MOSAIC_COLS + 2 }).map((_, c) => {
            const seed = random(`s5_far_${r}_${c}`);
            const isDirt = seed > 0.68;
            const tilt = Math.floor(seed * 3);
            return (
              <g key={`f${r}-${c}`} transform={`translate(${c * 132 + (r % 2) * 34}, ${r * 130})`}>
                <rect
                  x="0"
                  y="0"
                  width="124"
                  height="122"
                  fill={isDirt ? "#3a2a1e" : "#2a3240"}
                  stroke="#070b10"
                  strokeWidth="4"
                />
                <rect
                  x={12 + tilt * 8}
                  y={16 + tilt * 6}
                  width={38 + tilt * 6}
                  height={22}
                  fill={isDirt ? "#4d3826" : "#3a4453"}
                  opacity="0.75"
                />
                <rect
                  x={58 - tilt * 6}
                  y={68 + tilt * 4}
                  width={44}
                  height={26}
                  fill="#161c26"
                  opacity="0.7"
                />
              </g>
            );
          })
        )}
      </g>

      {/* CAPA 2 — Mosaico cercano con hierba/dirt, más oscuro */}
      <g transform={`translate(${-120 + driftNear}, 40)`} opacity={0.24}>
        {Array.from({ length: 9 }).map((_, r) =>
          Array.from({ length: 10 }).map((_, c) => {
            const seed = random(`s5_near_${r}_${c}`);
            const grass = seed > 0.5;
            return (
              <g key={`n${r}-${c}`} transform={`translate(${c * 152}, ${r * 210})`}>
                <rect x="0" y="0" width="146" height="200" fill="#141a24" stroke="#070b10" strokeWidth="5" />
                <rect x="0" y="0" width="146" height="34" fill={grass ? "#2f5a26" : "#3b2a1e"} opacity="0.72" />
                <rect x="16" y="58" width="52" height="30" fill="#1e2633" opacity="0.8" />
                <rect x="82" y="120" width="46" height="34" fill="#0d121a" opacity="0.85" />
              </g>
            );
          })
        )}
      </g>

      {/* Luz fría superior + reflejo de launcher */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#s5_launcher_cold)" />
      <rect x="60" y="300" width="960" height="4" fill="#7dd3fc" opacity={0.16 * lightPulse} />

      {/* Rieles laterales tipo launcher */}
      <rect x="58" y="316" width="6" height="824" fill="#1e293b" opacity="0.9" />
      <rect x="912" y="316" width="6" height="824" fill="#1e293b" opacity="0.9" />

      {/* Viñeta */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#s5_launcher_vignette)" />
    </svg>
  );
};

/* ============================================================================
 * Micro-beat 1 — Changelogs de Mojang y "- Removed Herobrine"
 * ========================================================================== */

const ChangelogBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const visibleCount = Math.max(
    1,
    Math.min(6, 1 + Math.floor(Math.max(0, frame - 8) / 15))
  );

  const zoom = interpolate(
    frame,
    [CHANGELOG_ZOOM_FRAME, 150],
    [1, 1.08],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const removalSpring = Math.max(
    0,
    Math.min(
      1,
      spring({
        frame: Math.max(0, frame - CHANGELOG_ZOOM_FRAME),
        fps,
        config: { damping: 18, stiffness: 90, mass: 0.9 },
      })
    )
  );

  const enter = interpolate(frame, [0, 14], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#04070c" }}>
      <LauncherMosaicBg frame={frame} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: enter,
          transformOrigin: "540px 728px",
          transform: `scale(${zoom})`,
          filter: `drop-shadow(0 0 ${10 + 26 * removalSpring}px rgba(245,158,11,${0.12 + 0.42 * removalSpring}))`,
        }}
      >
        <MojangChangelogPanel visibleCount={visibleCount} showNotchQuote={false} />
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * Micro-beat 2 — Reconstrucción de la semilla de 2021
 * ========================================================================== */

const SeedReconstructionBeat: React.FC = () => {
  const frame = useCurrentFrame();

  const landOpacity = interpolate(frame, [BEAT2_START, 166], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const landLift = interpolate(frame, [BEAT2_START, 198], [64, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const landZoom = interpolate(frame, [BEAT2_START, 240], [1.06, 1.0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pan = interpolate(frame, [BEAT2_START, 318], [-60, 60], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const seedEnter = interpolate(frame, [160, 182], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const seedLift = interpolate(frame, [160, 182], [18, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const blinds = Array.from({ length: 6 }).map((_, i) =>
    interpolate(
      frame,
      [BEAT2_START + i * 3, BEAT2_START + 20 + i * 3],
      [0, 1],
      {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    )
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#04070b" }}>
      {/* Colina icónica de 2010 reconstruida bajo niebla */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: landOpacity,
          transformOrigin: "540px 960px",
          transform: `translateY(${landLift}px) scale(${landZoom})`,
        }}
      >
        <AlphaFogLandscape fogDensity={0.86} showWater panX={pan} />

        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <HerobrineRig
            mode="fog_stare"
            x={450}
            y={605}
            scale={0.78}
            opacity={0.86}
          />
        </svg>

        {/* Bancos de niebla delante de la figura */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 860,
            width: 1080,
            height: 340,
            background:
              "linear-gradient(180deg, rgba(190,201,212,0) 0%, rgba(190,201,212,0.34) 46%, rgba(160,175,190,0.5) 100%)",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Revelado vertical escalonado (persianas limpias) */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {blinds.map((p, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 0,
              left: i * 180,
              width: 180,
              height: 1920,
              backgroundColor: "#05080d",
              transform: `translateY(${-p * 100}%)`,
              borderBottom: p < 0.995 ? "3px solid rgba(56,189,248,0.5)" : "none",
            }}
          />
        ))}
      </AbsoluteFill>

      {/* Tarjeta SEED 2021 (y: 306..530) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: seedEnter,
          transform: `translateY(${seedLift}px)`,
        }}
      >
        <SeedCard2021 y={362} />
      </div>

      {/* Etiqueta de reconstrucción bajo la tarjeta */}
      <div
        style={{
          position: "absolute",
          top: 602,
          left: 64,
          width: 854,
          display: "flex",
          justifyContent: "center",
          opacity: seedEnter,
        }}
      >
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: 2.6,
            color: "#7dd3fc",
            background: "rgba(6,14,24,0.7)",
            border: "1px solid rgba(56,189,248,0.42)",
            borderRadius: 6,
            padding: "8px 18px",
            whiteSpace: "nowrap",
          }}
        >
          RECONSTRUCCIÓN BLOQUE POR BLOQUE · 2021
        </div>
      </div>

      {/* HUD Alpha + etiqueta de versión de la reconstrucción */}
      <AlphaHudOverlay
        hotbarY={1076}
        selectedSlot={2}
        showRenderDistance={false}
        versionLabel="Minecraft@Home · 2021"
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * Maestro
 * ========================================================================== */

export const Scene5ChangelogsAndSeed: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#04070c" }}>
      {frame < BEAT2_START ? <ChangelogBeat /> : <SeedReconstructionBeat />}
    </AbsoluteFill>
  );
};
