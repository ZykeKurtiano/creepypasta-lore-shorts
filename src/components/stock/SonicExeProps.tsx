import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

/**
 * SonicExeProps — Kit Completo de Escenarios Densos de 3 Capas y Atrezzo 2.5D
 * para las 7 escenas de Sonic.exe (Estándar v11 — 100% Vectorial, Cero PNGs).
 */

const OUTLINE = "#070910";

// ============================================================================
// 1. DISCO CD-R ROTULADO "SONIC.EXE" (Giratorio para Escenas 1 y 7)
// ============================================================================
export interface SonicExeDiscProps {
  x?: number;
  y?: number;
  scale?: number;
  spinSpeed?: number;
  frameOverride?: number;
}

export const SonicExeDisc: React.FC<SonicExeDiscProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  spinSpeed = 2.5,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const angle = (frame * spinSpeed) % 360;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <radialGradient id="cdSurfaceGrad" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="55%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </radialGradient>
      </defs>
      <circle cx="0" cy="0" r="118" fill="url(#cdSurfaceGrad)" stroke={OUTLINE} strokeWidth="5.5" />
      <g transform={`rotate(${angle})`}>
        {/* Reflejos iridiscentes del CD-R */}
        <path d="M -96 -52 A 110 110 0 0 1 68 -86 L 0 0 Z" fill="#60a5fa" opacity="0.34" />
        <path d="M 94 56 A 110 110 0 0 1 -60 92 L 0 0 Z" fill="#f43f5e" opacity="0.28" />
        <path d="M -42 100 A 110 110 0 0 1 -104 32 L 0 0 Z" fill="#a78bfa" opacity="0.24" />
        {/* Anillos ópticos internos */}
        <circle cx="0" cy="0" r="96" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.32" />
        <circle cx="0" cy="0" r="40" fill="#64748b" stroke={OUTLINE} strokeWidth="3" />
        <circle cx="0" cy="0" r="24" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="2.5" />
        <circle cx="0" cy="0" r="16" fill="#090c12" />
        {/* Rótulo manuscrito con plumón negro "SONIC.EXE" */}
        <text
          x="0"
          y="-54"
          textAnchor="middle"
          fontFamily="'Comic Sans MS', 'Segoe UI', cursive, sans-serif"
          fontSize="26"
          fontWeight="900"
          letterSpacing="2"
          fill="#090b10"
        >
          SONIC.EXE
        </text>
        <path d="M -68 -44 Q 0 -38 72 -46" stroke="#090b10" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        {/* Pequeña mancha carmesí seca en el borde */}
        <path d="M 52 44 C 72 34, 88 52, 74 68 C 58 76, 44 60, 52 44 Z" fill="#7f1d1d" opacity="0.62" />
      </g>
    </g>
  );
};

// ============================================================================
// 2. PANTALLA DE TÍTULO CORRUPTA (Anillo oxidado, alas, mar sangre, ©SEGA 666)
// ============================================================================
export interface CorruptedTitleEmblemProps {
  /** 0 = alegre nostálgico 16-bit, 1 = totalmente oxidado y corrupto ©SEGA 666 */
  corruption?: number;
  x?: number;
  y?: number;
  scale?: number;
  showBackdrop?: boolean;
  frameOverride?: number;
}

