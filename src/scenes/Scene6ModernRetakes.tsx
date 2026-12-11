import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { HerobrineRig } from "../components/stock/HerobrineRig";
import {
  LeaflessForest,
  StevePlayerRig,
} from "../components/stock/MinecraftWorldRigs";

/**
 * Scene6ModernRetakes — Escena 6 (frames locales 0..321 · globales 2181..2502)
 *
 * Bosque nocturno moderno en niebla gris-azulada, denso en 3 capas:
 *   1. Fondo   — cielo nocturno + colinas Alpha + muro de niebla (LeaflessForest nightMode).
 *   2. Medio   — troncos pelados, bloque de tierra que parpadea, Steve con antorcha
 *                cálida y antorcha de redstone 2.5D que se enciende sola.
 *   3. Frontal — bancos de niebla desplazándose + ceniza nocturna + viñeta.
 *
 *  · Micro-beat 1 (0..119)   : Steve turn_shocked con antorcha iluminando el bosque.
 *  · Micro-beat 2 (119..226) : La antorcha de redstone se enciende sola con halo carmesí
 *                              pulsante; un bloque de tierra al fondo parpadea levemente.
 *  · Micro-beat 3 (226..321) : Herobrine gira la cabeza hacia la cámara (220..268) y
 *                              se desvanece en la niebla (274..315) con una ráfaga visual.
 *
 *  CERO shake: sólo zoom/paneo suave motivado (Easing.inOut(Easing.cubic)).
 */

const BEAT2_START = 119;
const BEAT3_START = 226;
const HEAD_TURN_FROM = 220;
const HEAD_TURN_TO = 268;
const VANISH_FROM = 274;
const VANISH_TO = 315;

/* ============================================================================
 * Bloque de tierra con borde que parpadea levemente (plano medio)
 * ========================================================================== */

const FlickerDirtBlock: React.FC<{ frame: number }> = ({ frame }) => {
  const flicker = 0.32 + 0.28 * Math.abs(Math.sin(frame * 0.055));
  const visible = interpolate(frame, [BEAT2_START - 4, BEAT2_START + 14], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <g opacity={visible}>
      {/* Bloque de tierra 2.5D */}
      <path d="M 214 712 L 240 700 L 340 700 L 340 792 L 214 792 Z" fill="#2a1d15" stroke="#080b10" strokeWidth="3" />
      <path d="M 214 712 L 240 700 L 340 700 L 340 792 L 314 792 L 314 712 Z" fill="#3b2a1e" stroke="#080b10" strokeWidth="3" />
      <path d="M 240 700 L 314 700 L 314 712 L 240 712 Z" fill="#4a3626" opacity="0.9" />
      {/* Vetas pixeladas de tierra */}
      <path d="M 232 736 L 268 736 L 268 758 L 232 758 Z" fill="#22170f" opacity="0.8" />
      <path d="M 282 764 L 312 764 L 312 782 L 282 782 Z" fill="#4d3826" opacity="0.55" />
      {/* Borde que parpadea */}
      <path
        d="M 214 712 L 314 712"
        stroke="#f59e0b"
        strokeWidth="3"
        opacity={flicker}
      />
      <path
        d="M 314 712 L 314 792"
        stroke="#fb923c"
        strokeWidth="2.5"
        opacity={flicker * 0.75}
      />
    </g>
  );
};

/* ============================================================================
 * Antorcha de redstone 2.5D sobre bloque de piedra (plano medio derecho)
 * ========================================================================== */

