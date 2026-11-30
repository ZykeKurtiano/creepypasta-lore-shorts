import React from "react";
import { useCurrentFrame } from "remotion";
import { FONT_MONO } from "../SafeZone";

/**
 * GameBoyProps.tsx — Props Auténticos Pokémon 1996 / Pueblo Lavanda (Estándar v10).
 *
 * PROHIBIDO MODIFICAR POR OPENCODE: Propiedad exclusiva de Gemini.
 *
 * Incluye:
 *  - `GameBoyDMG`: Consola clásica Game Boy DMG-01 2.5D con pantalla de
 *    4 tonos reales de verde (#0f380f, #306230, #8bac0f, #9bbc0f).
 *  - `PokemonDialogBox`: Caja de diálogo retro con doble marco pixelado
 *    clásico y flecha parpadeante inferior.
 *  - `CartridgePair`: Cartuchos Rojo y Verde 1996 minimalistas.
 *  - `PokemonTowerBg`: Escenario 100% vectorial de Pueblo Lavanda con las
 *    casitas moradas, lápidas geométricas y la Torre Pokémon escalonada.
 */

const OUTLINE = "#0B0914";

export type GameBoyScreenMode = "lavender_town" | "tower" | "code_731" | "off";

export interface GameBoyDMGProps {
  poweredOn?: boolean;
  screenMode?: GameBoyScreenMode;
  screenLabel?: string;
  width?: number;
  localFrame?: number;
  style?: React.CSSProperties;
}

