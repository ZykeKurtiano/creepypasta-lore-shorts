import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * SonicVictimsRigs — Víctimas Clásicas, Aliados Rebeldes (Spirits of Hell)
 * y el Retake Esquelético de Juego Flash Perdido de 2010 (65–105 <path>).
 *
 * Exports:
 *  - TailsRig (sad_walk | terror_run | hero_rebel)
 *  - KnucklesRig (run_escape | punch_desperate | hero_rebel)
 *  - RobotnikRig (sweat_panic | hero_rebel)
 *  - RetakeSkeletalSonicRig (idle_void | emerge_glitch | stalk_forward)
 */

const OUTLINE = "#080b12";

// ============================================================================
// 1. TAILS RIG
// ============================================================================
export type TailsState = "sad_walk" | "terror_run" | "hero_rebel";

export interface TailsRigProps {
  state?: TailsState;
  x?: number;
  y?: number;
  scale?: number;
  facing?: "left" | "right";
  frameOverride?: number;
}

export const TailsRig: React.FC<TailsRigProps> = ({
  state = "sad_walk",
  x = 0,
  y = 0,
  scale = 1,
  facing = "right",
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const isRun = state === "terror_run";
  const isHero = state === "hero_rebel";
  const flipX = facing === "left" ? -1 : 1;

  const walkCycle = Math.sin(frame * (isRun ? 0.48 : 0.16));
  const bobY = isRun ? -16 + Math.sin(frame * 0.25) * 6 : Math.abs(walkCycle) * -5;
  const tailSpin = isRun ? (frame * 34) % 360 : Math.sin(frame * 0.12) * 14;
  const legSwing = isHero ? 0 : walkCycle * (isRun ? 34 : 18);

  const ORANGE = "#e8851a";
  const ORANGE_DARK = "#b95c08";
  const ORANGE_HI = "#f7aa42";
  const WHITE = "#f4f1ea";

  return (
    <g transform={`translate(${x}, ${y + bobY}) scale(${scale * flipX}, ${scale})`}>
      {/* Sombra de contacto firme en suelo (y=170) */}
      <ellipse cx="0" cy={170 - bobY} rx={isRun ? 54 : 62} ry="13" fill="#04060d" opacity={isRun ? 0.35 : 0.56} />

      {/* Dos colas icónicas (girando como hélice en terror_run, colgando tristes en sad_walk) */}
      {isRun ? (
        <g transform={`translate(-54, 46) rotate(${tailSpin})`}>
          <ellipse cx="0" cy="0" rx="68" ry="20" fill={ORANGE_HI} opacity="0.55" stroke={OUTLINE} strokeWidth="3" />
          <ellipse cx="0" cy="0" rx="22" ry="64" fill={WHITE} opacity="0.5" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="0" cy="0" r="14" fill={ORANGE} stroke={OUTLINE} strokeWidth="3" />
        </g>
      ) : (
        <g>
          <g transform={`translate(-32, 82) rotate(${isHero ? -18 + tailSpin * 0.4 : 26 + tailSpin * 0.3})`}>
            <path d="M 0 0 C -44 -28, -98 -18, -118 14 C -96 42, -38 42, 0 14 Z" fill={ORANGE_DARK} stroke={OUTLINE} strokeWidth="4.2" strokeLinejoin="round" />
            <path d="M -82 -2 C -98 -4, -110 4, -118 14 C -106 28, -90 34, -74 28 L -84 14 L -72 6 Z" fill={WHITE} stroke={OUTLINE} strokeWidth="3" />
          </g>
          <g transform={`translate(-26, 94) rotate(${isHero ? 6 - tailSpin * 0.4 : 42 - tailSpin * 0.3})`}>
            <path d="M 0 0 C -46 -22, -96 -6, -114 26 C -88 50, -34 46, 0 16 Z" fill={ORANGE} stroke={OUTLINE} strokeWidth="4.2" strokeLinejoin="round" />
            <path d="M -78 10 C -94 8, -106 16, -114 26 C -100 38, -84 42, -68 34 L -78 22 L -66 16 Z" fill={WHITE} stroke={OUTLINE} strokeWidth="3" />
          </g>
        </g>
      )}

      {/* Piernas y zapatillas rojas/blancas */}
      <g transform={`translate(-14, 100) rotate(${legSwing})`}>
        <path d="M 0 0 L -4 52" stroke={OUTLINE} strokeWidth="22" strokeLinecap="round" />
        <path d="M 0 0 L -4 52" stroke={ORANGE_DARK} strokeWidth="14" strokeLinecap="round" />
        <g transform="translate(-4, 54)">
          <path d="M -16 -8 L 16 -8 L 18 4 L -16 4 Z" fill={WHITE} stroke={OUTLINE} strokeWidth="3.2" />
          <path d="M -18 2 L 26 2 C 42 6, 44 20, 32 24 L -20 24 Z" fill="#dc2626" stroke={OUTLINE} strokeWidth="3.8" />
          <path d="M -18 2 L 4 2 L 4 24 L -20 24 Z" fill={WHITE} stroke={OUTLINE} strokeWidth="3" />
          <path d="M -20 22 L 34 22" stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      </g>
      <g transform={`translate(18, 100) rotate(${-legSwing})`}>
        <path d="M 0 0 L 4 52" stroke={OUTLINE} strokeWidth="22" strokeLinecap="round" />
        <path d="M 0 0 L 4 52" stroke={ORANGE} strokeWidth="14" strokeLinecap="round" />
        <g transform="translate(4, 54)">
          <path d="M -16 -8 L 16 -8 L 18 4 L -16 4 Z" fill={WHITE} stroke={OUTLINE} strokeWidth="3.2" />
          <path d="M -18 2 L 26 2 C 42 6, 44 20, 32 24 L -20 24 Z" fill="#dc2626" stroke={OUTLINE} strokeWidth="3.8" />
          <path d="M -18 2 L 4 2 L 4 24 L -20 24 Z" fill={WHITE} stroke={OUTLINE} strokeWidth="3" />
          <path d="M -20 22 L 34 22" stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      </g>

      {/* Brazo trasero */}
      <path
        d={isRun ? "M 22 36 Q 58 20 82 4" : isHero ? "M 24 38 Q 62 34 84 18" : "M 22 40 Q 40 70 36 96"}
        stroke={OUTLINE}
        strokeWidth="20"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={isRun ? "M 22 36 Q 58 20 82 4" : isHero ? "M 24 38 Q 62 34 84 18" : "M 22 40 Q 40 70 36 96"}
        stroke={ORANGE_DARK}
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      <circle
        cx={isRun ? 84 : isHero ? 86 : 36}
        cy={isRun ? 4 : isHero ? 18 : 98}
        r="14"
        fill={WHITE}
        stroke={OUTLINE}
        strokeWidth="3.6"
      />

      {/* Torso con mechón blanco en el pecho */}
      <path
        d="M -34 24 C -42 58, -36 96, -16 108 L 22 108 C 40 94, 42 58, 32 24 Z"
        fill={ORANGE}
        stroke={OUTLINE}
        strokeWidth="4.8"
        strokeLinejoin="round"
      />
      <path d="M -32 28 L -14 30 L -18 106 L -32 94 Z" fill={ORANGE_DARK} opacity="0.6" />
      <path
        d="M -20 34 C -24 62, -16 94, 4 98 C 24 94, 30 62, 22 34 L 10 44 L 4 28 L -4 44 Z"
        fill={WHITE}
        stroke={OUTLINE}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Brazo delantero */}
      <path
        d={isRun ? "M -26 40 Q -62 28 -78 8" : isHero ? "M -24 42 Q -52 66 -38 88" : "M -24 42 Q -42 74 -34 100"}
        stroke={OUTLINE}
        strokeWidth="20"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={isRun ? "M -26 40 Q -62 28 -78 8" : isHero ? "M -24 42 Q -52 66 -38 88" : "M -24 42 Q -42 74 -34 100"}
        stroke={ORANGE}
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      <circle
        cx={isRun ? -80 : isHero ? -38 : -34}
        cy={isRun ? 8 : isHero ? 90 : 102}
        r="14"
        fill={WHITE}
        stroke={OUTLINE}
        strokeWidth="3.6"
      />

      {/* Cabeza de Tails */}
      <g transform={`translate(0, -44) rotate(${state === "sad_walk" ? 8 : isRun ? -6 : -4})`}>
        {/* Orejas grandes de zorro */}
        <path d="M -52 -32 L -78 -114 L -8 -74 Z" fill={ORANGE} stroke={OUTLINE} strokeWidth="4.8" strokeLinejoin="round" />
        <path d="M -46 -46 L -62 -94 L -20 -68 Z" fill={WHITE} stroke={OUTLINE} strokeWidth="2.8" />
        <path d="M 38 -36 L 64 -116 L 76 -30 Z" fill={ORANGE} stroke={OUTLINE} strokeWidth="4.8" strokeLinejoin="round" />
        <path d="M 44 -48 L 58 -96 L 66 -42 Z" fill={WHITE} stroke={OUTLINE} strokeWidth="2.8" />

        {/* Cráneo naranja */}
        <path
          d="M -68 -14 C -74 -84, 72 -84, 72 -14 C 74 34, 44 64, 2 64 C -42 64, -72 34, -68 -14 Z"
          fill={ORANGE}
          stroke={OUTLINE}
          strokeWidth="5"
        />
        <path d="M -64 -18 C -64 -68, -14 -76, -8 -58 C -42 -54, -52 -16, -52 28 C -64 14, -68 -2, -64 -18 Z" fill={ORANGE_DARK} opacity="0.52" />

        {/* Dos mechones clásicos en la frente */}
        <path d="M -6 -72 L -16 -104 L 8 -78 L 16 -108 L 26 -72 Z" fill={ORANGE_HI} stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />

        {/* Mejillas peludas blancas y hocico */}
        <path
          d="M -72 10 L -90 22 L -74 32 L -84 44 L -56 46 C -34 64, 34 64, 58 46 L 84 42 L 74 28 L 88 18 L 68 8
             C 56 26, 28 18, 6 24 C -22 18, -54 26, -72 10 Z"
          fill={WHITE}
          stroke={OUTLINE}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />

        {/* Ojos azules expresivos según estado */}
        <ellipse cx="-18" cy="-8" rx="16" ry={isHero ? 18 : 22} fill="#ffffff" stroke={OUTLINE} strokeWidth="3.6" />
        <ellipse cx="26" cy="-8" rx="16" ry={isHero ? 18 : 22} fill="#ffffff" stroke={OUTLINE} strokeWidth="3.6" />
        <ellipse cx={isRun ? -13 : -16} cy={isRun ? -6 : -4} rx="7.5" ry="11" fill="#1d4ed8" />
        <ellipse cx={isRun ? 31 : 28} cy={isRun ? -6 : -4} rx="7.5" ry="11" fill="#1d4ed8" />
        <circle cx={isRun ? -13 : -16} cy={isRun ? -6 : -4} r={isRun ? 3 : 4.2} fill="#06080f" />
        <circle cx={isRun ? 31 : 28} cy={isRun ? -6 : -4} r={isRun ? 3 : 4.2} fill="#06080f" />
        <circle cx="-18" cy="-10" r="2.2" fill="#ffffff" />
        <circle cx="26" cy="-10" r="2.2" fill="#ffffff" />

        {/* Cejas según estado */}
        {state === "sad_walk" && (
          <g>
            <path d="M -36 -26 L -4 -36" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
            <path d="M 10 -36 L 42 -26" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
            {/* Lágrima de miedo */}
            <path d="M -28 10 Q -32 22 -26 26 Q -20 22 -24 10 Z" fill="#7dd3fc" stroke={OUTLINE} strokeWidth="1.5" />
          </g>
        )}
        {isRun && (
          <g>
            <path d="M -38 -32 L -4 -42" stroke={OUTLINE} strokeWidth="4.2" strokeLinecap="round" />
            <path d="M 10 -42 L 44 -32" stroke={OUTLINE} strokeWidth="4.2" strokeLinecap="round" />
          </g>
        )}
        {isHero && (
          <g>
            <path d="M -38 -32 L -2 -20" stroke={OUTLINE} strokeWidth="4.8" strokeLinecap="round" />
            <path d="M 46 -32 L 10 -20" stroke={OUTLINE} strokeWidth="4.8" strokeLinecap="round" />
          </g>
        )}

        {/* Nariz y boca */}
        <ellipse cx="6" cy="14" rx="7" ry="5" fill="#06080f" />
        {isRun ? (
          <ellipse cx="6" cy="36" rx="13" ry="11" fill="#450a0a" stroke={OUTLINE} strokeWidth="3.2" />
        ) : isHero ? (
          <path d="M -10 34 L 22 30" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
        ) : (
          <path d="M -8 38 Q 6 28 20 38" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        )}
      </g>
    </g>
  );
};