const RedstoneTorch25D: React.FC<{ frame: number; ignite: number }> = ({
  frame,
  ignite,
}) => {
  const pulse = 0.7 + 0.3 * Math.sin(frame * 0.16);
  const core = 0.82 + 0.18 * Math.sin(frame * 0.38);

  return (
    <g transform="translate(742, 986) scale(1.06)" opacity={ignite}>
      <defs>
        <radialGradient id="s6_redstone_halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fecaca" stopOpacity={0.78 * pulse} />
          <stop offset="24%" stopColor="#ef4444" stopOpacity={0.52 * pulse} />
          <stop offset="54%" stopColor="#991b1b" stopOpacity={0.24 * pulse} />
          <stop offset="100%" stopColor="#3f0a0a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Halo carmesí pulsante */}
      <ellipse cx="0" cy="-118" rx="232" ry="232" fill="url(#s6_redstone_halo)" />

      {/* Bloque de piedra 2.5D */}
      <path d="M -86 -18 L -58 -32 L 58 -32 L 86 -18 L 86 96 L -86 96 Z" fill="#3d4756" stroke="#080b10" strokeWidth="3.2" />
      <path d="M 86 -18 L 114 -32 L 114 82 L 86 96 Z" fill="#2a323e" stroke="#080b10" strokeWidth="3.2" />
      <path d="M -58 -32 L 58 -32 L 86 -18 L -86 -18 Z" fill="#525e6f" stroke="#080b10" strokeWidth="3.2" />
      <path d="M -62 8 L -18 8 L -18 38 L -62 38 Z" fill="#4a5464" opacity="0.7" />
      <path d="M 16 44 L 66 44 L 66 74 L 16 74 Z" fill="#242c38" opacity="0.75" />
      <path d="M -40 62 L -8 62 L -8 86 L -40 86 Z" fill="#1b2230" opacity="0.6" />

      {/* Palo de la antorcha */}
      <path d="M -10 -84 L 10 -86 L 10 0 L -10 0 Z" fill="#8a5a32" stroke="#080b10" strokeWidth="2.4" />
      <path d="M 10 -86 L 18 -92 L 18 -6 L 10 0 Z" fill="#4a2c16" stroke="#080b10" strokeWidth="2.4" />
      <path d="M -7 -70 L -1 -70 L -1 -30 L -7 -30 Z" fill="#a06a3c" opacity="0.55" />
      <path d="M 2 -26 L 7 -26 L 7 -8 L 2 -8 Z" fill="#5c3719" opacity="0.7" />

      {/* Cabeza de redstone encendida */}
      <path d="M -15 -110 L 15 -112 L 15 -86 L -15 -84 Z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.6" />
      <path d="M 15 -112 L 23 -118 L 23 -92 L 15 -86 Z" fill="#991b1b" stroke="#7f1d1d" strokeWidth="2.4" />
      <path d="M -15 -110 L -7 -116 L 23 -118 L 15 -112 Z" fill="#f87171" stroke="#7f1d1d" strokeWidth="2.4" />
      <path d="M -9 -106 L 8 -107 L 8 -90 L -9 -89 Z" fill="#fca5a5" opacity={core} />
      <path d="M -4 -104 L 4 -104 L 4 -92 L -4 -92 Z" fill="#ffffff" opacity={0.85 * core} />

      {/* Brasas de redstone subiendo */}
      {[0, 1, 2, 3].map((k) => {
        const seed = random(`s6_torch_ember_${k}`);
        const cy = -128 - ((frame * (1.6 + seed) + k * 46) % 190);
        const cx = -12 + seed * 26 + Math.sin(frame * 0.07 + k) * 6;
        return (
          <path
            key={k}
            d={`M ${cx} ${cy} L ${cx + 7} ${cy} L ${cx + 7} ${cy + 7} L ${cx} ${cy + 7} Z`}
            fill={k % 2 === 0 ? "#f87171" : "#fecaca"}
            opacity={0.42 + seed * 0.35}
          />
        );
      })}
    </g>
  );
};

/* ============================================================================
 * Ceniza / polvo nocturno en primer plano (determinista)
 * ========================================================================== */