export const GameBoyDMG: React.FC<GameBoyDMGProps> = ({
  poweredOn = true,
  screenMode = "lavender_town",
  screenLabel = "PUEBLO LAVANDA",
  width = 240,
  localFrame,
  style,
}) => {
  const ctxFrame = useCurrentFrame();
  const f = localFrame ?? ctxFrame;
  const height = (width * 500) / 310;
  const active = poweredOn && screenMode !== "off";
  const pulse = 0.78 + 0.22 * Math.sin(f * 0.12);

  return (
    <svg
      viewBox="0 0 310 500"
      width={width}
      height={height}
      style={{ overflow: "visible", ...style }}
    >
      <defs>
        <linearGradient id="gb-shell-v10" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DDDAD0" />
          <stop offset="72%" stopColor="#C8C4B8" />
          <stop offset="100%" stopColor="#A8A396" />
        </linearGradient>
      </defs>

      {/* Iconic DMG-01 Shell with rounded bottom-right corner */}
      <path
        d="M 24 8 L 286 8 C 296 8, 302 14, 302 24 L 302 426 C 302 468, 268 492, 226 492 L 24 492 C 14 492, 8 486, 8 476 L 8 24 C 8 14, 14 8, 24 8 Z"
        fill="url(#gb-shell-v10)"
        stroke={OUTLINE}
        strokeWidth={4.5}
      />
      {/* Top shell grooves */}
      <line x1="8" y1="36" x2="302" y2="36" stroke="#9B968A" strokeWidth={2.5} />
      <line x1="42" y1="8" x2="42" y2="36" stroke="#9B968A" strokeWidth={2.5} />
      <line x1="268" y1="8" x2="268" y2="36" stroke="#9B968A" strokeWidth={2.5} />

      {/* Dark gray screen bezel */}
      <path
        d="M 30 52 L 280 52 C 286 52, 290 56, 290 62 L 290 236 C 290 256, 274 268, 254 268 L 30 268 C 24 268, 20 264, 20 258 L 20 62 C 20 56, 24 52, 30 52 Z"
        fill="#4A4E5C"
        stroke={OUTLINE}
        strokeWidth={3.5}
      />
      {/* Classic Burgundy & Navy top bezel stripes */}
      <line x1="34" y1="64" x2="96" y2="64" stroke="#881337" strokeWidth={3} />
      <line x1="34" y1="70" x2="96" y2="70" stroke="#1E3A8A" strokeWidth={3} />
      <line x1="214" y1="64" x2="276" y2="64" stroke="#881337" strokeWidth={3} />
      <line x1="214" y1="70" x2="276" y2="70" stroke="#1E3A8A" strokeWidth={3} />

      {/* Red Battery LED */}
      <circle
        cx={40}
        cy={138}
        r={5.5}
        fill={active ? "#EF4444" : "#27272A"}
        stroke={OUTLINE}
        strokeWidth={1.6}
        opacity={active ? pulse : 0.8}
      />
      <text x="40" y="156" textAnchor="middle" fontFamily={FONT_MONO} fontSize="7" fill="#CBD5E1">
        BATT
      </text>

      {/* Authentic 4-Shade Game Boy Green LCD (#9bbc0f, #8bac0f, #306230, #0f380f) */}
      <rect
        x={64}
        y={82}
        width={196}
        height={164}
        rx={4}
        fill={active ? "#8bac0f" : "#222922"}
        stroke="#0f380f"
        strokeWidth={3.2}
      />

      {active && (
        <g>
          {/* Subtle brighter top-left LCD sheen */}
          <rect x={68} y={86} width={188} height={156} fill="#9bbc0f" opacity={0.35} />

          {/* Screen artwork by mode */}
          {screenMode === "code_731" ? (
            <g>
              {/* MissingNo. / 731 authentic 4-shade pixel blocks */}
              <rect x={84} y={102} width={34} height={24} fill="#0f380f" />
              <rect x={118} y={114} width={22} height={18} fill="#306230" />
              <rect x={156} y={98} width={44} height={16} fill="#0f380f" />
              <rect x={92} y={136} width={52} height={12} fill="#306230" />
              <rect x={170} y={130} width={38} height={28} fill="#0f380f" />
              <rect x={108 + ((f * 3) % 14)} y={158} width={64} height={10} fill="#0f380f" />
              <text
                x={162}
                y={224}
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize="16"
                fontWeight={900}
                fill="#0f380f"
              >
                ERROR 731
              </text>
            </g>
          ) : (
            <g>
              {/* Mini Lavender Town / Pokémon Tower 8-bit silhouette in 4 greens */}
              <rect x={136} y={178} width={52} height={14} fill="#306230" />
              <rect x={144} y={154} width={36} height={24} fill="#0f380f" />
              <rect x={150} y={132} width={24} height={22} fill="#306230" />
              <rect x={156} y={114} width={12} height={18} fill="#0f380f" />
              {/* Tiny glowing tower window */}
              <rect x={160} y={138} width={4} height={6} fill="#9bbc0f" />
              {/* Side small houses */}
              <rect x={92} y={168} width={28} height={24} fill="#306230" />
              <polygon points="88,168 106,154 124,168" fill="#0f380f" />
              <rect x={204} y={168} width={28} height={24} fill="#306230" />
              <polygon points="200,168 218,154 236,168" fill="#0f380f" />
              {/* Classic pixel dialogue strip inside LCD */}
              <rect
                x={74}
                y={202}
                width={176}
                height={34}
                fill="#9bbc0f"
                stroke="#0f380f"
                strokeWidth={2.5}
              />
              <text
                x={162}
                y={224}
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize="12.5"
                fontWeight={900}
                letterSpacing="0.8"
                fill="#0f380f"
              >
                {screenLabel}
              </text>
            </g>
          )}
        </g>
      )}

      {/* Nintendo-style embossed label bar */}
      <text
        x="34"
        y="290"
        fontFamily={FONT_MONO}
        fontSize="13"
        fontWeight={800}
        letterSpacing="1.5"
        fill="#312E81"
      >
        GAME BOY
      </text>

      {/* Black D-Pad */}
      <g fill="#1F222A" stroke={OUTLINE} strokeWidth={2.6}>
        <rect x={68} y={320} width={26} height={82} rx={5} />
        <rect x={40} y={348} width={82} height={26} rx={5} />
        <circle cx={81} cy={361} r={8} fill="#14161C" stroke="none" />
      </g>

      {/* Angled Magenta A / B Buttons */}
      <g transform="rotate(-24 232 356)">
        <rect x={182} y={332} width={104} height={48} rx={24} fill="#B8B3A6" />
        <circle cx={208} cy={356} r={19} fill="#9D174D" stroke={OUTLINE} strokeWidth={2.8} />
        <circle cx={260} cy={356} r={19} fill="#9D174D" stroke={OUTLINE} strokeWidth={2.8} />
        <text x="208" y="395" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight={800} fill="#312E81">
          B
        </text>
        <text x="260" y="395" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight={800} fill="#312E81">
          A
        </text>
      </g>

      {/* Slanted SELECT / START */}
      <g transform="rotate(-26 122 438)">
        <rect x={100} y={432} width={44} height={11} rx={5.5} fill="#52525B" stroke={OUTLINE} strokeWidth={2} />
      </g>
      <g transform="rotate(-26 176 438)">
        <rect x={154} y={432} width={44} height={11} rx={5.5} fill="#52525B" stroke={OUTLINE} strokeWidth={2} />
      </g>

      {/* Diagonal Speaker Grille */}
      <g stroke="#78756C" strokeWidth={4} strokeLinecap="round">
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={220 + i * 12} y1={432 + i * 3} x2={236 + i * 12} y2={466 + i * 3} />
        ))}
      </g>
    </svg>
  );
};

