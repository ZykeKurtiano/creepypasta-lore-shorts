import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * NesGodzillaProps v11 — Atrezzo Vectorial 2.5D Denso para las 8 Escenas.
 *
 * Provee componentes SVG reutilizables de alta densidad para garantizar
 * escenarios de 3 capas (Fondo + Plano Medio + Primer Plano) sin paredes vacías:
 *   - NesBattleHud       (HUD clásico de batalla NES o modo RUN)
 *   - NesFireLayers      (llamas dinámicas en 3 niveles + cenizas)
 *   - NesGroundFloor     (roca agrietada, suelo infernal Zenith o suelo cementerio)
 *   - NesPlanetBoard     (tablero galáctico hexagonal/cuadriculado PATHOS..ZENITH)
 *   - NesCemeteryLayer   (cementerio 8-bit con cruces, lápidas y mausoleo)
 *   - NesCartridgeProp   (cartucho NES individual: GODZILLA/ZELDA/BOMBERMAN/ACTION52)
 *   - CartridgeStack     (pila de cartuchos clásicos)
 *   - NesConsoleSetup    (consola NES clásica con LED rojo y cables)
 *   - CrtTelevision      (televisor CRT retro sobre mueble de madera)
 *   - ZachRoomBackdrop   (pared decorada con pósters, ventana, repisas, lámpara y laptop)
 */

const INK = "#07090e";
const PIXEL_FONT = 'Consolas, "Courier New", ui-monospace, monospace';

/* ============================================================================
 * 1. HUD AUTÉNTICO DE NES (NesBattleHud)
 * ========================================================================== */
export interface NesBattleHudProps {
  mode?: "battle" | "run";
  leftLabel?: string;
  rightLabel?: string;
  levelText?: string;
  /** Porcentaje de vida/energía 0..1 */
  leftPower?: number;
  leftLife?: number;
  rightPower?: number;
  rightLife?: number;
  /** Coordenada Y dentro del SVG (respetar zona segura >= 288 cuando esté a pantalla completa) */
  y?: number;
  x?: number;
  width?: number;
  frameOverride?: number;
}

export const NesBattleHud: React.FC<NesBattleHudProps> = ({
  mode = "battle",
  leftLabel = "GODZILLA",
  rightLabel = "GEZORA",
  levelText = "LEVEL 07",
  leftPower = 0.85,
  leftLife = 0.9,
  rightPower = 0.9,
  rightLife = 0.95,
  x = 80,
  y = 300,
  width = 820,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const runPulse = 0.92 + Math.sin(frame * 0.25) * 0.08;

  if (mode === "run") {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <rect x={0} y={0} width={width} height={152} fill="#030305" stroke="#18181b" strokeWidth="3" />
        <text
          x={width / 2}
          y={104}
          textAnchor="middle"
          fill="#ffffff"
          fontFamily={PIXEL_FONT}
          fontWeight="900"
          fontSize="94"
          letterSpacing="26"
          opacity={runPulse}
        >
          RUN
        </text>
        <line x1={0} y1={152} x2={width} y2={152} stroke="#7f1d1d" strokeWidth="6" />
      </g>
    );
  }

  const renderBlocks = (bx: number, by: number, ratio: number, color: string) => {
    const total = 10;
    const filled = Math.round(Math.max(0, Math.min(1, ratio)) * total);
    return (
      <g>
        {Array.from({ length: total }).map((_, i) => (
          <rect
            key={`blk-${i}`}
            x={bx + i * 16}
            y={by}
            width={12}
            height={14}
            fill={i < filled ? color : "#1f2937"}
            stroke="#020305"
            strokeWidth="1.5"
          />
        ))}
      </g>
    );
  };

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={0} y={0} width={width} height={152} fill="#040508" stroke="#1e293b" strokeWidth="3" />

      {/* Lado izquierdo: GODZILLA */}
      <text x={24} y={36} fill="#5ff2f2" fontFamily={PIXEL_FONT} fontWeight="900" fontSize="24" letterSpacing="2">
        {leftLabel}
      </text>
      <text x={24} y={70} fill="#e2e8f0" fontFamily={PIXEL_FONT} fontWeight="800" fontSize="17">
        POWER
      </text>
      {renderBlocks(96, 56, leftPower, "#38bdf8")}
      <text x={24} y={104} fill="#e2e8f0" fontFamily={PIXEL_FONT} fontWeight="800" fontSize="17">
        LIFE
      </text>
      {renderBlocks(96, 90, leftLife, "#ef4444")}

      {/* Centro: LEVEL subrayado en naranja */}
      <text
        x={width / 2}
        y={52}
        textAnchor="middle"
        fill="#f8fafc"
        fontFamily={PIXEL_FONT}
        fontWeight="900"
        fontSize="24"
        letterSpacing="2"
      >
        {levelText}
      </text>
      <rect x={width / 2 - 64} y={62} width={128} height={6} fill="#f97316" />

      {/* Lado derecho: ENEMIGO (GEZORA / RED) */}
      <text
        x={width - 24}
        y={36}
        textAnchor="end"
        fill={rightLabel.includes("RED") ? "#ef4444" : "#cbd5e1"}
        fontFamily={PIXEL_FONT}
        fontWeight="900"
        fontSize="24"
        letterSpacing="2"
      >
        {rightLabel}
      </text>
      <text x={width - 262} y={70} fill="#e2e8f0" fontFamily={PIXEL_FONT} fontWeight="800" fontSize="17">
        POWER
      </text>
      {renderBlocks(width - 186, 56, rightPower, "#38bdf8")}
      <text x={width - 262} y={104} fill="#e2e8f0" fontFamily={PIXEL_FONT} fontWeight="800" fontSize="17">
        LIFE
      </text>
      {renderBlocks(width - 186, 90, rightLife, "#ef4444")}

      {/* Línea divisoria verde oliva clásica de NES Godzilla */}
      <rect x={0} y={136} width={width} height={14} fill="#4d6b3c" />
      <line x1={0} y1={136} x2={width} y2={136} stroke="#84a955" strokeWidth="3" />
    </g>
  );
};