export const CorruptedTitleEmblem: React.FC<CorruptedTitleEmblemProps> = ({
  corruption = 1,
  x = 540,
  y = 760,
  scale = 1,
  showBackdrop = true,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const c = Math.max(0, Math.min(1, corruption));
  const waveShift = Math.sin(frame * 0.08) * 18;
  const cloudShift = (frame * 0.6) % 240;

  const skyTop = c > 0.45 ? "#060409" : "#0b2e8a";
  const skyMid = c > 0.45 ? "#26050b" : "#1d63d8";
  const seaTop = c > 0.45 ? "#54060d" : "#1352b8";
  const seaWave = c > 0.45 ? "#991b1b" : "#38bdf8";
  const ringMain = c > 0.45 ? "#7a5328" : "#facc15";
  const ringDark = c > 0.45 ? "#3f2610" : "#b45309";
  const wingFill = c > 0.45 ? "#9ca3af" : "#f8fafc";
  const ribbonMain = c > 0.45 ? "#691119" : "#2563eb";
  const ribbonEdge = c > 0.45 ? "#a3a3a3" : "#f8fafc";

  return (
    <g>
      {showBackdrop && (
        <g>
          <defs>
            <linearGradient id="titleSkyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={skyTop} />
              <stop offset="100%" stopColor={skyMid} />
            </linearGradient>
            <linearGradient id="titleSeaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={seaTop} />
              <stop offset="100%" stopColor={c > 0.45 ? "#1c0205" : "#0a2766"} />
            </linearGradient>
          </defs>
          {/* Cielo y nubes oscuras 16-bit */}
          <rect x="0" y="0" width="1080" height="1140" fill="url(#titleSkyGrad)" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${((i * 320 - cloudShift + 1280) % 1280) - 180}, ${220 + (i % 2) * 140})`}>
              <path
                d="M 0 60 C 20 12, 90 4, 130 28 C 175 0, 250 14, 274 58 L 288 76 L -14 76 Z"
                fill={c > 0.45 ? "#120c14" : "#e2e8f0"}
                opacity={c > 0.45 ? 0.88 : 0.85}
                stroke={c > 0.45 ? "#2e080e" : "#93c5fd"}
                strokeWidth="3"
              />
            </g>
          ))}
          {/* Islas lejanas oscuras */}
          <path d="M 0 1140 L 140 990 L 290 1070 L 420 960 L 610 1090 L 790 970 L 960 1050 L 1080 980 L 1080 1140 Z" fill={c > 0.45 ? "#1b090e" : "#15803d"} />
          {/* Océano de sangre animado */}
          <rect x="0" y="1135" width="1080" height="785" fill="url(#titleSeaGrad)" />
          {[0, 1, 2, 3, 4, 5, 6].map((row) => {
            const ry = 1175 + row * 78;
            const shift = (row % 2 === 0 ? 1 : -1) * waveShift;
            return (
              <path
                key={row}
                d={`M ${-80 + shift} ${ry} Q ${180 + shift} ${ry - 14} ${420 + shift} ${ry} T ${920 + shift} ${ry} T ${1220 + shift} ${ry}`}
                stroke={seaWave}
                strokeWidth={5 + row * 0.8}
                fill="none"
                opacity={0.55 - row * 0.05}
              />
            );
          })}
        </g>
      )}

      {/* Emblema central: Anillo oxidado con alas y cinta SONIC THE HEDGEHOG .EXE */}
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        {/* Alas metálicas/blancas extendidas */}
        <path
          d="M -170 -20 L -370 -108 L -326 -42 L -384 -24 L -316 14 L -358 46 L -185 44 Z"
          fill={wingFill}
          stroke={OUTLINE}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path d="M -185 -12 L -338 -82 M -185 12 L -342 -12 M -185 30 L -322 32" stroke="#475569" strokeWidth="4" />
        <path
          d="M 170 -20 L 370 -108 L 326 -42 L 384 -24 L 316 14 L 358 46 L 185 44 Z"
          fill={wingFill}
          stroke={OUTLINE}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path d="M 185 -12 L 338 -82 M 185 12 L 342 -12 M 185 30 L 322 32" stroke="#475569" strokeWidth="4" />

        {/* Anillo dorado / oxidado agrietado */}
        <circle cx="0" cy="-24" r="215" fill="none" stroke={OUTLINE} strokeWidth="62" />
        <circle cx="0" cy="-24" r="215" fill="none" stroke={ringMain} strokeWidth="46" />
        <circle cx="0" cy="-24" r="215" fill="none" stroke={ringDark} strokeWidth="14" strokeDasharray={c > 0.45 ? "28 18 12 24" : "none"} />
        {/* Grietas y manchas de óxido y sangre en el anillo */}
        {c > 0.35 && (
          <g opacity={c}>
            <path d="M -205 -90 L -180 -64 L -218 -40 M 186 -110 L 166 -74 L 210 -58 M -120 156 L -92 128 L -102 184" stroke="#1c0d07" strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d="M -195 28 C -205 64, -184 96, -196 126 C -180 124, -172 90, -176 54 Z" fill="#7f1d1d" opacity="0.88" />
            <path d="M 174 36 C 186 72, 168 104, 182 138 C 198 128, 198 84, 192 44 Z" fill="#991b1b" opacity="0.86" />
          </g>
        )}

        {/* Cinta frontal SONIC THE HEDGEHOG */}
        <path
          d="M -318 82 L -280 28 L 280 28 L 318 82 L 284 156 L -284 156 Z"
          fill={ribbonMain}
          stroke={OUTLINE}
          strokeWidth="6.5"
          strokeLinejoin="round"
        />
        <path
          d="M -292 84 L -264 42 L 264 42 L 292 84 L 266 142 L -266 142 Z"
          fill="none"
          stroke={ribbonEdge}
          strokeWidth="6"
        />
        <text
          x="0"
          y="108"
          textAnchor="middle"
          fontFamily="Impact, 'Arial Black', sans-serif"
          fontSize="74"
          fontWeight="900"
          letterSpacing="5"
          fill={c > 0.45 ? "#e5e7eb" : "#facc15"}
          stroke={OUTLINE}
          strokeWidth="8"
          paintOrder="stroke"
          strokeLinejoin="round"
        >
          SONIC
        </text>
        <text
          x="0"
          y="138"
          textAnchor="middle"
          fontFamily="'Segoe UI', Arial, sans-serif"
          fontSize="24"
          fontWeight="900"
          letterSpacing="7"
          fill="#f8fafc"
        >
          THE HEDGEHOG
        </text>

        {/* Sello ".EXE" rojo inclinado y goteando */}
        {c > 0.35 && (
          <g transform="translate(216, 174) rotate(-9)" opacity={interpolate(c, [0.35, 0.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
            <rect x="-86" y="-40" width="172" height="62" rx="6" fill="#090408" stroke="#dc2626" strokeWidth="4" />
            <text
              x="0"
              y="8"
              textAnchor="middle"
              fontFamily="Impact, 'Arial Black', sans-serif"
              fontSize="50"
              fontWeight="900"
              letterSpacing="4"
              fill="#ff2a2a"
              stroke="#2a0205"
              strokeWidth="6"
              paintOrder="stroke"
              strokeLinejoin="round"
            >
              .EXE
            </text>
            <path d="M -52 22 L -52 48 M 12 22 L 12 58 M 56 22 L 56 42" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
          </g>
        )}

        {/* Copyright ©SEGA 666 vs ©SEGA 1991 */}
        <text
          x="0"
          y="252"
          textAnchor="middle"
          fontFamily="Consolas, 'Courier New', monospace"
          fontSize="40"
          fontWeight="900"
          letterSpacing="4"
          fill={c > 0.45 ? "#ff2e2e" : "#f8fafc"}
          stroke={OUTLINE}
          strokeWidth="8"
          paintOrder="stroke"
          strokeLinejoin="round"
        >
          {c > 0.45 ? "©SEGA 666" : "©SEGA 1991"}
        </text>
      </g>
    </g>
  );
};

// ============================================================================
// 3. HUD AUTÉNTICO 16-BIT SEGA GENESIS (Dentro de Zona Segura)
// ============================================================================
export interface GenesisHudBarProps {
  score?: number;
  timeText?: string;
  rings?: number;
  character?: "TAILS" | "KNUCKLES" | "ROBOTNIK";
  lives?: number;
  topY?: number;
  livesY?: number;
}

export const GenesisHudBar: React.FC<GenesisHudBarProps> = ({
  score = 0,
  timeText = "1:24",
  rings = 0,
  character = "KNUCKLES",
  lives = 18,
  topY = 306,
  livesY = 1106,
}) => {
  const charColor =
    character === "TAILS" ? "#f59e0b" : character === "KNUCKLES" ? "#dc2626" : "#991b1b";

  return (
    <g>
      {/* Bloque superior izquierdo dentro de Zona Segura (x >= 80, y >= 306) */}
      <g transform={`translate(84, ${topY})`}>
        <rect x="-14" y="-26" width="290" height="122" rx="10" fill="rgba(4,5,10,0.78)" stroke="rgba(250,204,21,0.45)" strokeWidth="2.5" />
        <text x="0" y="6" fontFamily="Impact, Consolas, monospace" fontSize="30" fontWeight="900" letterSpacing="2" fill="#facc15" stroke={OUTLINE} strokeWidth="6" paintOrder="stroke" strokeLinejoin="round">
          SCORE
        </text>
        <text x="256" y="6" textAnchor="end" fontFamily="Consolas, monospace" fontSize="30" fontWeight="900" fill="#f8fafc" stroke={OUTLINE} strokeWidth="6" paintOrder="stroke" strokeLinejoin="round">
          {score}
        </text>

        <text x="0" y="44" fontFamily="Impact, Consolas, monospace" fontSize="30" fontWeight="900" letterSpacing="2" fill="#facc15" stroke={OUTLINE} strokeWidth="6" paintOrder="stroke" strokeLinejoin="round">
          TIME
        </text>
        <text x="256" y="44" textAnchor="end" fontFamily="Consolas, monospace" fontSize="30" fontWeight="900" fill="#f8fafc" stroke={OUTLINE} strokeWidth="6" paintOrder="stroke" strokeLinejoin="round">
          {timeText}
        </text>

        <text x="0" y="82" fontFamily="Impact, Consolas, monospace" fontSize="30" fontWeight="900" letterSpacing="2" fill={rings === 0 ? "#ef4444" : "#facc15"} stroke={OUTLINE} strokeWidth="6" paintOrder="stroke" strokeLinejoin="round">
          RINGS
        </text>
        <text x="256" y="82" textAnchor="end" fontFamily="Consolas, monospace" fontSize="30" fontWeight="900" fill="#f8fafc" stroke={OUTLINE} strokeWidth="6" paintOrder="stroke" strokeLinejoin="round">
          {rings}
        </text>
      </g>

      {/* Contador de vidas (encima de subtítulos, y=1106) */}
      <g transform={`translate(84, ${livesY})`}>
        <rect x="-12" y="-12" width="248" height="62" rx="8" fill="rgba(5,6,12,0.84)" stroke="rgba(248,250,252,0.35)" strokeWidth="2.5" />
        {/* Mini ícono del personaje */}
        <rect x="0" y="-2" width="42" height="42" rx="6" fill="#0f172a" stroke="#facc15" strokeWidth="2.5" />
        <circle cx="21" cy="19" r="13" fill={charColor} stroke={OUTLINE} strokeWidth="2.5" />
        <circle cx="16" cy="17" r="2.8" fill="#ffffff" />
        <circle cx="26" cy="17" r="2.8" fill="#ffffff" />
        <text x="54" y="16" fontFamily="Impact, Consolas, monospace" fontSize="22" fontWeight="900" letterSpacing="1.5" fill="#facc15" stroke={OUTLINE} strokeWidth="5" paintOrder="stroke" strokeLinejoin="round">
          {character}
        </text>
        <text x="54" y="40" fontFamily="Consolas, monospace" fontSize="24" fontWeight="900" fill="#f8fafc" stroke={OUTLINE} strokeWidth="5" paintOrder="stroke" strokeLinejoin="round">
          x {lives}
        </text>
      </g>
    </g>
  );
};

// ============================================================================
// 4. ESCENARIO GREEN HILL CORRUPTO / NOCTURNO ("HILL ACT 1")
// ============================================================================
export interface GreenHillCorruptBgProps {
  /** 0 = crepúsculo inquietante, 1 = cielo rojo sangre quemado */
  dreadLevel?: number;
  scrollX?: number;
  showDeadAnimals?: boolean;
}

export const GreenHillCorruptBg: React.FC<GreenHillCorruptBgProps> = ({
  dreadLevel = 0.65,
  scrollX = 0,
  showDeadAnimals = true,
}) => {
  const d = Math.max(0, Math.min(1, dreadLevel));
  const bgScroll = scrollX * 0.25;
  const fgScroll = scrollX;

  return (
    <g>
      <defs>
        <linearGradient id="ghCorruptSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={d > 0.5 ? "#14040a" : "#0b1126"} />
          <stop offset="65%" stopColor={d > 0.5 ? "#4a0a14" : "#251c45"} />
          <stop offset="100%" stopColor={d > 0.5 ? "#7a1119" : "#3a2540"} />
        </linearGradient>
        <pattern id="ghCheckerPattern" width="64" height="64" patternUnits="userSpaceOnUse">
          <rect width="64" height="64" fill="#4f2912" />
          <rect width="32" height="32" fill="#7c421d" />
          <rect x="32" y="32" width="32" height="32" fill="#7c421d" />
          <rect x="32" y="0" width="32" height="32" fill="#3b1d0c" />
        </pattern>
      </defs>

      {/* CAPA 1: FONDO (Cielo nocturno/carmesí, luna pálida, montañas ajedrezadas y lago) */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#ghCorruptSky)" />
      <circle cx="810" cy="430" r="88" fill={d > 0.5 ? "#991b1b" : "#cbd5e1"} opacity="0.28" />
      <circle cx="810" cy="430" r="56" fill={d > 0.5 ? "#dc2626" : "#e2e8f0"} opacity="0.45" />

      {/* Colinas lejanas */}
      <g transform={`translate(${-(bgScroll % 540)}, 0)`}>
        {[0, 540, 1080].map((ox) => (
          <g key={ox} transform={`translate(${ox}, 0)`}>
            <path d="M 0 1120 L 120 790 L 250 960 L 390 740 L 540 1120 Z" fill="#1e1326" stroke="#0b0710" strokeWidth="4" />
            <path d="M 40 1120 L 180 860 L 320 1010 L 450 820 L 540 1120 Z" fill="#2d191e" opacity="0.82" />
          </g>
        ))}
      </g>

      {/* Lago oscuro reflejando el cielo rojo */}
      <rect x="0" y="1090" width="1080" height="220" fill={d > 0.5 ? "#30050b" : "#111b36"} />
      {[0, 1, 2, 3].map((k) => (
        <line key={k} x1="0" y1={1125 + k * 42} x2="1080" y2={1125 + k * 42} stroke={d > 0.5 ? "#7f1d1d" : "#3b5998"} strokeWidth="4" opacity="0.45" />
      ))}

      {/* CAPA 2: PLANO MEDIO (Palmeras 16-bit, faroles, suelo ajedrezado y pasto marchito) */}
      <g transform={`translate(${-(fgScroll % 540)}, 0)`}>
        {[0, 540, 1080].map((ox) => (
          <g key={ox} transform={`translate(${ox}, 0)`}>
            {/* Palmera clásica de Green Hill oscurecida */}
            <path d="M 156 1210 Q 170 1030 144 860" stroke="#4a2810" strokeWidth="24" strokeLinecap="round" fill="none" />
            <path d="M 156 1210 Q 170 1030 144 860" stroke="#78421b" strokeWidth="14" strokeDasharray="16 14" fill="none" />
            <path d="M 144 860 Q 64 816 20 882 Q 86 870 144 860 Z" fill="#144522" stroke={OUTLINE} strokeWidth="3.5" />
            <path d="M 144 860 Q 226 812 276 878 Q 204 868 144 860 Z" fill="#165228" stroke={OUTLINE} strokeWidth="3.5" />
            <path d="M 144 860 Q 82 762 42 790 Q 98 814 144 860 Z" fill="#1b6131" stroke={OUTLINE} strokeWidth="3.5" />
            <path d="M 144 860 Q 208 756 250 792 Q 192 814 144 860 Z" fill="#1b6131" stroke={OUTLINE} strokeWidth="3.5" />

            {/* Girasol marchito clásico */}
            <line x1="418" y1="1210" x2="418" y2="1078" stroke="#1f4d28" strokeWidth="10" />
            <circle cx="418" cy="1072" r="26" fill="#854d0e" stroke={OUTLINE} strokeWidth="3.5" />
            <circle cx="418" cy="1072" r="12" fill="#291509" />
          </g>
        ))}
      </g>

      {/* Suelo principal de Green Hill (y = 1210 hacia abajo) con ajedrezado marrón */}
      <rect x="0" y="1210" width="1080" height="710" fill="url(#ghCheckerPattern)" />
      {/* Borde de pasto en dientes de sierra 16-bit */}
      <path
        d="M 0 1200 L 1080 1200 L 1080 1244 L 1020 1264 L 960 1240 L 900 1266 L 840 1242 L 780 1264 L 720 1240 L 660 1266 L 600 1242 L 540 1264 L 480 1240 L 420 1266 L 360 1242 L 300 1264 L 240 1240 L 180 1266 L 120 1242 L 60 1264 L 0 1240 Z"
        fill={d > 0.55 ? "#1b4520" : "#1f6e2d"}
        stroke={OUTLINE}
        strokeWidth="4.5"
      />

      {/* Siluetas discretas y oscuras de animalitos caídos (sin gore gráfico, puro terror psicológico) */}
      {showDeadAnimals && (
        <g opacity="0.92">
          <g transform="translate(260, 1208)">
            <ellipse cx="0" cy="4" rx="44" ry="10" fill="#5c080e" opacity="0.78" />
            <path d="M -26 2 C -26 -14, 18 -14, 24 2 Z" fill="#1f2937" stroke={OUTLINE} strokeWidth="3" />
            <path d="M -18 -8 L -28 -22 M -10 -10 L -14 -24" stroke="#1f2937" strokeWidth="5" strokeLinecap="round" />
          </g>
          <g transform="translate(740, 1210)">
            <ellipse cx="0" cy="4" rx="52" ry="11" fill="#5c080e" opacity="0.82" />
            <path d="M -30 2 C -24 -16, 20 -16, 30 2 Z" fill="#312e81" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="24" cy="-6" r="9" fill="#1e1b4b" stroke={OUTLINE} strokeWidth="2.5" />
          </g>
        </g>
      )}
    </g>
  );
};

// ============================================================================
// 5. ESCENARIO METÁLICO "YOU CAN'T RUN" (Suelo industrial + sangre + cielo rojo)
// ============================================================================
export interface YouCantRunStageProps {
  scrollX?: number;
  showBanner?: boolean;
  frameOverride?: number;
}

export const YouCantRunStage: React.FC<YouCantRunStageProps> = ({
  scrollX = 0,
  showBanner = true,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const cloudMove = (frame * 1.1) % 360;
  const floorShift = scrollX % 180;

  return (
    <g>
      <defs>
        <linearGradient id="ycrSkyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#140206" />
          <stop offset="50%" stopColor="#4c0710" />
          <stop offset="100%" stopColor="#85121b" />
        </linearGradient>
        <pattern id="hazardStripes" width="48" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="24" height="48" fill="#ca8a04" />
          <rect x="24" width="24" height="48" fill="#111318" />
        </pattern>
      </defs>

      {/* CAPA 1: Cielo rojo tormentoso con nubes negras */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#ycrSkyGrad)" />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M ${i * 340 - cloudMove} ${260 + (i % 2) * 110} Q ${i * 340 + 140 - cloudMove} ${200 + (i % 2) * 110} ${i * 340 + 300 - cloudMove} ${260 + (i % 2) * 110} L ${i * 340 + 300 - cloudMove} ${330 + (i % 2) * 110} L ${i * 340 - cloudMove} ${330 + (i % 2) * 110} Z`}
          fill="#14060b"
          opacity="0.72"
        />
      ))}

      {/* Vigas y tuberías industriales oscuras al fondo */}
      <g opacity="0.86">
        {[120, 460, 820].map((px) => (
          <g key={px}>
            <rect x={px} y="380" width="48" height="860" fill="#1b1f2b" stroke={OUTLINE} strokeWidth="4" />
            <line x1={px + 12} y1="380" x2={px + 12} y2="1240" stroke="#334155" strokeWidth="4" />
          </g>
        ))}
        <rect x="0" y="760" width="1080" height="36" fill="#222836" stroke={OUTLINE} strokeWidth="4" />
        <rect x="0" y="980" width="1080" height="28" fill="#181d28" stroke={OUTLINE} strokeWidth="4" />
      </g>

      {/* CAPA 2: Suelo metálico industrial con franjas de peligro y salpicaduras de sangre */}
      <rect x="0" y="1210" width="1080" height="44" fill="url(#hazardStripes)" stroke={OUTLINE} strokeWidth="4.5" />
      <rect x="0" y="1254" width="1080" height="666" fill="#2d3442" stroke={OUTLINE} strokeWidth="4" />
      {/* Placas metálicas con remaches desplazándose */}
      <g transform={`translate(${-floorShift}, 0)`}>
        {[0, 180, 360, 540, 720, 900, 1080].map((gx) => (
          <g key={gx}>
            <line x1={gx} y1="1254" x2={gx} y2="1920" stroke="#111520" strokeWidth="5" />
            <circle cx={gx + 22} cy="1282" r="6" fill="#64748b" stroke={OUTLINE} strokeWidth="2" />
            <circle cx={gx + 158} cy="1282" r="6" fill="#64748b" stroke={OUTLINE} strokeWidth="2" />
            <circle cx={gx + 22} cy="1390" r="6" fill="#475569" stroke={OUTLINE} strokeWidth="2" />
            <circle cx={gx + 158} cy="1390" r="6" fill="#475569" stroke={OUTLINE} strokeWidth="2" />
          </g>
        ))}
      </g>

      {/* Salpicaduras de sangre sobre el suelo metálico */}
      <path d="M 110 1214 C 190 1208, 280 1226, 360 1214 L 330 1270 C 260 1286, 170 1260, 130 1296 Z" fill="#880c14" opacity="0.9" />
      <path d="M 560 1212 C 650 1206, 780 1224, 860 1214 L 830 1282 C 740 1294, 640 1268, 590 1306 Z" fill="#991b1b" opacity="0.88" />
      <circle cx="420" cy="1248" r="14" fill="#7f1d1d" />
      <circle cx="468" cy="1268" r="9" fill="#b91c1c" />
      <circle cx="920" cy="1246" r="16" fill="#7f1d1d" />

      {/* Aviso rojo YOU CAN'T RUN en Zona Segura superior */}
      {showBanner && (
        <g transform="translate(540, 470)">
          <rect x="-320" y="-44" width="640" height="82" rx="8" fill="rgba(8,2,4,0.78)" stroke="#dc2626" strokeWidth="4" />
          <text
            x="0"
            y="16"
            textAnchor="middle"
            fontFamily="Impact, 'Arial Black', sans-serif"
            fontSize="58"
            fontWeight="900"
            letterSpacing="6"
            fill="#ff2a2a"
            stroke="#2a0205"
            strokeWidth="8"
            paintOrder="stroke"
            strokeLinejoin="round"
          >
            YOU CAN&apos;T RUN
          </text>
        </g>
      )}
    </g>
  );
};

