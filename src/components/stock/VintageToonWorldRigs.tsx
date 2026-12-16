import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

/**
 * VintageToonWorldRigs — Mundos Monocromáticos 1930s, Escenario FNF y Créditos Rusos (Estándar v11)
 *
 * Módulos incluidos:
 *  1. SixBuildingsLoopBg (calle continua de 6 edificios de 1930 con prop `distortion` 0..1)
 *  2. FnfStageOverlay (escenario nocturno FNF con bocinas, 4 flechas ↑↓←→, barra de vida y tarjetas de mods)
 *  3. BrokenMusicBoxCard (pantalla de créditos circular *iris*, caja musical abierta y cita en cirílico + traducción)
 */

// ============================================================================
// 1. SixBuildingsLoopBg — Calle continua de 6 edificios vintage (1930s B&W)
// ============================================================================
export interface SixBuildingsLoopBgProps {
  /** 0 = fachadas rectas clásicas de 1930; 1 = edificios fracturados flotando + colores imposibles */
  distortion?: number;
  /** Velocidad de desplazamiento horizontal en px/frame */
  scrollSpeed?: number;
  /** Tinte sepia 1928 opcional (para el corto de sabotaje de Larry) */
  sepiaMode?: boolean;
  frameOverride?: number;
}

export const SixBuildingsLoopBg: React.FC<SixBuildingsLoopBgProps> = ({
  distortion = 0,
  scrollSpeed = 3.6,
  sepiaMode = false,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const d = Math.max(0, Math.min(1, distortion));

  // Un bucle exacto de 6 edificios mide 1440 px de ancho
  const loopWidth = 1440;
  const rawOffset = (frame * scrollSpeed) % loopWidth;
  const scrollX = -rawOffset;

  const skyTop = sepiaMode ? "#1c150e" : "#111114";
  const skyMid = sepiaMode ? "#3b2f21" : "#303036";
  const skyLow = sepiaMode ? "#6d5b44" : "#626269";
  const bFill1 = sepiaMode ? "#2a2016" : "#1e1e23";
  const bFill2 = sepiaMode ? "#382c1f" : "#292930";
  const bFill3 = sepiaMode ? "#473828" : "#34343c";
  const winLight = sepiaMode ? "#cbb592" : "#b8b8be";
  const winDark = sepiaMode ? "#120d08" : "#0b0b0e";
  const strokeCol = sepiaMode ? "#110c07" : "#08080a";
  const sidewalkTop = sepiaMode ? "#917d60" : "#86868e";
  const sidewalkSide = sepiaMode ? "#4a3b2a" : "#404048";

  const renderSixBuildings = (baseX: number, keyPrefix: string) => {
    // 6 edificios distintos (240px cada uno = 1440px)
    const specs = [
      { idx: 0, x: 0, w: 230, h: 660, fill: bFill1, roof: "cornice", sign: "HOTEL", tiltSign: -1 },
      { idx: 1, x: 240, w: 232, h: 560, fill: bFill2, roof: "arch", sign: "BARBER", tiltSign: 1 },
      { idx: 2, x: 480, w: 234, h: 740, fill: bFill3, roof: "stepped", sign: "CINEMA", tiltSign: -1 },
      { idx: 3, x: 722, w: 230, h: 610, fill: bFill1, roof: "flat", sign: "TAILOR", tiltSign: 1 },
      { idx: 4, x: 960, w: 234, h: 700, fill: bFill2, roof: "dome", sign: "CLOCK", tiltSign: -1 },
      { idx: 5, x: 1202, w: 232, h: 585, fill: bFill3, roof: "cornice", sign: "BAKERY", tiltSign: 1 },
    ];

    return (
      <g key={keyPrefix} transform={`translate(${baseX}, 0)`}>
        {specs.map((b) => {
          const topY = 1290 - b.h;
          const distTilt = d * (b.tiltSign * (6 + (b.idx % 3) * 3.5)) * Math.sin(frame * 0.05 + b.idx);
          const distLift = d * (-28 - (b.idx % 3) * 26) * (0.65 + 0.35 * Math.sin(frame * 0.06 + b.idx * 1.4));
          const skewX = d * b.tiltSign * 7;

          return (
            <g
              key={`${keyPrefix}-b-${b.idx}`}
              transform={`translate(${b.x + b.w / 2}, ${1290 + distLift}) rotate(${distTilt}) skewX(${skewX}) translate(${-(b.x + b.w / 2)}, ${-1290})`}
            >
              {/* Cuerpo principal del edificio */}
              <path
                d={`M ${b.x} 1290 L ${b.x} ${topY} L ${b.x + b.w} ${topY} L ${b.x + b.w} 1290 Z`}
                fill={b.fill}
                stroke={strokeCol}
                strokeWidth="5"
              />
              {/* Profundidad 2.5D lateral derecha */}
              <path
                d={`M ${b.x + b.w - 22} ${topY} L ${b.x + b.w} ${topY} L ${b.x + b.w} 1290 L ${b.x + b.w - 22} 1290 Z`}
                fill={strokeCol}
                opacity="0.34"
              />
              {/* Remate superior arquitectónico de 1930 */}
              {b.roof === "cornice" && (
                <path
                  d={`M ${b.x - 10} ${topY} L ${b.x + b.w + 10} ${topY} L ${b.x + b.w + 4} ${topY - 26} L ${b.x - 4} ${topY - 26} Z`}
                  fill={bFill2}
                  stroke={strokeCol}
                  strokeWidth="4.5"
                />
              )}
              {b.roof === "arch" && (
                <path
                  d={`M ${b.x + 12} ${topY} C ${b.x + 20} ${topY - 68}, ${b.x + b.w - 20} ${topY - 68}, ${b.x + b.w - 12} ${topY} Z`}
                  fill={b.fill}
                  stroke={strokeCol}
                  strokeWidth="4.5"
                />
              )}
              {b.roof === "stepped" && (
                <path
                  d={`M ${b.x + 24} ${topY} L ${b.x + 24} ${topY - 30} L ${b.x + 62} ${topY - 30} L ${b.x + 62} ${topY - 58} L ${b.x + b.w - 62} ${topY - 58} L ${b.x + b.w - 62} ${topY - 30} L ${b.x + b.w - 24} ${topY - 30} L ${b.x + b.w - 24} ${topY} Z`}
                  fill={b.fill}
                  stroke={strokeCol}
                  strokeWidth="4.5"
                />
              )}
              {b.roof === "dome" && (
                <g>
                  <path
                    d={`M ${b.x + 36} ${topY} C ${b.x + 42} ${topY - 76}, ${b.x + b.w - 42} ${topY - 76}, ${b.x + b.w - 36} ${topY} Z`}
                    fill={bFill1}
                    stroke={strokeCol}
                    strokeWidth="4.5"
                  />
                  {/* Esfera de reloj retro */}
                  <circle cx={b.x + b.w / 2} cy={topY + 62} r="32" fill={winLight} stroke={strokeCol} strokeWidth="4" />
                  <path d={`M ${b.x + b.w / 2} ${topY + 62} L ${b.x + b.w / 2} ${topY + 42} M ${b.x + b.w / 2} ${topY + 62} L ${b.x + b.w / 2 + 16} ${topY + 66}`} stroke={strokeCol} strokeWidth="3.5" strokeLinecap="round" />
                </g>
              )}

              {/* Cuadrícula de ventanas de 1930 */}
              {[0, 1, 2].map((row) =>
                [0, 1, 2].map((col) => {
                  const wy = topY + 112 + row * 126;
                  if (wy > 1090) return null;
                  const wx = b.x + 24 + col * 64;
                  const isLit = (b.idx + row + col) % 3 === 0;
                  const warp = d * ((row % 2 === 0 ? 1 : -1) * 10);
                  return (
                    <g key={`w-${row}-${col}`}>
                      <path
                        d={`M ${wx} ${wy} L ${wx + 42} ${wy + warp} L ${wx + 42} ${wy + 78} L ${wx} ${wy + 78 - warp} Z`}
                        fill={isLit && d < 0.65 ? winLight : winDark}
                        stroke={strokeCol}
                        strokeWidth="3.5"
                        opacity={isLit ? 0.8 : 0.94}
                      />
                      <path
                        d={`M ${wx + 21} ${wy + warp * 0.5} L ${wx + 21} ${wy + 78 - warp * 0.5} M ${wx} ${wy + 39} L ${wx + 42} ${wy + 39}`}
                        stroke={strokeCol}
                        strokeWidth="2.4"
                      />
                    </g>
                  );
                })
              )}

              {/* Escaparate y puerta de planta baja */}
              <path
                d={`M ${b.x + 18} 1134 L ${b.x + b.w - 18} 1134 L ${b.x + b.w - 18} 1290 L ${b.x + 18} 1290 Z`}
                fill={winDark}
                stroke={strokeCol}
                strokeWidth="4"
              />
              <path
                d={`M ${b.x + 26} 1142 L ${b.x + 114} 1142 L ${b.x + 114} 1244 L ${b.x + 26} 1244 Z`}
                fill={d > 0.6 ? "#181018" : winLight}
                opacity={d > 0.6 ? 0.9 : 0.28}
                stroke={strokeCol}
                strokeWidth="2.8"
              />
              <path
                d={`M ${b.x + 134} 1152 L ${b.x + b.w - 30} 1152 L ${b.x + b.w - 30} 1290 L ${b.x + 134} 1290 Z`}
                fill={bFill1}
                stroke={strokeCol}
                strokeWidth="3.5"
              />
              {/* Letrero retro de comercio */}
              <rect
                x={b.x + 34}
                y={1094}
                width={b.w - 68}
                height={32}
                rx={4}
                fill={winDark}
                stroke={winLight}
                strokeWidth="2.4"
              />
              <text
                x={b.x + b.w / 2}
                y={1116}
                textAnchor="middle"
                fill={winLight}
                fontSize="18"
                fontWeight="800"
                letterSpacing="3"
                fontFamily="Georgia, serif"
              >
                {b.sign}
              </text>

              {/* Grietas profundas y escombros flotantes cuando distortion > 0.2 */}
              {d > 0.2 && (
                <g opacity={d}>
                  <path
                    d={`M ${b.x + 36} ${topY + 12} L ${b.x + 76} ${topY + 110} L ${b.x + 54} ${topY + 190} L ${b.x + 112} ${topY + 290}`}
                    stroke={strokeCol}
                    strokeWidth={3 + d * 5}
                    fill="none"
                  />
                  {/* Bloque de fachada fracturado flotando */}
                  <path
                    d={`M ${b.x + 120} ${topY - 20 - d * 68} L ${b.x + 184} ${topY - 8 - d * 54} L ${b.x + 172} ${topY + 34 - d * 54} L ${b.x + 112} ${topY + 24 - d * 68} Z`}
                    fill={b.fill}
                    stroke={strokeCol}
                    strokeWidth="4"
                  />
                </g>
              )}
            </g>
          );
        })}

        {/* Faroles clásicos de hierro de 1930 en el borde de la acera */}
        {[120, 600, 1080].map((lx, li) => {
          const lampTilt = d * (li % 2 === 0 ? -16 : 18);
          return (
            <g key={`${keyPrefix}-lamp-${li}`} transform={`translate(${lx}, 1300) rotate(${lampTilt})`}>
              <path d="M -14 0 L 14 0 L 8 -22 L -8 -22 Z" fill={strokeCol} />
              <path d="M -5 -22 L 5 -22 L 3 -390 L -3 -390 Z" fill="#18181d" stroke={strokeCol} strokeWidth="2.5" />
              <path d="M -18 -390 L 18 -390 L 12 -432 L -12 -432 Z" fill={winLight} stroke={strokeCol} strokeWidth="3.5" opacity="0.82" />
              <path d="M -22 -432 Q 0 -456 22 -432 Z" fill={strokeCol} />
              <circle cx="0" cy="-410" r={46 + d * 18} fill={sepiaMode ? "#e8c88e" : "#dcdce6"} opacity={0.14 + d * 0.08} />
            </g>
          );
        })}
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="smSkyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="48%" stopColor={skyMid} />
          <stop offset="100%" stopColor={skyLow} />
        </linearGradient>
        <radialGradient id="impossibleColorCrimson" cx="30%" cy="38%" r="55%">
          <stop offset="0%" stopColor="#991b2e" stopOpacity={0.55 * d} />
          <stop offset="100%" stopColor="#991b2e" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="impossibleColorViolet" cx="76%" cy="54%" r="52%">
          <stop offset="0%" stopColor="#5e2582" stopOpacity={0.5 * d} />
          <stop offset="100%" stopColor="#5e2582" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="impossibleColorSickGreen" cx="50%" cy="22%" r="48%">
          <stop offset="0%" stopColor="#2c5e36" stopOpacity={0.42 * d} />
          <stop offset="100%" stopColor="#2c5e36" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Capa 1: Cielo vintage 1930s con nubes estilizadas */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#smSkyGrad)" />
      {/* Nubes lentas monocromáticas */}
      <g opacity="0.26" transform={`translate(${(scrollX * 0.18) % 1080}, 0)`}>
        <path d="M 60 410 C 80 360, 170 350, 210 388 C 260 365, 340 385, 350 426 L 50 426 Z" fill={winLight} />
        <path d="M 590 340 C 620 296, 720 292, 760 330 C 810 306, 890 326, 910 364 L 580 364 Z" fill={winLight} />
        <path d="M 1140 410 C 1160 360, 1250 350, 1290 388 C 1340 365, 1420 385, 1430 426 L 1130 426 Z" fill={winLight} />
      </g>

      {/* Filtraciones sutiles de "colores imposibles" del minuto 7 */}
      {d > 0.15 && (
        <g>
          <rect x="0" y="0" width="1080" height="1920" fill="url(#impossibleColorCrimson)" />
          <rect x="0" y="0" width="1080" height="1920" fill="url(#impossibleColorViolet)" />
          <rect x="0" y="0" width="1080" height="1920" fill="url(#impossibleColorSickGreen)" />
        </g>
      )}

      {/* Capa 2: Bucle continuo de los 6 edificios (2 copias para scroll infinito) */}
      {renderSixBuildings(scrollX, "loopA")}
      {renderSixBuildings(scrollX + loopWidth, "loopB")}

      {/* Capa 3: Acera y calle en perspectiva (se curva en ángulos imposibles con distortion) */}
      <g>
        <path
          d={`M -40 ${1286 - d * 34} Q 540 ${1286 + d * 78} 1120 ${1286 - d * 42} L 1120 1940 L -40 1940 Z`}
          fill={sidewalkTop}
          stroke={strokeCol}
          strokeWidth="6"
        />
        <path
          d={`M -40 ${1468 + d * 38} Q 540 ${1452 - d * 64} 1120 ${1472 + d * 24} L 1120 1940 L -40 1940 Z`}
          fill={sidewalkSide}
          stroke={strokeCol}
          strokeWidth="6"
        />
        {/* Juntas de losas de la acera desplazándose con el paso */}
        {Array.from({ length: 12 }).map((_, i) => {
          const slabX = ((i * 140 + scrollX * 1.15) % 1680 + 1680) % 1680 - 200;
          return (
            <path
              key={`slab-${i}`}
              d={`M ${slabX} ${1288 + d * 18} L ${slabX - 75 - d * 30} 1468`}
              stroke={strokeCol}
              strokeWidth="4"
              opacity="0.58"
            />
          );
        })}
        {/* Asfalto oscuro en la parte inferior */}
        <path
          d={`M -40 ${1532 + d * 26} Q 540 ${1510 - d * 48} 1120 ${1540 + d * 22} L 1120 1940 L -40 1940 Z`}
          fill={sepiaMode ? "#231a11" : "#17171c"}
          stroke={strokeCol}
          strokeWidth="5"
        />
      </g>
    </svg>
  );
};

// ============================================================================
// 2. FnfStageOverlay — Escenario Nocturno Friday Night Funkin'
// ============================================================================
export interface FnfStageOverlayProps {
  /** Tarjeta de mod destacada en el micro-beat actual */
  activeBadge?: "none" | "sns" | "wi" | "both";
  /** Nivel de barra de vida (0..1, 0.5 = empatado, <0.4 = ventaja del ratón) */
  healthRatio?: number;
  /** Muestra fondo completo de escenario nocturno con focos y parlantes */
  showBackdrop?: boolean;
  frameOverride?: number;
}

export const FnfStageOverlay: React.FC<FnfStageOverlayProps> = ({
  activeBadge = "both",
  healthRatio = 0.36,
  showBackdrop = true,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  // Pulso del bajo (120 BPM = cada 15 frames)
  const beatProgress = (frame % 15) / 15;
  const speakerPulse = 1 + Math.exp(-beatProgress * 6) * 0.085;

  // 4 carriles de flechas centrados en Zona Segura (x: 240..840, receptores en y = 420 bajo las tarjetas de mods)
  const receptorY = 420;
  const lanes = [
    { dir: "left", x: 255, rot: -90, color: "#c084fc" },
    { dir: "down", x: 445, rot: 180, color: "#38bdf8" },
    { dir: "up", x: 635, rot: 0, color: "#4ade80" },
    { dir: "right", x: 825, rot: 90, color: "#f87171" },
  ];

  // Flechas subiendo continuamente de manera determinista
  const notes = [
    { lane: 0, offset: 0 },
    { lane: 2, offset: 14 },
    { lane: 1, offset: 28 },
    { lane: 3, offset: 42 },
    { lane: 0, offset: 56 },
    { lane: 3, offset: 68 },
    { lane: 2, offset: 82 },
    { lane: 1, offset: 96 },
  ];

  const renderArrowShape = (cx: number, cy: number, rot: number, fill: string, stroke: string, s = 1) => (
    <g transform={`translate(${cx}, ${cy}) rotate(${rot}) scale(${s})`}>
      <path
        d="M 0 -42 L 40 2 L 18 2 L 18 38 L -18 38 L -18 2 L -40 2 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M 0 -28 L 24 -2 L 10 -2 L 10 26 L -10 26 L -10 -2 L -24 -2 Z"
        fill="#ffffff"
        opacity="0.22"
      />
    </g>
  );

  const clampedHealth = Math.max(0.12, Math.min(0.88, healthRatio));
  const barX = 165;
  const barW = 750;
  const barY = 1138; // estrictamente arriba de subtítulos (y=1235)
  const splitX = barX + barW * clampedHealth;

  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="fnfNightBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#09090d" />
          <stop offset="55%" stopColor="#16161f" />
          <stop offset="100%" stopColor="#0a0a0f" />
        </linearGradient>
        <linearGradient id="fnfSpotL" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#e4e4ec" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#e4e4ec" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="fnfSpotR" x1="1" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#d4d4e0" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#d4d4e0" stopOpacity="0" />
        </linearGradient>
      </defs>

      {showBackdrop && (
        <g>
          {/* Fondo nocturno monocromático de escenario */}
          <rect x="0" y="0" width="1080" height="1920" fill="url(#fnfNightBg)" />
          {/* Edificios silueteados en segundo plano nocturno */}
          <path
            d="M 0 1280 L 0 740 L 140 740 L 140 820 L 290 820 L 290 660 L 450 660 L 450 780 L 640 780 L 640 620 L 820 620 L 820 750 L 960 750 L 960 690 L 1080 690 L 1080 1280 Z"
            fill="#121218"
            stroke="#060608"
            strokeWidth="4"
          />
          {/* Haces de focos de escenario */}
          <path d="M 140 0 L 480 1420 L -60 1420 Z" fill="url(#fnfSpotL)" />
          <path d="M 940 0 L 1140 1420 L 600 1420 Z" fill="url(#fnfSpotR)" />

          {/* Piso del callejón/escenario con perspectiva */}
          <path d="M 0 1250 L 1080 1250 L 1080 1920 L 0 1920 Z" fill="#18181f" stroke="#08080b" strokeWidth="6" />
          <path d="M 0 1320 L 1080 1320" stroke="#2c2c36" strokeWidth="3" opacity="0.5" />
          <path d="M 0 1420 L 1080 1420" stroke="#2c2c36" strokeWidth="3" opacity="0.4" />

          {/* Torres de bocinas/amplificadores oscuros pulsando al beat */}
          {[
            { cx: 170, cy: 1090 },
            { cx: 910, cy: 1090 },
          ].map((sp, idx) => (
            <g
              key={`spk-${idx}`}
              transform={`translate(${sp.cx}, ${sp.cy}) scale(${speakerPulse}) translate(${-sp.cx}, ${-sp.cy})`}
            >
              <rect
                x={sp.cx - 110}
                y={sp.cy - 210}
                width="220"
                height="370"
                rx="12"
                fill="#1f1f26"
                stroke="#070709"
                strokeWidth="6"
              />
              <rect
                x={sp.cx - 94}
                y={sp.cy - 194}
                width="188"
                height="338"
                rx="8"
                fill="#14141a"
                stroke="#353542"
                strokeWidth="3"
              />
              {/* Woofer superior */}
              <circle cx={sp.cx} cy={sp.cy - 102} r="66" fill="#0c0c10" stroke="#4b4b5a" strokeWidth="5" />
              <circle cx={sp.cx} cy={sp.cy - 102} r="44" fill="#1e1e26" stroke="#070709" strokeWidth="4" />
              <circle cx={sp.cx} cy={sp.cy - 102} r="18" fill="#3a3a46" />
              {/* Woofer inferior */}
              <circle cx={sp.cx} cy={sp.cy + 58} r="74" fill="#0c0c10" stroke="#4b4b5a" strokeWidth="5" />
              <circle cx={sp.cx} cy={sp.cy + 58} r="50" fill="#1e1e26" stroke="#070709" strokeWidth="4" />
              <circle cx={sp.cx} cy={sp.cy + 58} r="20" fill="#3a3a46" />
            </g>
          ))}
        </g>
      )}

      {/* === 4 RECEPTORES DE FLECHAS ARRIBA (dentro de Zona Segura y=370) === */}
      <g>
        {lanes.map((lane, i) => {
          const hitGlow = ((frame + i * 7) % 18) < 4;
          return (
            <g key={`rec-${lane.dir}`}>
              {renderArrowShape(
                lane.x,
                receptorY,
                lane.rot,
                hitGlow ? lane.color : "#23232c",
                hitGlow ? "#f4f4f6" : "#6c6c7a",
                hitGlow ? 1.08 : 1
              )}
            </g>
          );
        })}

        {/* Notas subiendo hacia los receptores */}
        {notes.map((n, idx) => {
          const cycleFrames = 64;
          const progress = ((frame + n.offset) % cycleFrames) / cycleFrames;
          const ny = interpolate(progress, [0, 1], [1050, receptorY]);
          const alpha = interpolate(progress, [0, 0.12, 0.92, 1], [0, 0.96, 0.96, 0]);
          const lane = lanes[n.lane];
          return (
            <g key={`note-${idx}`} opacity={alpha}>
              {/* Estela hold sutil */}
              <rect
                x={lane.x - 10}
                y={ny + 20}
                width="20"
                height="48"
                rx="6"
                fill={lane.color}
                opacity="0.34"
              />
              {renderArrowShape(lane.x, ny, lane.rot, lane.color, "#09090d", 0.95)}
            </g>
          );
        })}
      </g>

      {/* === TARJETAS LIMPIAS DE MODS (Zona segura superior y=296..354, sin tapar carriles de flechas) === */}
      {activeBadge !== "none" && (
        <g>
          {(activeBadge === "sns" || activeBadge === "both") && (
            <g transform={activeBadge === "both" ? "translate(115, 296)" : "translate(250, 296)"}>
              <rect
                x="0"
                y="0"
                width={activeBadge === "both" ? 405 : 580}
                height="58"
                rx="10"
                fill="rgba(12,12,16,0.88)"
                stroke="#d4d4dc"
                strokeWidth="2.8"
              />
              <text
                x={activeBadge === "both" ? 202 : 290}
                y="37"
                textAnchor="middle"
                fill="#f2f2ec"
                fontSize={activeBadge === "both" ? 23 : 28}
                fontWeight="900"
                letterSpacing="2"
                fontFamily="Impact, Arial Black, sans-serif"
              >
                SUNDAY NIGHT SUICIDE
              </text>
            </g>
          )}
          {(activeBadge === "wi" || activeBadge === "both") && (
            <g transform={activeBadge === "both" ? "translate(545, 296)" : "translate(220, 296)"}>
              <rect
                x="0"
                y="0"
                width={activeBadge === "both" ? 425 : 640}
                height="58"
                rx="10"
                fill="rgba(18,10,14,0.9)"
                stroke="#dc2626"
                strokeWidth="2.8"
              />
              <text
                x={activeBadge === "both" ? 212 : 320}
                y="37"
                textAnchor="middle"
                fill="#f8e6e6"
                fontSize={activeBadge === "both" ? 22 : 27}
                fontWeight="900"
                letterSpacing="1.8"
                fontFamily="Impact, Arial Black, sans-serif"
              >
                WEDNESDAY&apos;S INFIDELITY
              </text>
            </g>
          )}
        </g>
      )}

      {/* === BARRA DE VIDA MONOCROMÁTICA FNF (y=1138, sobre subtítulos) === */}
      <g>
        <rect x={barX - 5} y={barY - 5} width={barW + 10} height="34" rx="8" fill="#070709" />
        {/* Lado izquierdo (Ratón monocromático) */}
        <rect x={barX} y={barY} width={splitX - barX} height="24" rx="4" fill="#d8d8d2" />
        {/* Lado derecho (Jugador) */}
        <rect x={splitX} y={barY} width={barX + barW - splitX} height="24" rx="4" fill="#3a3a44" />

        {/* Ícono del Ratón en el punto de división */}
        <g transform={`translate(${splitX - 24}, ${barY + 12}) scale(${0.92 + Math.exp(-beatProgress * 6) * 0.1})`}>
          <circle cx="-18" cy="-22" r="14" fill="#0c0c0f" stroke="#f0f0ea" strokeWidth="3" />
          <circle cx="18" cy="-22" r="14" fill="#0c0c0f" stroke="#f0f0ea" strokeWidth="3" />
          <circle cx="0" cy="0" r="24" fill="#e8e8e0" stroke="#09090d" strokeWidth="4" />
          <ellipse cx="-8" cy="-4" rx="4" ry="7" fill="#09090d" />
          <ellipse cx="8" cy="-4" rx="4" ry="7" fill="#09090d" />
          <path d="M -12 10 Q 0 18 12 10" stroke="#09090d" strokeWidth="3" fill="none" />
        </g>
        {/* Ícono del rival/micrófono */}
        <g transform={`translate(${splitX + 34}, ${barY + 12}) scale(${0.9 + Math.exp(-beatProgress * 6) * 0.08})`}>
          <circle cx="0" cy="0" r="22" fill="#272730" stroke="#d4d4dc" strokeWidth="3.5" />
          <path d="M -12 -6 L 14 -6 L 10 4 L -12 4 Z" fill="#9ca3af" />
          <circle cx="-6" cy="4" r="3" fill="#f4f4f6" />
          <circle cx="6" cy="4" r="3" fill="#f4f4f6" />
        </g>
      </g>
    </svg>
  );
};

// ============================================================================
// 3. BrokenMusicBoxCard — Pantalla Final de Créditos + Caja Musical + Ruso
// ============================================================================
export interface BrokenMusicBoxCardProps {
  /** Progreso de aparición (0..1) */
  revealProgress?: number;
  frameOverride?: number;
}

export const BrokenMusicBoxCard: React.FC<BrokenMusicBoxCardProps> = ({
  revealProgress = 1,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const rotGear = (frame * 1.4) % 360;
  const noteFloat = Math.sin(frame * 0.09) * 8;

  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <radialGradient id="irisCardGlow" cx="50%" cy="44%" r="48%">
          <stop offset="0%" stopColor="#26262c" />
          <stop offset="68%" stopColor="#121216" />
          <stop offset="100%" stopColor="#040406" />
        </radialGradient>
      </defs>

      {/* Fondo celuloide negro + marco circular vintage *iris* */}
      <rect x="0" y="0" width="1080" height="1920" fill="#050507" />
      <circle cx="540" cy="760" r="440" fill="url(#irisCardGlow)" stroke="#52525c" strokeWidth="4" opacity={revealProgress} />
      <circle cx="540" cy="760" r="416" fill="none" stroke="#8a8a94" strokeWidth="2" strokeDasharray="10 8" opacity={0.45 * revealProgress} />

      {/* Medallón superior con rostro melancólico silueteado */}
      <g transform="translate(540, 490)" opacity={revealProgress}>
        <circle cx="0" cy="0" r="118" fill="#0b0b0e" stroke="#a1a1aa" strokeWidth="4" />
        <circle cx="-54" cy="-64" r="36" fill="#18181d" stroke="#71717a" strokeWidth="3" />
        <circle cx="54" cy="-64" r="36" fill="#18181d" stroke="#71717a" strokeWidth="3" />
        <circle cx="0" cy="4" r="64" fill="#18181d" stroke="#71717a" strokeWidth="3" />
        {/* Máscara pálida silueteada triste */}
        <path
          d="M -38 -6 C -38 -32, -12 -38, 0 -18 C 12 -38, 38 -32, 38 -6 C 50 4, 48 34, 30 46 C 14 56, -14 56, -30 46 C -48 34, -50 4, -38 -6 Z"
          fill="#d6d6cf"
          opacity="0.88"
        />
        <ellipse cx="-16" cy="-2" rx="7" ry="12" fill="#0b0b0e" />
        <ellipse cx="16" cy="-2" rx="7" ry="12" fill="#0b0b0e" />
        <path d="M -26 -10 L -6 -2 M 26 -10 L 6 -2" stroke="#d6d6cf" strokeWidth="5" />
        <ellipse cx="0" cy="14" rx="11" ry="7" fill="#0b0b0e" />
        <path d="M -18 34 Q 0 24 18 34" stroke="#0b0b0e" strokeWidth="3.8" fill="none" strokeLinecap="round" />
      </g>

      {/* Caja musical vintage abierta con cilindro y engranajes rotando */}
      <g transform="translate(540, 742)" opacity={revealProgress}>
        {/* Tapa abierta inclinada */}
        <path d="M -126 -46 L -102 -106 L 102 -106 L 126 -46 Z" fill="#23232a" stroke="#a1a1aa" strokeWidth="3.5" />
        <path d="M -108 -54 L -90 -94 L 90 -94 L 108 -54 Z" fill="#141418" stroke="#52525c" strokeWidth="2" />
        {/* Base de madera oscura tallada */}
        <path d="M -134 -46 L 134 -46 L 124 46 L -124 46 Z" fill="#1d1d24" stroke="#a1a1aa" strokeWidth="3.8" />
        <path d="M -118 -34 L 118 -34 L 112 30 L -112 30 Z" fill="#0e0e12" stroke="#52525c" strokeWidth="2.4" />
        {/* Cilindro de púas de la caja musical */}
        <rect x="-78" y="-18" width="112" height="32" rx="6" fill="#a8a29e" stroke="#09090b" strokeWidth="3" />
        {[-62, -44, -26, -8, 10, 24].map((px, i) => (
          <g key={`pin-${i}`}>
            <circle cx={px} cy={-8 + ((i + Math.floor(frame / 6)) % 3) * 8} r="2.5" fill="#18181b" />
            <line x1={px} y1="16" x2={px} y2="28" stroke="#d4d4d8" strokeWidth="2.4" />
          </g>
        ))}
        {/* Engranaje girando lento/trabado */}
        <g transform={`translate(70, -2) rotate(${rotGear})`}>
          <circle cx="0" cy="0" r="24" fill="#78716c" stroke="#09090b" strokeWidth="3" />
          <circle cx="0" cy="0" r="9" fill="#18181b" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <rect
              key={`t-${deg}`}
              x="-4"
              y="-30"
              width="8"
              height="10"
              fill="#a8a29e"
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
        {/* Llave de cuerda lateral */}
        <path d="M 134 -4 L 166 -4 M 166 -20 L 166 12" stroke="#a1a1aa" strokeWidth="5" strokeLinecap="round" />
        {/* Notas musicales rotas flotando */}
        <g transform={`translate(-156, ${-72 + noteFloat})`} fill="#d4d4dc" opacity="0.7">
          <ellipse cx="0" cy="0" rx="9" ry="7" />
          <path d="M 8 0 L 8 -34 L 24 -28" stroke="#d4d4dc" strokeWidth="3.5" fill="none" />
        </g>
        <g transform={`translate(154, ${-86 - noteFloat})`} fill="#d4d4dc" opacity="0.65">
          <ellipse cx="0" cy="0" rx="8" ry="6" />
          <path d="M 7 0 L 7 -30 L 22 -22" stroke="#d4d4dc" strokeWidth="3.2" fill="none" />
        </g>
      </g>

      {/* Placa con texto en cirílico + traducción limpia (Zona Segura y=845..1075) */}
      <g opacity={revealProgress}>
        <rect
          x="108"
          y="844"
          width="864"
          height="218"
          rx="14"
          fill="rgba(8,8,11,0.92)"
          stroke="#71717a"
          strokeWidth="2.8"
        />
        <path d="M 134 866 L 164 866 M 916 866 L 946 866 M 134 1040 L 164 1040 M 916 1040 L 946 1040" stroke="#a1a1aa" strokeWidth="2.5" />

        <text
          x="540"
          y="916"
          textAnchor="middle"
          fill="#f4f4ee"
          fontSize="33"
          fontWeight="800"
          letterSpacing="2"
          fontFamily="Georgia, Times New Roman, serif"
        >
          ВИДЫ АДА ВОЗВРАЩАЮТ ЗРИТЕЛЕЙ
        </text>

        <line x1="250" y1="944" x2="830" y2="944" stroke="#991b1b" strokeWidth="2.4" opacity="0.85" />

        <text
          x="540"
          y="990"
          textAnchor="middle"
          fill="#e2e2da"
          fontSize="24"
          fontWeight="700"
          letterSpacing="1.2"
          fontFamily="Arial, sans-serif"
        >
          &ldquo;LAS VISTAS DEL INFIERNO TRAEN
        </text>
        <text
          x="540"
          y="1024"
          textAnchor="middle"
          fill="#dc2626"
          fontSize="24"
          fontWeight="800"
          letterSpacing="1.4"
          fontFamily="Arial, sans-serif"
        >
          A SU AUDIENCIA DE REGRESO&rdquo;
        </text>
      </g>
    </svg>
  );
};
