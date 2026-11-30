import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * PokemonTowerGhost.tsx — Visuales Auténticos de Pueblo Lavanda (Estándar v10).
 *
 * PROHIBIDO MODIFICAR POR OPENCODE: Propiedad exclusiva de Gemini.
 *
 * 3 modos fieles a la franquicia Pokémon (1996) — CERO parcas encapuchadas:
 *  1. "tower_ghost": El espectro vaporoso sin identificar de la Torre Pokémon
 *     (antes del Silph Scope): silueta amorfa de humo ascendente gris-violeta
 *     (o verde Game Boy 4 tonos), bloques pixelados sutiles en los bordes,
 *     cráneo espectral difuso y dos ojos blancos vacíos inquietantes.
 *  2. "gastly_silhouettes": 3 siluetas gaseosas moradas flotantes estilo
 *     Gastly/Haunter con aura de gas violeta animado y ojos blancos rasgados.
 *  3. "white_hand": La mítica Mano Blanca emergiendo sutilmente de la niebla
 *     lavanda hacia el hombro del jugador.
 */

export type TowerGhostMode = "tower_ghost" | "gastly_silhouettes" | "white_hand";
export type TowerGhostPalette = "lavender" | "gameboy";

export interface PokemonTowerGhostProps {
  mode?: TowerGhostMode;
  palette?: TowerGhostPalette;
  intensity?: number;
  localFrame?: number;
  idPrefix?: string;
  style?: React.CSSProperties;
}

const PIXEL_MIST = [
  { x: 96, y: 122, s: 12, ph: 0.2 },
  { x: 292, y: 112, s: 14, ph: 1.4 },
  { x: 76, y: 214, s: 10, ph: 2.3 },
  { x: 312, y: 230, s: 12, ph: 0.9 },
  { x: 88, y: 318, s: 14, ph: 3.1 },
  { x: 298, y: 336, s: 10, ph: 1.8 },
  { x: 132, y: 78, s: 10, ph: 2.7 },
  { x: 256, y: 86, s: 12, ph: 0.5 },
];

