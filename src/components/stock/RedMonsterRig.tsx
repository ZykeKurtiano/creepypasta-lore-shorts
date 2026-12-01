import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

/**
 * RedMonsterRig v11 — Monstruo VIP Hiperdetallado (RED — NES Godzilla Creepypasta).
 *
 * ViewBox recomendado: 0 0 640 520 (piso en y = 485).
 * Diseñado con ~115 <path> vectoriales de estética biomecánica 8-bit llevada a 2.5D:
 *   - Cráneo carmesí calvo con pliegues carnosos, fosas nasales verticales hundidas,
 *     ojos incandescentes de núcleo blanco y halo rojo ardiente, mueca arqueada hacia abajo.
 *   - Caparazón jorobado masivo con costillas, bandas carnosas y placas dorsales.
 *   - 4 patas arácnidas gigantes articuladas (fémur + rodilla angular + tibia/garra).
 *   - 2 brazos delanteros con garras retorcidas y cola segmentada tipo escorpión.
 *   - Modos: "chase_run" | "roar_unhinge" | "stare_viewer" | "claw_slash" | "final_form".
 */
export const RED_VIEWBOX = "0 0 640 520";
export const RED_FLOOR_Y = 485;

export type RedMode =
  | "chase_run"
  | "roar_unhinge"
  | "stare_viewer"
  | "claw_slash"
  | "final_form";

export interface RedMonsterRigProps {
  mode?: RedMode;
  facing?: "right" | "left";
  scale?: number;
  x?: number;
  y?: number;
  /** Progreso 0..1 para giro lento hacia la cámara en stare_viewer */
  stareProgress?: number;
  /** Intensidad del aura ígnea (0..1) */
  auraIntensity?: number;
  frameOverride?: number;
}

const INK = "#070305";
const CRIMSON_DEEP = "#590910";
const CRIMSON_MID = "#99111d";
const CRIMSON_BRIGHT = "#dc1f2f";
const CRIMSON_HOT = "#ff4b4b";
const CHITIN_DARK = "#240a0d";
const CHITIN_BROWN = "#3b1518";
const BONE_ACCENT = "#fca5a5";