// ============================================================================
// 2. KNUCKLES RIG
// ============================================================================
export type KnucklesState = "run_escape" | "punch_desperate" | "hero_rebel";

export interface KnucklesRigProps {
  state?: KnucklesState;
  x?: number;
  y?: number;
  scale?: number;
  facing?: "left" | "right";
  frameOverride?: number;
}

export const KnucklesRig: React.FC<KnucklesRigProps> = ({
  state = "run_escape",
  x = 0,
  y = 0,
  scale = 1,
  facing = "right",
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const isRun = state === "run_escape";
  const isPunch = state === "punch_desperate";
  const flipX = facing === "left" ? -1 : 1;

  const stride = Math.sin(frame * 0.44);
  const punchExt = isPunch ? Math.sin(frame * 0.38) * 26 : 0;
  const bobY = isRun ? Math.abs(stride) * -10 : Math.sin(frame * 0.12) * 2.5;
  const legSwing = isRun ? stride * 38 : isPunch ? 16 : 8;

  const RED = "#c81e2c";
  const RED_DARK = "#850f19";
  const RED_HI = "#e63946";
  const MUZZLE = "#ddb18b";

  return (
    <g transform={`translate(${x}, ${y + bobY}) scale(${scale * flipX}, ${scale})`}>
      {/* Sombra en suelo (y=176) */}
      <ellipse cx="0" cy={176 - bobY} rx="68" ry="14" fill="#04060d" opacity="0.58" />

      {/* Cola angulosa de equidna */}
      <path d="M -34 94 L -72 78 L -52 104 L -32 108 Z" fill={RED_DARK} stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />

      {/* Piernas y zapatillas verdes/amarillas/rojas con placas metálicas */}
      <g transform={`translate(-16, 102) rotate(${legSwing})`}>
        <path d="M 0 0 L -6 56" stroke={OUTLINE} strokeWidth="24" strokeLinecap="round" />
        <path d="M 0 0 L -6 56" stroke={RED_DARK} strokeWidth="15" strokeLinecap="round" />
        <g transform="translate(-6, 58)">
          <path d="M -18 -10 L 18 -10 L 20 2 L -18 2 Z" fill="#16a34a" stroke={OUTLINE} strokeWidth="3.5" />
          <path d="M -20 0 L 28 0 C 46 6, 48 22, 34 26 L -22 26 Z" fill={RED} stroke={OUTLINE} strokeWidth="4" />
          <path d="M -14 2 L 26 2 L 24 11 L -16 11 Z" fill="#facc15" stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="6" y="4" width="16" height="10" rx="2" fill="#94a3b8" stroke={OUTLINE} strokeWidth="2.2" />
          <path d="M -22 24 L 36 24" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
        </g>
      </g>
      <g transform={`translate(20, 102) rotate(${-legSwing})`}>
        <path d="M 0 0 L 6 56" stroke={OUTLINE} strokeWidth="24" strokeLinecap="round" />
        <path d="M 0 0 L 6 56" stroke={RED} strokeWidth="15" strokeLinecap="round" />
        <g transform="translate(6, 58)">
          <path d="M -18 -10 L 18 -10 L 20 2 L -18 2 Z" fill="#22c55e" stroke={OUTLINE} strokeWidth="3.5" />
          <path d="M -20 0 L 28 0 C 46 6, 48 22, 34 26 L -22 26 Z" fill={RED_HI} stroke={OUTLINE} strokeWidth="4" />
          <path d="M -14 2 L 26 2 L 24 11 L -16 11 Z" fill="#facc15" stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="6" y="4" width="16" height="10" rx="2" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="2.2" />
          <path d="M -22 24 L 36 24" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
        </g>
      </g>

      {/* Brazo trasero */}
      <path
        d={isPunch ? `M 28 32 L ${86 + punchExt} 26` : isRun ? "M 26 36 Q 62 46 82 26" : "M 28 34 Q 68 48 82 30"}
        stroke={OUTLINE}
        strokeWidth="24"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={isPunch ? `M 28 32 L ${86 + punchExt} 26` : isRun ? "M 26 36 Q 62 46 82 26" : "M 28 34 Q 68 48 82 30"}
        stroke={RED_DARK}
        strokeWidth="15"
        strokeLinecap="round"
        fill="none"
      />
      {/* Puño con púas en los nudillos (trasero) */}
      <g transform={`translate(${isPunch ? 94 + punchExt : 86}, ${isPunch ? 26 : 28})`}>
        <rect x="-18" y="-18" width="36" height="36" rx="10" fill="#f1f5f9" stroke={OUTLINE} strokeWidth="4" />
        <path d="M 16 -12 L 32 -6 L 16 0 M 16 2 L 32 8 L 16 14" fill="#e2e8f0" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
      </g>

      {/* Torso fuerte de Knuckles con media luna blanca en el pecho */}
      <path
        d="M -38 18 C -46 56, -38 98, -18 112 L 24 112 C 42 98, 46 56, 36 18 Z"
        fill={RED}
        stroke={OUTLINE}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M -36 22 L -14 24 L -18 110 L -34 96 Z" fill={RED_DARK} opacity="0.65" />
      <path d="M -22 36 Q 4 62 28 36 Q 4 48 -22 36 Z" fill="#f8fafc" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />

      {/* Brazo delantero (guardia o puñetazo) */}
      <path
        d={isPunch ? `M -28 36 Q -56 64 -26 74` : isRun ? "M -28 38 Q -64 56 -72 34" : "M -28 36 Q -62 68 -44 88"}
        stroke={OUTLINE}
        strokeWidth="24"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={isPunch ? `M -28 36 Q -56 64 -26 74` : isRun ? "M -28 38 Q -64 56 -72 34" : "M -28 36 Q -62 68 -44 88"}
        stroke={RED}
        strokeWidth="15"
        strokeLinecap="round"
        fill="none"
      />
      <g transform={`translate(${isPunch ? -20 : isRun ? -76 : -42}, ${isPunch ? 74 : isRun ? 32 : 90})`}>
        <rect x="-18" y="-18" width="36" height="36" rx="10" fill="#f8fafc" stroke={OUTLINE} strokeWidth="4" />
        <path d="M 14 -12 L 28 -6 L 14 0 M 14 2 L 28 8 L 14 14" fill="#e2e8f0" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
      </g>

      {/* Cabeza con rastas pesadas colgando */}
      <g transform="translate(2, -48)">
        {/* Rastas traseras */}
        <path d="M -56 -44 C -96 -24, -108 38, -88 76 L -60 66 C -68 34, -64 -2, -44 -20 Z" fill={RED_DARK} stroke={OUTLINE} strokeWidth="4.8" strokeLinejoin="round" />
        <path d="M -38 -62 C -84 -52, -98 10, -76 62 L -48 54 C -58 22, -52 -16, -28 -36 Z" fill={RED} stroke={OUTLINE} strokeWidth="4.8" strokeLinejoin="round" />
        <path d="M 48 -46 C 84 -24, 96 28, 78 66 L 52 56 C 60 28, 56 -4, 38 -20 Z" fill={RED_DARK} stroke={OUTLINE} strokeWidth="4.8" strokeLinejoin="round" />

        {/* Cráneo rojo */}
        <path d="M -62 -22 C -68 -86, 66 -86, 66 -20 C 68 28, 40 58, 2 60 C -40 60, -64 30, -62 -22 Z" fill={RED} stroke={OUTLINE} strokeWidth="5" />
        {/* Rasta lateral delantera */}
        <path d="M -52 -46 C -76 -16, -80 34, -62 72 L -38 64 C -46 32, -44 0, -32 -22 Z" fill={RED_HI} stroke={OUTLINE} strokeWidth="4.4" strokeLinejoin="round" />

        {/* Hocico */}
        <path d="M -46 16 C -48 -8, -14 -8, 12 4 C 42 -8, 76 -4, 72 22 C 66 52, 36 64, 8 64 C -26 64, -44 48, -46 16 Z" fill={MUZZLE} stroke={OUTLINE} strokeWidth="4.2" />

        {/* Ojos decididos/tensos */}
        <path d="M -30 -34 C -10 -36, 4 -24, 6 4 C 6 18, -12 22, -26 16 C -38 10, -38 -16, -30 -34 Z" fill="#ffffff" stroke={OUTLINE} strokeWidth="3.6" />
        <path d="M 52 -34 C 34 -36, 18 -24, 16 4 C 16 18, 34 22, 48 16 C 60 10, 60 -16, 52 -34 Z" fill="#ffffff" stroke={OUTLINE} strokeWidth="3.6" />
        <ellipse cx="-8" cy="-4" rx="6" ry="10" fill="#7c3aed" />
        <ellipse cx="32" cy="-4" rx="6" ry="10" fill="#7c3aed" />
        <circle cx="-8" cy="-4" r="3.4" fill="#06080f" />
        <circle cx="32" cy="-4" r="3.4" fill="#06080f" />

        {/* Cejas fuertes de Knuckles */}
        <path d="M -40 -34 L 10 -18 L 62 -34 L 58 -22 L 10 -8 L -36 -22 Z" fill={RED_DARK} stroke={OUTLINE} strokeWidth="3.5" />

        {/* Nariz y expresión */}
        <path d="M 10 8 C 16 0, 34 2, 36 10 C 34 18, 16 18, 10 8 Z" fill="#06080f" />
        {isPunch ? (
          <path d="M -18 30 L 44 28 L 40 46 L -14 46 Z" fill="#450a0a" stroke={OUTLINE} strokeWidth="3.2" />
        ) : (
          <path d="M -10 38 Q 16 32 42 40" stroke={OUTLINE} strokeWidth="3.8" strokeLinecap="round" fill="none" />
        )}
      </g>
    </g>
  );
};

// ============================================================================
// 3. ROBOTNIK RIG
// ============================================================================
export type RobotnikState = "sweat_panic" | "hero_rebel";

export interface RobotnikRigProps {
  state?: RobotnikState;
  x?: number;
  y?: number;
  scale?: number;
  facing?: "left" | "right";
  frameOverride?: number;
}

export const RobotnikRig: React.FC<RobotnikRigProps> = ({
  state = "sweat_panic",
  x = 0,
  y = 0,
  scale = 1,
  facing = "right",
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const isPanic = state === "sweat_panic";
  const flipX = facing === "left" ? -1 : 1;
  const runCycle = Math.sin(frame * 0.34);
  const bobY = isPanic ? Math.abs(runCycle) * -9 : Math.sin(frame * 0.1) * 2;
  const legSwing = isPanic ? runCycle * 28 : 4;
  const sweatDropY = (frame * 1.4) % 28;

  const RED = "#b91c1c";
  const RED_DARK = "#7f1d1d";
  const SKIN = "#eab89b";
  const MUSTACHE = "#c25914";
  const MUSTACHE_DARK = "#853808";

  return (
    <g transform={`translate(${x}, ${y + bobY}) scale(${scale * flipX}, ${scale})`}>
      {/* Sombra en el suelo (y=195) */}
      <ellipse cx="0" cy={195 - bobY} rx="86" ry="16" fill="#04060d" opacity="0.6" />

      {/* Piernas largas y delgadas negras */}
      <g transform={`translate(-24, 108) rotate(${legSwing})`}>
        <path d="M 0 0 L -8 76" stroke={OUTLINE} strokeWidth="26" strokeLinecap="round" />
        <path d="M 0 0 L -8 76" stroke="#181c28" strokeWidth="17" strokeLinecap="round" />
        <path d="M -22 68 L 28 68 C 40 72, 42 84, 30 88 L -24 88 Z" fill="#111520" stroke={OUTLINE} strokeWidth="4" />
      </g>
      <g transform={`translate(24, 108) rotate(${-legSwing})`}>
        <path d="M 0 0 L 8 76" stroke={OUTLINE} strokeWidth="26" strokeLinecap="round" />
        <path d="M 0 0 L 8 76" stroke="#272c3d" strokeWidth="17" strokeLinecap="round" />
        <path d="M -20 68 L 32 68 C 44 72, 46 84, 34 88 L -22 88 Z" fill="#181d2b" stroke={OUTLINE} strokeWidth="4" />
      </g>

      {/* Brazo trasero */}
      <path
        d={isPanic ? "M 54 12 Q 96 4 114 -24" : "M 56 14 Q 94 26 112 4"}
        stroke={OUTLINE}
        strokeWidth="26"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={isPanic ? "M 54 12 Q 96 4 114 -24" : "M 56 14 Q 94 26 112 4"}
        stroke={RED_DARK}
        strokeWidth="17"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx={isPanic ? 116 : 114} cy={isPanic ? -26 : 4} r="16" fill="#f1f5f9" stroke={OUTLINE} strokeWidth="3.8" />

      {/* Torso redondo icónico (rojo con capa/faldón negro y detalles amarillos) */}
      <ellipse cx="0" cy="48" rx="84" ry="76" fill={RED} stroke={OUTLINE} strokeWidth="5.5" />
      <path d="M -80 34 C -82 88, -36 122, 0 124 C -48 112, -62 72, -56 12 C -72 14, -80 22, -80 34 Z" fill={RED_DARK} opacity="0.72" />
      {/* Franja negra central y botones dorados */}
      <path d="M -78 72 C -42 94, 42 94, 78 72 C 70 112, 34 126, 0 126 C -34 126, -70 112, -78 72 Z" fill="#131722" stroke={OUTLINE} strokeWidth="4.5" />
      <path d="M -42 -12 L -28 72 M 42 -12 L 28 72" stroke="#eab308" strokeWidth="7" strokeLinecap="round" />
      <circle cx="-30" cy="18" r="7.5" fill="#facc15" stroke={OUTLINE} strokeWidth="2.5" />
      <circle cx="30" cy="18" r="7.5" fill="#facc15" stroke={OUTLINE} strokeWidth="2.5" />
      <circle cx="-26" cy="48" r="7.5" fill="#facc15" stroke={OUTLINE} strokeWidth="2.5" />
      <circle cx="26" cy="48" r="7.5" fill="#facc15" stroke={OUTLINE} strokeWidth="2.5" />
      {/* Cuello negro de la chaqueta */}
      <path d="M -48 -18 Q 0 10 48 -18 L 38 -36 Q 0 -16 -38 -36 Z" fill="#181c28" stroke={OUTLINE} strokeWidth="4" />

      {/* Brazo delantero */}
      <path
        d={isPanic ? "M -58 14 Q -104 28 -114 -4" : "M -58 14 Q -96 42 -84 74"}
        stroke={OUTLINE}
        strokeWidth="26"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={isPanic ? "M -58 14 Q -104 28 -114 -4" : "M -58 14 Q -96 42 -84 74"}
        stroke={RED}
        strokeWidth="17"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx={isPanic ? -116 : -84} cy={isPanic ? -6 : 76} r="16" fill="#f8fafc" stroke={OUTLINE} strokeWidth="3.8" />

      {/* Cabeza calva con bigote naranja gigante y lentes azules reflectantes */}
      <g transform="translate(2, -56)">
        <ellipse cx="0" cy="-16" rx="46" ry="44" fill={SKIN} stroke={OUTLINE} strokeWidth="5" />
        <path d="M -18 -48 Q 2 -56 22 -44" stroke="#f8e0d0" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.7" />

        {/* Gota de sudor animada en pánico */}
        {isPanic && (
          <path
            d={`M -34 ${-34 + sweatDropY * 0.6} Q -42 ${-20 + sweatDropY * 0.6} -34 ${-14 + sweatDropY * 0.6} Q -26 ${-20 + sweatDropY * 0.6} -34 ${-34 + sweatDropY * 0.6} Z`}
            fill="#7dd3fc"
            stroke={OUTLINE}
            strokeWidth="2.2"
          />
        )}

        {/* Lentes azules reflectantes */}
        <ellipse cx="-16" cy="-12" rx="18" ry="13" fill="#2563eb" stroke={OUTLINE} strokeWidth="4" />
        <ellipse cx="22" cy="-12" rx="18" ry="13" fill="#2563eb" stroke={OUTLINE} strokeWidth="4" />
        <line x1="2" y1="-12" x2="6" y2="-12" stroke={OUTLINE} strokeWidth="4" />
        <path d="M -26 -16 L -12 -6 M 12 -16 L 26 -6" stroke="#93c5fd" strokeWidth="3.5" strokeLinecap="round" />

        {/* Gran bigote naranja puntiagudo */}
        <path
          d="M 4 2 L -36 -6 L -88 -12 L -56 8 L -98 14 L -52 24 L -82 36 L -28 24 L 4 14
             L 34 24 L 88 36 L 58 24 L 104 14 L 62 8 L 94 -12 L 42 -6 Z"
          fill={MUSTACHE}
          stroke={OUTLINE}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        <path d="M -86 14 L -36 16 L 4 10 L 42 16 L 92 14 L 54 24 L 4 16 L -48 24 Z" fill={MUSTACHE_DARK} opacity="0.6" />

        {/* Nariz rosa prominente */}
        <ellipse cx="4" cy="2" rx="14" ry="11" fill="#ec8a7c" stroke={OUTLINE} strokeWidth="3.8" />
      </g>
    </g>
  );
};

// ============================================================================
// 4. RETAKE SKELETAL SONIC RIG (Juego Flash Perdido 2010 — Contraste Radical)
// ============================================================================
export type SkeletalRetakeState = "idle_void" | "emerge_glitch" | "stalk_forward";

export interface RetakeSkeletalSonicRigProps {
  state?: SkeletalRetakeState;
  x?: number;
  y?: number;
  scale?: number;
  facing?: "left" | "right";
  frameOverride?: number;
}

export const RetakeSkeletalSonicRig: React.FC<RetakeSkeletalSonicRigProps> = ({
  state = "idle_void",
  x = 0,
  y = 0,
  scale = 1,
  facing = "right",
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const flipX = facing === "left" ? -1 : 1;
  const sway = Math.sin(frame * 0.06) * 4;
  const armCreep = Math.sin(frame * 0.09) * 8;
  const jawCreak = Math.sin(frame * 0.11) * 3;
  const glitchTick = Math.floor(frame / 7) % 5 === 0 ? 1 : 0;

  const SKEL_BLUE = "#243452";
  const SKEL_DARK = "#0f1729";
  const SKEL_GRAY = "#3d4c68";
  const BONE_TINT = "#8896ab";
  const ROTTED_SHOE = "#5e171d";
  const GUM_RED = "#6b0812";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {/* Aura fría y líneas rotas estilo Flash de 2010 */}
      <ellipse cx="0" cy="222" rx="74" ry="16" fill="#020308" opacity="0.72" />
      {state === "emerge_glitch" && (
        <g opacity={0.45 + glitchTick * 0.35}>
          <rect x="-118" y="-140" width="236" height="6" fill="#38bdf8" opacity="0.35" />
          <rect x="-92" y="18" width="194" height="4" fill="#dc2626" opacity="0.45" />
          <rect x="-110" y="124" width="160" height="5" fill="#60a5fa" opacity="0.3" />
        </g>
      )}

      {/* Piernas larguísimas, delgadas y esqueléticas con rodillas huesudas */}
      {/* Pierna izquierda */}
      <path d="M -18 82 L -36 146 L -30 202" stroke={OUTLINE} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M -18 82 L -36 146 L -30 202" stroke={SKEL_DARK} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="-36" cy="146" r="8" fill={SKEL_BLUE} stroke={OUTLINE} strokeWidth="3" />
      {/* Pierna derecha */}
      <path d="M 18 82 L 34 148 L 28 202" stroke={OUTLINE} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 18 82 L 34 148 L 28 202" stroke={SKEL_BLUE} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="34" cy="148" r="8" fill={SKEL_GRAY} stroke={OUTLINE} strokeWidth="3" />

      {/* Zapatillas rojas desgastadas/rotas */}
      <g transform="translate(-32, 204)">
        <path d="M -16 -6 L 14 -6 L 16 4 L -16 4 Z" fill="#64748b" stroke={OUTLINE} strokeWidth="3" />
        <path d="M -22 2 L 24 2 C 42 8, 42 20, 28 22 L -26 22 Z" fill={ROTTED_SHOE} stroke={OUTLINE} strokeWidth="3.5" />
        <path d="M -8 4 L 16 14" stroke="#cbd5e1" strokeWidth="4" opacity="0.55" />
        <path d="M 10 8 L 26 12 L 18 18 Z" fill="#090c12" />
      </g>
      <g transform="translate(30, 204)">
        <path d="M -14 -6 L 16 -6 L 18 4 L -14 4 Z" fill="#64748b" stroke={OUTLINE} strokeWidth="3" />
        <path d="M -20 2 L 28 2 C 46 8, 46 20, 32 22 L -22 22 Z" fill={ROTTED_SHOE} stroke={OUTLINE} strokeWidth="3.5" />
        <path d="M -6 4 L 18 14" stroke="#cbd5e1" strokeWidth="4" opacity="0.55" />
        <path d="M 12 8 L 28 14 L 18 19 Z" fill="#090c12" />
      </g>

      {/* Pelvis y torso DESNUTRIDO / ESQUELÉTICO con costillas marcadas */}
      <g transform={`rotate(${sway * 0.4})`}>
        <path
          d="M -24 72 L 24 72 L 18 94 L -18 94 Z"
          fill={SKEL_DARK}
          stroke={OUTLINE}
          strokeWidth="4"
        />
        {/* Cintura extremadamente delgada y caja torácica hundida */}
        <path
          d="M -42 -22 C -46 4, -36 32, -16 54 L -14 76 L 14 76 L 16 54 C 36 32, 46 4, 42 -22 C 22 -32, -22 -32, -42 -22 Z"
          fill={SKEL_BLUE}
          stroke={OUTLINE}
          strokeWidth="4.8"
          strokeLinejoin="round"
        />
        <path d="M -40 -20 L -14 -16 L -12 72 L -16 52 C -34 32, -42 4, -40 -20 Z" fill={SKEL_DARK} opacity="0.72" />
        {/* Esternón y 4 pares de costillas salientes */}
        <path d="M 0 -16 L 0 54" stroke={OUTLINE} strokeWidth="4" />
        <path d="M -32 -4 Q -14 4 -4 -2 M 32 -4 Q 14 4 4 -2" stroke={BONE_TINT} strokeWidth="3.8" strokeLinecap="round" fill="none" opacity="0.75" />
        <path d="M -28 12 Q -12 20 -4 14 M 28 12 Q 12 20 4 14" stroke={BONE_TINT} strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.72" />
        <path d="M -22 28 Q -10 34 -4 28 M 22 28 Q 10 34 4 28" stroke={BONE_TINT} strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.68" />
        <path d="M -16 42 Q -8 46 -4 42 M 16 42 Q 8 46 4 42" stroke={BONE_TINT} strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.62" />

        {/* Brazos larguísimos y huesudos colgando/alcanzando */}
        {/* Brazo izquierdo */}
        <path
          d={`M -40 -14 Q -82 ${34 + armCreep} -78 ${112 + armCreep}`}
          stroke={OUTLINE}
          strokeWidth="17"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M -40 -14 Q -82 ${34 + armCreep} -78 ${112 + armCreep}`}
          stroke={SKEL_DARK}
          strokeWidth="9.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Guante blanco desgarrado con dedos largos esqueléticos */}
        <g transform={`translate(-78, ${116 + armCreep}) rotate(10)`}>
          <path d="M -12 -8 L 12 -8 L 14 8 L -14 8 Z" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="3" />
          <path d="M -12 6 L -20 34 L -10 16 L -8 40 L 0 18 L 6 40 L 10 16 L 18 32 L 12 6 Z" fill="#e2e8f0" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
        </g>

        {/* Brazo derecho (extendido inquietantemente hacia el espectador/menú en emerge_glitch) */}
        <path
          d={
            state === "stalk_forward"
              ? `M 40 -14 Q 88 ${20 - armCreep} 112 ${48 - armCreep}`
              : `M 40 -14 Q 82 ${36 - armCreep} 78 ${114 - armCreep}`
          }
          stroke={OUTLINE}
          strokeWidth="17"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={
            state === "stalk_forward"
              ? `M 40 -14 Q 88 ${20 - armCreep} 112 ${48 - armCreep}`
              : `M 40 -14 Q 82 ${36 - armCreep} 78 ${114 - armCreep}`
          }
          stroke={SKEL_BLUE}
          strokeWidth="9.5"
          strokeLinecap="round"
          fill="none"
        />
        <g transform={`translate(${state === "stalk_forward" ? 116 : 78}, ${state === "stalk_forward" ? 50 - armCreep : 118 - armCreep}) rotate(${state === "stalk_forward" ? -52 : -10})`}>
          <path d="M -12 -8 L 12 -8 L 14 8 L -14 8 Z" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="3" />
          <path d="M -12 6 L -20 34 L -10 16 L -8 40 L 0 18 L 6 40 L 10 16 L 18 32 L 12 6 Z" fill="#e2e8f0" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
        </g>

        {/* Cuello largo y torcido */}
        <path d="M -9 -24 L -11 -56 L 11 -56 L 9 -24 Z" fill={SKEL_DARK} stroke={OUTLINE} strokeWidth="3.8" />

        {/* ==================== CABEZA ESQUELÉTICA SIN OJOS ==================== */}
        <g transform={`translate(0, -104) rotate(${-5 + sway * 0.6})`}>
          {/* Púas caídas, irregulares y deshilachadas */}
          <path
            d="M -46 -44 L -126 -30 L -78 2 L -132 34 L -72 44 L -108 78 L -42 52 Z"
            fill={SKEL_DARK}
            stroke={OUTLINE}
            strokeWidth="4.6"
            strokeLinejoin="round"
          />
          <path
            d="M 46 -44 L 118 -24 L 74 6 L 122 36 L 68 44 L 42 52 Z"
            fill={SKEL_DARK}
            stroke={OUTLINE}
            strokeWidth="4.6"
            strokeLinejoin="round"
          />

          {/* Orejas estrechas y rasgadas */}
          <path d="M -48 -42 L -66 -108 L -16 -74 Z" fill={SKEL_BLUE} stroke={OUTLINE} strokeWidth="4.2" strokeLinejoin="round" />
          <path d="M 48 -42 L 66 -108 L 16 -74 Z" fill={SKEL_BLUE} stroke={OUTLINE} strokeWidth="4.2" strokeLinejoin="round" />

          {/* Cráneo alargado y huesudo (pómulos hundidos) */}
          <path
            d="M -60 -34 C -62 -92, 62 -92, 60 -34 L 54 14 L 46 56 C 32 76, -32 76, -46 56 L -54 14 Z"
            fill={SKEL_BLUE}
            stroke={OUTLINE}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path d="M -56 -32 L -36 -28 L -38 56 L -46 52 L -54 14 Z" fill={SKEL_DARK} opacity="0.72" />
          <path d="M -28 -74 Q 0 -84 28 -74" stroke={SKEL_GRAY} strokeWidth="4" strokeLinecap="round" fill="none" />

          {/* CUENCAS OCULARES COMPLETAMENTE VACÍAS — CERO PUPILAS (vacío abisal) */}
          <path
            d="M -46 -30 C -40 -62, -6 -58, -4 -22 C -4 4, -22 14, -38 8 C -50 2, -52 -14, -46 -30 Z"
            fill="#010103"
            stroke={OUTLINE}
            strokeWidth="4.5"
          />
          <path
            d="M 46 -30 C 40 -62, 6 -58, 4 -22 C 4 4, 22 14, 38 8 C 50 2, 52 -14, 46 -30 Z"
            fill="#010103"
            stroke={OUTLINE}
            strokeWidth="4.5"
          />
          {/* Pómulos marcados bajo las cuencas vacías */}
          <path d="M -52 12 Q -32 22 -14 14 M 52 12 Q 32 22 14 14" stroke={OUTLINE} strokeWidth="3.2" fill="none" />

          {/* Hocico grisáceo pálido/cadavérico */}
          <path
            d="M -50 24 C -52 4, -20 2, 0 10 C 20 2, 52 4, 50 24 L 44 64 C 24 80, -24 80, -44 64 Z"
            fill="#9fa6b0"
            stroke={OUTLINE}
            strokeWidth="4.2"
          />

          {/* Cavidad nasal oscura estrecha */}
          <path d="M -6 10 L 0 2 L 6 10 L 0 18 Z" fill="#04050a" />

          {/* BOCA HUMANA PERTURBADORA CON ENCIAS OSCURAS Y DIENTES HUMANOS CARMESÍ */}
          <path
            d={`M -42 26 C -18 ${32 - jawCreak}, 18 ${32 - jawCreak}, 42 26
                L 38 ${64 + jawCreak} C 16 ${76 + jawCreak}, -16 ${76 + jawCreak}, -38 ${64 + jawCreak} Z`}
            fill={GUM_RED}
            stroke={OUTLINE}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          {/* Dientes humanos cuadrados manchados de sangre (hilera superior) */}
          <rect x="-34" y="30" width="10" height="14" rx="1.5" fill="#d9c6c6" stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="-23" y="31" width="11" height="15" rx="1.5" fill="#e5c8c8" stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="-11" y="32" width="11" height="15" rx="1.5" fill="#d4a5a5" stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="1" y="32" width="11" height="15" rx="1.5" fill="#e5c8c8" stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="13" y="31" width="11" height="15" rx="1.5" fill="#cf9c9c" stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="25" y="30" width="9" height="14" rx="1.5" fill="#d9c6c6" stroke={OUTLINE} strokeWidth="2.2" />

          {/* Dientes humanos cuadrados manchados de sangre (hilera inferior) */}
          <rect x="-32" y={49 + jawCreak} width="10" height="13" rx="1.5" fill="#c99999" stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="-21" y={50 + jawCreak} width="10" height="14" rx="1.5" fill="#d9b2b2" stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="-10" y={51 + jawCreak} width="10" height="14" rx="1.5" fill="#c48f8f" stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="1" y={51 + jawCreak} width="10" height="14" rx="1.5" fill="#d9b2b2" stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="12" y={50 + jawCreak} width="10" height="14" rx="1.5" fill="#c99999" stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="23" y={49 + jawCreak} width="9" height="13" rx="1.5" fill="#bf8888" stroke={OUTLINE} strokeWidth="2.2" />

          {/* Vetas de sangre seca bajando por los dientes */}
          <path d="M -22 30 L -22 64 M 0 32 L 0 66 M 24 30 L 24 62" stroke="#991b1b" strokeWidth="2.6" opacity="0.85" />
        </g>
      </g>
    </g>
  );
};