export const PokemonTowerGhost: React.FC<PokemonTowerGhostProps> = ({
  mode = "tower_ghost",
  palette = "lavender",
  intensity = 0.9,
  localFrame,
  idPrefix = "ptg10",
  style,
}) => {
  const ctxFrame = useCurrentFrame();
  const f = localFrame ?? ctxFrame;

  const hoverY = Math.sin(f * 0.055) * 12;
  const w1 = Math.sin(f * 0.09) * 12;
  const w2 = Math.cos(f * 0.08 + 1.1) * 14;
  const w3 = Math.sin(f * 0.11 + 2.2) * 10;
  const pulse = 0.82 + 0.18 * Math.sin(f * 0.1);

  const colors =
    palette === "gameboy"
      ? {
          outline: "#0f380f",
          smokeLight: "#9bbc0f",
          smokeMid: "#8bac0f",
          smokeDark: "#306230",
          skull: "#0f380f",
          eye: "#9bbc0f",
          pixel: "#8bac0f",
          aura: "#8bac0f",
        }
      : {
          outline: "#130D24",
          smokeLight: "#D8D2F0",
          smokeMid: "#8D79BA",
          smokeDark: "#3F2B6B",
          skull: "#160F29",
          eye: "#F8FAFC",
          pixel: "#C4B5FD",
          aura: "#7C5CB8",
        };

  if (mode === "gastly_silhouettes") {
    const orbs = [
      { cx: 110, cy: 170, r: 34, ph: 0, sc: 0.92 },
      { cx: 285, cy: 135, r: 30, ph: 1.7, sc: 0.82 },
      { cx: 205, cy: 270, r: 40, ph: 3.1, sc: 1.05 },
    ];
    return (
      <svg viewBox="0 0 400 400" style={{ overflow: "visible", ...style }}>
        <defs>
          <radialGradient id={`${idPrefix}-gas`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#9333EA" stopOpacity={0.55 * intensity} />
            <stop offset="65%" stopColor="#5B21B6" stopOpacity={0.28 * intensity} />
            <stop offset="100%" stopColor="#1E1038" stopOpacity={0} />
          </radialGradient>
        </defs>
        {orbs.map((o, idx) => {
          const dy = Math.sin(f * 0.06 + o.ph) * 14;
          const dx = Math.cos(f * 0.045 + o.ph) * 8;
          return (
            <g key={idx} transform={`translate(${o.cx + dx}, ${o.cy + dy}) scale(${o.sc})`}>
              {/* Swirling violet gaseous cloud */}
              <circle cx={-18} cy={-12} r={o.r * 1.45} fill={`url(#${idPrefix}-gas)`} />
              <circle cx={22} cy={8} r={o.r * 1.35} fill={`url(#${idPrefix}-gas)`} />
              <circle cx={0} cy={-24} r={o.r * 1.2} fill={`url(#${idPrefix}-gas)`} />
              {/* Wispy drifting gas puffs */}
              <ellipse
                cx={-o.r * 1.15}
                cy={12 + Math.sin(f * 0.1 + idx) * 6}
                rx={18}
                ry={12}
                fill="#7C3AED"
                opacity={0.34 * intensity}
              />
              <ellipse
                cx={o.r * 1.2}
                cy={-16 + Math.cos(f * 0.09 + idx) * 6}
                rx={16}
                ry={11}
                fill="#A855F7"
                opacity={0.28 * intensity}
              />
              {/* Dark gaseous core sphere */}
              <circle
                cx={0}
                cy={0}
                r={o.r}
                fill="#140D26"
                stroke="#2E1C54"
                strokeWidth={2.5}
              />
              {/* Iconic slanted sharp white Gastly eyes */}
              <path
                d={`M ${-o.r * 0.62} ${-o.r * 0.18} L ${-o.r * 0.08} ${o.r * 0.04} Q ${-o.r * 0.36} ${o.r * 0.28}, ${-o.r * 0.62} ${-o.r * 0.18} Z`}
                fill="#F8FAFC"
              />
              <path
                d={`M ${o.r * 0.62} ${-o.r * 0.18} L ${o.r * 0.08} ${o.r * 0.04} Q ${o.r * 0.36} ${o.r * 0.28}, ${o.r * 0.62} ${-o.r * 0.18} Z`}
                fill="#F8FAFC"
              />
              <circle cx={-o.r * 0.34} cy={0} r={2.2} fill="#090612" />
              <circle cx={o.r * 0.34} cy={0} r={2.2} fill="#090612" />
              {/* Faint ghostly jagged grin */}
              <path
                d={`M ${-o.r * 0.36} ${o.r * 0.34} Q 0 ${o.r * 0.56}, ${o.r * 0.36} ${o.r * 0.34}`}
                fill="none"
                stroke="#C4B5FD"
                strokeWidth={2}
                opacity={0.75}
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </svg>
    );
  }

  if (mode === "white_hand") {
    const reachX = Math.sin(f * 0.05) * 8;
    const fingerCurl = Math.sin(f * 0.07) * 3;
    return (
      <svg viewBox="0 0 320 220" style={{ overflow: "visible", ...style }}>
        <defs>
          <linearGradient id={`${idPrefix}-wh-mist`} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#5A3D8A" stopOpacity={0} />
            <stop offset="45%" stopColor="#A78BFA" stopOpacity={0.45 * intensity} />
            <stop offset="100%" stopColor="#E9E4FF" stopOpacity={0.9 * intensity} />
          </linearGradient>
        </defs>
        <g transform={`translate(${reachX}, ${Math.sin(f * 0.06) * 5})`}>
          {/* Mist trail fading from left */}
          <path
            d="M 10 124 C 54 100, 102 142, 152 114 C 166 106, 174 114, 176 122 C 154 148, 92 152, 24 144 Z"
            fill={`url(#${idPrefix}-wh-mist)`}
          />
          {/* Stylized pale White Hand reaching gently right */}
          <g fill="#EFEBF9" stroke="#1F1638" strokeWidth={2.5} strokeLinejoin="round">
            {/* Wrist & Palm */}
            <path d="M 142 108 C 162 96, 198 92, 218 102 C 228 112, 224 134, 208 142 C 186 148, 158 140, 142 130 Z" />
            {/* Elongated eerie pale fingers */}
            <path
              d={`M 206 100 C 226 88, 250 ${80 + fingerCurl}, 270 ${84 + fingerCurl}`}
              fill="none"
              stroke="#EFEBF9"
              strokeWidth={9}
              strokeLinecap="round"
            />
            <path
              d={`M 216 110 C 242 104, 268 ${100 + fingerCurl}, 288 ${106 + fingerCurl}`}
              fill="none"
              stroke="#EFEBF9"
              strokeWidth={9.5}
              strokeLinecap="round"
            />
            <path
              d={`M 216 122 C 240 120, 264 ${120 + fingerCurl}, 280 ${128 + fingerCurl}`}
              fill="none"
              stroke="#EFEBF9"
              strokeWidth={9}
              strokeLinecap="round"
            />
            <path
              d={`M 208 134 C 228 136, 246 ${138 + fingerCurl}, 260 ${148 + fingerCurl}`}
              fill="none"
              stroke="#EFEBF9"
              strokeWidth={8}
              strokeLinecap="round"
            />
            {/* Thumb */}
            <path
              d={`M 188 140 C 200 156, 216 ${164 + fingerCurl}, 230 ${160 + fingerCurl}`}
              fill="none"
              stroke="#EFEBF9"
              strokeWidth={8.5}
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    );
  }

  // MODE 1 (DEFAULT): Authentic Unidentified Pokémon Tower Ghost (Red/Green 1996)
  return (
    <svg viewBox="0 0 400 480" style={{ overflow: "visible", ...style }}>
      <defs>
        <radialGradient id={`${idPrefix}-aura`} cx="50%" cy="44%" r="52%">
          <stop offset="0%" stopColor={colors.aura} stopOpacity={0.44 * intensity} />
          <stop offset="65%" stopColor={colors.smokeDark} stopOpacity={0.14 * intensity} />
          <stop offset="100%" stopColor={colors.smokeDark} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`${idPrefix}-body`} x1="35%" y1="0%" x2="65%" y2="100%">
          <stop offset="0%" stopColor={colors.smokeLight} />
          <stop offset="48%" stopColor={colors.smokeMid} />
          <stop offset="100%" stopColor={colors.smokeDark} stopOpacity={0.92} />
        </linearGradient>
        <radialGradient id={`${idPrefix}-skull-fade`} cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor={colors.skull} stopOpacity={0.95} />
          <stop offset="72%" stopColor={colors.skull} stopOpacity={0.62} />
          <stop offset="100%" stopColor={colors.smokeMid} stopOpacity={0} />
        </radialGradient>
      </defs>

      <g transform={`translate(0, ${hoverY})`}>
        {/* Soft spectral aura */}
        <circle cx={200} cy={215} r={175} fill={`url(#${idPrefix}-aura)`} />

        {/* Back secondary billowing smoke layer for depth */}
        <path
          d={`M 200 58
              C 266 56, 304 106, 294 176
              C 324 218, 316 284, 276 322
              C 298 358, 266 ${406 + w2 * 0.5}, 224 ${428 + w1 * 0.5}
              C 188 ${448 + w3 * 0.4}, 136 ${418 - w1 * 0.4}, 126 368
              C 84 334, 78 260, 108 208
              C 86 138, 126 60, 200 58 Z`}
          fill={colors.smokeDark}
          opacity={0.42 * intensity}
        />

        {/* Iconic Amorphous Billowing Pokémon Tower Ghost Silhouette (NO hood/cape!) */}
        <path
          d={`M 200 72
              C 254 70, 286 112, 278 166
              C 302 198, 304 252, 272 292
              C 292 318, 286 ${354 + w2 * 0.5}, 256 ${376 + w2 * 0.5}
              C 234 ${392 + w1 * 0.4}, 238 ${424 + w3 * 0.6}, 206 ${444 + w3 * 0.5}
              C 180 ${424 - w2 * 0.3}, 192 ${396 + w1 * 0.4}, 162 ${384 + w1 * 0.5}
              C 122 ${368 + w3 * 0.5}, 110 326, 134 294
              C 96 258, 98 200, 126 168
              C 116 112, 148 74, 200 72 Z`}
          fill={`url(#${idPrefix}-body)`}
          stroke={colors.outline}
          strokeWidth={3.2}
          strokeLinejoin="round"
        />

        {/* Swirling inner vapor folds (gives iconic smoky Pokémon Tower texture) */}
        <path
          d={`M 136 226 C 168 242, 224 236, 262 214`}
          fill="none"
          stroke={colors.smokeLight}
          strokeWidth={5}
          strokeLinecap="round"
          opacity={0.34}
        />
        <path
          d={`M 148 286 C 186 270, 224 292, 258 276`}
          fill="none"
          stroke={colors.smokeDark}
          strokeWidth={6}
          strokeLinecap="round"
          opacity={0.45}
        />
        <path
          d={`M 164 342 C 194 358, 222 340, 242 356`}
          fill="none"
          stroke={colors.smokeLight}
          strokeWidth={4}
          strokeLinecap="round"
          opacity={0.28}
        />

        {/* Diffuse Stylized Spectral Skull Impression inside the upper vapor */}
        <path
          d={`M 200 108
              C 242 108, 260 138, 254 176
              C 248 206, 232 224, 226 244
              C 214 252, 186 252, 174 244
              C 168 224, 152 206, 146 176
              C 140 138, 158 108, 200 108 Z`}
          fill={`url(#${idPrefix}-skull-fade)`}
        />

        {/* Two Chilling Blank White Hollow Eyes (signature Unidentified Ghost look) */}
        <g opacity={0.94 * pulse}>
          {/* Left sunken socket + bright blank white eye */}
          <ellipse cx={175} cy={166} rx={18} ry={15} fill={colors.skull} opacity={0.85} />
          <path
            d="M 161 164 Q 175 154, 189 167 Q 175 178, 161 164 Z"
            fill={colors.eye}
          />
          {/* Right sunken socket + bright blank white eye */}
          <ellipse cx={225} cy={166} rx={18} ry={15} fill={colors.skull} opacity={0.85} />
          <path
            d="M 239 164 Q 225 154, 211 167 Q 225 178, 239 164 Z"
            fill={colors.eye}
          />
        </g>

        {/* Shadowed hollow spectral wail mouth */}
        <path
          d={`M 182 206
              C 192 196, 208 196, 218 206
              C 220 ${228 + Math.sin(f * 0.12) * 4}, 210 ${242 + Math.sin(f * 0.12) * 4}, 200 ${240 + Math.sin(f * 0.12) * 4}
              C 190 ${242 + Math.sin(f * 0.12) * 4}, 180 ${228 + Math.sin(f * 0.12) * 4}, 182 206 Z`}
          fill={colors.skull}
          opacity={0.9}
        />

        {/* Subtle 8-bit Floating Pixel Blocks around silhouette edges */}
        {PIXEL_MIST.map((p, i) => {
          const dy = Math.sin(f * 0.08 + p.ph) * 10;
          const op = (0.38 + 0.35 * Math.sin(f * 0.11 + p.ph * 2)) * intensity;
          return (
            <rect
              key={i}
              x={p.x}
              y={p.y + dy}
              width={p.s}
              height={p.s}
              fill={colors.pixel}
              opacity={op}
            />
          );
        })}
      </g>
    </svg>
  );
};