export interface PokemonDialogBoxProps {
  lines: string[];
  /** Paleta clásica blanca o verde Game Boy. */
  variant?: "classic" | "gameboy";
  showArrow?: boolean;
  width?: number;
  localFrame?: number;
  style?: React.CSSProperties;
}

export const PokemonDialogBox: React.FC<PokemonDialogBoxProps> = ({
  lines,
  variant = "classic",
  showArrow = true,
  width = 680,
  localFrame,
  style,
}) => {
  const ctxFrame = useCurrentFrame();
  const f = localFrame ?? ctxFrame;
  const arrowOn = Math.floor(f / 14) % 2 === 0;

  const bg = variant === "gameboy" ? "#9bbc0f" : "#F3F5EC";
  const border = variant === "gameboy" ? "#0f380f" : "#181826";
  const accent = variant === "gameboy" ? "#306230" : "#5A3D8A";

  return (
    <div
      style={{
        width,
        maxWidth: "100%",
        background: bg,
        border: `5px solid ${border}`,
        boxShadow: `0 0 0 4px ${bg}, 0 0 0 8px ${border}, 0 14px 36px rgba(0,0,0,0.55)`,
        borderRadius: 6,
        padding: "18px 26px",
        boxSizing: "border-box",
        position: "relative",
        fontFamily: FONT_MONO,
        color: border,
        textAlign: "left",
        ...style,
      }}
    >
      {/* Classic pixel corner blocks */}
      {[
        { top: 4, left: 4 },
        { top: 4, right: 4 },
        { bottom: 4, left: 4 },
        { bottom: 4, right: 4 },
      ].map((pos, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 8,
            height: 8,
            background: accent,
            ...pos,
          }}
        />
      ))}

      {lines.map((line, i) => (
        <div
          key={i}
          style={{
            fontSize: 27,
            fontWeight: 900,
            lineHeight: 1.32,
            letterSpacing: 1.2,
          }}
        >
          {line}
        </div>
      ))}

      {showArrow && (
        <div
          style={{
            position: "absolute",
            right: 20,
            bottom: 12,
            fontSize: 22,
            color: accent,
            opacity: arrowOn ? 1 : 0.15,
          }}
        >
          ▼
        </div>
      )}
    </div>
  );
};

export interface CartridgePairProps {
  width?: number;
  style?: React.CSSProperties;
}

