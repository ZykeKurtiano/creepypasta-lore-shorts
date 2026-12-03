import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";

/**
 * PrincessWorldRigs v11 — Personajes de Videojuegos, Aldeanos, Cameos y Amalgama (60–95 <path>).
 *
 * Incluye:
 *  - HeroLinkRig: Aventurero estilo N64 con `textureDrain` (0 -> 1) que borra texturas a modelo blanco poligonal.
 *  - KokiriNpcRow: Fila de aldeanos estilo N64 congelados en pose T mirando hacia un punto fijo.
 *  - MultiGameCameos: Viñetas vectoriales limpias de Mega Man Legends, Pokémon (000) y torreta de Portal ("TE VEO").
 *  - CaveAmalgamRig: Abominación de la cueva del directo de Daniel (roca con extremidades de NPCs y dos ojos enormes).
 */

const OUTLINE = "#0b0f17";

function lerpHex(hexA: string, hexB: string, t: number): string {
  const c = Math.max(0, Math.min(1, t));
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const ar = (a >> 16) & 255;
  const ag = (a >> 8) & 255;
  const ab = a & 255;
  const br = (b >> 16) & 255;
  const bg = (b >> 8) & 255;
  const bb = b & 255;
  const rr = Math.round(ar + (br - ar) * c);
  const rg = Math.round(ag + (bg - ag) * c);
  const rb = Math.round(ab + (bb - ab) * c);
  return `#${((1 << 24) + (rr << 16) + (rg << 8) + rb).toString(16).slice(1)}`;
}

/* ============================================================================
   1. HeroLinkRig (ViewBox referencia: 0 0 340 500, centro X=170, piso Y=470)
   ============================================================================ */
export interface HeroLinkRigProps {
  /** 0 = texturas completas N64, 1 = modelo blanco poligonal sin texturas ni rostro */
  textureDrain?: number;
  pose?: "explore_ready" | "combat_guard" | "drained_frozen";
  facing?: "left" | "right";
  scale?: number;
  x?: number;
  y?: number;
  frameOverride?: number;
}