// ============================================================================
// 6. PASILLO OSCURO DE ROBOTNIK CON VELAS ROJAS -> AZULES
// ============================================================================
export interface RobotnikCandleHallwayProps {
  /** 0 = llamas rojas cálidas, 1 = llamas azul espectral (corrupción inminente) */
  flameBlue?: number;
  frameOverride?: number;
}

export const RobotnikCandleHallway: React.FC<RobotnikCandleHallwayProps> = ({
  flameBlue = 0,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const flicker = Math.sin(frame * 0.35) * 4;
  const isBlue = flameBlue > 0.5;
  const flameOuter = isBlue ? "#2563eb" : "#dc2626";
  const flameInner = isBlue ? "#93c5fd" : "#fde047";

  return (
    <g>
      <defs>
        <radialGradient id="candleGlowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={flameOuter} stopOpacity="0.6" />
          <stop offset="100%" stopColor={flameOuter} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Fondo pasillo púrpura-negro en perspectiva */}
      <rect x="0" y="0" width="1080" height="1920" fill="#090411" />
      <rect x="0" y="200" width="1080" height="1010" fill="#180a26" />
      {/* Columnas góticas oscuras */}
      {[90, 290, 790, 990].map((cx) => (
        <g key={cx}>
          <rect x={cx - 44} y="180" width="88" height="1040" fill="#10061c" stroke="#2c1245" strokeWidth="4" />
          <line x1={cx - 14} y1="180" x2={cx - 14} y2="1220" stroke="#220e38" strokeWidth="5" />
          <line x1={cx + 14} y1="180" x2={cx + 14} y2="1220" stroke="#220e38" strokeWidth="5" />
        </g>
      ))}
      {/* Arco central hacia el abismo */}
      <path d="M 340 1210 L 340 580 C 340 420, 740 420, 740 580 L 740 1210 Z" fill="#050209" stroke="#361654" strokeWidth="6" />

      {/* Suelo ajedrezado púrpura-oscuro */}
      <rect x="0" y="1210" width="1080" height="710" fill="#130820" stroke={OUTLINE} strokeWidth="5" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1="0" y1={1260 + i * 95} x2="1080" y2={1260 + i * 95} stroke="#2a1345" strokeWidth="4" />
      ))}

      {/* Candelabros y velas encendidas en fila */}
      {[180, 360, 720, 900].map((vx, idx) => {
        const vy = idx === 1 || idx === 2 ? 960 : 880;
        const sc = idx === 1 || idx === 2 ? 0.85 : 1.08;
        return (
          <g key={vx} transform={`translate(${vx}, ${vy}) scale(${sc})`}>
            <circle cx="0" cy="-70" r={82 + flicker} fill="url(#candleGlowGrad)" />
            {/* Pedestal metálico */}
            <path d="M -26 240 L 26 240 L 12 20 L -12 20 Z" fill="#1f162b" stroke={OUTLINE} strokeWidth="3.5" />
            <rect x="-34" y="6" width="68" height="16" rx="4" fill="#312242" stroke={OUTLINE} strokeWidth="3" />
            {/* Vela de cera */}
            <rect x="-14" y="-56" width="28" height="62" rx="3" fill="#e5e0d5" stroke={OUTLINE} strokeWidth="3" />
            {/* Llama roja -> azul */}
            <path
              d={`M 0 ${-98 - flicker * 0.5} C 16 -78, 16 -58, 0 -54 C -16 -58, -16 -78, 0 ${-98 - flicker * 0.5} Z`}
              fill={flameOuter}
            />
            <path
              d={`M 0 ${-84 - flicker * 0.3} C 8 -72, 8 -60, 0 -57 C -8 -60, -8 -72, 0 ${-84 - flicker * 0.3} Z`}
              fill={flameInner}
            />
          </g>
        );
      })}
    </g>
  );
};

