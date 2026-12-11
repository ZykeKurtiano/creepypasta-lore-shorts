import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * MinecraftWorldRigs v11 — Mundo Minecraft Alpha 2.5D y Anomalías de Herobrine
 *
 * Incluye:
 *  - StevePlayerRig     : Steve cúbico 2.5D volumétrico con ojos azules (pupila visible),
 *                         antorcha encendida con cono de luz cálida o pico de hierro,
 *                         y modos walk / turn_shocked / step_back.
 *  - AlphaFogLandscape  : Colinas escalonadas verde Alpha (#59b834/#3e8e26), agua azul retro,
 *                         nubes cuadradas y 3 capas de niebla gris espesa (Render Distance: Tiny).
 *  - Tunnel2x2          : Montaña de piedra con vetas y túnel perfecto 2x2 iluminado al fondo
 *                         por antorchas de redstone tenues.
 *  - OceanSandPyramid   : Pirámide escalonada perfecta de bloques de arena en medio del mar retro.
 *  - LeaflessForest     : Bosque de troncos de roble completamente pelados, sin una sola hoja.
 *  - BrocraftLavaRoom   : Sala oculta de piedra tras cuadro pixelado con foso de lava brillante.
 */

const OUTLINE = "#080b10";

interface BlockProps {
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
}

const Block25D: React.FC<BlockProps> = ({
  x,
  y,
  w,
  h,
  dx,
  dy,
  front,
  side,
  top,
  strokeWidth = 2.2,
}) => {
  const topD = `M ${x} ${y} L ${x + dx} ${y + dy} L ${x + w + dx} ${y + dy} L ${x + w} ${y} Z`;
  const sideD =
    dx >= 0
      ? `M ${x + w} ${y} L ${x + w + dx} ${y + dy} L ${x + w + dx} ${y + h + dy} L ${x + w} ${y + h} Z`
      : `M ${x} ${y} L ${x + dx} ${y + dy} L ${x + dx} ${y + h + dy} L ${x} ${y + h} Z`;
  const frontD = `M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z`;
  return (
    <g>
      <path d={topD} fill={top} stroke={OUTLINE} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path d={sideD} fill={side} stroke={OUTLINE} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path d={frontD} fill={front} stroke={OUTLINE} strokeWidth={strokeWidth} strokeLinejoin="round" />
    </g>
  );
};

const Px: React.FC<{ x: number; y: number; w: number; h: number; fill: string; opacity?: number }> = ({
  x,
  y,
  w,
  h,
  fill,
  opacity = 1,
}) => <path d={`M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z`} fill={fill} opacity={opacity} />;

/* ============================================================================
 * 1. StevePlayerRig — Jugador clásico 2.5D con antorcha o pico de hierro
 * ============================================================================ */

export type SteveAction = "walk" | "turn_shocked" | "step_back" | "idle_explore";
export type SteveTool = "torch" | "iron_pickaxe" | "none";

export interface StevePlayerRigProps {
  action?: SteveAction;
  tool?: SteveTool;
  x?: number;
  y?: number;
  scale?: number;
  facing?: "left" | "right";
  showContactShadow?: boolean;
  frameOverride?: number;
}

export const StevePlayerRig: React.FC<StevePlayerRigProps> = ({
  action = "walk",
  tool = "torch",
  x = 0,
  y = 0,
  scale = 1,
  facing = "right",
  showContactShadow = true,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const isWalking = action === "walk";
  const isShocked = action === "turn_shocked";
  const isStepBack = action === "step_back";

  const stride = isWalking
    ? Math.sin(frame * 0.24) * 18
    : isStepBack
      ? Math.sin(frame * 0.16) * 9
      : 0;
  const bob = isWalking ? Math.abs(Math.cos(frame * 0.24)) * -6 : Math.sin(frame * 0.08) * 1.6;
  const armSwing = isWalking ? Math.sin(frame * 0.24) * 16 : isShocked ? -18 : -8;
  const torchFlicker = 0.88 + 0.12 * Math.sin(frame * 0.35) * Math.cos(frame * 0.19);
  const flipX = facing === "left" ? -1 : 1;

  const dx = 22;
  const dy = -12;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <radialGradient id="steve_torch_glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={0.9 * torchFlicker} />
          <stop offset="32%" stopColor="#fb923c" stopOpacity={0.48 * torchFlicker} />
          <stop offset="68%" stopColor="#ea580c" stopOpacity={0.14 * torchFlicker} />
          <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g transform={`translate(210, 0) scale(${flipX}, 1) translate(-210, 0)`}>
        {/* Luz cálida expansiva de la antorcha */}
        {tool === "torch" && (
          <path
            d="M 185 110 C 185 -60, 520 -60, 520 110 C 520 320, 185 320, 185 110 Z"
            fill="url(#steve_torch_glow)"
          />
        )}

        {/* Sombra de contacto */}
        {showContactShadow && (
          <path
            d="M 122 574 C 122 558, 314 558, 314 574 C 314 590, 122 590, 122 574 Z"
            fill="#02040a"
            opacity="0.62"
          />
        )}

        {/* Pierna derecha (trasera, animada) */}
        <g transform={`translate(230, 392) rotate(${-stride}) translate(-230, -392)`}>
          <Block25D x={206} y={386} w={52} h={182} dx={dx} dy={dy} front="#363996" side="#212363" top="#474bb5" />
          <Px x={212} y={404} w={18} h={36} fill="#292c78" opacity={0.7} />
          <Px x={236} y={456} w={18} h={42} fill="#464ab0" opacity={0.4} />
          <Block25D x={206} y={534} w={52} h={36} dx={dx} dy={dy} front="#606573" side="#393d47" top="#7c8291" />
          <Px x={208} y={556} w={48} h={12} fill="#393d47" />
        </g>

        {/* Pierna izquierda (delantera, animada) */}
        <g transform={`translate(178, 392) rotate(${stride}) translate(-178, -392)`}>
          <Block25D x={152} y={386} w={54} h={182} dx={dx * 0.4} dy={dy * 0.4} front="#3b3fa3" side="#252870" top="#4e52bf" />
          <Px x={158} y={402} w={20} h={34} fill="#4c50bd" opacity={0.45} />
          <Px x={182} y={448} w={18} h={46} fill="#262973" opacity={0.65} />
          <Block25D x={152} y={534} w={54} h={36} dx={dx * 0.4} dy={dy * 0.4} front="#696f7d" side="#3d414c" top="#888f9e" />
          <Px x={154} y={556} w={50} h={12} fill="#353942" />
        </g>

        {/* Cuerpo superior con bobbing al caminar */}
        <g transform={`translate(0, ${bob})`}>
          {/* Brazo trasero (sosteniendo herramienta hacia delante) */}
          <g transform={`translate(274, 232) rotate(${tool !== "none" ? -42 + armSwing * 0.25 : -armSwing}) translate(-274, -232)`}>
            <Block25D x={256} y={214} w={44} h={68} dx={dx} dy={dy} front="#1aa1a8" side="#0f676d" top="#2bc2c9" />
            <Block25D x={256} y={282} w={44} h={112} dx={dx} dy={dy} front="#c49474" side="#8a6249" top="#d9ab8b" />
            <Px x={260} y={292} w={16} h={30} fill="#d6a787" opacity={0.45} />
            <Px x={280} y={338} w={16} h={36} fill="#9c7055" opacity={0.55} />

            {/* Antorcha encendida de Minecraft 2.5D */}
            {tool === "torch" && (
              <g transform="translate(278, 366) rotate(42)">
                <Block25D x={-10} y={-88} w={20} h={94} dx={9} dy={-5} front="#7c4f2b" side="#4d2e17" top="#9c663b" strokeWidth={2} />
                <Px x={-8} y={-68} w={8} h={24} fill="#5e3a1e" />
                <Px x={0} y={-36} w={8} h={28} fill="#6b4223" />
                {/* Cabeza ardiente de la antorcha */}
                <Block25D x={-11} y={-106} w={22} h={22} dx={9} dy={-5} front="#f59e0b" side="#dc2626" top="#fef08a" strokeWidth={1.8} />
                <Px x={-8} y={-102} w={14} h={12} fill="#fef9c3" />
                {/* Llama y brasas cuadradas animadas */}
                <Px x={-6} y={-124 - Math.sin(frame * 0.4) * 4} w={12} h={14} fill="#fde047" opacity={0.95} />
                <Px x={-14} y={-136 - (frame % 18)} w={7} h={7} fill="#fb923c" opacity={0.75} />
                <Px x={8} y={-142 - ((frame + 9) % 22)} w={6} h={6} fill="#fef08a" opacity={0.65} />
              </g>
            )}

            {/* Pico de hierro 2.5D */}
            {tool === "iron_pickaxe" && (
              <g transform="translate(284, 376) rotate(36)">
                <Block25D x={-7} y={-112} w={14} h={118} dx={7} dy={-4} front="#7c4f2b" side="#4f3018" top="#9e693e" strokeWidth={1.8} />
                <path
                  d="M -64 -108 L -34 -124 L 34 -124 L 64 -108 L 54 -90 L 24 -104 L -24 -104 L -54 -90 Z"
                  fill="#cbd5e1"
                  stroke={OUTLINE}
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path d="M -32 -120 L 32 -120 L 26 -110 L -26 -110 Z" fill="#f8fafc" opacity="0.7" />
              </g>
            )}
          </g>

          {/* Torso de Steve 2.5D */}
          <Block25D x={150} y={214} w={108} h={174} dx={dx} dy={dy} front="#1ca4ab" side="#0f676d" top="#2cc4cc" />
          {/* Cuello en V */}
          <path
            d="M 182 214 L 226 214 L 226 226 L 214 226 L 214 240 L 194 240 L 194 226 L 182 226 Z"
            fill="#c49474"
            stroke={OUTLINE}
            strokeWidth="2"
          />
          <Px x={154} y={222} w={24} h={28} fill="#2ec7cf" opacity={0.45} />
          <Px x={230} y={230} w={24} h={34} fill="#12777d" opacity={0.6} />
          <Px x={162} y={272} w={34} h={32} fill="#148087" opacity={0.5} />
          <Px x={212} y={310} w={42} h={38} fill="#116c73" opacity={0.62} />
          <path d="M 152 368 L 194 368 L 194 380 L 236 380 L 236 372 L 256 372 L 256 386 L 152 386 Z" fill="#136066" opacity="0.75" />

          {/* Brazo izquierdo delantero */}
          <g transform={`translate(128, 232) rotate(${isShocked ? -26 : armSwing}) translate(-128, -232)`}>
            <Block25D x={106} y={214} w={44} h={68} dx={dx * 0.4} dy={dy * 0.4} front="#1fb0b8" side="#127075" top="#31ccd4" />
            <Block25D x={106} y={282} w={44} h={112} dx={dx * 0.4} dy={dy * 0.4} front="#c99979" side="#91684e" top="#deb192" />
            <Px x={110} y={292} w={16} h={32} fill="#dbb091" opacity={0.45} />
            <Px x={128} y={338} w={16} h={38} fill="#9e7257" opacity={0.55} />
          </g>

          {/* Cabeza cúbica 2.5D de Steve (con ojos con pupilas azul-blanco) */}
          <g transform={isShocked ? "translate(-4, -2)" : undefined}>
            <Block25D x={150} y={104} w={108} h={108} dx={dx} dy={dy} front="#c99979" side="#8f664d" top="#3b2619" strokeWidth={2.8} />
            {/* Cabello castaño clásico */}
            <path
              d="M 150 104 L 258 104 L 258 140 L 244 140 L 244 128 L 164 128 L 164 140 L 150 140 Z"
              fill="#322015"
              stroke={OUTLINE}
              strokeWidth="2"
            />
            <Px x={156} y={108} w={22} h={14} fill="#472e1f" opacity={0.8} />
            <Px x={218} y={108} w={30} h={14} fill="#26170f" opacity={0.8} />
            {/* Nariz */}
            <Px x={194} y={166} w={22} h={12} fill="#9e7054" />
            {/* Sonrisa/barba clásica (o expresión sorprendida en turn_shocked) */}
            {isShocked ? (
              <Px x={192} y={184} w={26} h={16} fill="#3d1e18" />
            ) : (
              <path
                d="M 180 180 L 194 180 L 194 192 L 216 192 L 216 180 L 230 180 L 230 204 L 180 204 Z"
                fill="#523424"
              />
            )}
            {/* OJOS CLÁSICOS DE STEVE (esclerótica blanca + pupilas azul índigo) */}
            <Px x={165} y={152} w={26} h={13} fill="#f8fafc" />
            <Px x={178} y={152} w={13} h={13} fill="#3b369c" />
            <Px x={217} y={152} w={26} h={13} fill="#f8fafc" />
            <Px x={217} y={152} w={13} h={13} fill="#3b369c" />
            {/* Brillo cálido de la antorcha sobre el borde derecho del rostro */}
            {tool === "torch" && (
              <path
                d="M 244 132 L 258 132 L 258 210 L 244 210 Z"
                fill="#fb923c"
                opacity={0.28 * torchFlicker}
              />
            )}
          </g>
        </g>
      </g>
    </g>
  );
};

/* ============================================================================
 * 2. AlphaFogLandscape — Terreno Minecraft Alpha en 3 Capas + Niebla Tiny
 * ============================================================================ */

export interface AlphaFogLandscapeProps {
  /** Densidad de la niebla gris (0.4 .. 1.0) */
  fogDensity?: number;
  /** Modo nocturno azul-gris para escenas de retakes modernos / cierre */
  nightMode?: boolean;
  /** Muestra bloques de agua azul retro en el plano medio */
  showWater?: boolean;
  /** Desplazamiento horizontal de cámara para paralaje suave */
  panX?: number;
  frameOverride?: number;
}

export const AlphaFogLandscape: React.FC<AlphaFogLandscapeProps> = ({
  fogDensity = 0.88,
  nightMode = false,
  showWater = true,
  panX = 0,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const fogDrift1 = ((frame * 0.65) % 420) - 180;
  const fogDrift2 = -((frame * 0.45) % 360) + 120;
  const fogDrift3 = ((frame * 0.95) % 500) - 240;

  const skyTop = nightMode ? "#09101c" : "#8797a8";
  const skyMid = nightMode ? "#162438" : "#a9b7c4";
  const skyFog = nightMode ? "#26364c" : "#c4ced6";

  const grassTop = nightMode ? "#254b2c" : "#59b834";
  const grassFront = nightMode ? "#1c3821" : "#449426";
  const grassSide = nightMode ? "#122616" : "#2f6e19";
  const dirtFront = nightMode ? "#3b2c22" : "#785338";
  const dirtSide = nightMode ? "#261c15" : "#543925";
  const fogColor = nightMode ? "#33475e" : "#bcc7d1";
  const fogDeep = nightMode ? "#1e2d3f" : "#98a7b5";

  const uid = nightMode ? "alpha_night" : "alpha_day";

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="1080"
      height="1920"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id={`${uid}_sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="42%" stopColor={skyMid} />
          <stop offset="72%" stopColor={skyFog} />
          <stop offset="100%" stopColor={fogDeep} />
        </linearGradient>
        <linearGradient id={`${uid}_fogWall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyFog} stopOpacity="0" />
          <stop offset="38%" stopColor={fogColor} stopOpacity={0.82 * fogDensity} />
          <stop offset="75%" stopColor={fogDeep} stopOpacity={0.92 * fogDensity} />
          <stop offset="100%" stopColor={fogColor} stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id={`${uid}_fogRibbon`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={fogColor} stopOpacity="0" />
          <stop offset="30%" stopColor={fogColor} stopOpacity={0.55 * fogDensity} />
          <stop offset="70%" stopColor={skyFog} stopOpacity={0.52 * fogDensity} />
          <stop offset="100%" stopColor={fogColor} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* CAPA 1: CIELO + NUBES CUADRADAS + COLINAS LEJANAS */}
      <rect x="0" y="0" width="1080" height="1920" fill={`url(#${uid}_sky)`} />

      {/* Nubes cuadradas clásicas de Minecraft Alpha */}
      <g transform={`translate(${(frame * 0.35 + panX * 0.15) % 260 - 130}, 0)`} opacity={nightMode ? 0.32 : 0.72}>
        <Block25D x={80} y={240} w={280} h={34} dx={28} dy={-14} front="#d6dfe8" side="#b6c3d0" top="#edf3f8" strokeWidth={1.6} />
        <Block25D x={540} y={310} w={340} h={38} dx={32} dy={-16} front="#cfd9e3" side="#aebcc9" top="#e5edf5" strokeWidth={1.6} />
        <Block25D x={220} y={420} w={220} h={28} dx={22} dy={-12} front="#c8d3de" side="#a3b2c0" top="#dde6ef" strokeWidth={1.6} />
      </g>

      {/* Silueta de colina lejana semiahogada en la niebla (Render Distance: Tiny) */}
      <g transform={`translate(${panX * 0.25}, 0)`} opacity={0.55}>
        <path
          d="M -40 890 L 120 890 L 120 830 L 290 830 L 290 770 L 490 770 L 490 830 L 660 830 L 660 790 L 860 790 L 860 850 L 1140 850 L 1140 1200 L -40 1200 Z"
          fill={nightMode ? "#1f3246" : "#6c8c72"}
        />
        <path
          d="M 290 770 L 490 770 L 490 794 L 290 794 Z M 660 790 L 860 790 L 860 812 L 660 812 Z"
          fill={nightMode ? "#2a4459" : "#7ca880"}
        />
      </g>

      {/* MURO DE NIEBLA GRIS ESPESA (Capa 1 de niebla) */}
      <rect x="0" y="540" width="1080" height="580" fill={`url(#${uid}_fogWall)`} />

      {/* CAPA 2: AGUA RETRO + COLINAS ESCALONADAS 2.5D VERDE ALPHA */}
      {showWater && (
        <g transform={`translate(${panX * 0.4}, 0)`}>
          <rect x="-80" y="1020" width="1240" height="220" fill={nightMode ? "#152c4a" : "#2b5fb8"} />
          <path d="M 0 1052 L 240 1052 M 360 1084 L 680 1084 M 780 1046 L 1060 1046 M 120 1126 L 460 1126" stroke={nightMode ? "#2a4d78" : "#5489e0"} strokeWidth="8" opacity="0.55" />
        </g>
      )}

      {/* Bloques escalonados de terreno Alpha a la izquierda y derecha */}
      <g transform={`translate(${panX * 0.55}, 0)`}>
        {/* Colina izquierda escalonada */}
        <Block25D x={-30} y={950} w={210} h={170} dx={44} dy={-24} front={dirtFront} side={dirtSide} top={grassTop} />
        <Px x={-30} y={950} w={210} h={34} fill={grassFront} />
        <Px x={180} y={950} w={18} h={34} fill={grassSide} opacity={0.7} />

        <Block25D x={120} y={1040} w={240} h={190} dx={44} dy={-24} front={dirtFront} side={dirtSide} top={grassTop} />
        <Px x={120} y={1040} w={240} h={34} fill={grassFront} />

        {/* Colina derecha escalonada (icónica loma de la captura de 2010) */}
        <Block25D x={700} y={910} w={260} h={210} dx={48} dy={-26} front={dirtFront} side={dirtSide} top={grassTop} />
        <Px x={700} y={910} w={260} h={36} fill={grassFront} />
        <Block25D x={840} y={820} w={270} h={160} dx={48} dy={-26} front={dirtFront} side={dirtSide} top={grassTop} />
        <Px x={840} y={820} w={270} h={36} fill={grassFront} />

        {/* Meseta central jugable donde se paran Steve o Herobrine */}
        <path
          d="M -60 1140 L 1140 1140 L 1140 1920 L -60 1920 Z"
          fill={grassTop}
          stroke={OUTLINE}
          strokeWidth="3"
        />
        {/* Rejilla de bloques voxel sobre el suelo en perspectiva */}
        {[1200, 1290, 1400, 1530, 1680, 1840].map((gy, idx) => (
          <line
            key={idx}
            x1="0"
            y1={gy}
            x2="1080"
            y2={gy}
            stroke={grassSide}
            strokeWidth="3"
            opacity="0.35"
          />
        ))}
        {[-120, 80, 280, 480, 680, 880, 1080].map((gx, idx) => (
          <line
            key={idx}
            x1={540 + (gx - 540) * 0.55}
            y1={1140}
            x2={gx}
            y2={1920}
            stroke={grassSide}
            strokeWidth="3"
            opacity="0.32"
          />
        ))}
        {/* Parches pixelados de césped/tierra Alpha */}
        <Px x={110} y={1180} w={68} h={42} fill={grassFront} opacity={0.55} />
        <Px x={440} y={1230} w={84} h={48} fill={grassSide} opacity={0.35} />
        <Px x={790} y={1190} w={92} h={46} fill={grassFront} opacity={0.5} />
        <Px x={220} y={1390} w={110} h={58} fill={grassSide} opacity={0.35} />
        <Px x={690} y={1450} w={120} h={62} fill={grassFront} opacity={0.45} />
      </g>

      {/* CAPA 3: BANCOS DE NIEBLA EN MOVIMIENTO LENTO */}
      <g transform={`translate(${fogDrift1}, 0)`}>
        <ellipse cx="420" cy="870" rx="520" ry="110" fill={`url(#${uid}_fogRibbon)`} />
        <ellipse cx="960" cy="950" rx="460" ry="96" fill={`url(#${uid}_fogRibbon)`} />
      </g>
      <g transform={`translate(${fogDrift2}, 0)`}>
        <ellipse cx="640" cy="1070" rx="580" ry="105" fill={`url(#${uid}_fogRibbon)`} opacity="0.82" />
      </g>
      <g transform={`translate(${fogDrift3}, 0)`}>
        <ellipse cx="320" cy="1340" rx="540" ry="95" fill={`url(#${uid}_fogRibbon)`} opacity="0.48" />
      </g>
    </svg>
  );
};

/* ============================================================================
 * 3. HerobrineAnomalies — Las 4 anomalías icónicas en perspectiva 2.5D
 * ============================================================================ */

/** Anomalía 1: Montaña de piedra con túnel perfecto 2x2 y antorchas de redstone */
export const Tunnel2x2: React.FC<{ frameOverride?: number }> = ({ frameOverride }) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const redPulse = 0.78 + 0.22 * Math.sin(frame * 0.14);

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="redstone_glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ef4444" stopOpacity={0.85 * redPulse} />
          <stop offset="45%" stopColor="#991b1b" stopOpacity={0.38 * redPulse} />
          <stop offset="100%" stopColor="#090b10" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tunnel_depth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#07090e" />
          <stop offset="100%" stopColor="#161a24" />
        </linearGradient>
      </defs>

      {/* Fondo cielo sombrío y ladera de piedra */}
      <rect x="0" y="0" width="1080" height="1920" fill="#18202c" />
      {/* Masa rocosa de montaña de piedra con bloques 2.5D */}
      <rect x="0" y="340" width="1080" height="1580" fill="#4b5563" />

      {/* Rejilla de bloques de piedra + vetas de carbón */}
      {[340, 480, 620, 760, 900, 1040, 1180, 1320].map((ry, i) => (
        <g key={i}>
          <line x1="0" y1={ry} x2="1080" y2={ry} stroke="#1f2937" strokeWidth="4" opacity="0.65" />
          {[0, 180, 360, 540, 720, 900].map((rx, j) => (
            <g key={j}>
              <rect
                x={rx + 4}
                y={ry + 4}
                width="172"
                height="132"
                fill={(i + j) % 2 === 0 ? "#525c6b" : "#444d5b"}
                stroke="#27303d"
                strokeWidth="3"
              />
              {/* Manchas pixeladas de piedra / carbón */}
              <Px x={rx + 24} y={ry + 28} w={34} h={18} fill="#374151" opacity={0.75} />
              <Px x={rx + 96} y={ry + 68} w={42} h={22} fill="#64748b" opacity={0.45} />
              {(i + j) % 3 === 0 && <Px x={rx + 54} y={ry + 88} w={26} h={22} fill="#111827" opacity={0.85} />}
            </g>
          ))}
        </g>
      ))}

      {/* Borde superior de césped Alpha coronando la montaña */}
      <Block25D x={-20} y={290} w={1120} h={64} dx={28} dy={-18} front="#438d27" side="#2b5e18" top="#59b834" strokeWidth={3} />

      {/* BOCA EXCAVADA DEL TÚNEL PERFECTO 2x2 (en perspectiva de 1 punto) */}
      <g>
        {/* Marco exterior cuadrado 2x2 (x: 280..800, y: 600..1120) */}
        <rect x="276" y="596" width="528" height="528" fill="url(#tunnel_depth)" stroke="#05070b" strokeWidth="8" />
        {/* Paredes interiores en perspectiva convergiendo hacia el fondo */}
        <polygon points="276,596 446,746 446,984 276,1124" fill="#2d3440" stroke="#0b0f17" strokeWidth="4" />
        <polygon points="804,596 634,746 634,984 804,1124" fill="#252b36" stroke="#0b0f17" strokeWidth="4" />
        <polygon points="276,596 804,596 634,746 446,746" fill="#1e242e" stroke="#0b0f17" strokeWidth="4" />
        <polygon points="276,1124 804,1124 634,984 446,984" fill="#3a4250" stroke="#0b0f17" strokeWidth="4" />

        {/* Segmentos de profundidad de bloques dentro del túnel 2x2 */}
        <rect x="364" y="674" width="352" height="378" fill="none" stroke="#111827" strokeWidth="4" />
        <rect x="446" y="746" width="188" height="238" fill="#07090f" stroke="#111827" strokeWidth="4" />
        {/* División central 2x2 (2 bloques de ancho x 2 de alto) */}
        <line x1="540" y1="596" x2="540" y2="746" stroke="#111827" strokeWidth="3" opacity="0.7" />
        <line x1="540" y1="984" x2="540" y2="1124" stroke="#111827" strokeWidth="3" opacity="0.7" />
        <line x1="276" y1="860" x2="446" y2="860" stroke="#111827" strokeWidth="3" opacity="0.7" />
        <line x1="634" y1="860" x2="804" y2="860" stroke="#111827" strokeWidth="3" opacity="0.7" />

        {/* Antorchas de redstone tenues brillando en las paredes del túnel */}
        <ellipse cx="436" cy="842" rx="92" ry="92" fill="url(#redstone_glow)" />
        <ellipse cx="644" cy="842" rx="92" ry="92" fill="url(#redstone_glow)" />
        {/* Antorcha izquierda */}
        <rect x="430" y="838" width="10" height="42" fill="#6b4223" stroke={OUTLINE} strokeWidth="2" />
        <rect x="428" y="828" width="14" height="14" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2" />
        <rect x="431" y="831" width="8" height="8" fill="#fca5a5" />
        {/* Antorcha derecha */}
        <rect x="640" y="838" width="10" height="42" fill="#6b4223" stroke={OUTLINE} strokeWidth="2" />
        <rect x="638" y="828" width="14" height="14" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2" />
        <rect x="641" y="831" width="8" height="8" fill="#fca5a5" />

        {/* Dos diminutos ojos blancos inquietantes en lo más hondo del túnel */}
        <Px x={516} y={848} w={16} h={7} fill="#ffffff" opacity={0.72 * redPulse} />
        <Px x={548} y={848} w={16} h={7} fill="#ffffff" opacity={0.72 * redPulse} />
      </g>

      {/* Piso exterior de grava / piedra */}
      <rect x="0" y="1124" width="1080" height="796" fill="#3b434f" stroke={OUTLINE} strokeWidth="4" />
      <Px x={140} y={1180} w={140} h={48} fill="#4b5563" opacity={0.65} />
      <Px x={680} y={1220} w={180} h={52} fill="#2d3540" opacity={0.7} />
      <Px x={380} y={1360} w={220} h={64} fill="#4b5563" opacity={0.5} />
    </svg>
  );
};