export const RedMonsterRig: React.FC<RedMonsterRigProps> = ({
  mode = "chase_run",
  facing = "right",
  scale = 1,
  x = 0,
  y = 0,
  stareProgress,
  auraIntensity,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const isFinal = mode === "final_form";
  const isChase = mode === "chase_run";
  const isRoar = mode === "roar_unhinge";
  const isStare = mode === "stare_viewer";
  const isSlash = mode === "claw_slash";

  const aura = auraIntensity ?? (isFinal ? 1 : isRoar ? 0.75 : 0.4);

  // Ciclos dinámicos deterministas
  const runSpeed = isChase ? 0.42 : isFinal ? 0.16 : 0.12;
  const bodyBob = isChase
    ? Math.sin(frame * runSpeed * 2) * 11
    : Math.sin(frame * 0.09) * 6;
  const bodyLean = isChase ? 4 : isFinal ? -5 : 0;

  // Giro de cabeza para stare_viewer (de perfil derecho hacia frontal)
  const autoStare = interpolate(frame, [0, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stareAmt = isStare ? (stareProgress ?? autoStare) : 0;

  // Apertura de mandíbula en roar_unhinge o final_form
  const jawOpen = isRoar
    ? 22 + Math.sin(frame * 0.45) * 6
    : isFinal
      ? 14 + Math.sin(frame * 0.25) * 5
      : 0;

  // Zarpazo de garras delanteras
  const slashPhase = isSlash
    ? Math.sin(frame * 0.36) * 28
    : isFinal
      ? Math.sin(frame * 0.18) * 16
      : Math.sin(frame * 0.14) * 7;

  // Generador de pata arácnida articulada (fémur + articulación angular + tibia + tarso/púa)
  const renderSpiderLeg = (
    hipX: number,
    hipY: number,
    kneeBaseX: number,
    kneeBaseY: number,
    footBaseX: number,
    phaseOffset: number,
    isBackLayer: boolean,
    idx: number
  ) => {
    const stride = isChase ? 46 : isFinal ? 14 : 8;
    const liftAmp = isChase ? 36 : isFinal ? 10 : 4;
    const cyc = frame * runSpeed + phaseOffset;
    const swing = Math.sin(cyc) * stride;
    const lift = Math.max(0, Math.cos(cyc)) * liftAmp;

    const kx = kneeBaseX + swing * 0.55;
    const ky = kneeBaseY - lift * 0.65 + bodyBob * 0.45;
    const midX = (kx + footBaseX + swing) * 0.52 + (footBaseX > hipX ? 12 : -12);
    const midY = (ky + RED_FLOOR_Y - lift) * 0.52;
    const fx = footBaseX + swing;
    const fy = RED_FLOOR_Y - lift;

    const mainFill = isBackLayer ? CHITIN_DARK : CHITIN_BROWN;
    const hiStroke = isBackLayer ? CRIMSON_DEEP : CRIMSON_MID;

    return (
      <g key={`leg-${idx}`}>
        {/* Fémur superior grueso biomecánico */}
        <path
          d={`M ${hipX - 10} ${hipY - 8} L ${kx - 8} ${ky - 10} L ${kx + 11} ${ky + 8} L ${hipX + 12} ${hipY + 14} Z`}
          fill={mainFill}
          stroke={INK}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        <path
          d={`M ${hipX} ${hipY - 4} L ${kx} ${ky - 5}`}
          stroke={hiStroke}
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Bandas quitinosas en el fémur */}
        <path
          d={`M ${(hipX + kx) * 0.5 - 6} ${(hipY + ky) * 0.5 - 8} L ${(hipX + kx) * 0.5 + 8} ${(hipY + ky) * 0.5 + 8}`}
          stroke={CRIMSON_BRIGHT}
          strokeWidth="3"
          opacity={isBackLayer ? 0.5 : 0.85}
        />
        {/* Espolón angular en la rodilla arácnida */}
        <path
          d={`M ${kx - 10} ${ky - 8} L ${kx + (footBaseX > hipX ? 18 : -18)} ${ky - 24} L ${kx + 12} ${ky + 10} Z`}
          fill={isBackLayer ? CRIMSON_DEEP : CRIMSON_MID}
          stroke={INK}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Tibia media delgada */}
        <path
          d={`M ${kx - 5} ${ky + 4} L ${midX - 5} ${midY} L ${midX + 6} ${midY + 2} L ${kx + 8} ${ky + 6} Z`}
          fill={mainFill}
          stroke={INK}
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        {/* Tarso inferior y púa clavándose en el suelo */}
        <path
          d={`M ${midX - 5} ${midY} L ${fx - 4} ${fy} L ${fx + 5} ${fy} L ${midX + 5} ${midY + 2} Z`}
          fill={INK}
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d={`M ${kx + 2} ${ky + 6} L ${midX + 1} ${midY} L ${fx} ${fy - 6}`}
          stroke={CRIMSON_MID}
          strokeWidth="2.5"
          fill="none"
          opacity={isBackLayer ? 0.45 : 0.85}
        />
        {/* Espina trasera en tibia */}
        <path
          d={`M ${midX} ${midY} L ${midX + (footBaseX > hipX ? -16 : 16)} ${midY - 12} L ${midX + 2} ${midY + 12} Z`}
          fill={CRIMSON_DEEP}
          stroke={INK}
          strokeWidth="2.5"
        />
      </g>
    );
  };

  // Cola larga segmentada en forma de látigo/escorpión curvándose hacia arriba
  const renderTail = () => {
    const segments = 10;
    const baseTailX = 165;
    const baseTailY = 262 + bodyBob;
    const pts: Array<{ x: number; y: number; r: number }> = [];
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const wave = Math.sin(frame * 0.22 - t * 3.8) * (16 + t * 24);
      const tx = baseTailX - t * 120 + Math.sin(t * Math.PI) * 35 + wave * 0.5;
      const ty = baseTailY - t * 185 - Math.sin(t * Math.PI * 0.85) * 45 + wave * 0.45;
      const r = 24 * (1 - t * 0.68);
      pts.push({ x: tx, y: ty, r });
    }
    const tip = pts[pts.length - 1];
    const prev = pts[pts.length - 2];

    return (
      <g>
        {/* Espina central de la cola */}
        <path
          d={`M ${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ")}`}
          stroke={INK}
          strokeWidth="32"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d={`M ${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ")}`}
          stroke={CRIMSON_DEEP}
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* 9 segmentos quitinosos articulados con púas dorsales */}
        {pts.slice(0, -1).map((p, i) => (
          <g key={`tail-seg-${i}`}>
            <path
              d={`M ${p.x - p.r * 0.7} ${p.y - p.r * 0.6}
                 Q ${p.x} ${p.y - p.r * 1.15} ${p.x + p.r * 0.75} ${p.y - p.r * 0.45}
                 L ${p.x + p.r * 0.65} ${p.y + p.r * 0.65}
                 Q ${p.x} ${p.y + p.r * 0.95} ${p.x - p.r * 0.65} ${p.y + p.r * 0.55} Z`}
              fill={i % 2 === 0 ? CRIMSON_MID : CHITIN_BROWN}
              stroke={INK}
              strokeWidth="3"
            />
            <path
              d={`M ${p.x - 3} ${p.y - p.r * 0.8} L ${p.x - 14} ${p.y - p.r * 1.45} L ${p.x + 6} ${p.y - p.r * 0.6} Z`}
              fill={CRIMSON_BRIGHT}
              stroke={INK}
              strokeWidth="2.4"
            />
          </g>
        ))}
        {/* Aguijón curvo de escorpión en la punta */}
        <path
          d={`M ${prev.x} ${prev.y - 8} Q ${tip.x + 28} ${tip.y - 26} ${tip.x + 48} ${tip.y + 8} Q ${tip.x + 18} ${tip.y - 4} ${prev.x + 4} ${prev.y + 8} Z`}
          fill={CRIMSON_HOT}
          stroke={INK}
          strokeWidth="3.2"
        />
      </g>
    );
  };

  // Cabeza icónica de RED (perfil temible vs frontal stare_viewer)
  const renderHead = () => {
    const hx = 435 + (isFinal ? 10 : 0);
    const hy = 205 + bodyBob * 0.85;
    const eyePulse = 0.88 + Math.sin(frame * 0.35) * 0.12;

    if (stareAmt > 0.45) {
      // Vista girada mirando directamente al espectador (stare_viewer)
      const cx = hx + 8;
      const cy = hy + 6;
      return (
        <g transform={`translate(0, ${Math.sin(frame * 0.1) * 2})`}>
          {/* Cuello musculoso retorcido */}
          <path
            d={`M ${cx - 56} ${cy + 58} L ${cx - 42} ${cy + 14} L ${cx + 42} ${cy + 14} L ${cx + 56} ${cy + 58} Z`}
            fill={CRIMSON_DEEP}
            stroke={INK}
            strokeWidth="4.5"
          />
          {/* Cráneo humanoide ancho, calvo y carnoso */}
          <path
            d={`M ${cx - 72} ${cy - 18}
               C ${cx - 74} ${cy - 86}, ${cx + 74} ${cy - 86}, ${cx + 72} ${cy - 18}
               C ${cx + 74} ${cy + 28}, ${cx + 56} ${cy + 74}, ${cx + 28} ${cy + 82}
               L ${cx - 28} ${cy + 82}
               C ${cx - 56} ${cy + 74}, ${cx - 74} ${cy + 28}, ${cx - 72} ${cy - 18} Z`}
            fill={CRIMSON_MID}
            stroke={INK}
            strokeWidth="5"
          />
          {/* Sombra superior y arrugas craneales profundas */}
          <path
            d={`M ${cx - 60} ${cy - 44} Q ${cx} ${cy - 74} ${cx + 60} ${cy - 44} Q ${cx} ${cy - 54} ${cx - 60} ${cy - 44} Z`}
            fill={CRIMSON_BRIGHT}
            opacity="0.55"
          />
          <path d={`M ${cx - 48} ${cy - 46} Q ${cx} ${cy - 34} ${cx + 48} ${cy - 46}`} stroke={INK} strokeWidth="3.5" fill="none" />
          <path d={`M ${cx - 40} ${cy - 32} Q ${cx} ${cy - 22} ${cx + 40} ${cy - 32}`} stroke={CRIMSON_DEEP} strokeWidth="3.5" fill="none" />
          <path d={`M ${cx - 62} ${cy + 12} Q ${cx - 48} ${cy + 34} ${cx - 54} ${cy + 56}`} stroke={CRIMSON_DEEP} strokeWidth="4" fill="none" />
          <path d={`M ${cx + 62} ${cy + 12} Q ${cx + 48} ${cy + 34} ${cx + 54} ${cy + 56}`} stroke={CRIMSON_DEEP} strokeWidth="4" fill="none" />
          {/* Cejas carnosas prominentes */}
          <path d={`M ${cx - 56} ${cy - 16} Q ${cx - 26} ${cy - 28} ${cx - 4} ${cy - 8}`} stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d={`M ${cx + 56} ${cy - 16} Q ${cx + 26} ${cy - 28} ${cx + 4} ${cy - 8}`} stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round" />
          {/* Cuencas oculares hundidas */}
          <path d={`M ${cx - 54} ${cy - 8} Q ${cx - 28} ${cy - 20} ${cx - 10} ${cy - 4} Q ${cx - 28} ${cy + 14} ${cx - 54} ${cy - 8} Z`} fill={INK} />
          <path d={`M ${cx + 54} ${cy - 8} Q ${cx + 28} ${cy - 20} ${cx + 10} ${cy - 4} Q ${cx + 28} ${cy + 14} ${cx + 54} ${cy - 8} Z`} fill={INK} />
          {/* Ojos incandescentes con halo rojo y núcleo blanco puro */}
          <ellipse cx={cx - 30} cy={cy - 5} rx={22 * eyePulse} ry={13 * eyePulse} fill="#ef4444" opacity="0.55" />
          <ellipse cx={cx + 30} cy={cy - 5} rx={22 * eyePulse} ry={13 * eyePulse} fill="#ef4444" opacity="0.55" />
          <ellipse cx={cx - 30} cy={cy - 5} rx="12" ry="6.5" fill="#fef08a" />
          <ellipse cx={cx + 30} cy={cy - 5} rx="12" ry="6.5" fill="#fef08a" />
          <ellipse cx={cx - 30} cy={cy - 5} rx="6" ry="3.5" fill="#ffffff" />
          <ellipse cx={cx + 30} cy={cy - 5} rx="6" ry="3.5" fill="#ffffff" />
          {/* Fosas nasales verticales hundidas */}
          <path d={`M ${cx - 10} ${cy + 12} L ${cx - 6} ${cy + 28} L ${cx - 14} ${cy + 24} Z`} fill={INK} />
          <path d={`M ${cx + 10} ${cy + 12} L ${cx + 6} ${cy + 28} L ${cx + 14} ${cy + 24} Z`} fill={INK} />
          {/* Pliegues nasolabiales */}
          <path d={`M ${cx - 24} ${cy + 20} Q ${cx - 44} ${cy + 44} ${cx - 46} ${cy + 68}`} stroke={INK} strokeWidth="3.2" fill="none" />
          <path d={`M ${cx + 24} ${cy + 20} Q ${cx + 44} ${cy + 44} ${cx + 46} ${cy + 68}`} stroke={INK} strokeWidth="3.2" fill="none" />
          {/* Mueca permanente arqueada hacia abajo */}
          <path
            d={`M ${cx - 44} ${cy + 62} Q ${cx} ${cy + 34} ${cx + 44} ${cy + 62} Q ${cx} ${cy + 52} ${cx - 44} ${cy + 62} Z`}
            fill={INK}
            stroke={INK}
            strokeWidth="3"
          />
          <path d={`M ${cx - 30} ${cy + 53} L ${cx - 24} ${cy + 48} M ${cx - 10} ${cy + 48} L ${cx - 6} ${cy + 43} M ${cx + 10} ${cy + 48} L ${cx + 6} ${cy + 43} M ${cx + 30} ${cy + 53} L ${cx + 24} ${cy + 48}`} stroke={BONE_ACCENT} strokeWidth="2.4" />
        </g>
      );
    }

    // Vista clásica de 3/4 perfil derecho (rostro humanoide carmesí temible)
    return (
      <g>
        {/* Cuello carnoso con tendones */}
        <path
          d={`M ${hx - 62} ${hy + 30} Q ${hx - 24} ${hy + 12} ${hx + 12} ${hy + 22} L ${hx + 14} ${hy + 78} L ${hx - 66} ${hy + 86} Z`}
          fill={CRIMSON_DEEP}
          stroke={INK}
          strokeWidth="4.5"
        />
        <path d={`M ${hx - 54} ${hy + 44} Q ${hx - 20} ${hy + 38} ${hx + 4} ${hy + 48}`} stroke={CRIMSON_BRIGHT} strokeWidth="3.5" fill="none" />
        <path d={`M ${hx - 54} ${hy + 62} Q ${hx - 22} ${hy + 56} ${hx + 2} ${hy + 66}`} stroke={INK} strokeWidth="3.5" fill="none" />

        {/* Cráneo principal calvo y abultado */}
        <path
          d={`M ${hx - 36} ${hy - 12}
             C ${hx - 38} ${hy - 78}, ${hx + 58} ${hy - 84}, ${hx + 84} ${hy - 32}
             C ${hx + 98} ${hy - 6}, ${hx + 96} ${hy + 26}, ${hx + 88} ${hy + 48}
             L ${hx + 76} ${hy + 64 + jawOpen}
             L ${hx + 20} ${hy + 74 + jawOpen * 0.7}
             L ${hx - 22} ${hy + 58}
             Z`}
          fill={CRIMSON_MID}
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Volumen de pómulo y frente iluminada en carmesí brillante */}
        <path
          d={`M ${hx - 14} ${hy - 56} C ${hx + 22} ${hy - 72}, ${hx + 66} ${hy - 58}, ${hx + 76} ${hy - 22} C ${hx + 52} ${hy - 38}, ${hx + 14} ${hy - 42}, ${hx - 14} ${hy - 56} Z`}
          fill={CRIMSON_BRIGHT}
          opacity="0.7"
        />
        {/* Pliegues carnosos profundos de la frente y mejillas */}
        <path d={`M ${hx - 18} ${hy - 36} Q ${hx + 28} ${hy - 54} ${hx + 72} ${hy - 32}`} stroke={INK} strokeWidth="3.5" fill="none" />
        <path d={`M ${hx - 12} ${hy - 22} Q ${hx + 30} ${hy - 36} ${hx + 76} ${hy - 18}`} stroke={CRIMSON_DEEP} strokeWidth="3.5" fill="none" />
        <path d={`M ${hx - 8} ${hy + 8} Q ${hx + 12} ${hy + 26} ${hx + 4} ${hy + 54}`} stroke={CRIMSON_DEEP} strokeWidth="4" fill="none" />
        <path d={`M ${hx + 16} ${hy + 10} Q ${hx + 34} ${hy + 24} ${hx + 28} ${hy + 44}`} stroke={INK} strokeWidth="3.2" fill="none" />

        {/* Arcada superciliar y cuenca ocular profunda */}
        <path
          d={`M ${hx + 16} ${hy - 14} Q ${hx + 46} ${hy - 26} ${hx + 84} ${hy - 12} Q ${hx + 58} ${hy + 8} ${hx + 18} ${hy + 4} Z`}
          fill={INK}
        />
        {/* Ojo ardiente izquierdo (3/4 visible) y derecho incandescente */}
        <ellipse cx={hx + 44} cy={hy - 7} rx={22 * eyePulse} ry={13 * eyePulse} fill="#ef4444" opacity="0.6" />
        <ellipse cx={hx + 45} cy={hy - 7} rx="13" ry="6.5" fill="#fef08a" />
        <ellipse cx={hx + 47} cy={hy - 7} rx="6.5" ry="3.5" fill="#ffffff" />

        <ellipse cx={hx + 77} cy={hy - 7} rx={13 * eyePulse} ry={10 * eyePulse} fill="#ef4444" opacity="0.55" />
        <ellipse cx={hx + 77} cy={hy - 7} rx="7.5" ry="5" fill="#fef08a" />
        <ellipse cx={hx + 78} cy={hy - 7} rx="3.5" ry="2.5" fill="#ffffff" />

        {/* Fosa nasal vertical hundida */}
        <path d={`M ${hx + 70} ${hy + 8} L ${hx + 66} ${hy + 26} L ${hx + 76} ${hy + 22} Z`} fill={INK} />
        <path d={`M ${hx + 84} ${hy + 10} L ${hx + 82} ${hy + 25} L ${hx + 89} ${hy + 22} Z`} fill={INK} />

        {/* Boca arqueada hacia abajo o desencajada en rugido */}
        {jawOpen > 4 ? (
          <g>
            {/* Fauces abiertas desencajadas */}
            <path
              d={`M ${hx + 18} ${hy + 46}
                 Q ${hx + 56} ${hy + 28} ${hx + 88} ${hy + 36}
                 L ${hx + 82} ${hy + 58 + jawOpen}
                 Q ${hx + 50} ${hy + 66 + jawOpen} ${hx + 16} ${hy + 54 + jawOpen * 0.4} Z`}
              fill="#1f0306"
              stroke={INK}
              strokeWidth="4"
            />
            {/* Tendones rojos estirados dentro de la boca */}
            <path d={`M ${hx + 30} ${hy + 42} L ${hx + 28} ${hy + 56 + jawOpen * 0.6}`} stroke={CRIMSON_BRIGHT} strokeWidth="3.5" />
            <path d={`M ${hx + 46} ${hy + 38} L ${hx + 48} ${hy + 58 + jawOpen * 0.7}`} stroke={CRIMSON_MID} strokeWidth="4" />
            {/* Dientes/púas biomecánicas irregulares */}
            <path d={`M ${hx + 38} ${hy + 37} L ${hx + 42} ${hy + 49} L ${hx + 47} ${hy + 37} Z`} fill={BONE_ACCENT} stroke={INK} strokeWidth="1.5" />
            <path d={`M ${hx + 56} ${hy + 35} L ${hx + 61} ${hy + 48} L ${hx + 66} ${hy + 35} Z`} fill={BONE_ACCENT} stroke={INK} strokeWidth="1.5" />
            <path d={`M ${hx + 72} ${hy + 36} L ${hx + 77} ${hy + 48} L ${hx + 82} ${hy + 37} Z`} fill={BONE_ACCENT} stroke={INK} strokeWidth="1.5" />
            <path d={`M ${hx + 42} ${hy + 60 + jawOpen * 0.85} L ${hx + 47} ${hy + 49 + jawOpen * 0.85} L ${hx + 53} ${hy + 60 + jawOpen * 0.85} Z`} fill={BONE_ACCENT} stroke={INK} strokeWidth="1.5" />
            <path d={`M ${hx + 62} ${hy + 60 + jawOpen * 0.85} L ${hx + 67} ${hy + 48 + jawOpen * 0.85} L ${hx + 72} ${hy + 59 + jawOpen * 0.85} Z`} fill={BONE_ACCENT} stroke={INK} strokeWidth="1.5" />
          </g>
        ) : (
          <g>
            {/* Mueca icónica permanente arqueada hacia abajo */}
            <path
              d={`M ${hx + 16} ${hy + 54} Q ${hx + 54} ${hy + 28} ${hx + 88} ${hy + 46} Q ${hx + 54} ${hy + 42} ${hx + 16} ${hy + 54} Z`}
              fill={INK}
              stroke={INK}
              strokeWidth="3.5"
            />
            <path d={`M ${hx + 32} ${hy + 44} L ${hx + 36} ${hy + 40} M ${hx + 52} ${hy + 38} L ${hx + 56} ${hy + 35} M ${hx + 72} ${hy + 40} L ${hx + 76} ${hy + 38}`} stroke={CRIMSON_HOT} strokeWidth="2.5" />
          </g>
        )}
      </g>
    );
  };

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${facing === "left" ? -scale : scale}, ${scale})`}
    >
      {/* Sombra masiva de contacto sobre el suelo */}
      <ellipse cx={310} cy={RED_FLOOR_Y + 4} rx={isFinal ? 235 : 195} ry={22} fill="rgba(4, 1, 2, 0.72)" />

      {/* Aura ígnea de fondo (muy intensa en final_form y roar_unhinge) */}
      {aura > 0.1 && (
        <g opacity={aura * (0.72 + Math.sin(frame * 0.25) * 0.16)}>
          <path
            d={`M 130 ${RED_FLOOR_Y}
               Q 90 340 165 210
               Q 230 95 340 105
               Q 470 75 545 190
               Q 595 310 520 ${RED_FLOOR_Y} Z`}
            fill="#991b1b"
            opacity="0.32"
          />
          {isFinal && (
            <>
              {/* Llamaradas/crestas infernales de Zenith Final Form */}
              <path
                d={`M 185 210 Q 130 95 215 45 Q 250 115 295 30 Q 345 110 410 48 Q 445 130 495 95 L 440 245 Z`}
                fill="#dc2626"
                opacity="0.58"
              />
              <path
                d={`M 215 195 Q 190 115 245 78 Q 285 135 325 65 Q 365 135 415 90 L 405 220 Z`}
                fill="#f97316"
                opacity="0.55"
              />
            </>
          )}
        </g>
      )}

      {/* CAPA TRASERA: 2 patas arácnidas traseras amplias */}
      {renderSpiderLeg(218, 305 + bodyBob, 110, 225, 58, 0, true, 0)}
      {renderSpiderLeg(368, 308 + bodyBob, 448, 286, 535, Math.PI, true, 1)}

      {/* Cola segmentada de escorpión */}
      {renderTail()}

      {/* TORSO / CAPARAZÓN BIOMECÁNICO JOROBADO */}
      <g transform={`rotate(${bodyLean}, 305, ${270 + bodyBob})`}>
        {/* Silueta principal del caparazón */}
        <path
          d={`M 155 ${275 + bodyBob}
             C 155 ${175 + bodyBob}, 240 ${128 + bodyBob}, 332 ${146 + bodyBob}
             C 392 ${158 + bodyBob}, 435 ${198 + bodyBob}, 438 ${262 + bodyBob}
             C 435 ${322 + bodyBob}, 368 ${355 + bodyBob}, 288 ${352 + bodyBob}
             C 212 ${348 + bodyBob}, 162 ${322 + bodyBob}, 155 ${275 + bodyBob} Z`}
          fill={CRIMSON_DEEP}
          stroke={INK}
          strokeWidth="5.5"
        />

        {/* Púas dorsales gigantes sobre la joroba */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const sx = 186 + i * 38;
          const sy = 172 - Math.sin((i / 5) * Math.PI) * 30 + bodyBob;
          const h = isFinal ? 46 : 30;
          return (
            <path
              key={`spine-${i}`}
              d={`M ${sx - 12} ${sy + 14} L ${sx - 18} ${sy - h} L ${sx + 14} ${sy + 8} Z`}
              fill={i % 2 === 0 ? CRIMSON_BRIGHT : CRIMSON_MID}
              stroke={INK}
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          );
        })}

        {/* 7 Bandas / costillas carnosas biomecánicas recorriendo todo el caparazón */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const rx = 182 + i * 36;
          const topY = 172 - Math.sin((i / 6) * Math.PI) * 18 + bodyBob;
          const botY = 330 + Math.sin((i / 6) * Math.PI) * 16 + bodyBob;
          return (
            <g key={`rib-${i}`}>
              <path
                d={`M ${rx} ${topY} Q ${rx - 22} ${(topY + botY) * 0.5} ${rx + 6} ${botY}`}
                stroke={INK}
                strokeWidth="13"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M ${rx} ${topY} Q ${rx - 22} ${(topY + botY) * 0.5} ${rx + 6} ${botY}`}
                stroke={i % 2 === 0 ? CRIMSON_BRIGHT : CRIMSON_MID}
                strokeWidth="7.5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Brillo especular carnoso */}
              <path
                d={`M ${rx - 2} ${topY + 12} Q ${rx - 14} ${(topY + botY) * 0.45} ${rx - 5} ${(topY + botY) * 0.65}`}
                stroke={CRIMSON_HOT}
                strokeWidth="2.4"
                strokeLinecap="round"
                fill="none"
                opacity="0.7"
              />
            </g>
          );
        })}

        {/* Placa ventral blindada / fisuras incandescentes en Final Form */}
        <path
          d={`M 212 ${318 + bodyBob} Q 305 ${358 + bodyBob} 404 ${308 + bodyBob} Q 308 ${332 + bodyBob} 212 ${318 + bodyBob} Z`}
          fill={CHITIN_DARK}
          stroke={INK}
          strokeWidth="3.5"
        />
        {isFinal && (
          <g opacity={0.8 + Math.sin(frame * 0.4) * 0.2}>
            <path d={`M 245 ${260 + bodyBob} L 285 ${240 + bodyBob} L 325 ${268 + bodyBob} L 365 ${242 + bodyBob}`} stroke="#fef08a" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <path d={`M 265 ${290 + bodyBob} L 315 ${278 + bodyBob} L 355 ${295 + bodyBob}`} stroke="#fb923c" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          </g>
        )}

        {/* Hombros masivos */}
        <path
          d={`M 360 ${212 + bodyBob} C 402 ${198 + bodyBob}, 442 ${224 + bodyBob}, 434 ${268 + bodyBob} C 414 ${292 + bodyBob}, 372 ${284 + bodyBob}, 356 ${252 + bodyBob} Z`}
          fill={CRIMSON_MID}
          stroke={INK}
          strokeWidth="4.2"
        />
      </g>

      {/* 2 BRAZOS DELANTEROS CON GARRAS RETORCIDAS */}
      {[0, 1].map((armIdx) => {
        const isFrontArm = armIdx === 1;
        const ax = isFrontArm ? 406 : 434;
        const ay = (isFrontArm ? 286 : 272) + bodyBob;
        const reachX = ax + (isFinal ? 132 : 108) + slashPhase * (isFrontArm ? 1 : -0.7);
        const reachY = ay + (isFinal ? -24 : 26) - slashPhase * (isFrontArm ? 0.5 : -0.4);
        const elbowX = (ax + reachX) * 0.48 - 10;
        const elbowY = ay + 54;
        return (
          <g key={`arm-${armIdx}`}>
            <path
              d={`M ${ax} ${ay} Q ${elbowX} ${elbowY} ${reachX} ${reachY}`}
              stroke={INK}
              strokeWidth="22"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M ${ax} ${ay} Q ${elbowX} ${elbowY} ${reachX} ${reachY}`}
              stroke={isFrontArm ? CRIMSON_MID : CRIMSON_DEEP}
              strokeWidth="14"
              strokeLinecap="round"
              fill="none"
            />
            {/* 3 garras largas retorcidas desgarradoras */}
            <path
              d={`M ${reachX - 2} ${reachY - 8} Q ${reachX + 34} ${reachY - 22} ${reachX + 54} ${reachY - 6} Q ${reachX + 26} ${reachY - 6} ${reachX + 4} ${reachY + 2} Z`}
              fill={CRIMSON_HOT}
              stroke={INK}
              strokeWidth="2.8"
            />
            <path
              d={`M ${reachX} ${reachY} Q ${reachX + 38} ${reachY - 4} ${reachX + 58} ${reachY + 14} Q ${reachX + 28} ${reachY + 10} ${reachX + 2} ${reachY + 8} Z`}
              fill={BONE_ACCENT}
              stroke={INK}
              strokeWidth="2.8"
            />
            <path
              d={`M ${reachX - 2} ${reachY + 6} Q ${reachX + 28} ${reachY + 16} ${reachX + 44} ${reachY + 34} Q ${reachX + 18} ${reachY + 22} ${reachX - 4} ${reachY + 12} Z`}
              fill={CRIMSON_BRIGHT}
              stroke={INK}
              strokeWidth="2.8"
            />
          </g>
        );
      })}

      {/* CAPA FRONTAL: 2 patas arácnidas delanteras bajas para NUNCA tapar el rostro */}
      {renderSpiderLeg(244, 322 + bodyBob, 152, 260, 128, Math.PI * 0.5, false, 2)}
      {renderSpiderLeg(344, 322 + bodyBob, 424, 304, 476, Math.PI * 1.5, false, 3)}

      {/* CABEZA ICÓNICA DE RED siempre en primer plano, 100% despejada */}
      {renderHead()}
    </g>
  );
};