// ============================================================================
// 7. PANTALLA DE SELECCIÓN DE 3 VÍCTIMAS (TAILS / KNUCKLES / ROBOTNIK)
// ============================================================================
export interface CharacterSelectPanelProps {
  selectedIndex?: 0 | 1 | 2;
  lockedMask?: [boolean, boolean, boolean];
  y?: number;
}

export const CharacterSelectPanel: React.FC<CharacterSelectPanelProps> = ({
  selectedIndex = 0,
  lockedMask = [false, false, false],
  y = 430,
}) => {
  const slots = [
    { name: "TAILS", color: "#e8851a", accent: "#f8fafc" },
    { name: "KNUCKLES", color: "#c81e2c", accent: "#facc15" },
    { name: "ROBOTNIK", color: "#7f1d1d", accent: "#38bdf8" },
  ];

  return (
    <g transform={`translate(540, ${y})`}>
      <rect x="-415" y="-92" width="830" height="420" rx="16" fill="#070812" stroke="#334155" strokeWidth="5" />
      <text
        x="0"
        y="-32"
        textAnchor="middle"
        fontFamily="Impact, Consolas, monospace"
        fontSize="42"
        fontWeight="900"
        letterSpacing="6"
        fill="#facc15"
        stroke={OUTLINE}
        strokeWidth="7"
        paintOrder="stroke"
        strokeLinejoin="round"
      >
        DATA SELECT
      </text>

      {slots.map((slot, idx) => {
        const sx = (idx - 1) * 260;
        const isSel = idx === selectedIndex;
        const isLocked = lockedMask[idx];
        return (
          <g key={slot.name} transform={`translate(${sx}, 120)`}>
            <rect
              x="-112"
              y="-118"
              width="224"
              height="268"
              rx="10"
              fill={isLocked ? "#140609" : "#111626"}
              stroke={isSel ? "#ef4444" : "#475569"}
              strokeWidth={isSel ? 7 : 3.5}
            />
            {/* Retrato estilizado en la caja */}
            <circle cx="0" cy="-24" r="56" fill={isLocked ? "#1f1419" : slot.color} stroke={OUTLINE} strokeWidth="4" />
            {isLocked ? (
              <path d="M -34 -56 L 34 8 M 34 -56 L -34 8" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
            ) : (
              <g>
                <circle cx="-18" cy="-30" r="10" fill="#ffffff" stroke={OUTLINE} strokeWidth="2.5" />
                <circle cx="18" cy="-30" r="10" fill="#ffffff" stroke={OUTLINE} strokeWidth="2.5" />
                <circle cx="-16" cy="-30" r="4.5" fill={idx === 2 ? "#2563eb" : "#090c12"} />
                <circle cx="20" cy="-30" r="4.5" fill={idx === 2 ? "#2563eb" : "#090c12"} />
                <ellipse cx="0" cy="-6" rx="22" ry="12" fill={slot.accent} opacity="0.85" />
              </g>
            )}
            <text
              x="0"
              y="84"
              textAnchor="middle"
              fontFamily="Impact, Consolas, monospace"
              fontSize="28"
              fontWeight="900"
              letterSpacing="2"
              fill={isSel ? "#ef4444" : "#e2e8f0"}
            >
              {slot.name}
            </text>
            <text
              x="0"
              y="122"
              textAnchor="middle"
              fontFamily="Consolas, monospace"
              fontSize="18"
              fontWeight="700"
              fill={isLocked ? "#991b1b" : isSel ? "#facc15" : "#64748b"}
            >
              {isLocked ? "NO DATA" : isSel ? "▶ PLAY" : "READY"}
            </text>
          </g>
        );
      })}
    </g>
  );
};