export const CartridgePair: React.FC<CartridgePairProps> = ({ width = 340, style }) => {
  const carts = [
    { x: 10, fill: "#C82333", dark: "#8B1522", label: "ROJO", badge: "#FDE047" },
    { x: 185, fill: "#1F8A4C", dark: "#125730", label: "VERDE", badge: "#BBF7D0" },
  ];
  return (
    <svg viewBox="0 0 340 185" width={width} style={{ overflow: "visible", ...style }}>
      {carts.map((c, idx) => (
        <g key={idx} transform={`translate(${c.x}, 6)`}>
          {/* Classic Game Boy cartridge notched top-right */}
          <path
            d="M 8 0 L 122 0 L 122 18 L 142 18 L 142 168 C 142 173, 138 176, 133 176 L 8 176 C 3 176, 0 173, 0 168 L 0 8 C 0 3, 3 0, 8 0 Z"
            fill={c.fill}
            stroke={OUTLINE}
            strokeWidth={4}
          />
          {/* Top grip lines */}
          <line x1="10" y1="14" x2="112" y2="14" stroke={c.dark} strokeWidth={3} />
          <line x1="10" y1="22" x2="112" y2="22" stroke={c.dark} strokeWidth={3} />
          {/* Header oval */}
          <rect x="20" y="32" width="102" height="22" rx={11} fill={c.dark} />
          <text
            x="71"
            y="47"
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="10"
            fontWeight={800}
            fill="#F8FAFC"
            letterSpacing="1"
          >
            1996 · JP
          </text>
          {/* Minimalist label artwork */}
          <rect x="18" y="64" width="106" height="86" rx={6} fill="#141022" stroke={OUTLINE} strokeWidth={2.5} />
          {/* Poké Ball minimal mark */}
          <circle cx="71" cy="96" r={16} fill={c.fill} stroke="#F8FAFC" strokeWidth={2.2} />
          <path d="M 55 96 L 87 96" stroke="#F8FAFC" strokeWidth={2.6} />
          <circle cx="71" cy="96" r={5} fill="#F8FAFC" stroke="#141022" strokeWidth={2} />
          <text
            x="71"
            y="136"
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="16"
            fontWeight={900}
            letterSpacing="2"
            fill={c.badge}
          >
            {c.label}
          </text>
          {/* Bottom directional arrow */}
          <polygon points="71,168 63,157 79,157" fill={c.dark} />
        </g>
      ))}
    </svg>
  );
};

export interface PokemonTowerBgProps {
  localFrame?: number;
  style?: React.CSSProperties;
}

/**
 * Escenario 100% vectorial de Pueblo Lavanda y la Torre Pokémon (1080×1920).
 * CERO murciélagos, CERO iglesias góticas: pisos escalonados de la Torre Pokémon,
 * casitas moradas de Pueblo Lavanda, cercas y lápidas geométricas limpias.
 */