/** Anomalía 2: Pirámide perfecta escalonada de bloques de arena en el océano retro */
export const OceanSandPyramid: React.FC<{ frameOverride?: number }> = ({ frameOverride }) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const waveShift = Math.sin(frame * 0.08) * 14;
  const fogDrift = ((frame * 0.6) % 360) - 160;

  // 7 niveles escalonados desde la base hasta la cúspide
  const levels = [
    { w: 720, y: 1090, h: 66 },
    { w: 612, y: 1028, h: 64 },
    { w: 504, y: 966, h: 64 },
    { w: 396, y: 904, h: 64 },
    { w: 288, y: 842, h: 64 },
    { w: 180, y: 780, h: 64 },
    { w: 72, y: 718, h: 64 },
  ];

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="ocean_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6c8096" />
          <stop offset="52%" stopColor="#9eb0c2" />
          <stop offset="100%" stopColor="#c5d1dc" />
        </linearGradient>
        <linearGradient id="ocean_water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2654a8" />
          <stop offset="45%" stopColor="#1d4085" />
          <stop offset="100%" stopColor="#0f234d" />
        </linearGradient>
      </defs>

      {/* Cielo nublado Alpha */}
      <rect x="0" y="0" width="1080" height="1060" fill="url(#ocean_sky)" />
      {/* Nubes cuadradas */}
      <g transform={`translate(${(frame * 0.4) % 240 - 120}, 0)`} opacity="0.72">
        <Block25D x={90} y={290} w={260} h={34} dx={26} dy={-14} front="#d6e0ea" side="#b0bfcf" top="#eef4fa" strokeWidth={1.6} />
        <Block25D x={590} y={370} w={300} h={36} dx={28} dy={-14} front="#d2dce6" side="#abbad0" top="#e8f0f8" strokeWidth={1.6} />
      </g>

      {/* Océano retro */}
      <rect x="0" y="1020" width="1080" height="900" fill="url(#ocean_water)" />
      <g transform={`translate(${waveShift}, 0)`} opacity="0.45">
        <rect x="40" y="1058" width="220" height="14" fill="#6096f0" />
        <rect x="780" y="1068" width="240" height="14" fill="#6096f0" />
        <rect x="120" y="1210" width="320" height="18" fill="#4f82d8" />
        <rect x="640" y="1250" width="290" height="18" fill="#4f82d8" />
        <rect x="260" y="1390" width="480" height="22" fill="#3a6bc4" />
      </g>

      {/* Reflejo oscuro en el agua bajo la pirámide */}
      <polygon points="180,1156 900,1156 820,1320 260,1320" fill="#0d1e42" opacity="0.55" />

      {/* PIRÁMIDE DE ARENA ESCALONADA 2.5D */}
      {levels.map((lv, idx) => {
        const bx = 540 - lv.w / 2;
        return (
          <g key={idx}>
            <Block25D
              x={bx}
              y={lv.y}
              w={lv.w}
              h={lv.h}
              dx={30}
              dy={-18}
              front="#dfd19c"
              side="#b5a26d"
              top="#efe4b6"
              strokeWidth={2.5}
            />
            {/* Divisiones de bloques de arena individuales */}
            {Array.from({ length: Math.max(1, Math.floor(lv.w / 72)) }).map((_, b) => (
              <g key={b}>
                <line
                  x1={bx + b * 72}
                  y1={lv.y}
                  x2={bx + b * 72}
                  y2={lv.y + lv.h}
                  stroke="#9c8a58"
                  strokeWidth="2"
                  opacity="0.6"
                />
                <Px x={bx + b * 72 + 12} y={lv.y + 14} w={18} h={14} fill="#c9b881" opacity={0.7} />
                <Px x={bx + b * 72 + 38} y={lv.y + 34} w={16} h={14} fill="#f2e9c4" opacity={0.6} />
              </g>
            ))}
          </g>
        );
      })}

      {/* Espuma pixelada rodeando la base en el mar */}
      <rect x="164" y="1148" width="772" height="16" fill="#bfdbfe" opacity="0.52" />

      {/* Niebla flotante en horizonte */}
      <g transform={`translate(${fogDrift}, 0)`} opacity="0.45">
        <ellipse cx="480" cy="980" rx="540" ry="90" fill="#cbd5e1" />
        <ellipse cx="920" cy="1030" rx="440" ry="75" fill="#cbd5e1" />
      </g>
    </svg>
  );
};