// ============================================================================
// 8. CUARTO NOCTURNO DENSO DE TOM (Fondo + Escritorio + PC + Cama + Nota)
// ============================================================================
export interface TomBedroomDeskProps {
  /** Contenido opcional que se renderiza dentro de la pantalla del monitor */
  monitorGlowColor?: string;
  monitorText?: string;
  monitorSubtext?: string;
  showBedBackground?: boolean;
  showNoteOnDesk?: boolean;
  showCdCase?: boolean;
}

export const TomBedroomDesk: React.FC<TomBedroomDeskProps> = ({
  monitorGlowColor = "#2563eb",
  monitorText = "SONIC.EXE",
  monitorSubtext = "INSTALLING...",
  showBedBackground = true,
  showNoteOnDesk = true,
  showCdCase = true,
}) => {
  return (
    <g>
      <defs>
        <linearGradient id="tomRoomWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b101d" />
          <stop offset="100%" stopColor="#161f33" />
        </linearGradient>
        <radialGradient id="monitorAmbientGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={monitorGlowColor} stopOpacity="0.42" />
          <stop offset="100%" stopColor={monitorGlowColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* CAPA 1: FONDO — Pared nocturna, ventana con estrellas, póster Sonic, estante y cama */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#tomRoomWall)" />
      {/* Zócalo y piso madera oscura */}
      <rect x="0" y="1380" width="1080" height="540" fill="#121018" />
      <line x1="0" y1="1380" x2="1080" y2="1380" stroke="#2c2438" strokeWidth="8" />

      {/* Ventana nocturna a la izquierda con persianas */}
      <g transform="translate(86, 310)">
        <rect x="0" y="0" width="248" height="330" rx="6" fill="#070d1f" stroke="#2d3a54" strokeWidth="10" />
        <circle cx="182" cy="76" r="28" fill="#cbd5e1" opacity="0.72" />
        <circle cx="62" cy="60" r="3" fill="#f8fafc" opacity="0.7" />
        <circle cx="114" cy="110" r="2.5" fill="#f8fafc" opacity="0.6" />
        <circle cx="204" cy="154" r="3" fill="#f8fafc" opacity="0.55" />
        {[0, 1, 2, 3, 4, 5, 6].map((b) => (
          <line key={b} x1="6" y1={24 + b * 24} x2="242" y2={24 + b * 24} stroke="#1e293b" strokeWidth="5" opacity="0.65" />
        ))}
        <line x1="124" y1="0" x2="124" y2="330" stroke="#2d3a54" strokeWidth="8" />
        <line x1="0" y1="165" x2="248" y2="165" stroke="#2d3a54" strokeWidth="8" />
      </g>

      {/* Póster retro de Sonic en la pared */}
      <g transform="translate(410, 324)">
        <rect x="0" y="0" width="210" height="284" fill="#172554" stroke="#090c12" strokeWidth="6" />
        <rect x="12" y="12" width="186" height="260" fill="#1e3a8a" />
        <circle cx="105" cy="128" r="64" fill="none" stroke="#eab308" strokeWidth="14" />
        <circle cx="105" cy="128" r="40" fill="#2563eb" stroke={OUTLINE} strokeWidth="4" />
        <text x="105" y="246" textAnchor="middle" fontFamily="Impact, sans-serif" fontSize="30" fill="#facc15" letterSpacing="3">
          SONIC 1991
        </text>
      </g>

      {/* Repisa con cartuchos Genesis */}
      <g transform="translate(680, 420)">
        <rect x="0" y="74" width="260" height="18" rx="3" fill="#3b281c" stroke={OUTLINE} strokeWidth="4" />
        {[18, 62, 106, 162, 206].map((cx, i) => (
          <rect key={cx} x={cx} y="10" width="34" height="64" rx="3" fill={i % 2 === 0 ? "#1f2937" : "#374151"} stroke={OUTLINE} strokeWidth="3" />
        ))}
      </g>

      {/* Cama de Tom al fondo izquierda (útil en Escena 1 y clave en Escena 5) */}
      {showBedBackground && (
        <g transform="translate(40, 1020)">
          <rect x="0" y="80" width="420" height="260" rx="14" fill="#1e293b" stroke={OUTLINE} strokeWidth="5" />
          <rect x="16" y="42" width="160" height="72" rx="22" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="4.5" />
          <path d="M 0 130 Q 210 110 420 130 L 420 330 L 0 330 Z" fill="#1e3a5f" stroke={OUTLINE} strokeWidth="4.5" />
        </g>
      )}

      {/* CAPA 2: ESCRITORIO CON MONITOR, TORRE PC, CAJA DE CD Y NOTA DE KYLE */}
      <g transform="translate(470, 740)">
        {/* Resplandor ambiental del monitor */}
        <circle cx="240" cy="160" r="320" fill="url(#monitorAmbientGlow)" />

        {/* Superficie del escritorio */}
        <rect x="-40" y="340" width="600" height="36" rx="5" fill="#473021" stroke={OUTLINE} strokeWidth="5" />
        <rect x="-18" y="376" width="550" height="310" fill="#291b12" stroke={OUTLINE} strokeWidth="5" />

        {/* Torre de PC retro */}
        <g transform="translate(388, 128)">
          <rect x="0" y="0" width="128" height="212" rx="6" fill="#2b3140" stroke={OUTLINE} strokeWidth="5" />
          <rect x="14" y="20" width="100" height="28" rx="3" fill="#141822" stroke={OUTLINE} strokeWidth="3" />
          <line x1="26" y1="34" x2="102" y2="34" stroke="#475569" strokeWidth="4" />
          <circle cx="96" cy="70" r="6" fill="#22c55e" />
          <circle cx="76" cy="70" r="5" fill="#ef4444" />
        </g>

        {/* Monitor CRT/LCD retro */}
        <g transform="translate(24, 24)">
          <rect x="0" y="0" width="340" height="260" rx="18" fill="#333b4d" stroke={OUTLINE} strokeWidth="6" />
          <rect x="22" y="22" width="296" height="206" rx="8" fill="#060812" stroke={OUTLINE} strokeWidth="4.5" />
          {/* Brillo interior de pantalla */}
          <rect x="28" y="28" width="284" height="194" rx="4" fill={monitorGlowColor} opacity="0.22" />
          <text
            x="170"
            y="112"
            textAnchor="middle"
            fontFamily="Impact, Consolas, monospace"
            fontSize="38"
            fontWeight="900"
            letterSpacing="3"
            fill={monitorGlowColor === "#dc2626" ? "#ef4444" : "#f8fafc"}
          >
            {monitorText}
          </text>
          <text
            x="170"
            y="156"
            textAnchor="middle"
            fontFamily="Consolas, monospace"
            fontSize="20"
            fontWeight="700"
            fill="#cbd5e1"
          >
            {monitorSubtext}
          </text>
          {/* Base del monitor */}
          <path d="M 118 260 L 222 260 L 246 316 L 94 316 Z" fill="#242a38" stroke={OUTLINE} strokeWidth="5" />
        </g>

        {/* Caja de CD vacía */}
        {showCdCase && (
          <g transform="translate(26, 304) rotate(-6)">
            <rect x="0" y="0" width="76" height="44" rx="3" fill="#94a3b8" fillOpacity="0.45" stroke={OUTLINE} strokeWidth="3.5" />
            <circle cx="38" cy="22" r="14" fill="none" stroke="#e2e8f0" strokeWidth="2.5" opacity="0.6" />
          </g>
        )}

        {/* Nota manuscrita arrugada de Kyle sobre el escritorio */}
        {showNoteOnDesk && (
          <g transform="translate(260, 294) rotate(8)">
            <path d="M 0 0 L 96 4 L 90 58 L -6 54 Z" fill="#f5ecd6" stroke={OUTLINE} strokeWidth="3.2" />
            <text x="45" y="24" textAnchor="middle" fontFamily="Consolas, monospace" fontSize="11" fontWeight="900" fill="#991b1b">
              DESTRUYE
            </text>
            <text x="45" y="40" textAnchor="middle" fontFamily="Consolas, monospace" fontSize="11" fontWeight="900" fill="#0f172a">
              EL DISCO -KYLE
            </text>
          </g>
        )}
      </g>
    </g>
  );
};

// ============================================================================
// 9. NAVEGADOR WEB FLASH DE 2010 ("LOST MEDIA · TEMA PROHIBIDO")
// ============================================================================
export interface Flash2010BrowserWindowProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  glitchIntensity?: number;
}