export const HeroLinkRig: React.FC<HeroLinkRigProps> = ({
  textureDrain = 0,
  pose = "explore_ready",
  facing = "right",
  scale = 1,
  x = 0,
  y = 0,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const d = Math.max(0, Math.min(1, textureDrain));

  const breath = pose === "drained_frozen" ? 0 : Math.sin(frame * 0.08) * 3;
  const tunicMain = lerpHex("#15803d", "#f1f5f9", d);
  const tunicDark = lerpHex("#14532d", "#cbd5e1", d);
  const tunicLight = lerpHex("#22c55e", "#ffffff", d);
  const hairMain = lerpHex("#eab308", "#e2e8f0", d);
  const hairShadow = lerpHex("#a16207", "#cbd5e1", d);
  const skinMain = lerpHex("#f3cbb0", "#f8fafc", d);
  const skinShadow = lerpHex("#d49e7e", "#dce4ee", d);
  const bootMain = lerpHex("#78350f", "#94a3b8", d);
  const bootDark = lerpHex("#451a03", "#64748b", d);
  const shieldBlue = lerpHex("#1d4ed8", "#e2e8f0", d);
  const shieldTrim = lerpHex("#cbd5e1", "#ffffff", d);
  const shieldEmblem = lerpHex("#dc2626", "#cbd5e1", d);
  const beltBrown = lerpHex("#451a03", "#cbd5e1", d);
  const wireOp = interpolate(d, [0, 1], [0.18, 0.85]);
  const faceOp = interpolate(d, [0.15, 0.85], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const flip = facing === "left" ? -1 : 1;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g transform={`translate(170, 0) scale(${flip}, 1) translate(-170, 0)`}>
        {/* Sombra en el suelo */}
        <ellipse cx="170" cy="472" rx="64" ry="12" fill="#02040a" opacity="0.58" />

        {/* --- PIERNAS Y BOTAS LOW-POLY --- */}
        <g>
          {/* Pierna izquierda */}
          <path d="M 142 332 L 164 332 L 158 402 L 136 402 Z" fill={lerpHex("#e5e7eb", "#e2e8f0", d)} stroke={OUTLINE} strokeWidth="2.8" />
          <path d="M 134 398 L 160 398 L 162 466 L 128 468 Z" fill={bootMain} stroke={OUTLINE} strokeWidth="3" strokeLinejoin="bevel" />
          <path d="M 134 398 L 146 466 L 128 468 Z" fill={bootDark} />
          <path d="M 128 456 L 172 458 L 170 470 L 126 470 Z" fill={bootDark} stroke={OUTLINE} strokeWidth="2.6" />
          {/* Pierna derecha */}
          <path d="M 176 332 L 198 332 L 204 402 L 182 402 Z" fill={lerpHex("#f3f4f6", "#f1f5f9", d)} stroke={OUTLINE} strokeWidth="2.8" />
          <path d="M 180 398 L 206 398 L 210 466 L 178 468 Z" fill={bootMain} stroke={OUTLINE} strokeWidth="3" strokeLinejoin="bevel" />
          <path d="M 196 398 L 210 466 L 194 468 Z" fill={bootDark} />
          <path d="M 176 456 L 222 458 L 220 470 L 174 470 Z" fill={bootDark} stroke={OUTLINE} strokeWidth="2.6" />
        </g>

        {/* --- ESPADA MAESTRA / ACERO EN MANO DERECHA --- */}
        <g transform={`translate(0, ${breath})`}>
          {pose === "combat_guard" ? (
            <g transform="translate(232, 232) rotate(-32)">
              <path d="M 0 -8 L 106 -12 L 128 0 L 106 12 L 0 8 Z" fill={lerpHex("#e2e8f0", "#f8fafc", d)} stroke={OUTLINE} strokeWidth="2.6" />
              <path d="M 0 0 L 124 0" stroke={lerpHex("#94a3b8", "#64748b", d)} strokeWidth="2" />
              <path d="M -8 -24 L 8 -20 L 4 20 L -8 24 Z" fill={lerpHex("#3b82f6", "#cbd5e1", d)} stroke={OUTLINE} strokeWidth="2.6" />
              <rect x="-32" y="-6" width="26" height="12" rx="2" fill={lerpHex("#1e3a8a", "#94a3b8", d)} stroke={OUTLINE} strokeWidth="2.4" />
            </g>
          ) : (
            <g transform="translate(226, 266) rotate(18)">
              <path d="M 0 -6 L 94 -9 L 112 0 L 94 9 L 0 6 Z" fill={lerpHex("#cbd5e1", "#f1f5f9", d)} stroke={OUTLINE} strokeWidth="2.5" />
              <path d="M 0 0 L 108 0" stroke="#64748b" strokeWidth="1.6" />
              <path d="M -6 -20 L 6 -16 L 4 16 L -6 20 Z" fill={lerpHex("#2563eb", "#cbd5e1", d)} stroke={OUTLINE} strokeWidth="2.4" />
              <rect x="-26" y="-5" width="22" height="10" rx="2" fill={lerpHex("#1e3a8a", "#94a3b8", d)} stroke={OUTLINE} strokeWidth="2.2" />
            </g>
          )}
        </g>

        {/* --- TÚNICA VERDE FACETADA LOW-POLY --- */}
        <g transform={`translate(0, ${breath})`}>
          {/* Falda de la túnica */}
          <path d="M 136 276 L 204 276 L 216 356 L 170 364 L 124 356 Z" fill={tunicMain} stroke={OUTLINE} strokeWidth="3.2" strokeLinejoin="bevel" />
          <path d="M 136 276 L 170 284 L 170 364 L 124 356 Z" fill={tunicDark} opacity="0.65" />
          <path d="M 170 284 L 204 276 L 216 356 L 170 364 Z" fill={tunicLight} opacity="0.35" />

          {/* Torso superior */}
          <path d="M 130 182 L 170 172 L 210 182 L 204 276 L 136 276 Z" fill={tunicMain} stroke={OUTLINE} strokeWidth="3.2" strokeLinejoin="bevel" />
          <path d="M 130 182 L 170 172 L 170 276 L 136 276 Z" fill={tunicDark} opacity="0.45" />
          {/* Cuello interior blanco */}
          <path d="M 154 176 L 170 202 L 186 176 Z" fill="#f8fafc" stroke={OUTLINE} strokeWidth="2.2" />
          {/* Correa cruzada + cinturón con hebilla */}
          <path d="M 138 180 L 154 178 L 204 272 L 188 274 Z" fill={beltBrown} stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="134" y="266" width="72" height="16" rx="2" fill={beltBrown} stroke={OUTLINE} strokeWidth="2.6" />
          <rect x="161" y="264" width="18" height="20" rx="2" fill={lerpHex("#f59e0b", "#e2e8f0", d)} stroke={OUTLINE} strokeWidth="2.2" />

          {/* Wireframe emergente al drenarse texturas */}
          <path
            d="M 130 182 L 204 276 M 210 182 L 136 276 M 170 172 L 170 364 M 136 276 L 216 356 M 204 276 L 124 356"
            stroke="#64748b"
            strokeWidth="1.1"
            opacity={wireOp}
          />

          {/* Brazo derecho */}
          <path d="M 206 186 L 234 228 L 228 268 L 208 264 L 212 232 L 196 206 Z" fill={tunicMain} stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="bevel" />
          <circle cx="220" cy="268" r="11" fill={skinMain} stroke={OUTLINE} strokeWidth="2.6" />

          {/* Brazo izquierdo + Escudo Hyliano */}
          <path d="M 134 186 L 106 232 L 116 266 L 134 258 L 126 232 L 144 206 Z" fill={tunicDark} stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="bevel" />
          <g transform="translate(82, 212) rotate(-8)">
            <path d="M 0 8 L 32 0 L 64 8 L 58 68 L 32 96 L 6 68 Z" fill={shieldBlue} stroke={OUTLINE} strokeWidth="3.2" strokeLinejoin="bevel" />
            <path d="M 6 12 L 32 5 L 58 12 L 53 64 L 32 88 L 11 64 Z" fill="none" stroke={shieldTrim} strokeWidth="3" />
            {/* Emblema geométrico trifuerza/ave */}
            <polygon points="32,18 22,34 42,34" fill={lerpHex("#facc15", "#e2e8f0", d)} opacity={1 - d * 0.7} />
            <path d="M 16 48 L 32 38 L 48 48 L 40 62 L 32 54 L 24 62 Z" fill={shieldEmblem} opacity={1 - d * 0.7} />
            <path d="M 0 8 L 58 68 M 64 8 L 6 68" stroke="#64748b" strokeWidth="1" opacity={wireOp} />
          </g>

          {/* --- CABEZA Y GORRO PUNTIAGUDO N64 --- */}
          {/* Gorro largo cayendo detrás */}
          <path d="M 152 104 L 94 128 L 76 164 L 118 150 L 146 132 Z" fill={tunicDark} stroke={OUTLINE} strokeWidth="3" strokeLinejoin="bevel" />
          <path d="M 152 104 L 76 164" stroke="#64748b" strokeWidth="1" opacity={wireOp} />

          {/* Cuello */}
          <rect x="160" y="156" width="20" height="24" fill={skinShadow} stroke={OUTLINE} strokeWidth="2.4" />
          {/* Orejas puntiagudas */}
          <path d="M 136 126 L 114 118 L 136 142 Z" fill={skinShadow} stroke={OUTLINE} strokeWidth="2.4" />
          <path d="M 204 126 L 226 118 L 204 142 Z" fill={skinMain} stroke={OUTLINE} strokeWidth="2.4" />

          {/* Cabeza poligonal */}
          <path d="M 138 112 L 154 94 L 186 94 L 202 112 L 198 148 L 170 166 L 142 148 Z" fill={skinMain} stroke={OUTLINE} strokeWidth="3" strokeLinejoin="bevel" />
          <path d="M 138 112 L 170 112 L 170 166 L 142 148 Z" fill={skinShadow} opacity="0.38" />
          <path d="M 138 112 L 198 148 M 202 112 L 142 148" stroke="#64748b" strokeWidth="0.9" opacity={wireOp} />

          {/* Rostro (se desvanece completamente cuando textureDrain -> 1) */}
          <g opacity={faceOp}>
            <ellipse cx="158" cy="130" rx="5.5" ry="6.5" fill="#ffffff" stroke={OUTLINE} strokeWidth="2" />
            <ellipse cx="184" cy="130" rx="5.5" ry="6.5" fill="#ffffff" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="159" cy="130" r="3" fill="#1d4ed8" />
            <circle cx="185" cy="130" r="3" fill="#1d4ed8" />
            <path d="M 150 120 L 166 122 M 176 122 L 192 120" stroke={hairShadow} strokeWidth="3" strokeLinecap="round" />
            <path d="M 164 150 L 178 149" stroke={OUTLINE} strokeWidth="2.6" strokeLinecap="round" />
          </g>

          {/* Cabello rubio facetado */}
          <path d="M 134 114 L 154 98 L 170 118 L 188 98 L 206 114 L 198 134 L 188 118 L 172 128 L 156 116 L 142 134 Z" fill={hairMain} stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="bevel" />
          {/* Corona del gorro verde */}
          <path d="M 134 110 L 150 82 L 190 82 L 206 110 L 170 102 Z" fill={tunicMain} stroke={OUTLINE} strokeWidth="3" strokeLinejoin="bevel" />
        </g>

        {/* Fragmentos blancos desprendiéndose mientras textureDrain está activo (0.15..0.95) */}
        {d > 0.12 && d < 0.98 && (
          <g>
            {[0, 1, 2, 3, 4, 5, 6].map((k) => {
              const rx = 120 + random(`ld-x-${k}`) * 110;
              const ry = 120 + random(`ld-y-${k}`) * 260 - ((frame * 2 + k * 25) % 80);
              return (
                <polygon
                  key={k}
                  points={`${rx},${ry} ${rx + 10},${ry + 6} ${rx - 4},${ry + 12}`}
                  fill={k % 2 === 0 ? "#22c55e" : "#dc2626"}
                  opacity={0.75}
                />
              );
            })}
          </g>
        )}
      </g>
    </g>
  );
};

/* ============================================================================
   2. KokiriNpcRow — Aldeanos congelados en pose T mirando a un punto fijo
   ============================================================================ */
export interface KokiriNpcRowProps {
  count?: number;
  lookDirection?: "left" | "right" | "center";
  x?: number;
  y?: number;
  scale?: number;
}

export const KokiriNpcRow: React.FC<KokiriNpcRowProps> = ({
  count = 4,
  lookDirection = "center",
  x = 0,
  y = 0,
  scale = 1,
}) => {
  const hairColors = ["#7c2d12", "#ca8a04", "#1e3a8a", "#991b1b", "#4c1d95"];
  const eyeShift = lookDirection === "left" ? -4 : lookDirection === "right" ? 4 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {Array.from({ length: count }, (_, idx) => {
        const cx = idx * 170;
        const hCol = hairColors[idx % hairColors.length];
        return (
          <g key={idx} transform={`translate(${cx}, 0)`}>
            {/* Sombra */}
            <ellipse cx="80" cy="242" rx="44" ry="8" fill="#02040a" opacity="0.55" />
            {/* Piernas rígidas juntas */}
            <path d="M 66 174 L 77 174 L 76 236 L 67 236 Z" fill="#78350f" stroke={OUTLINE} strokeWidth="2.4" />
            <path d="M 83 174 L 94 174 L 93 236 L 84 236 Z" fill="#5c280b" stroke={OUTLINE} strokeWidth="2.4" />
            {/* Túnica verde low-poly */}
            <path d="M 58 96 L 102 96 L 110 176 L 50 176 Z" fill="#166534" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="bevel" />
            <path d="M 58 96 L 80 96 L 80 176 L 50 176 Z" fill="#14532d" opacity="0.55" />
            <rect x="54" y="142" width="52" height="10" fill="#451a03" stroke={OUTLINE} strokeWidth="2" />
            {/* Brazos rígidos horizontales en pose T exacta */}
            <path d="M 58 98 L 4 102 L 4 114 L 58 116 Z" fill="#15803d" stroke={OUTLINE} strokeWidth="2.4" />
            <path d="M 102 98 L 156 102 L 156 114 L 102 116 Z" fill="#166534" stroke={OUTLINE} strokeWidth="2.4" />
            <rect x="-4" y="102" width="12" height="11" fill="#e6be9e" stroke={OUTLINE} strokeWidth="2" />
            <rect x="152" y="102" width="12" height="11" fill="#e6be9e" stroke={OUTLINE} strokeWidth="2" />
            {/* Cabeza girada / mirando fijamente */}
            <path d="M 58 56 L 68 42 L 92 42 L 102 56 L 98 86 L 80 96 L 62 86 Z" fill="#edc7a8" stroke={OUTLINE} strokeWidth="2.6" />
            {/* Cabello */}
            <path d="M 54 60 L 62 36 L 98 36 L 106 60 L 94 52 L 80 60 L 66 52 Z" fill={hCol} stroke={OUTLINE} strokeWidth="2.4" />
            {/* Ojos abiertos e inmóviles mirando al objetivo */}
            <circle cx={71 + eyeShift * 0.5} cy="69" r="3.6" fill="#ffffff" stroke={OUTLINE} strokeWidth="1.5" />
            <circle cx={89 + eyeShift * 0.5} cy="69" r="3.6" fill="#ffffff" stroke={OUTLINE} strokeWidth="1.5" />
            <circle cx={71 + eyeShift} cy="69" r="1.8" fill="#090c12" />
            <circle cx={89 + eyeShift} cy="69" r="1.8" fill="#090c12" />
            <line x1="74" y1="83" x2="86" y2="83" stroke={OUTLINE} strokeWidth="2" />
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
   3. MultiGameCameos — Mega Man Legends, Pokémon (000) y Portal ("TE VEO")
   ViewBox por tarjeta: 0 0 360 250
   ============================================================================ */
export interface MultiGameCameoProps {
  game: "megaman" | "pokemon" | "portal";
  x?: number;
  y?: number;
  scale?: number;
  frameOverride?: number;
}

export const MultiGameCameos: React.FC<MultiGameCameoProps> = ({
  game,
  x = 0,
  y = 0,
  scale = 1,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const pulse = 0.6 + 0.4 * Math.sin(frame * 0.14);

  if (game === "megaman") {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        {/* Marco consola PS1/N64 */}
        <rect x="0" y="0" width="360" height="250" rx="10" fill="#0b1320" stroke="#38bdf8" strokeWidth="3.5" />
        {/* Pasillo de ruinas 3D poligonal */}
        <polygon points="10,10 110,70 110,180 10,240" fill="#172538" stroke="#334155" strokeWidth="1.5" />
        <polygon points="350,10 250,70 250,180 350,240" fill="#111d2e" stroke="#334155" strokeWidth="1.5" />
        <polygon points="110,180 250,180 350,240 10,240" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
        <rect x="110" y="70" width="140" height="110" fill="#050810" stroke="#334155" strokeWidth="1.5" />
        {/* La Princesa al fondo del pasillo en pose T */}
        <g transform="translate(180, 128) scale(0.55)">
          <line x1="-28" y1="-10" x2="28" y2="-10" stroke="#f8fafc" strokeWidth="5" />
          <polygon points="0,-24 -16,38 16,38" fill="#f1f5f9" />
          <circle cx="0" cy="-34" r="9" fill="#f8fafc" />
          <path d="M -11 -40 L 11 -40 L 14 -20 L 8 -20 L 6 -34 L -6 -34 L -8 -20 L -14 -20 Z" fill="#dc2626" />
        </g>
        {/* Silueta robótica azul estilo Mega Man Legends en primer plano */}
        <g transform="translate(68, 124)">
          <path d="M 16 14 L 44 14 L 50 64 L 10 64 Z" fill="#2563eb" stroke={OUTLINE} strokeWidth="2.6" />
          <path d="M 18 64 L 26 112 L 10 112 Z" fill="#1d4ed8" stroke={OUTLINE} strokeWidth="2.4" />
          <path d="M 42 64 L 50 112 L 34 112 Z" fill="#1d4ed8" stroke={OUTLINE} strokeWidth="2.4" />
          {/* Cañón buster azul */}
          <path d="M 44 26 L 82 22 L 82 40 L 44 40 Z" fill="#3b82f6" stroke={OUTLINE} strokeWidth="2.4" />
          <ellipse cx="82" cy="31" rx="4" ry="8" fill="#0f172a" stroke="#93c5fd" strokeWidth="1.5" />
          {/* Casco azul */}
          <circle cx="30" cy="0" r="18" fill="#2563eb" stroke={OUTLINE} strokeWidth="2.6" />
          <rect x="24" y="-16" width="12" height="10" fill="#60a5fa" />
        </g>
        {/* Etiqueta HUD */}
        <rect x="14" y="14" width="154" height="24" rx="4" fill="rgba(2,6,23,0.85)" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="24" y="31" fill="#7dd3fc" fontSize="13" fontWeight="800" fontFamily="monospace">MEGA MAN LEGENDS</text>
      </g>
    );
  }

  if (game === "pokemon") {
    const glitchShift = Math.sin(frame * 0.6) * 3;
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        {/* Pantalla retro portátil verde-gris corrupta */}
        <rect x="0" y="0" width="360" height="250" rx="10" fill="#0f172a" stroke="#a3e635" strokeWidth="3.5" />
        <rect x="12" y="12" width="336" height="226" rx="4" fill="#d9e3c6" stroke="#1e293b" strokeWidth="2.5" />
        {/* HUD Enemigo 000 */}
        <rect x="24" y="24" width="150" height="44" rx="3" fill="#eef2e0" stroke="#1e293b" strokeWidth="2.5" />
        <text x="34" y="42" fill="#0f172a" fontSize="15" fontWeight="900" fontFamily="monospace">000    Lv???</text>
        <rect x="34" y="50" width="124" height="9" fill="#1e293b" />
        <rect x="36" y="52" width="106" height="5" fill="#dc2626" />
        {/* Plataforma enemiga */}
        <ellipse cx="264" cy="126" rx="58" ry="14" fill="#a3b590" stroke="#4b5a3c" strokeWidth="2" />
        {/* Sprite borroso/corrupto sin rostro de la Princesa */}
        <g transform={`translate(${264 + glitchShift}, 82)`}>
          <rect x="-26" y="-8" width="52" height="8" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
          <polygon points="0,-16 -18,40 18,40" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
          <rect x="-10" y="-32" width="20" height="18" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <rect x="-14" y="-36" width="28" height="10" fill="#b91c1c" />
          <rect x="-14" y="-26" width="5" height="20" fill="#b91c1c" />
          <rect x="9" y="-26" width="5" height="20" fill="#b91c1c" />
          {/* Bloques glitch pixelados */}
          <rect x="-32" y="-18" width="10" height="6" fill="#dc2626" opacity="0.8" />
          <rect x="20" y="10" width="14" height="6" fill="#0f172a" opacity="0.7" />
        </g>
        {/* Silueta trasera jugador/criatura */}
        <path d="M 38 174 L 64 128 L 106 132 L 122 174 Z" fill="#334155" stroke="#0f172a" strokeWidth="2.5" />
        {/* Cuadro de texto combate Pokémon */}
        <rect x="20" y="176" width="320" height="54" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
        <text x="34" y="200" fill="#0f172a" fontSize="14" fontWeight="800" fontFamily="monospace">¡000 APARECIÓ SIN ROSTRO!</text>
        <text x="34" y="220" fill="#b91c1c" fontSize="13" fontWeight="800" fontFamily="monospace">NO PUEDES ESCAPAR...</text>
      </g>
    );
  }

  // game === "portal"
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="0" y="0" width="360" height="250" rx="10" fill="#0a0f18" stroke="#ef4444" strokeWidth="3.5" />
      {/* Cámara de pruebas oscura con paneles blancos geométricos */}
      <rect x="12" y="12" width="336" height="226" fill="#111827" />
      <path d="M 12 72 L 348 72 M 12 142 L 348 142 M 120 12 L 120 238 M 240 12 L 240 238" stroke="#1f2937" strokeWidth="2" />
      {/* Rayo láser rojo desde la torreta */}
      <line x1="168" y1="112" x2="348" y2="112" stroke="#ef4444" strokeWidth="3" opacity={pulse} />
      <line x1="168" y1="112" x2="348" y2="112" stroke="#fca5a5" strokeWidth="1" />
      {/* Ondas sonoras emitidas */}
      {[1, 2, 3].map((r) => (
        <path
          key={r}
          d={`M ${192 + r * 24} ${84 - r * 8} Q ${206 + r * 28} 112 ${192 + r * 24} ${140 + r * 8}`}
          fill="none"
          stroke="#ef4444"
          strokeWidth="2.6"
          opacity={Math.max(0.2, pulse - r * 0.18)}
        />
      ))}
      {/* Torreta blanca de Portal */}
      <g transform="translate(120, 56)">
        {/* Patas trípode */}
        <path d="M 28 118 L 8 172 M 46 122 L 46 176 M 64 118 L 86 172" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
        <path d="M 28 118 L 8 172 M 64 118 L 86 172" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
        {/* Alas laterales abiertas con cañones */}
        <path d="M 2 34 L 22 40 L 22 96 L 2 104 Z" fill="#e2e8f0" stroke={OUTLINE} strokeWidth="2.6" />
        <path d="M 90 34 L 70 40 L 70 96 L 90 104 Z" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="2.6" />
        {/* Cuerpo ovoide blanco brillante */}
        <path d="M 22 22 Q 46 0 70 22 L 72 114 Q 46 130 20 114 Z" fill="#f8fafc" stroke={OUTLINE} strokeWidth="3" />
        <path d="M 46 12 L 46 122" stroke="#64748b" strokeWidth="2" />
        {/* Ojo óptico rojo brillante */}
        <circle cx="46" cy="56" r="13" fill="#090c12" stroke="#475569" strokeWidth="2" />
        <circle cx="46" cy="56" r="7.5" fill="#dc2626" />
        <circle cx="46" cy="56" r="3.2" fill="#fecaca" />
      </g>
      {/* Etiqueta texto "TE VEO" */}
      <rect x="214" y="34" width="122" height="36" rx="6" fill="rgba(127,29,29,0.88)" stroke="#f87171" strokeWidth="2" />
      <text x="275" y="58" textAnchor="middle" fill="#fef2f2" fontSize="19" fontWeight="900" fontFamily="monospace">"TE VEO"</text>
      <text x="24" y="32" fill="#94a3b8" fontSize="12" fontWeight="800" fontFamily="monospace">PORTAL // TEST_CHAMBER</text>
    </g>
  );
};

/* ============================================================================
   4. CaveAmalgamRig — Abominación de la cueva del directo de Daniel (70+ <path>)
   ViewBox referencia: 0 0 440 420, centro (220, 210)
   ============================================================================ */
export interface CaveAmalgamRigProps {
  x?: number;
  y?: number;
  scale?: number;
  frameOverride?: number;
}

export const CaveAmalgamRig: React.FC<CaveAmalgamRigProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const breathe = Math.sin(frame * 0.08) * 4;
  const eyePulse = 0.85 + 0.15 * Math.sin(frame * 0.22);

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Sombra densa de cueva debajo */}
      <ellipse cx="220" cy="378" rx="170" ry="26" fill="#020206" opacity="0.82" />

      {/* Extremidades poligonales de distintos NPCs sobresaliendo de la roca */}
      <g transform={`translate(0, ${breathe * 0.5})`}>
        {/* Brazo verde Kokiri sobresaliendo arriba-izquierda */}
        <path d="M 118 172 L 56 118 L 42 132 L 106 192 Z" fill="#166534" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="bevel" />
        <path d="M 56 118 L 28 96 L 18 112 L 42 132 Z" fill="#d8b498" stroke={OUTLINE} strokeWidth="2.6" />
        <path d="M 28 96 L 12 86 M 24 102 L 8 100 M 20 108 L 10 118" stroke="#d8b498" strokeWidth="4" strokeLinecap="round" />

        {/* Brazo azul/gris sobresaliendo abajo-izquierda */}
        <path d="M 104 268 L 36 292 L 44 312 L 116 286 Z" fill="#1e3a8a" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="bevel" />
        <path d="M 36 292 L 12 310 L 24 326 L 44 312 Z" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="2.6" />

        {/* Pierna/brazo marrón arriba-derecha */}
        <path d="M 318 164 L 382 108 L 396 124 L 330 186 Z" fill="#78350f" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="bevel" />
        <path d="M 382 108 L 408 86 L 420 102 L 396 124 Z" fill="#e2c0a4" stroke={OUTLINE} strokeWidth="2.6" />
        <path d="M 408 86 L 426 76 M 414 94 L 432 94 M 418 102 L 430 112" stroke="#e2c0a4" strokeWidth="4" strokeLinecap="round" />

        {/* Brazo blanco sin textura (eco de la Princesa) abajo-derecha */}
        <path d="M 332 256 L 406 274 L 400 294 L 324 276 Z" fill="#f1f5f9" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="bevel" />
        <path d="M 332 256 L 400 294" stroke="#64748b" strokeWidth="1.2" />
        <path d="M 406 274 L 430 282 L 424 298 L 400 294 Z" fill="#e2e8f0" stroke={OUTLINE} strokeWidth="2.4" />

        {/* Mano saliendo por la parte superior */}
        <path d="M 204 102 L 194 46 L 216 42 L 226 98 Z" fill="#3f3f46" stroke={OUTLINE} strokeWidth="2.8" />
        <path d="M 194 46 L 184 20 L 204 16 L 216 42 Z" fill="#d6b49c" stroke={OUTLINE} strokeWidth="2.5" />
      </g>

      {/* Masa central de roca low-poly grotesca */}
      <g transform={`translate(0, ${breathe})`}>
        <path
          d="M 118 128 L 182 88 L 266 94 L 332 138 L 352 224 L 324 316 L 246 354 L 146 344 L 94 274 L 88 188 Z"
          fill="#272026"
          stroke={OUTLINE}
          strokeWidth="4"
          strokeLinejoin="bevel"
        />
        {/* Facetas poligonales de roca volcánica y grietas carmesí */}
        <path d="M 118 128 L 182 88 L 196 178 L 88 188 Z" fill="#3b313a" stroke="#181217" strokeWidth="1.8" />
        <path d="M 182 88 L 266 94 L 248 176 L 196 178 Z" fill="#322831" stroke="#181217" strokeWidth="1.8" />
        <path d="M 266 94 L 332 138 L 352 224 L 248 176 Z" fill="#221a21" stroke="#181217" strokeWidth="1.8" />
        <path d="M 88 188 L 196 178 L 164 282 L 94 274 Z" fill="#2e242d" stroke="#181217" strokeWidth="1.8" />
        <path d="M 196 178 L 248 176 L 278 278 L 164 282 Z" fill="#181118" stroke="#181217" strokeWidth="1.8" />
        <path d="M 248 176 L 352 224 L 324 316 L 278 278 Z" fill="#1e161d" stroke="#181217" strokeWidth="1.8" />
        <path d="M 94 274 L 164 282 L 146 344 Z" fill="#241c23" stroke="#181217" strokeWidth="1.8" />
        <path d="M 164 282 L 278 278 L 246 354 L 146 344 Z" fill="#1b141a" stroke="#181217" strokeWidth="1.8" />
        <path d="M 278 278 L 324 316 L 246 354 Z" fill="#140f14" stroke="#181217" strokeWidth="1.8" />

        {/* Grietas rojas poligonales asimétricas (sin forma de boca) */}
        <path
          d="M 118 136 L 162 172 L 132 238 M 320 150 L 278 186 L 314 264 M 156 296 L 182 340 M 284 286 L 258 338"
          stroke="#991b1b"
          strokeWidth="2.6"
          fill="none"
          opacity="0.82"
        />

        {/* Cavidad oscura central irregular donde brillan los DOS ENORMES OJOS FIJOS */}
        <path
          d="M 122 176 L 188 158 L 236 168 L 318 172 L 308 262 L 234 252 L 178 268 L 130 250 Z"
          fill="#030205"
          stroke="#450a0a"
          strokeWidth="3"
        />

        {/* Ojo Izquierdo gigante, hundido e inmóvil */}
        <g opacity={eyePulse}>
          <ellipse cx="178" cy="212" rx="34" ry="26" fill="#e2e8f0" stroke="#090c12" strokeWidth="4" />
          <ellipse cx="178" cy="212" rx="28" ry="20" fill="#f8fafc" />
          {/* Venas rojas intensas */}
          <path d="M 150 206 L 164 212 M 154 222 L 166 218 M 204 204 L 192 212 M 202 222 L 190 218" stroke="#dc2626" strokeWidth="2" />
          {/* Pupila minúscula hipnótica */}
          <circle cx="180" cy="212" r="5.5" fill="#050508" />
          <circle cx="177" cy="209" r="1.8" fill="#ffffff" />
        </g>

        {/* Ojo Derecho gigante, hundido e inmóvil */}
        <g opacity={eyePulse}>
          <ellipse cx="262" cy="210" rx="34" ry="26" fill="#e2e8f0" stroke="#090c12" strokeWidth="4" />
          <ellipse cx="262" cy="210" rx="28" ry="20" fill="#f8fafc" />
          <path d="M 290 204 L 276 210 M 286 220 L 274 216 M 236 202 L 248 210 M 238 220 L 250 216" stroke="#dc2626" strokeWidth="2" />
          <circle cx="260" cy="210" r="5.5" fill="#050508" />
          <circle cx="257" cy="207" r="1.8" fill="#ffffff" />
        </g>
      </g>
    </g>
  );
};