/** Anomalía 3: Bosque de árboles de roble completamente pelados (sin una sola hoja) */
export const LeaflessForest: React.FC<{ nightMode?: boolean; frameOverride?: number }> = ({
  nightMode = false,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const fogDrift = ((frame * 0.7) % 440) - 200;

  const barkFront = nightMode ? "#3b291c" : "#61442c";
  const barkSide = nightMode ? "#21160e" : "#3d2919";
  const barkTop = nightMode ? "#523a27" : "#7d5b3e";

  const trees = [
    // Fila trasera en niebla
    { x: 160, y: 690, w: 48, h: 420, op: 0.58 },
    { x: 430, y: 660, w: 46, h: 440, op: 0.52 },
    { x: 750, y: 680, w: 50, h: 430, op: 0.55 },
    { x: 930, y: 710, w: 44, h: 400, op: 0.5 },
    // Fila media prominente
    { x: 64, y: 560, w: 72, h: 660, op: 0.95 },
    { x: 280, y: 610, w: 66, h: 590, op: 0.92 },
    { x: 640, y: 590, w: 68, h: 610, op: 0.94 },
    { x: 890, y: 550, w: 74, h: 670, op: 0.96 },
  ];

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <AlphaFogLandscape nightMode={nightMode} showWater={false} fogDensity={0.85} frameOverride={frame} />

      {/* Troncos pelados sin una sola hoja */}
      {trees.map((tr, i) => (
        <g key={i} opacity={tr.op}>
          {/* Sombra en suelo */}
          <ellipse cx={tr.x + tr.w * 0.6} cy={tr.y + tr.h} rx={tr.w * 0.95} ry={16} fill="#05080f" opacity="0.48" />
          {/* Tronco 2.5D */}
          <Block25D
            x={tr.x}
            y={tr.y}
            w={tr.w}
            h={tr.h}
            dx={tr.w * 0.34}
            dy={-tr.w * 0.2}
            front={barkFront}
            side={barkSide}
            top={barkTop}
            strokeWidth={2.4}
          />
          {/* Vetado vertical pixelado de corteza */}
          <Px x={tr.x + tr.w * 0.16} y={tr.y + 32} w={tr.w * 0.2} h={tr.h * 0.32} fill={barkSide} opacity={0.7} />
          <Px x={tr.x + tr.w * 0.56} y={tr.y + 110} w={tr.w * 0.22} h={tr.h * 0.38} fill={barkTop} opacity={0.42} />
          <Px x={tr.x + tr.w * 0.22} y={tr.y + tr.h * 0.54} w={tr.w * 0.26} h={tr.h * 0.36} fill={barkSide} opacity={0.78} />
          {/* Rama pelada lateral en árboles principales (cero hojas) */}
          {i >= 4 && (
            <Block25D
              x={i % 2 === 0 ? tr.x + tr.w : tr.x - 54}
              y={tr.y + 140}
              w={54}
              h={32}
              dx={14}
              dy={-8}
              front={barkFront}
              side={barkSide}
              top={barkTop}
              strokeWidth={2}
            />
          )}
        </g>
      ))}

      {/* Banco frontal de niebla baja cruzando entre los troncos */}
      <g transform={`translate(${fogDrift}, 0)`} opacity={nightMode ? 0.36 : 0.44}>
        <ellipse cx="460" cy="1090" rx="580" ry="96" fill={nightMode ? "#47607c" : "#cfd8e2"} />
        <ellipse cx="940" cy="1160" rx="460" ry="82" fill={nightMode ? "#3b526b" : "#c4d0dc"} />
      </g>
    </svg>
  );
};

