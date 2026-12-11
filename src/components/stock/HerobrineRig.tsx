import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

/**
 * HerobrineRig v11 — Entidad VIP Volumétrica 2.5D (Minecraft Alpha Horror)
 *
 * - ViewBox interno: "0 0 420 620" | Centro X: 210 | Piso: y = 576
 * - Geometría cúbica 2.5D real (cara frontal + plano lateral sombreado + bisel superior)
 *   en cabeza, torso, brazos, piernas y botas, con mosaico pixelado estilizado
 *   en cabello castaño oscuro, piel bronceada, camisa turquesa clásica, pantalón
 *   azul índigo y zapatos grises.
 * - SIN etiqueta de nombre flotante.
 * - Ojos rectangulares blanco puro con resplandor volumétrico frío que corta la niebla.
 * - 100+ <path> vectoriales limpios (CERO rectángulos planos simples).
 */

export type HerobrineMode =
  | "fog_stare"
  | "turn_head_watch"
  | "lava_room_reveal"
  | "shadow_stalker";

export interface HerobrineRigProps {
  mode?: HerobrineMode;
  x?: number;
  y?: number;
  scale?: number;
  facing?: "left" | "right";
  opacity?: number;
  eyeGlowIntensity?: number;
  /** 0..1 para girar la cabeza hacia la cámara en modo turn_head_watch */
  headTurnProgress?: number;
  /** 0..1 para desvanecerse gradualmente en la niebla */
  vanishProgress?: number;
  showContactShadow?: boolean;
  frameOverride?: number;
}

const OUTLINE = "#070a10";

interface Cube25DProps {
  x: number;
  y: number;
  w: number;
  h: number;
  dx: number;
  dy: number;
  front: string;
  side: string;
  top: string;
  strokeWidth?: number;
  rimColor?: string;
  rimOpacity?: number;
}

/** Cuboide 2.5D con cara frontal, cara lateral derecha/izquierda y plano superior biselado */
const VoxelBox25D: React.FC<Cube25DProps> = ({
  x,
  y,
  w,
  h,
  dx,
  dy,
  front,
  side,
  top,
  strokeWidth = 2.6,
  rimColor,
  rimOpacity = 0.65,
}) => {
  // Plano superior (visible cuando dy < 0)
  const topPath = `M ${x} ${y} L ${x + dx} ${y + dy} L ${x + w + dx} ${y + dy} L ${x + w} ${y} Z`;
  // Plano lateral (visible en lado derecho si dx > 0, izquierdo si dx < 0)
  const sidePath =
    dx >= 0
      ? `M ${x + w} ${y} L ${x + w + dx} ${y + dy} L ${x + w + dx} ${y + h + dy} L ${x + w} ${y + h} Z`
      : `M ${x} ${y} L ${x + dx} ${y + dy} L ${x + dx} ${y + h + dy} L ${x} ${y + h} Z`;
  const frontPath = `M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z`;

  return (
    <g>
      <path d={topPath} fill={top} stroke={OUTLINE} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path d={sidePath} fill={side} stroke={OUTLINE} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path d={frontPath} fill={front} stroke={OUTLINE} strokeWidth={strokeWidth} strokeLinejoin="round" />
      {rimColor && (
        <path
          d={
            dx >= 0
              ? `M ${x} ${y + h} L ${x} ${y} L ${x + w} ${y}`
              : `M ${x + w} ${y + h} L ${x + w} ${y} L ${x} ${y}`
          }
          fill="none"
          stroke={rimColor}
          strokeWidth={2.4}
          strokeLinecap="round"
          opacity={rimOpacity}
        />
      )}
    </g>
  );
};

/** Parche pixelado en perspectiva frontal */
const PxFront: React.FC<{ x: number; y: number; w: number; h: number; fill: string; opacity?: number }> = ({
  x,
  y,
  w,
  h,
  fill,
  opacity = 1,
}) => <path d={`M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z`} fill={fill} opacity={opacity} />;