export const Flash2010BrowserWindow: React.FC<Flash2010BrowserWindowProps> = ({
  x = 90,
  y = 304,
  width = 820,
  height = 760,
  glitchIntensity = 0.5,
}) => {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Marco ventana estilo navegador 2010 */}
      <rect x="0" y="0" width={width} height={height} rx="12" fill="#1e293b" stroke={OUTLINE} strokeWidth="5.5" />
      {/* Barra de título azul-acero retro */}
      <path d={`M 0 12 Q 0 0 12 0 L ${width - 12} 0 Q ${width} 0 ${width} 12 L ${width} 54 L 0 54 Z`} fill="#334155" stroke={OUTLINE} strokeWidth="4" />
      {/* Botones clásicos minimizar/cerrar */}
      <rect x={width - 118} y="12" width="30" height="28" rx="4" fill="#64748b" stroke={OUTLINE} strokeWidth="2.5" />
      <rect x={width - 80} y="12" width="30" height="28" rx="4" fill="#64748b" stroke={OUTLINE} strokeWidth="2.5" />
      <rect x={width - 42} y="12" width="30" height="28" rx="4" fill="#b91c1c" stroke={OUTLINE} strokeWidth="2.5" />
      <text x="20" y="35" fontFamily="'Segoe UI', Arial, sans-serif" fontSize="20" fontWeight="800" fill="#f1f5f9">
        FLASH ARCHIVE · LOST MEDIA (2010)
      </text>

      {/* Barra de direcciones */}
      <rect x="0" y="54" width={width} height="48" fill="#475569" stroke={OUTLINE} strokeWidth="3" />
      <rect x="20" y="64" width={width - 40} height="28" rx="4" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
      <text x="34" y="84" fontFamily="Consolas, monospace" fontSize="17" fill="#38bdf8">
        http://lostmedia-2010.org/flash/sonic_unnamed.swf [CORRUPT]
      </text>

      {/* Cuerpo del foro + reproductor Adobe Flash roto */}
      <rect x="14" y="114" width={width - 28} height={height - 128} rx="4" fill="#090d16" stroke="#334155" strokeWidth="3" />

      {/* Encabezado de hilo prohibido */}
      <rect x="28" y="128" width={width - 56} height="44" fill="#1e1b2e" stroke="#dc2626" strokeWidth="2.5" />
      <text x={width / 2} y="156" textAnchor="middle" fontFamily="Consolas, monospace" fontSize={width < 720 ? 16 : 20} fontWeight="900" fill="#ef4444">
        [LOST MEDIA · TEMA PROHIBIDO] FLASH 2010
      </text>

      {/* Lienzo del reproductor Flash (espacio central para RetakeSkeletalSonicRig) */}
      <rect x="28" y="186" width={width - 250} height={height - 220} fill="#03050a" stroke="#38bdf8" strokeWidth="3" />
      {/* Casillas de menú borrándose con glitch */}
      {[0, 1, 2].map((slot) => (
        <g key={slot} transform={`translate(46, ${214 + slot * 74})`} opacity={1 - glitchIntensity * 0.45}>
          <rect x="0" y="0" width="142" height="54" fill="#0f172a" stroke={slot === 1 ? "#ef4444" : "#334155"} strokeWidth="2.5" />
          <text x="14" y="34" fontFamily="Consolas, monospace" fontSize="18" fontWeight="700" fill={slot === 1 ? "#ef4444" : "#64748b"}>
            {slot === 0 ? "FILE_01 [ERR]" : slot === 1 ? "???_2010" : "DELETED"}
          </text>
        </g>
      ))}

      {/* Panel lateral derecho del foro con mensajes obsesivos */}
      <rect x={width - 208} y="186" width="180" height={height - 220} fill="#0e1424" stroke="#334155" strokeWidth="2.5" />
      <text x={width - 194} y="218" fontFamily="Consolas, monospace" fontSize="15" fontWeight="900" fill="#93c5fd">
        USER_09:
      </text>
      <text x={width - 194} y="242" fontFamily="Consolas, monospace" fontSize="13" fill="#cbd5e1">
        El SWF borra
      </text>
      <text x={width - 194} y="260" fontFamily="Consolas, monospace" fontSize="13" fill="#cbd5e1">
        el menú solo...
      </text>
      <text x={width - 194} y="308" fontFamily="Consolas, monospace" fontSize="15" fontWeight="900" fill="#f87171">
        ARCHIVE_MOD:
      </text>
      <text x={width - 194} y="332" fontFamily="Consolas, monospace" fontSize="13" fill="#fca5a5">
        No tiene ojos.
      </text>
      <text x={width - 194} y="350" fontFamily="Consolas, monospace" fontSize="13" fill="#fca5a5">
        Cierren esto.
      </text>
      <text x={width - 194} y="408" fontFamily="Consolas, monospace" fontSize="14" fontWeight="900" fill="#facc15">
        STATUS:
      </text>
      <text x={width - 194} y="432" fontFamily="Consolas, monospace" fontSize="13" fill="#ef4444">
        OBSESSION_LOOP
      </text>
    </g>
  );
};