/** Anomalía 4: Sala oculta de Brocraft tras cuadro pixelado con foso de lava */
export const BrocraftLavaRoom: React.FC<{ doorOpenProgress?: number; frameOverride?: number }> = ({
  doorOpenProgress = 1,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const lavaFlicker = 0.84 + 0.16 * Math.sin(frame * 0.22) * Math.cos(frame * 0.11);
  const lavaShift = Math.sin(frame * 0.09) * 18;
  const doorSlide = Math.max(0, Math.min(1, doorOpenProgress));

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="lava_glow_wall" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#f97316" stopOpacity={0.78 * lavaFlicker} />
          <stop offset="45%" stopColor="#b91c1c" stopOpacity={0.34 * lavaFlicker} />
          <stop offset="100%" stopColor="#090a10" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lava_pool" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="35%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
      </defs>

      {/* Paredes de cobblestone oscuras */}
      <rect x="0" y="0" width="1080" height="1920" fill="#1b1e26" />
      {[280, 420, 560, 700, 840, 980, 1120].map((ry, i) => (
        <g key={i}>
          {[0, 180, 360, 540, 720, 900].map((rx, j) => (
            <g key={j}>
              <rect
                x={rx + 4}
                y={ry + 4}
                width="172"
                height="132"
                fill={(i + j) % 2 === 0 ? "#2b303c" : "#232731"}
                stroke="#11131a"
                strokeWidth="4"
              />
              <Px x={rx + 20} y={ry + 22} w={48} h={24} fill="#394050" opacity={0.5} />
              <Px x={rx + 98} y={ry + 72} w={52} h={28} fill="#181b22" opacity={0.65} />
            </g>
          ))}
        </g>
      ))}

      {/* Umbral de piedra hacia la cámara secreta de lava */}
      <rect x="200" y="420" width="680" height="840" fill="#0d090a" stroke="#090b10" strokeWidth="10" />
      {/* Resplandor volcánico llenando la habitación oculta */}
      <rect x="200" y="420" width="680" height="840" fill="url(#lava_glow_wall)" />

      {/* Bloques laterales interiores del pasadizo de piedra */}
      <polygon points="200,420 310,500 310,1180 200,1260" fill="#3a2824" stroke={OUTLINE} strokeWidth="4" />
      <polygon points="880,420 770,500 770,1180 880,1260" fill="#31201d" stroke={OUTLINE} strokeWidth="4" />

      {/* Pasarela central de piedra sobre el foso de lava */}
      <Block25D x={350} y={1140} w={380} h={96} dx={28} dy={-18} front="#4b5563" side="#2d3440" top="#64748b" strokeWidth={3} />

      {/* FOSO DE LAVA VOLCÁNICA PIXELADA BRILLANTE */}
      <g>
        <rect x="0" y="1230" width="1080" height="690" fill="url(#lava_pool)" />
        {/* Celdas de magma pixeladas en movimiento lento */}
        <g transform={`translate(${lavaShift}, 0)`}>
          <Px x={60} y={1258} w={160} h={42} fill="#fef08a" opacity={0.78 * lavaFlicker} />
          <Px x={340} y={1292} w={210} h={48} fill="#fb923c" opacity={0.85} />
          <Px x={680} y={1264} w={190} h={44} fill="#fef08a" opacity={0.72 * lavaFlicker} />
          <Px x={180} y={1380} w={260} h={56} fill="#ea580c" opacity={0.75} />
          <Px x={580} y={1410} w={280} h={54} fill="#fde047" opacity={0.55 * lavaFlicker} />
        </g>
        {/* Borde de piedra de contención izquierda y derecha */}
        <Block25D x={-20} y={1180} w={220} h={160} dx={32} dy={-18} front="#374151" side="#1f2937" top="#525c6b" strokeWidth={3} />
        <Block25D x={860} y={1180} w={240} h={160} dx={32} dy={-18} front="#374151" side="#1f2937" top="#525c6b" strokeWidth={3} />
      </g>

      {/* CUADRO PIXELADO CORRIÉNDOSE / PUERTA SECRETA ABIERTA A LA IZQUIERDA */}
      <g transform={`translate(${-doorSlide * 290}, 0)`}>
        {/* Marco de madera del cuadro retro de Minecraft */}
        <rect x="210" y="450" width="330" height="440" fill="#5c3a21" stroke={OUTLINE} strokeWidth="6" />
        <rect x="234" y="474" width="282" height="392" fill="#1e293b" stroke="#3b2313" strokeWidth="4" />
        {/* Arte pixelado estilo pintura Minecraft */}
        <Px x={252} y={498} w={110} h={110} fill="#38bdf8" opacity={0.65} />
        <Px x={362} y={530} w={128} h={140} fill="#b91c1c" opacity={0.75} />
        <Px x={264} y={640} w={218} h={196} fill="#334155" />
        <Px x={320} y={690} w={92} h={92} fill="#f59e0b" opacity={0.8} />
      </g>

      {/* Brasas y chispas flotando suavemente hacia arriba */}
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const cy = 1220 - ((frame * (2.4 + k * 0.45) + k * 140) % 640);
        const cx = 240 + ((k * 137) % 620) + Math.sin(frame * 0.08 + k) * 16;
        return <Px key={k} x={cx} y={cy} w={10} h={10} fill={k % 2 === 0 ? "#fef08a" : "#fb923c"} opacity={0.78} />;
      })}
    </svg>
  );
};

export interface HerobrineAnomaliesProps {
  variant: "tunnel_2x2" | "ocean_pyramid" | "leafless_forest" | "brocraft_lava";
  nightMode?: boolean;
  doorOpenProgress?: number;
  frameOverride?: number;
}

export const HerobrineAnomalies: React.FC<HerobrineAnomaliesProps> = ({
  variant,
  nightMode = false,
  doorOpenProgress = 1,
  frameOverride,
}) => {
  switch (variant) {
    case "tunnel_2x2":
      return <Tunnel2x2 frameOverride={frameOverride} />;
    case "ocean_pyramid":
      return <OceanSandPyramid frameOverride={frameOverride} />;
    case "leafless_forest":
      return <LeaflessForest nightMode={nightMode} frameOverride={frameOverride} />;
    case "brocraft_lava":
      return <BrocraftLavaRoom doorOpenProgress={doorOpenProgress} frameOverride={frameOverride} />;
  }
};