/* ============================================================================
 * 2. LLAMAS DINÁMICAS EN 3 CAPAS (NesFireLayers)
 * ========================================================================== */
export interface NesFireLayersProps {
  y?: number;
  width?: number;
  height?: number;
  intensity?: number;
  frameOverride?: number;
}

export const NesFireLayers: React.FC<NesFireLayersProps> = ({
  y = 1100,
  width = 1080,
  height = 360,
  intensity = 1,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;

  const buildFlamePath = (peaks: number, baseH: number, speed: number, seedOffset: number) => {
    const step = width / peaks;
    let d = `M 0 ${height} L 0 ${height - baseH * 0.4}`;
    for (let i = 0; i < peaks; i++) {
      const x1 = i * step + step * 0.5;
      const x2 = (i + 1) * step;
      const hPeak =
        baseH *
        intensity *
        (0.75 + 0.35 * Math.sin(frame * speed + i * 1.7 + seedOffset));
      const hValley =
        baseH *
        intensity *
        (0.32 + 0.14 * Math.cos(frame * speed * 0.8 + i * 2.1 + seedOffset));
      d += ` L ${x1.toFixed(1)} ${(height - hPeak).toFixed(1)} L ${x2.toFixed(1)} ${(height - hValley).toFixed(1)}`;
    }
    d += ` L ${width} ${height} Z`;
    return d;
  };

  return (
    <g transform={`translate(0, ${y - height})`}>
      {/* Capa 1: Carmesí alto trasero */}
      <path d={buildFlamePath(11, height * 0.92, 0.24, 0)} fill="#991b1b" opacity="0.92" />
      {/* Capa 2: Naranja vivo intermedio */}
      <path d={buildFlamePath(14, height * 0.68, 0.34, 2.3)} fill="#ea580c" opacity="0.94" />
      {/* Capa 3: Amarillo incandescente frontal */}
      <path d={buildFlamePath(18, height * 0.42, 0.46, 4.7)} fill="#facc15" opacity="0.95" />
      {/* Cenizas/chispas ascendentes deterministas */}
      {Array.from({ length: 16 }).map((_, i) => {
        const px = ((i * 73 + frame * (2.2 + (i % 3))) % (width + 40)) - 20;
        const py = height - ((frame * (4 + (i % 4)) + i * 57) % (height + 160));
        return (
          <rect
            key={`emb-${i}`}
            x={px}
            y={py}
            width={6 + (i % 3) * 2}
            height={6 + (i % 2) * 2}
            fill={i % 2 === 0 ? "#fde047" : "#fb923c"}
            opacity={0.75}
          />
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 3. SUELO NES (NesGroundFloor)
 * ========================================================================== */
export interface NesGroundFloorProps {
  variant?: "rock_cracked" | "hell_crimson" | "cemetery_path";
  y?: number;
  width?: number;
  height?: number;
  scrollX?: number;
}

export const NesGroundFloor: React.FC<NesGroundFloorProps> = ({
  variant = "rock_cracked",
  y = 1120,
  width = 1080,
  height = 800,
  scrollX = 0,
}) => {
  const palette =
    variant === "hell_crimson"
      ? { base: "#3b070c", top: "#7f1d1d", crack: "#140204", hi: "#dc2626" }
      : variant === "cemetery_path"
        ? { base: "#181d28", top: "#334155", crack: "#090c12", hi: "#64748b" }
        : { base: "#2d323b", top: "#525a69", crack: "#11141a", hi: "#94a3b8" };

  const tileW = 90;
  const offset = ((scrollX % tileW) + tileW) % tileW;

  return (
    <g transform={`translate(0, ${y})`}>
      <rect x={0} y={0} width={width} height={height} fill={palette.base} />
      {/* Franja superior iluminada */}
      <rect x={0} y={0} width={width} height={24} fill={palette.top} stroke={INK} strokeWidth="3" />
      <line x1={0} y1={4} x2={width} y2={4} stroke={palette.hi} strokeWidth="3" opacity="0.65" />

      {/* Bloques / grietas 8-bit deterministas */}
      {Array.from({ length: Math.ceil(width / tileW) + 2 }).map((_, i) => {
        const tx = i * tileW - offset;
        return (
          <g key={`tile-${i}`}>
            <line x1={tx} y1={24} x2={tx} y2={height} stroke={palette.crack} strokeWidth="3" opacity="0.55" />
            <path
              d={`M ${tx + 12} 44 L ${tx + 44} 58 L ${tx + 34} 96 L ${tx + 68} 118`}
              stroke={palette.crack}
              strokeWidth="3.5"
              fill="none"
            />
            <rect x={tx + 16} y={140} width={54} height={26} rx="3" fill={palette.top} opacity="0.35" />
            <rect x={tx + 38} y={210} width={44} height={22} rx="3" fill={palette.crack} opacity="0.45" />
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 4. TABLERO DE PLANETAS NES (NesPlanetBoard)
 * ========================================================================== */
export type WorldName = "PATHOS" | "TRANCE" | "DEMENTIA" | "ENTROPY" | "ZENITH";

export interface NesPlanetBoardProps {
  worldName?: WorldName;
  corrupted?: boolean;
  frameOverride?: number;
}

export const NesPlanetBoard: React.FC<NesPlanetBoardProps> = ({
  worldName = "PATHOS",
  corrupted = false,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const isZenith = worldName === "ZENITH" || corrupted;
  const pulse = 0.65 + Math.sin(frame * 0.16) * 0.35;

  const gridStroke = isZenith ? "#dc2626" : "#38bdf8";
  const bgTop = isZenith ? "#1a0306" : "#070b18";
  const bgBot = isZenith ? "#38070d" : "#111b36";

  const hexPoints = (cx: number, cy: number, r: number) => {
    return Array.from({ length: 6 })
      .map((_, k) => {
        const a = (Math.PI / 3) * k + Math.PI / 6;
        return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
      })
      .join(" ");
  };

  return (
    <g>
      <defs>
        <linearGradient id={`board-bg-${worldName}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bgTop} />
          <stop offset="100%" stopColor={bgBot} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={1920} fill={`url(#board-bg-${worldName})`} />

      {/* Estrellas y nebulosa de fondo */}
      {Array.from({ length: 45 }).map((_, i) => (
        <rect
          key={`st-${i}`}
          x={(i * 197 + 41) % 1040}
          y={(i * 113 + 70) % 1100}
          width={i % 3 === 0 ? 5 : 3}
          height={i % 3 === 0 ? 5 : 3}
          fill={isZenith ? "#fca5a5" : "#e0f2fe"}
          opacity={0.35 + ((i * 17) % 60) / 100}
        />
      ))}

      {/* Montañas pixeladas rotas en horizonte */}
      <path
        d="M 0 640 L 130 510 L 250 595 L 410 470 L 580 580 L 740 485 L 910 590 L 1080 500 L 1080 760 L 0 760 Z"
        fill={isZenith ? "#450a0a" : "#0f172a"}
        stroke={gridStroke}
        strokeWidth="3"
        opacity="0.7"
      />

      {/* Rejilla hexagonal de tablero planetario NES */}
      <g opacity="0.85">
        {Array.from({ length: 5 }).map((_, row) =>
          Array.from({ length: 7 }).map((__, col) => {
            const cx = 130 + col * 136 + (row % 2) * 68;
            const cy = 620 + row * 124;
            const isActiveNode = (row === 2 && col === 3) || (row === 1 && col === 2) || (row === 3 && col === 4);
            return (
              <g key={`hex-${row}-${col}`}>
                <polygon
                  points={hexPoints(cx, cy, 62)}
                  fill={isActiveNode ? (isZenith ? "rgba(220,38,38,0.34)" : "rgba(56,189,248,0.22)") : "rgba(5,8,16,0.55)"}
                  stroke={gridStroke}
                  strokeWidth={isActiveNode ? "4" : "2.2"}
                  opacity={isActiveNode ? pulse : 0.6}
                />
                {isActiveNode && (
                  <circle cx={cx} cy={cy} r={14} fill={isZenith ? "#ef4444" : "#fde047"} opacity={pulse} />
                )}
              </g>
            );
          })
        )}
      </g>

      {/* Banner superior del mundo en zona segura */}
      <g transform="translate(180, 316)">
        <rect x={0} y={0} width={720} height={74} rx={8} fill="#05070c" stroke={gridStroke} strokeWidth="4" />
        <text
          x={360}
          y={49}
          textAnchor="middle"
          fill={isZenith ? "#f87171" : "#fde047"}
          fontFamily={PIXEL_FONT}
          fontWeight="900"
          fontSize="38"
          letterSpacing="8"
        >
          WORLD: {worldName}
        </text>
      </g>
    </g>
  );
};

/* ============================================================================
 * 5. CEMENTERIO 8-BIT (NesCemeteryLayer)
 * ========================================================================== */
export interface NesCemeteryLayerProps {
  peaceful?: boolean;
  y?: number;
}

export const NesCemeteryLayer: React.FC<NesCemeteryLayerProps> = ({
  peaceful = false,
  y = 0,
}) => {
  const skyTop = peaceful ? "#0c1b33" : "#070912";
  const skyBot = peaceful ? "#1e3a5f" : "#181e2c";
  const stone = peaceful ? "#64748b" : "#475569";
  const stoneDark = "#1e293b";

  return (
    <g transform={`translate(0, ${y})`}>
      <defs>
        <linearGradient id={`cem-sky-${peaceful ? "p" : "d"}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={1920} fill={`url(#cem-sky-${peaceful ? "p" : "d"})`} />

      {/* Luna enorme + halo */}
      <circle cx={540} cy={470} r={175} fill={peaceful ? "rgba(186,230,253,0.16)" : "rgba(148,163,184,0.14)"} />
      <circle cx={540} cy={470} r={118} fill={peaceful ? "#e0f2fe" : "#cbd5e1"} stroke={INK} strokeWidth="4" />
      <circle cx={505} cy={445} r={22} fill="#94a3b8" opacity="0.35" />
      <circle cx={578} cy={500} r={30} fill="#94a3b8" opacity="0.28" />

      {/* Mausoleo de piedra al fondo centro-izquierda */}
      <g transform="translate(88, 760)">
        <polygon points="0,70 130,0 260,70" fill={stone} stroke={INK} strokeWidth="4" />
        <rect x={16} y={70} width={228} height={240} fill={stoneDark} stroke={INK} strokeWidth="4" />
        <rect x={86} y={145} width={88} height={165} rx="44" fill="#05070c" stroke={stone} strokeWidth="4" />
        <rect x={36} y={96} width={24} height={200} fill={stone} stroke={INK} strokeWidth="3" />
        <rect x={200} y={96} width={24} height={200} fill={stone} stroke={INK} strokeWidth="3" />
      </g>

      {/* Reja de hierro forjado */}
      <g stroke="#090c14" strokeWidth="6">
        <line x1={0} y1={980} x2={1080} y2={980} />
        <line x1={0} y1={1048} x2={1080} y2={1048} />
        {Array.from({ length: 24 }).map((_, i) => (
          <line key={`bar-${i}`} x1={i * 46 + 10} y1={940} x2={i * 46 + 10} y2={1080} />
        ))}
      </g>

      {/* Cruces grises y lápidas 8-bit distribuidas en plano medio */}
      {[
        { x: 140, y: 985, type: "cross", s: 1.0 },
        { x: 295, y: 1005, type: "stone", s: 1.1 },
        { x: 430, y: 995, type: "cross", s: 0.85 },
        { x: 675, y: 990, type: "stone", s: 1.15 },
        { x: 810, y: 978, type: "cross", s: 1.1 },
        { x: 935, y: 1005, type: "stone", s: 0.95 },
      ].map((item, idx) => (
        <g key={`grv-${idx}`} transform={`translate(${item.x}, ${item.y}) scale(${item.s})`}>
          {item.type === "cross" ? (
            <g>
              <rect x={-12} y={-90} width={24} height={140} fill={stone} stroke={INK} strokeWidth="3.8" />
              <rect x={-42} y={-58} width={84} height={22} fill={stone} stroke={INK} strokeWidth="3.8" />
              <rect x={-26} y={40} width={52} height={16} fill={stoneDark} stroke={INK} strokeWidth="3" />
            </g>
          ) : (
            <g>
              <path d="M -36 52 L -36 -46 Q 0 -78 36 -46 L 36 52 Z" fill={stone} stroke={INK} strokeWidth="3.8" />
              <line x1={-18} y1={-18} x2={18} y2={-18} stroke={stoneDark} strokeWidth="4" />
              <line x1={-14} y1={2} x2={14} y2={2} stroke={stoneDark} strokeWidth="4" />
            </g>
          )}
        </g>
      ))}

      {/* Suelo del cementerio */}
      <NesGroundFloor variant="cemetery_path" y={1080} />
    </g>
  );
};

/* ============================================================================
 * 6. CARTUCHOS NES (NesCartridgeProp + CartridgeStack)
 * ========================================================================== */
export type CartGame = "GODZILLA" | "ZELDA" | "BOMBERMAN" | "ACTION52";

export const NesCartridgeProp: React.FC<{
  game?: CartGame;
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
}> = ({ game = "GODZILLA", x = 0, y = 0, scale = 1, rotate = 0 }) => {
  const isGold = game === "ZELDA";
  const bodyColor = isGold ? "#eab308" : game === "ACTION52" ? "#3b82f6" : "#9ca3af";
  const ridgeColor = isGold ? "#a16207" : game === "ACTION52" ? "#1d4ed8" : "#6b7280";
  const labelBg =
    game === "GODZILLA"
      ? "#0f172a"
      : game === "ZELDA"
        ? "#78350f"
        : game === "BOMBERMAN"
          ? "#1e3a8a"
          : "#7f1d1d";

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <rect x={0} y={0} width={110} height={128} rx={6} fill={bodyColor} stroke={INK} strokeWidth="4" />
      <rect x={12} y={4} width={22} height={120} fill={ridgeColor} stroke={INK} strokeWidth="2.5" />
      {/* Líneas de agarre */}
      {[18, 30, 42, 54, 66].map((gy) => (
        <line key={gy} x1={14} y1={gy} x2={32} y2={gy} stroke={INK} strokeWidth="2.5" />
      ))}
      {/* Etiqueta ilustrada */}
      <rect x={42} y={14} width={58} height={84} rx={3} fill={labelBg} stroke={INK} strokeWidth="2.8" />
      <rect x={47} y={20} width={48} height={22} fill={game === "GODZILLA" ? "#dc2626" : "#facc15"} />
      <text
        x={71}
        y={35}
        textAnchor="middle"
        fill={game === "GODZILLA" ? "#fef08a" : "#09090b"}
        fontFamily={PIXEL_FONT}
        fontWeight="900"
        fontSize="10"
      >
        {game.slice(0, 8)}
      </text>
      {game === "GODZILLA" && (
        <g>
          <path d="M 56 88 L 62 56 L 78 52 L 88 64 L 84 88 Z" fill="#1ca3b8" />
          <circle cx={78} cy={60} r={2.5} fill="#fde047" />
        </g>
      )}
      {/* Muescas inferiores */}
      <rect x={8} y={108} width={14} height={18} fill="#1f2937" />
      <rect x={88} y={108} width={14} height={18} fill="#1f2937" />
    </g>
  );
};

export const CartridgeStack: React.FC<{ x?: number; y?: number; scale?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {[
      { label: "ACTION 52", col: "#2563eb", y: 0 },
      { label: "BOMBERMAN", col: "#9ca3af", y: 24 },
      { label: "ZELDA", col: "#eab308", y: 48 },
      { label: "GODZILLA 88", col: "#b91c1c", y: 72 },
    ].map((c, i) => (
      <g key={c.label} transform={`translate(${(i % 2) * 8}, ${c.y})`}>
        <rect x={0} y={0} width={148} height={24} rx={3} fill={c.col} stroke={INK} strokeWidth="3.2" />
        <rect x={24} y={5} width={100} height={14} fill="#0f172a" />
        <text x={74} y={16} textAnchor="middle" fill="#f8fafc" fontFamily={PIXEL_FONT} fontWeight="800" fontSize="10">
          {c.label}
        </text>
      </g>
    ))}
  </g>
);

/* ============================================================================
 * 7. CONSOLA NES CLÁSICA (NesConsoleSetup)
 * ========================================================================== */
export const NesConsoleSetup: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  powerOn?: boolean;
  doorOpen?: boolean;
  frameOverride?: number;
}> = ({ x = 0, y = 0, scale = 1, powerOn = true, doorOpen = false, frameOverride }) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const ledGlow = powerOn ? 0.8 + Math.sin(frame * 0.25) * 0.2 : 0.12;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Sombra sobre mueble */}
      <ellipse cx={165} cy={128} rx={168} ry={16} fill="rgba(2,4,8,0.65)" />
      {/* Cuerpo gris superior */}
      <rect x={10} y={24} width={310} height={68} rx={6} fill="#d4d4d8" stroke={INK} strokeWidth="4" />
      {/* Base gris oscura inferior */}
      <path d="M 22 92 L 308 92 L 296 124 L 34 124 Z" fill="#52525b" stroke={INK} strokeWidth="4" />
      {/* Franja negra icónica de la NES */}
      <rect x={218} y={24} width={52} height={98} fill="#18181b" stroke={INK} strokeWidth="3" />
      {/* Tapa de cartucho */}
      <rect
        x={28}
        y={doorOpen ? 10 : 34}
        width={176}
        height={doorOpen ? 28 : 44}
        rx={3}
        fill="#e4e4e7"
        stroke={INK}
        strokeWidth="3.2"
      />
      {doorOpen && (
        <rect x={32} y={40} width={168} height={36} fill="#09090b" stroke={INK} strokeWidth="2.5" />
      )}
      <text x={42} y={62} fill="#dc2626" fontFamily={PIXEL_FONT} fontWeight="900" fontSize="14" letterSpacing="1">
        NINTENDO NES
      </text>
      {/* Botones POWER / RESET + LED rojo */}
      <rect x={38} y={96} width={36} height={18} rx={2} fill="#a1a1aa" stroke={INK} strokeWidth="2.4" />
      <rect x={82} y={96} width={36} height={18} rx={2} fill="#a1a1aa" stroke={INK} strokeWidth="2.4" />
      <rect x={20} y={100} width={10} height={10} fill="#ef4444" opacity={ledGlow} />
      {powerOn && <circle cx={25} cy={105} r={14} fill="rgba(239,68,68,0.35)" opacity={ledGlow} />}
      {/* Puertos de control y cables colgando */}
      <rect x={228} y={95} width={16} height={22} rx={2} fill="#09090b" stroke="#3f3f46" strokeWidth="2" />
      <rect x={250} y={95} width={16} height={22} rx={2} fill="#09090b" stroke="#3f3f46" strokeWidth="2" />
      <path d="M 236 116 C 236 175, 165 188, 120 215" stroke="#111827" strokeWidth="5.5" fill="none" strokeLinecap="round" />
      <path d="M 258 116 C 266 168, 326 172, 365 205" stroke="#18181b" strokeWidth="5" fill="none" strokeLinecap="round" />
    </g>
  );
};

/* ============================================================================
 * 8. TELEVISOR CRT RETRO (CrtTelevision)
 * ========================================================================== */
export const CrtTelevision: React.FC<{
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  screenGlow?: string;
  children?: React.ReactNode;
}> = ({ x = 140, y = 380, width = 800, height = 560, screenGlow = "#1e293b", children }) => {
  const padX = 48;
  const padY = 44;
  const screenW = width - padX * 2;
  const screenH = height - padY * 2 - 34;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Resplandor ambiental de la pantalla */}
      <rect x={-18} y={-18} width={width + 36} height={height + 36} rx={36} fill={screenGlow} opacity="0.18" />
      {/* Carcasa CRT pesada años 90 */}
      <rect x={0} y={0} width={width} height={height} rx={28} fill="#26282e" stroke={INK} strokeWidth="6" />
      <rect x={14} y={14} width={width - 28} height={height - 28} rx={20} fill="#181a20" stroke="#3f434e" strokeWidth="3" />
      {/* Marco interior del tubo */}
      <rect x={padX - 10} y={padY - 10} width={screenW + 20} height={screenH + 20} rx={22} fill="#090a0e" stroke="#334155" strokeWidth="3" />
      {/* Pantalla activa */}
      <rect x={padX} y={padY} width={screenW} height={screenH} rx={16} fill="#05070c" />
      {children}
      {/* Reflejo curvo sutil de cristal CRT */}
      <path
        d={`M ${padX + 24} ${padY + 18} Q ${padX + screenW * 0.45} ${padY + 10} ${padX + screenW * 0.65} ${padY + 34} Q ${padX + 120} ${padY + 42} ${padX + 24} ${padY + 84} Z`}
        fill="#ffffff"
        opacity="0.06"
      />
      {/* Rejilla de bocina y perillas inferiores */}
      <g transform={`translate(${padX}, ${height - 46})`}>
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={i * 10} y1={0} x2={i * 10} y2={20} stroke="#090a0e" strokeWidth="4" />
        ))}
        <circle cx={screenW - 22} cy={10} r={8} fill="#dc2626" stroke={INK} strokeWidth="2.5" />
        <circle cx={screenW - 56} cy={10} r={9} fill="#52525b" stroke={INK} strokeWidth="2.5" />
        <circle cx={screenW - 86} cy={10} r={9} fill="#52525b" stroke={INK} strokeWidth="2.5" />
      </g>
    </g>
  );
};

/* ============================================================================
 * 9. CUARTO DENSO DE ZACH (ZachRoomBackdrop — 3 Capas Garantizadas)
 * ========================================================================== */
export const ZachRoomBackdrop: React.FC<{
  timeOfDay?: "night" | "red_glow" | "dawn";
  showLaptop?: boolean;
  laptopText?: string;
}> = ({ timeOfDay = "night", showLaptop = true, laptopText = "FOR SALE: NES GODZILLA" }) => {
  const wallTop =
    timeOfDay === "dawn" ? "#1e293b" : timeOfDay === "red_glow" ? "#1a080c" : "#0d1320";
  const wallBot =
    timeOfDay === "dawn" ? "#334155" : timeOfDay === "red_glow" ? "#2e0b10" : "#151e30";
  const windowSky =
    timeOfDay === "dawn" ? "#64748b" : timeOfDay === "red_glow" ? "#1f0910" : "#070d1c";

  return (
    <g>
      <defs>
        <linearGradient id={`room-wall-${timeOfDay}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={wallTop} />
          <stop offset="100%" stopColor={wallBot} />
        </linearGradient>
      </defs>
      {/* Pared principal con papel tapiz rayado sutil */}
      <rect x={0} y={0} width={1080} height={1920} fill={`url(#room-wall-${timeOfDay})`} />
      {Array.from({ length: 14 }).map((_, i) => (
        <rect key={`wp-${i}`} x={i * 80} y={0} width={38} height={1220} fill="#ffffff" opacity="0.025" />
      ))}

      {/* Ventana nocturna/amanecer con persianas a la izquierda */}
      <g transform="translate(56, 300)">
        <rect x={0} y={0} width={250} height={340} fill={windowSky} stroke="#0f172a" strokeWidth="10" />
        {/* Luna o horizonte amanecer */}
        <circle cx={180} cy={82} r={34} fill={timeOfDay === "dawn" ? "#fde68a" : "#cbd5e1"} opacity="0.8" />
        {/* Persianas horizontales */}
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={`bl-${i}`} x={6} y={10 + i * 24} width={238} height={12} fill="#1e293b" stroke={INK} strokeWidth="1.5" opacity="0.82" />
        ))}
        <rect x={-12} y={336} width={274} height={22} rx={3} fill="#334155" stroke={INK} strokeWidth="3.5" />
      </g>

      {/* Póster de película Kaiju en la pared central-derecha */}
      <g transform="translate(360, 290)">
        <rect x={0} y={0} width={220} height={290} fill="#090d16" stroke="#334155" strokeWidth="5" />
        <rect x={12} y={12} width={196} height={266} fill="#162a3d" />
        <path d="M 30 278 L 62 140 L 128 118 L 164 166 L 154 278 Z" fill="#0d5c6b" />
        <circle cx={155} cy={78} r={36} fill="#dc2626" opacity="0.8" />
        <text x={110} y={48} textAnchor="middle" fill="#fde047" fontFamily={PIXEL_FONT} fontWeight="900" fontSize="22">
          KAIJU 1988
        </text>
      </g>

      {/* Repisa de madera con cartuchos y cajas VHS arriba a la derecha */}
      <g transform="translate(640, 355)">
        <rect x={0} y={96} width={340} height={18} rx={3} fill="#4a3121" stroke={INK} strokeWidth="3.5" />
        {/* Cajas VHS y libros */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={`bk-${i}`}
            x={16 + i * 32}
            y={22 + (i % 2) * 10}
            width={26}
            height={74 - (i % 2) * 10}
            fill={i % 3 === 0 ? "#7f1d1d" : i % 3 === 1 ? "#1e3a8a" : "#334155"}
            stroke={INK}
            strokeWidth="2.5"
          />
        ))}
        {/* Lámpara de escritorio / repisa */}
        <path d="M 252 96 L 268 42 L 306 42 L 318 68 L 258 68" fill="#475569" stroke={INK} strokeWidth="3" />
        <polygon points="246,68 328,68 370,220 208,220" fill={timeOfDay === "red_glow" ? "#ef4444" : "#fef08a"} opacity="0.11" />
      </g>

      {/* Zócalo y piso de madera */}
      <rect x={0} y={1180} width={1080} height={740} fill="#1a1311" />
      <rect x={0} y={1166} width={1080} height={24} fill="#36241a" stroke={INK} strokeWidth="3.5" />
      {[1240, 1320, 1410, 1520, 1650].map((py) => (
        <line key={py} x1={0} y1={py} x2={1080} y2={py} stroke="#0d0807" strokeWidth="3" />
      ))}

      {/* Escritorio / mueble de madera en plano medio */}
      <g transform="translate(40, 990)">
        <rect x={0} y={0} width={1000} height={36} rx={4} fill="#4b3222" stroke={INK} strokeWidth="4.5" />
        <rect x={28} y={36} width={34} height={220} fill="#352116" stroke={INK} strokeWidth="4" />
        <rect x={938} y={36} width={34} height={220} fill="#352116" stroke={INK} strokeWidth="4" />
      </g>

      {/* Laptop abierta opcional sobre el escritorio */}
      {showLaptop && (
        <g transform="translate(650, 868)">
          <rect x={0} y={0} width={220} height={118} rx={6} fill="#1e293b" stroke={INK} strokeWidth="4" />
          <rect x={12} y={12} width={196} height={92} fill="#0f172a" />
          <rect x={20} y={20} width={180} height={18} fill="#1e3a8a" />
          <text x={110} y={33} textAnchor="middle" fill="#e0f2fe" fontFamily={PIXEL_FONT} fontWeight="800" fontSize="11">
            {laptopText.slice(0, 22)}
          </text>
          <rect x={24} y={48} width={76} height={46} fill="#334155" />
          <rect x={110} y={48} width={86} height={10} fill="#94a3b8" />
          <rect x={110} y={66} width={68} height={10} fill="#64748b" />
          <rect x={110} y={84} width={54} height={10} fill="#dc2626" />
          {/* Base teclado */}
          <polygon points="-14,118 234,118 250,132 -30,132" fill="#334155" stroke={INK} strokeWidth="3.5" />
        </g>
      )}
    </g>
  );
};