const NightAsh: React.FC<{ frame: number }> = ({ frame }) => {
  return (
    <svg
      viewBox="0 0 1080 1920"
      width="1080"
      height="1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      {Array.from({ length: 26 }).map((_, i) => {
        const seedX = random(`s6_ash_x_${i}`);
        const seedY = random(`s6_ash_y_${i}`);
        const seedS = random(`s6_ash_s_${i}`);
        const speed = 0.32 + seedS * 0.7;
        const y = (seedY * 1920 + frame * speed * 1.7) % 1920;
        const x = seedX * 1040 + Math.sin(frame * 0.012 + i * 1.7) * 22;
        const size = 3 + seedS * 6;
        return (
          <path
            key={i}
            d={`M ${x} ${y} L ${x + size} ${y} L ${x + size} ${y + size} L ${x} ${y + size} Z`}
            fill={i % 3 === 0 ? "#dbeafe" : "#94a3b8"}
            opacity={0.12 + seedS * 0.22}
          />
        );
      })}
    </svg>
  );
};

/* ============================================================================
 * Escena
 * ========================================================================== */

export const Scene6ModernRetakes: React.FC = () => {
  const frame = useCurrentFrame();

  /* --- Cámara: zoom + paneo suave motivado (sin shake) --- */
  const camScale = interpolate(frame, [0, 321], [1, 1.07], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camPan = interpolate(frame, [0, 321], [-24, 24], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* --- Micro-beat 1: Steve con antorcha --- */
  const steveIn = interpolate(frame, [0, 12], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const steveOut = interpolate(frame, [100, BEAT2_START], [1, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* --- Micro-beat 2: antorcha de redstone --- */
  const torchIn = interpolate(frame, [BEAT2_START, BEAT2_START + 18], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const torchOut = interpolate(frame, [BEAT2_START + 92, BEAT3_START], [1, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* --- Micro-beat 3: Herobrine gira y se desvanece --- */
  const headTurn = interpolate(frame, [HEAD_TURN_FROM, HEAD_TURN_TO], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const vanish = interpolate(frame, [VANISH_FROM, VANISH_TO], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const herobrineIn = interpolate(
    frame,
    [BEAT3_START - 8, BEAT3_START + 22],
    [0, 1],
    {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  /* --- Ráfaga visual de niebla cruzando de izquierda a derecha --- */
  const gustOpacity = interpolate(
    frame,
    [BEAT3_START + 6, BEAT3_START + 34, VANISH_TO + 2, 321],
    [0, 0.9, 0.8, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const gustX = interpolate(frame, [BEAT3_START, 321], [-980, 1020], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* --- Badge --- */
  const badgeIn = interpolate(frame, [0, 16], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badgeLift = interpolate(frame, [0, 16], [16, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* --- Niebla continua en capas --- */
  const fogDriftA = ((frame * 0.9) % 560) - 280;
  const fogDriftB = -((frame * 0.6) % 520) + 260;
  const fogDriftC = ((frame * 1.35) % 640) - 320;

  return (
    <AbsoluteFill style={{ backgroundColor: "#04070c" }}>
      {/* ===== CAPAS 1 + 2: bosque nocturno (LeaflessForest) ===== */}
      <AbsoluteFill
        style={{
          transformOrigin: "540px 960px",
          transform: `translateX(${camPan}px) scale(${camScale})`,
        }}
      >
        <LeaflessForest nightMode />

        {/* Plano medio: bloque de tierra con parpadeo leve */}
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <FlickerDirtBlock frame={frame} />
        </svg>

        {/* Plano medio: Steve (beat 1) + antorcha de redstone (beat 2) */}
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <g opacity={steveIn * steveOut}>
            <StevePlayerRig
              action="turn_shocked"
              tool="torch"
              x={76}
              y={760}
              scale={1.06}
            />
          </g>
          <RedstoneTorch25D frame={frame} ignite={torchIn * torchOut} />
        </svg>

        {/* Plano medio: Herobrine (beat 3) */}
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <g opacity={herobrineIn}>
            <HerobrineRig
              mode="turn_head_watch"
              x={420}
              y={540}
              scale={0.98}
              headTurnProgress={headTurn}
              vanishProgress={vanish}
              eyeGlowIntensity={1.15}
            />
          </g>
        </svg>

        {/* ===== CAPA 3: bancos de niebla gris-azulada ===== */}
        <div
          style={{
            position: "absolute",
            left: fogDriftA,
            top: 900,
            width: 1420,
            height: 420,
            background:
              "radial-gradient(ellipse 52% 50% at 50% 50%, rgba(148,170,196,0.46) 0%, rgba(71,96,124,0.2) 52%, rgba(30,45,63,0) 80%)",
            filter: "blur(26px)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: fogDriftB,
            top: 1080,
            width: 1320,
            height: 460,
            background:
              "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(160,182,206,0.4) 0%, rgba(71,96,124,0.16) 55%, rgba(30,45,63,0) 82%)",
            filter: "blur(30px)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: fogDriftC,
            top: 1360,
            width: 1520,
            height: 520,
            background:
              "radial-gradient(ellipse 54% 50% at 50% 50%, rgba(120,146,174,0.36) 0%, rgba(51,71,94,0.14) 58%, rgba(20,32,46,0) 84%)",
            filter: "blur(34px)",
            pointerEvents: "none",
          }}
        />

        {/* Ráfaga de niebla del beat 3 */}
        <div
          style={{
            position: "absolute",
            left: gustX,
            top: 660,
            width: 1180,
            height: 620,
            opacity: gustOpacity,
            background:
              "radial-gradient(ellipse 52% 46% at 50% 50%, rgba(203,219,238,0.62) 0%, rgba(148,170,196,0.34) 44%, rgba(71,96,124,0) 78%)",
            filter: "blur(38px)",
            pointerEvents: "none",
          }}
        />
      </AbsoluteFill>

      {/* Troncos en primer plano: profundidad de las 3 capas */}
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <path
          d="M -70 1920 L -70 462 L 68 444 L 88 872 L 66 1340 L 108 1920 Z"
          fill="#04070c"
          opacity="0.96"
        />
        <path
          d="M 68 444 L 88 872 L 66 1340"
          stroke="#3f5a78"
          strokeWidth="3"
          fill="none"
          opacity="0.45"
        />
        <path
          d="M 1012 1920 L 1012 396 L 1140 380 L 1126 904 L 1148 1372 L 1156 1920 Z"
          fill="#04070c"
          opacity="0.96"
        />
        <path
          d="M 1140 380 L 1126 904"
          stroke="#3f5a78"
          strokeWidth="3"
          fill="none"
          opacity="0.4"
        />
      </svg>

      {/* Ceniza / polvo nocturno en primer plano */}
      <NightAsh frame={frame} />

      {/* Viñeta fría nocturna + base de niebla baja */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 62% 46% at 50% 46%, rgba(12,20,32,0) 42%, rgba(6,11,18,0.42) 78%, rgba(3,5,9,0.88) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 520,
          background:
            "linear-gradient(180deg, rgba(6,11,18,0) 0%, rgba(8,14,22,0.55) 62%, rgba(4,7,12,0.9) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Badge superior limpio (Zona Segura: y=302), por encima de la viñeta */}
      <div
        style={{
          position: "absolute",
          top: 302,
          left: 64,
          width: 854,
          display: "flex",
          justifyContent: "center",
          opacity: badgeIn,
          transform: `translateY(${badgeLift}px)`,
        }}
      >
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 2.6,
            color: "#eaf0f8",
            background: "rgba(6,10,18,0.82)",
            border: "1px solid rgba(148,170,196,0.55)",
            borderRadius: 6,
            padding: "9px 20px",
            boxShadow: "0 0 22px rgba(148,170,196,0.3)",
            whiteSpace: "nowrap",
          }}
        >
          MODERN RETAKES · PSYCHOLOGICAL HORROR
        </div>
      </div>
    </AbsoluteFill>
  );
};