// ============================================================================
// 10. ESMERALDA MAESTRA Y LÍNEAS TEMPORALES (Spirits of Hell — Escena 6)
// ============================================================================
export interface MasterEmeraldShrineProps {
  x?: number;
  y?: number;
  scale?: number;
  frameOverride?: number;
}

export const MasterEmeraldShrine: React.FC<MasterEmeraldShrineProps> = ({
  x = 540,
  y = 640,
  scale = 1,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const pulse = 0.85 + Math.sin(frame * 0.14) * 0.15;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <radialGradient id="emeraldAuraGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4ade80" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#16a34a" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#16a34a" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Rayos de líneas temporales divergentes */}
      {[-55, -28, 0, 28, 55].map((deg, idx) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <path
            d="M 0 0 L -22 -420 L 22 -420 Z"
            fill={idx % 2 === 0 ? "#22c55e" : "#eab308"}
            opacity={0.16 * pulse}
          />
        </g>
      ))}
      <circle cx="0" cy="-20" r={175 * pulse} fill="url(#emeraldAuraGrad)" />
      {/* Altar escalonado */}
      <path d="M -160 120 L 160 120 L 128 60 L -128 60 Z" fill="#334155" stroke={OUTLINE} strokeWidth="5" />
      <path d="M -128 60 L 128 60 L 96 20 L -96 20 Z" fill="#475569" stroke={OUTLINE} strokeWidth="5" />
      {/* Gran Esmeralda Maestra facetada */}
      <path d="M -68 -18 L -42 -96 L 42 -96 L 68 -18 L 0 32 Z" fill="#16a34a" stroke={OUTLINE} strokeWidth="5" strokeLinejoin="round" />
      <path d="M -42 -96 L 42 -96 L 28 -32 L -28 -32 Z" fill="#4ade80" opacity="0.88" />
      <path d="M -68 -18 L -28 -32 L 0 32 Z" fill="#15803d" />
      <path d="M 68 -18 L 28 -32 L 0 32 Z" fill="#22c55e" />
      <path d="M -28 -32 L 28 -32 L 0 32 Z" fill="#86efac" opacity="0.65" />
    </g>
  );
};