/** Parche pixelado inclinado en cara lateral 2.5D */
const PxSide: React.FC<{
  x: number;
  y: number;
  wFrac: number;
  h: number;
  dx: number;
  dy: number;
  fill: string;
  opacity?: number;
}> = ({ x, y, wFrac, h, dx, dy, fill, opacity = 1 }) => {
  const ox = dx * wFrac;
  const oy = dy * wFrac;
  return (
    <path
      d={`M ${x} ${y} L ${x + ox} ${y + oy} L ${x + ox} ${y + h + oy} L ${x} ${y + h} Z`}
      fill={fill}
      opacity={opacity}
    />
  );
};

export const HerobrineRig: React.FC<HerobrineRigProps> = ({
  mode = "fog_stare",
  x = 0,
  y = 0,
  scale = 1,
  facing = "right",
  opacity = 1,
  eyeGlowIntensity = 1,
  headTurnProgress,
  vanishProgress = 0,
  showContactShadow = true,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const isLava = mode === "lava_room_reveal";
  const isStalker = mode === "shadow_stalker";
  const isTurning = mode === "turn_head_watch";

  // Respiración casi imperceptible e inquietante (inmovilidad antinatural)
  const eerieFloat = Math.sin(frame * 0.045) * 1.4;
  const eyePulse = (0.88 + 0.14 * Math.sin(frame * 0.11)) * eyeGlowIntensity;
  const lavaFlicker = 0.85 + 0.15 * Math.sin(frame * 0.24) * Math.cos(frame * 0.13);

  // Progreso de giro lento de cabeza (0 = 3/4 mirando costado, 1 = mirando directo a cámara)
  const turnP =
    headTurnProgress !== undefined
      ? Math.max(0, Math.min(1, headTurnProgress))
      : isTurning
        ? interpolate(frame % 150, [10, 85], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 0.72;

  // Profundidad 2.5D de cuerpo y cabeza
  const bodyDx = 26;
  const bodyDy = -14;
  const headDx = interpolate(turnP, [0, 1], [32, 14]);
  const headDy = interpolate(turnP, [0, 1], [-16, -12]);
  const faceShiftX = interpolate(turnP, [0, 1], [-8, 0]);

  const rimColor = isLava ? "#fb923c" : "#cbd5e1";
  const rimOpacity = isLava ? 0.85 * lavaFlicker : 0.62;

  const finalOpacity = opacity * Math.max(0, 1 - vanishProgress);
  const flipX = facing === "left" ? -1 : 1;

  // Paleta clásica Herobrine / Steve Alpha con atmósfera sombreada
  const skinFront = isLava ? "#b88463" : "#ae8265";
  const skinSide = isLava ? "#7c4a32" : "#77543e";
  const skinTop = isLava ? "#c89572" : "#c19678";
  const hairFront = "#2d1d14";
  const hairSide = "#1a100a";
  const hairTop = "#3d281c";

  const shirtFront = isLava ? "#197f85" : "#17898f";
  const shirtSide = isLava ? "#0d4a50" : "#0e5a60";
  const shirtTop = isLava ? "#2bb3b8" : "#26aeb3";

  const pantsFront = isLava ? "#2b2d7a" : "#303382";
  const pantsSide = isLava ? "#181a4a" : "#1c1e54";
  const pantsTop = "#3f43a3";

  const bootFront = "#575c68";
  const bootSide = "#323640";
  const bootTop = "#737987";

  const uid = `hb_${mode}`;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale})`}
      opacity={finalOpacity}
    >
      <defs>
        <radialGradient id={`${uid}_eyeGlow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="28%" stopColor="#e0f2fe" stopOpacity="0.88" />
          <stop offset="62%" stopColor="#bae6fd" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#94a3b8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}_aura`} cx="50%" cy="42%" r="54%">
          <stop offset="0%" stopColor={isLava ? "#ea580c" : "#cbd5e1"} stopOpacity={isLava ? 0.36 : 0.16} />
          <stop offset="60%" stopColor={isLava ? "#9a3412" : "#64748b"} stopOpacity="0.06" />
          <stop offset="100%" stopColor="#020617" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}_lavaRise`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#fb923c" stopOpacity={0.72 * lavaFlicker} />
          <stop offset="45%" stopColor="#ea580c" stopOpacity={0.28 * lavaFlicker} />
          <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${uid}_fogFade`} cx="50%" cy="62%" r="54%">
          <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.52" />
          <stop offset="52%" stopColor="#94a3b8" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#94a3b8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g transform={`translate(210, 0) scale(${flipX}, 1) translate(-210, 0)`}>
        {/* Halo ambiental detrás de la silueta */}
        <path
          d="M 40 280 C 40 90, 380 90, 380 280 C 380 510, 40 510, 40 280 Z"
          fill={`url(#${uid}_aura)`}
        />

        {/* Sombra de contacto sólida en el piso (y = 576) */}
        {showContactShadow && (
          <g>
            <path
              d="M 118 576 C 118 560, 320 560, 320 576 C 320 594, 118 594, 118 576 Z"
              fill="#02040a"
              opacity="0.72"
            />
            <path
              d="M 142 576 C 142 567, 294 567, 294 576 C 294 585, 142 585, 142 576 Z"
              fill={isLava ? "#7c2d12" : "#0f172a"}
              opacity="0.45"
            />
          </g>
        )}

        {/* ===== PIERNA DERECHA (TRASERA) ===== */}
        <g>
          <VoxelBox25D
            x={210}
            y={386}
            w={54}
            h={186}
            dx={bodyDx}
            dy={bodyDy}
            front={pantsFront}
            side={pantsSide}
            top={pantsTop}
            rimColor={isLava ? "#f97316" : undefined}
            rimOpacity={0.45}
          />
          {/* Textura pixelada pantalón derecho */}
          <PxFront x={212} y={396} w={18} h={34} fill="#262869" opacity={0.85} />
          <PxFront x={242} y={422} w={20} h={42} fill="#3c4099" opacity={0.45} />
          <PxFront x={216} y={468} w={22} h={32} fill="#1f2159" opacity={0.7} />
          <PxSide x={264} y={418} wFrac={0.95} h={46} dx={bodyDx} dy={bodyDy} fill="#121438" opacity={0.75} />
          {/* Bota derecha 2.5D */}
          <VoxelBox25D
            x={210}
            y={534}
            w={54}
            h={38}
            dx={bodyDx}
            dy={bodyDy}
            front={bootFront}
            side={bootSide}
            top={bootTop}
            strokeWidth={2.4}
          />
          <PxFront x={212} y={558} w={50} h={12} fill="#373c47" />
          <PxFront x={214} y={538} w={18} h={12} fill="#7e8596" opacity={0.55} />
        </g>

        {/* ===== PIERNA IZQUIERDA (DELANTERA) ===== */}
        <g>
          <VoxelBox25D
            x={152}
            y={386}
            w={56}
            h={186}
            dx={bodyDx * 0.4}
            dy={bodyDy * 0.4}
            front={pantsFront}
            side={pantsSide}
            top={pantsTop}
            rimColor={rimColor}
            rimOpacity={rimOpacity * 0.65}
          />
          {/* Textura pixelada pantalón izquierdo */}
          <PxFront x={156} y={394} w={20} h={36} fill="#3f43a3" opacity={0.5} />
          <PxFront x={182} y={418} w={22} h={44} fill="#212361" opacity={0.75} />
          <PxFront x={158} y={466} w={18} h={38} fill="#252766" opacity={0.65} />
          <PxFront x={184} y={492} w={20} h={28} fill="#3b3f9c" opacity={0.35} />
          {/* Bota izquierda 2.5D */}
          <VoxelBox25D
            x={152}
            y={534}
            w={56}
            h={38}
            dx={bodyDx * 0.4}
            dy={bodyDy * 0.4}
            front={bootFront}
            side={bootSide}
            top={bootTop}
            strokeWidth={2.4}
          />
          <PxFront x={154} y={558} w={52} h={12} fill="#2e323b" />
          <PxFront x={156} y={538} w={22} h={12} fill="#8a92a3" opacity={0.5} />
        </g>

        {/* ===== BRAZO DERECHO (TRASERO) ===== */}
        <g transform={`translate(0, ${eerieFloat * 0.8})`}>
          {/* Manga camisa */}
          <VoxelBox25D
            x={262}
            y={214}
            w={46}
            h={72}
            dx={bodyDx}
            dy={bodyDy}
            front={shirtFront}
            side={shirtSide}
            top={shirtTop}
          />
          <PxFront x={265} y={220} w={16} h={24} fill="#24a4aa" opacity={0.5} />
          <PxFront x={286} y={248} w={18} h={32} fill="#0e6469" opacity={0.7} />
          <PxSide x={308} y={226} wFrac={0.95} h={36} dx={bodyDx} dy={bodyDy} fill="#0a444a" opacity={0.75} />
          {/* Antebrazo piel */}
          <VoxelBox25D
            x={262}
            y={286}
            w={46}
            h={118}
            dx={bodyDx}
            dy={bodyDy}
            front={skinFront}
            side={skinSide}
            top={skinTop}
          />
          <PxFront x={266} y={294} w={16} h={32} fill="#c49779" opacity={0.45} />
          <PxFront x={286} y={338} w={18} h={38} fill="#8a6249" opacity={0.6} />
          <PxFront x={264} y={386} w={42} h={14} fill="#7d5841" opacity={0.65} />
          <PxSide x={308} y={310} wFrac={0.92} h={58} dx={bodyDx} dy={bodyDy} fill="#5c3e2c" opacity={0.7} />
        </g>

        {/* ===== TORSO 2.5D ===== */}
        <g transform={`translate(0, ${eerieFloat})`}>
          <VoxelBox25D
            x={150}
            y={214}
            w={114}
            h={176}
            dx={bodyDx}
            dy={bodyDy}
            front={shirtFront}
            side={shirtSide}
            top={shirtTop}
            rimColor={rimColor}
            rimOpacity={rimOpacity}
          />
          {/* Cuello en V piel clásica de Steve/Herobrine */}
          <path
            d="M 184 214 L 230 214 L 230 228 L 218 228 L 218 242 L 196 242 L 196 228 L 184 228 Z"
            fill={skinFront}
            stroke={OUTLINE}
            strokeWidth="2"
          />
          <PxFront x={196} y={226} w={22} h={14} fill="#8a6249" opacity={0.55} />

          {/* Mosaico pixelado estilizado de la camisa turquesa */}
          <PxFront x={154} y={222} w={26} h={28} fill="#29b3b8" opacity={0.48} />
          <PxFront x={236} y={224} w={24} h={32} fill="#10696e" opacity={0.62} />
          <PxFront x={164} y={262} w={30} h={32} fill="#13757a" opacity={0.55} />
          <PxFront x={208} y={272} w={36} h={28} fill="#25a9ae" opacity={0.35} />
          <PxFront x={154} y={310} w={40} h={34} fill="#0e6166" opacity={0.68} />
          <PxFront x={222} y={316} w={38} h={36} fill="#10666b" opacity={0.6} />
          {/* Dobladillo asimétrico inferior clásico de la camisa */}
          <path
            d="M 152 368 L 196 368 L 196 382 L 240 382 L 240 374 L 262 374 L 262 388 L 152 388 Z"
            fill="#12555c"
            opacity="0.78"
          />
          <PxSide x={264} y={232} wFrac={0.94} h={42} dx={bodyDx} dy={bodyDy} fill="#0a444a" opacity={0.68} />
          <PxSide x={264} y={306} wFrac={0.94} h={52} dx={bodyDx} dy={bodyDy} fill="#09383d" opacity={0.72} />
          {/* Reflejo inferior de lava sobre el torso en lava_room_reveal */}
          {isLava && (
            <path
              d="M 152 292 L 262 292 L 262 388 L 152 388 Z"
              fill={`url(#${uid}_lavaRise)`}
            />
          )}
        </g>

        {/* ===== BRAZO IZQUIERDO (DELANTERO) ===== */}
        <g transform={`translate(0, ${eerieFloat * 0.9})`}>
          {/* Manga camisa */}
          <VoxelBox25D
            x={102}
            y={214}
            w={48}
            h={72}
            dx={bodyDx * 0.42}
            dy={bodyDy * 0.42}
            front={shirtFront}
            side={shirtSide}
            top={shirtTop}
            rimColor={rimColor}
            rimOpacity={rimOpacity * 0.85}
          />
          <PxFront x={106} y={220} w={18} h={28} fill="#29b8bd" opacity={0.5} />
          <PxFront x={128} y={248} w={18} h={32} fill="#0f6469" opacity={0.65} />
          {/* Antebrazo piel */}
          <VoxelBox25D
            x={102}
            y={286}
            w={48}
            h={118}
            dx={bodyDx * 0.42}
            dy={bodyDy * 0.42}
            front={skinFront}
            side={skinSide}
            top={skinTop}
            rimColor={rimColor}
            rimOpacity={rimOpacity * 0.55}
          />
          <PxFront x={106} y={294} w={18} h={34} fill="#c99c7f" opacity={0.45} />
          <PxFront x={128} y={334} w={18} h={38} fill="#886047" opacity={0.6} />
          <PxFront x={104} y={386} w={44} h={14} fill="#76513c" opacity={0.72} />
          {isLava && (
            <path
              d="M 104 330 L 148 330 L 148 402 L 104 402 Z"
              fill={`url(#${uid}_lavaRise)`}
            />
          )}
        </g>

        {/* ===== CABEZA CÚBICA 2.5D (SIN NAMETAG) ===== */}
        <g transform={`translate(0, ${eerieFloat * 1.15})`}>
          {/* Sombra proyectada bajo la barbilla sobre el cuello */}
          <path
            d="M 158 214 L 256 214 L 266 226 L 166 226 Z"
            fill="#05080f"
            opacity="0.55"
          />

          {/* Cubo principal de la cabeza (112x112 frontal + profundidad dinámica por turnP) */}
          <VoxelBox25D
            x={150}
            y={102}
            w={112}
            h={112}
            dx={headDx}
            dy={headDy}
            front={skinFront}
            side={skinSide}
            top={hairTop}
            strokeWidth={3}
            rimColor={rimColor}
            rimOpacity={rimOpacity * 0.9}
          />

          {/* Cabello superior frontal y patillas pixeladas clásicas */}
          <path
            d="M 150 102 L 262 102 L 262 142 L 248 142 L 248 128 L 164 128 L 164 142 L 150 142 Z"
            fill={hairFront}
            stroke={OUTLINE}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Mechones pixelados sobre la frente */}
          <PxFront x={156} y={106} w={22} h={14} fill="#3f2a1d" opacity={0.85} />
          <PxFront x={190} y={108} w={28} h={14} fill="#21140d" opacity={0.8} />
          <PxFront x={230} y={106} w={26} h={16} fill="#3a261a" opacity={0.75} />
          <PxFront x={152} y={128} w={12} h={16} fill="#1f130c" />
          <PxFront x={250} y={128} w={12} h={16} fill="#1f130c" />

          {/* Cabello en cara lateral derecha 2.5D */}
          <PxSide x={262} y={102} wFrac={1} h={42} dx={headDx} dy={headDy} fill={hairSide} />
          <PxSide x={262} y={142} wFrac={0.68} h={22} dx={headDx} dy={headDy} fill="#22150e" />
          <PxSide x={262 + headDx * 0.55} y={142 + headDy * 0.55} wFrac={0.45} h={44} dx={headDx} dy={headDy} fill="#150c08" />

          {/* Textura pixelada sutil de rostro y pómulos */}
          <PxFront x={154} y={144} w={18} h={20} fill="#9c7155" opacity={0.45} />
          <PxFront x={240} y={144} w={18} h={22} fill="#8a6249" opacity={0.55} />
          <PxFront x={154} y={180} w={20} h={26} fill="#966c51" opacity={0.42} />
          <PxFront x={236} y={180} w={22} h={28} fill="#7e5841" opacity={0.5} />

          {/* Nariz pixelada 2.5D y barba/sombra de boca clásica */}
          <g transform={`translate(${faceShiftX}, 0)`}>
            {/* Nariz rectangular */}
            <PxFront x={194} y={168} w={24} h={12} fill="#8e6248" />
            <PxFront x={196} y={168} w={10} h={6} fill="#be9274" opacity={0.55} />
            {/* Barba / mentón clásico estilo Steve Alpha */}
            <path
              d="M 180 182 L 194 182 L 194 194 L 218 194 L 218 182 L 232 182 L 232 208 L 180 208 Z"
              fill="#462d1f"
              opacity="0.92"
            />
            <PxFront x={194} y={182} w={24} h={12} fill="#7c523c" />
            <PxFront x={182} y={196} w={14} h={10} fill="#362116" />
            <PxFront x={216} y={196} w={14} h={10} fill="#362116" />

            {/* Cuencas oscuras sutiles alrededor de los ojos */}
            <PxFront x={164} y={151} w={30} h={18} fill="#1a120d" opacity={0.45} />
            <PxFront x={218} y={151} w={30} h={18} fill="#1a120d" opacity={0.45} />

            {/* HALO VOLUMÉTRICO FRÍO DE LOS OJOS BLANCOS (corta la niebla) */}
            <path
              d={`M 142 160 C 142 126, 216 126, 216 160 C 216 194, 142 194, 142 160 Z`}
              fill={`url(#${uid}_eyeGlow)`}
              opacity={0.78 * eyePulse}
            />
            <path
              d={`M 196 160 C 196 126, 270 126, 270 160 C 270 194, 196 194, 196 160 Z`}
              fill={`url(#${uid}_eyeGlow)`}
              opacity={0.78 * eyePulse}
            />

            {/* Rayos horizontales sutiles de brillo ocular */}
            <path
              d="M 152 158 L 206 158 L 206 163 L 152 163 Z"
              fill="#e0f2fe"
              opacity={0.34 * eyePulse}
            />
            <path
              d="M 206 158 L 260 158 L 260 163 L 206 163 Z"
              fill="#e0f2fe"
              opacity={0.34 * eyePulse}
            />

            {/* DOS OJOS RECTANGULARES BLANCO PURO LUMINOSOS */}
            <path
              d="M 166 153 L 193 153 L 193 167 L 166 167 Z"
              fill="#ffffff"
              stroke="#dbeafe"
              strokeWidth="1.2"
            />
            <path
              d="M 219 153 L 246 153 L 246 167 L 219 167 Z"
              fill="#ffffff"
              stroke="#dbeafe"
              strokeWidth="1.2"
            />
            {/* Núcleo incandescente interior */}
            <PxFront x={170} y={156} w={19} h={8} fill="#ffffff" />
            <PxFront x={223} y={156} w={19} h={8} fill="#ffffff" />
          </g>

          {/* Resplandor inferior de lava en mentón si mode === lava_room_reveal */}
          {isLava && (
            <path
              d="M 152 184 L 260 184 L 260 212 L 152 212 Z"
              fill={`url(#${uid}_lavaRise)`}
            />
          )}
        </g>

        {/* ===== CAPA DE TRONCO SIN HOJAS + NIEBLA EN MODO SHADOW_STALKER ===== */}
        {isStalker && (
          <g>
            {/* Tronco cúbico de roble pelado cubriendo parcialmente el lado izquierdo */}
            <VoxelBox25D
              x={38}
              y={54}
              w={82}
              h={524}
              dx={22}
              dy={-12}
              front="#4b3523"
              side="#2d1f14"
              top="#634830"
              strokeWidth={3}
            />
            {/* Vetado pixelado vertical de corteza de roble */}
            <PxFront x={46} y={76} w={14} h={120} fill="#3a2819" />
            <PxFront x={74} y={118} w={16} h={164} fill="#5e442e" opacity={0.75} />
            <PxFront x={98} y={64} w={14} h={210} fill="#2e1f13" opacity={0.8} />
            <PxFront x={52} y={260} w={18} h={180} fill="#362417" />
            <PxFront x={82} y={340} w={20} h={195} fill="#59402b" opacity={0.65} />
            <PxFront x={46} y={470} w={26} h={96} fill="#24180f" opacity={0.85} />
            {/* Jirones suaves de niebla radial envolviendo la base sin bordes rectos */}
            <ellipse cx="215" cy="542" rx="195" ry="74" fill={`url(#${uid}_fogFade)`} />
            <ellipse cx="165" cy="564" rx="165" ry="52" fill={`url(#${uid}_fogFade)`} opacity="0.82" />
          </g>
        )}

        {/* Banco sutil de niebla radial frontal en los pies para modo fog_stare */}
        {mode === "fog_stare" && (
          <ellipse cx="210" cy="558" rx="185" ry="58" fill={`url(#${uid}_fogFade)`} opacity="0.72" />
        )}
      </g>
    </g>
  );
};