export const PokemonTowerBg: React.FC<PokemonTowerBgProps> = ({ localFrame, style }) => {
  const ctxFrame = useCurrentFrame();
  const f = localFrame ?? ctxFrame;
  const mistShift = Math.sin(f * 0.014) * 28;
  const windowGlow = 0.65 + 0.35 * Math.sin(f * 0.07);

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      style={{ display: "block", ...style }}
    >
      <defs>
        <linearGradient id="lt-sky-v10" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0D091A" />
          <stop offset="48%" stopColor="#1D1436" />
          <stop offset="100%" stopColor="#2C1D4F" />
        </linearGradient>
        <radialGradient id="lt-moon-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#DDD6FE" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#5A3D8A" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="lt-ground-v10" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#23173D" />
          <stop offset="100%" stopColor="#120C21" />
        </linearGradient>
      </defs>

      {/* Deep night lavender sky */}
      <rect width="1080" height="1920" fill="url(#lt-sky-v10)" />

      {/* Crisp geometric stars */}
      {[
        [140, 220, 3], [270, 170, 2.5], [410, 260, 2], [650, 180, 3],
        [890, 240, 2.5], [960, 390, 2], [110, 440, 2.5], [720, 320, 2],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#EDE9FE" opacity={0.55} />
      ))}

      {/* Pale Moon */}
      <circle cx={810} cy={390} r={170} fill="url(#lt-moon-glow)" />
      <circle cx={810} cy={390} r={66} fill="#EAE4FA" opacity={0.92} />

      {/* Distant purple hills */}
      <path
        d="M 0 980 Q 260 880, 540 940 T 1080 920 L 1080 1200 L 0 1200 Z"
        fill="#19112E"
      />

      {/* ICONIC STEPPED POKÉMON TOWER (center-back) */}
      <g stroke={OUTLINE} strokeWidth={4}>
        {/* Tier 1 Base */}
        <rect x={365} y={760} width={350} height={240} fill="#362459" />
        {/* Tier 2 */}
        <rect x={400} y={620} width={280} height={144} fill="#422C6B" />
        {/* Tier 3 */}
        <rect x={432} y={500} width={216} height={124} fill="#4E357D" />
        {/* Tier 4 Crown */}
        <rect x={464} y={405} width={152} height={98} fill="#5A3D8A" />
        {/* Roof & Antenna spire */}
        <polygon points="444,405 540,348 636,405" fill="#2A1B47" />
        <rect x={534} y={306} width={12} height={46} fill="#7C5CB8" />
        {/* Tower Entrance Arch */}
        <rect x={496} y={888} width={88} height={112} rx={8} fill="#0F0A1D" />
      </g>

      {/* Pale glowing narrow Pokémon Tower floor windows */}
      <g fill="#C4B5FD" opacity={windowGlow}>
        {[440, 535, 658].map((wy, row) =>
          [-46, 0, 46].map((dx, col) => (
            <rect key={`${row}-${col}`} x={540 + dx - 8} y={wy} width={16} height={32} rx={3} />
          ))
        )}
      </g>

      {/* Classic Lavender Town Ground & Path Grid */}
      <rect x={0} y={990} width={1080} height={930} fill="url(#lt-ground-v10)" />
      {/* Iconic straight retro town road leading from Pokémon Tower */}
      <polygon points="470,990 610,990 730,1920 350,1920" fill="#2D204D" />
      <line x1="470" y1="990" x2="350" y2="1920" stroke="#5A3D8A" strokeWidth={4} opacity={0.5} />
      <line x1="610" y1="990" x2="730" y2="1920" stroke="#5A3D8A" strokeWidth={4} opacity={0.5} />

      {/* Classic Lavender Town Purple-Roofed Houses (left & right) */}
      {[
        { x: 64, y: 920, w: 230, h: 155 },
        { x: 786, y: 930, w: 230, h: 155 },
      ].map((h, i) => (
        <g key={i} stroke={OUTLINE} strokeWidth={4}>
          {/* House body */}
          <rect x={h.x} y={h.y + 44} width={h.w} height={h.h - 44} fill="#392959" />
          {/* Classic flat-top angled Lavender Town purple roof */}
          <polygon
            points={`${h.x - 14},${h.y + 48} ${h.x + 26},${h.y} ${h.x + h.w - 26},${h.y} ${h.x + h.w + 14},${h.y + 48}`}
            fill="#6D4AA3"
          />
          {/* Retro windows & door */}
          <rect x={h.x + 30} y={h.y + 72} width={44} height={36} rx={3} fill="#A78BFA" opacity={0.65} />
          <rect x={h.x + h.w - 74} y={h.y + 72} width={44} height={36} rx={3} fill="#A78BFA" opacity={0.65} />
          <rect x={h.x + h.w / 2 - 22} y={h.y + 94} width={44} height={61} fill="#160F29" />
        </g>
      ))}

      {/* Neat Geometric Memorial Tombstones (clean Pokémon Tower memorial style, NO bats) */}
      {[
        [150, 1170], [235, 1185], [315, 1165],
        [755, 1168], [838, 1185], [925, 1170],
      ].map(([tx, ty], i) => (
        <g key={i} stroke={OUTLINE} strokeWidth={3}>
          <rect x={tx - 24} y={ty} width={48} height={64} rx={8} fill="#4A3870" />
          <rect x={tx - 30} y={ty + 56} width={60} height={14} rx={3} fill="#2A1D47" />
          <line x1={tx - 10} y1={ty + 22} x2={tx + 10} y2={ty + 22} stroke="#8D79BA" strokeWidth={2.5} />
          <line x1={tx - 10} y1={ty + 34} x2={tx + 6} y2={ty + 34} stroke="#8D79BA" strokeWidth={2.5} />
        </g>
      ))}

      {/* Soft drifting lavender mist band */}
      <ellipse
        cx={540 + mistShift}
        cy={1010}
        rx={620}
        ry={70}
        fill="#7C5CB8"
        opacity={0.18}
      />
    </svg>
  );
};
