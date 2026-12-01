import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * HumanBase v11 — Stock Vectorial 2.5D de Humanos con Variedad Física Real.
 *
 * Constantes matemáticas rígidas de anclaje (prohibido extremidades despegadas):
 *   ViewBox: 0 0 360 620 | Centro X: 180 | Piso: FLOOR_Y = 580
 *   Todos los presets se anclan matemáticamente sobre estas constantes y
 *   modulan ancho de hombros/cintura/rostro según `bodyType` y `faceShape`.
 */
export const HUMAN_VIEWBOX = "0 0 360 620";
export const HUMAN_CENTER_X = 180;
export const NECK_Y = 178;
export const SHOULDER_X = 56;
export const SHOULDER_Y = 204;
export const HIP_X = 40;
export const HIP_Y = 365;
export const FLOOR_Y = 580;

export type HumanPreset = "zach" | "billy" | "melissa" | "cosbydaf";
export type BodyType = "slim" | "average" | "broad";
export type FaceShape = "angular" | "square" | "soft" | "oval";

export type HumanEmotion =
  | "nostalgic_smile"
  | "unease"
  | "shock_stare"
  | "agony_paralyzed"
  | "melancholy"
  | "friendly_smile"
  | "gentle_smile"
  | "vacant_trance";

export type HumanPose =
  | "sit_play_nes"
  | "hand_cartridge"
  | "stand_moon_trance"
  | "paralyzed_pain"
  | "hold_cartridge_dilemma"
  | "draw_pixelart";

export interface HumanBaseProps {
  preset: HumanPreset;
  pose?: HumanPose;
  emotion?: HumanEmotion;
  facing?: "left" | "right";
  scale?: number;
  x?: number;
  y?: number;
  /** Muestra sombra elíptica de contacto sobre FLOOR_Y o asiento */
  showContactShadow?: boolean;
  /** Tinte ambiental opcional (p. ej. luz roja CRT o lunar) */
  rimLightColor?: string;
  frameOverride?: number;
}

interface PresetSpec {
  bodyType: BodyType;
  faceShape: FaceShape;
  skin: string;
  skinShadow: string;
  hair: string;
  hairHighlight: string;
  topMain: string;
  topShadow: string;
  topAccent: string;
  sleeveColor: string;
  bottomMain: string;
  bottomShadow: string;
  shoeMain: string;
  shoeSole: string;
  hasHoodieStrings?: boolean;
  hasPocket?: boolean;
  hasCap?: boolean;
  hasBeanie?: boolean;
  hasGlasses?: boolean;
  isVarsity?: boolean;
  isCardiganSkirt?: boolean;
  defaultEmotion: HumanEmotion;
  defaultPose: HumanPose;
}

const PRESETS: Record<HumanPreset, PresetSpec> = {
  zach: {
    bodyType: "average",
    faceShape: "angular",
    skin: "#e6c2a5",
    skinShadow: "#c49472",
    hair: "#4a3020",
    hairHighlight: "#6d4831",
    topMain: "#1f2937",
    topShadow: "#111827",
    topAccent: "#374151",
    sleeveColor: "#1f2937",
    bottomMain: "#1e3a5f",
    bottomShadow: "#132640",
    shoeMain: "#2b3445",
    shoeSole: "#e2e8f0",
    hasHoodieStrings: true,
    hasPocket: true,
    defaultEmotion: "unease",
    defaultPose: "sit_play_nes",
  },
  billy: {
    bodyType: "broad",
    faceShape: "square",
    skin: "#d8a27a",
    skinShadow: "#b37b55",
    hair: "#241914",
    hairHighlight: "#3f2c22",
    topMain: "#254165",
    topShadow: "#182c47",
    topAccent: "#e7e1d5",
    sleeveColor: "#d9d2c5",
    bottomMain: "#334155",
    bottomShadow: "#1e293b",
    shoeMain: "#7f1d1d",
    shoeSole: "#f1f5f9",
    hasCap: true,
    isVarsity: true,
    defaultEmotion: "friendly_smile",
    defaultPose: "hand_cartridge",
  },
  melissa: {
    bodyType: "slim",
    faceShape: "soft",
    skin: "#f1d5c3",
    skinShadow: "#d4ab93",
    hair: "#231718",
    hairHighlight: "#473034",
    topMain: "#9aa8d9",
    topShadow: "#7383bd",
    topAccent: "#eef1fa",
    sleeveColor: "#9aa8d9",
    bottomMain: "#1d273b",
    bottomShadow: "#101726",
    shoeMain: "#1e293b",
    shoeSole: "#94a3b8",
    isCardiganSkirt: true,
    defaultEmotion: "vacant_trance",
    defaultPose: "stand_moon_trance",
  },
  cosbydaf: {
    bodyType: "average",
    faceShape: "oval",
    skin: "#e1bd9e",
    skinShadow: "#bd916d",
    hair: "#2b211b",
    hairHighlight: "#4a382e",
    topMain: "#1a3c30",
    topShadow: "#0f261e",
    topAccent: "#2e5c4c",
    sleeveColor: "#1a3c30",
    bottomMain: "#27272a",
    bottomShadow: "#18181b",
    shoeMain: "#18181b",
    shoeSole: "#d4d4d8",
    hasBeanie: true,
    hasGlasses: true,
    hasHoodieStrings: true,
    hasPocket: true,
    defaultEmotion: "nostalgic_smile",
    defaultPose: "draw_pixelart",
  },
};

function getBodyMetrics(bodyType: BodyType) {
  switch (bodyType) {
    case "slim":
      return {
        shoulderHalf: SHOULDER_X * 0.78, // 43.7
        waistHalf: HIP_X * 0.76, // 30.4
        hipHalf: HIP_X * 0.92, // 36.8
        armW: 20,
        legW: 22,
        neckW: 20,
      };
    case "broad":
      return {
        shoulderHalf: SHOULDER_X * 1.22, // 68.3
        waistHalf: HIP_X * 1.24, // 49.6
        hipHalf: HIP_X * 1.18, // 47.2
        armW: 28,
        legW: 30,
        neckW: 28,
      };
    case "average":
    default:
      return {
        shoulderHalf: SHOULDER_X, // 56
        waistHalf: HIP_X * 1.02, // 40.8
        hipHalf: HIP_X, // 40
        armW: 24,
        legW: 26,
        neckW: 24,
      };
  }
}

const OUTLINE = "#090c12";

export const HumanBase: React.FC<HumanBaseProps> = ({
  preset,
  pose,
  emotion,
  facing = "right",
  scale = 1,
  x = 0,
  y = 0,
  showContactShadow = true,
  rimLightColor,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const spec = PRESETS[preset];
  const activePose = pose ?? spec.defaultPose;
  const activeEmotion = emotion ?? spec.defaultEmotion;
  const m = getBodyMetrics(spec.bodyType);

  const isSeated =
    activePose === "sit_play_nes" ||
    activePose === "paralyzed_pain" ||
    activePose === "draw_pixelart";

  // Respiración y micro-movimientos deterministas
  const breathSpeed = activeEmotion === "agony_paralyzed" ? 0.28 : 0.065;
  const breathAmp = activeEmotion === "agony_paralyzed" ? 2.6 : 1.8;
  const breath = Math.sin(frame * breathSpeed) * breathAmp;
  const hairSway = Math.sin(frame * 0.08) * 4.5;
  const thumbTap = Math.sin(frame * 0.55) * 2.2;
  const drawStrokeX = Math.sin(frame * 0.22) * 8;
  const drawStrokeY = Math.cos(frame * 0.31) * 4;
  const tranceTilt =
    activePose === "stand_moon_trance" ? -7 + Math.sin(frame * 0.05) * 2 : 0;
  const agonyTensionY = activePose === "paralyzed_pain" ? -6 : 0;

  // Parpadeo natural determinista (desactivado en shock / trance / agonía)
  const blinkCycle = frame % 120;
  const isBlinking =
    activeEmotion !== "shock_stare" &&
    activeEmotion !== "vacant_trance" &&
    activeEmotion !== "agony_paralyzed" &&
    blinkCycle >= 114 &&
    blinkCycle <= 118;

  const cx = HUMAN_CENTER_X;
  const shoulderLeftX = cx - m.shoulderHalf;
  const shoulderRightX = cx + m.shoulderHalf;
  const shoulderY = SHOULDER_Y + breath + agonyTensionY;
  const hipLeftX = cx - m.hipHalf;
  const hipRightX = cx + m.hipHalf;
  const hipY = HIP_Y + breath * 0.35;
  const headCenterY = NECK_Y - 36 + breath + agonyTensionY * 0.8;

  // Forma de cabeza según faceShape
  const headPath = (() => {
    switch (spec.faceShape) {
      case "angular":
        return `M ${cx - 38} ${headCenterY - 12}
          C ${cx - 38} ${headCenterY - 46}, ${cx + 38} ${headCenterY - 46}, ${cx + 38} ${headCenterY - 12}
          L ${cx + 34} ${headCenterY + 24}
          L ${cx + 12} ${headCenterY + 46}
          L ${cx - 12} ${headCenterY + 46}
          L ${cx - 34} ${headCenterY + 24} Z`;
      case "square":
        return `M ${cx - 42} ${headCenterY - 14}
          C ${cx - 42} ${headCenterY - 46}, ${cx + 42} ${headCenterY - 46}, ${cx + 42} ${headCenterY - 14}
          L ${cx + 40} ${headCenterY + 32}
          Q ${cx + 36} ${headCenterY + 47}, ${cx + 16} ${headCenterY + 48}
          L ${cx - 16} ${headCenterY + 48}
          Q ${cx - 36} ${headCenterY + 47}, ${cx - 40} ${headCenterY + 32} Z`;
      case "soft":
        return `M ${cx - 34} ${headCenterY - 10}
          C ${cx - 35} ${headCenterY - 44}, ${cx + 35} ${headCenterY - 44}, ${cx + 34} ${headCenterY - 10}
          C ${cx + 33} ${headCenterY + 24}, ${cx + 16} ${headCenterY + 44}, ${cx} ${headCenterY + 45}
          C ${cx - 16} ${headCenterY + 44}, ${cx - 33} ${headCenterY + 24}, ${cx - 34} ${headCenterY - 10} Z`;
      case "oval":
      default:
        return `M ${cx - 36} ${headCenterY - 12}
          C ${cx - 36} ${headCenterY - 47}, ${cx + 36} ${headCenterY - 47}, ${cx + 36} ${headCenterY - 12}
          C ${cx + 36} ${headCenterY + 26}, ${cx + 18} ${headCenterY + 47}, ${cx} ${headCenterY + 47}
          C ${cx - 18} ${headCenterY + 47}, ${cx - 36} ${headCenterY + 26}, ${cx - 36} ${headCenterY - 12} Z`;
    }
  })();

  // Brazos calculados desde SHOULDER_X / SHOULDER_Y
  const renderArms = () => {
    const sw = m.armW;
    if (activePose === "sit_play_nes" || activePose === "paralyzed_pain") {
      const ctrlY = hipY - 38 + breath * 0.5 + (activePose === "paralyzed_pain" ? -10 : 0);
      const ctrlX = cx + 24;
      const elbowL = { x: shoulderLeftX - 10, y: shoulderY + 74 };
      const elbowR = { x: shoulderRightX + 16, y: shoulderY + 68 };
      const handL = { x: ctrlX - 30, y: ctrlY + 6 };
      const handR = { x: ctrlX + 32, y: ctrlY + 6 };
      return (
        <g>
          {/* Brazo izquierdo */}
          <path
            d={`M ${shoulderLeftX + 6} ${shoulderY + 8} Q ${elbowL.x} ${elbowL.y} ${handL.x} ${handL.y}`}
            stroke={OUTLINE}
            strokeWidth={sw + 7}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${shoulderLeftX + 6} ${shoulderY + 8} Q ${elbowL.x} ${elbowL.y} ${handL.x} ${handL.y}`}
            stroke={spec.sleeveColor}
            strokeWidth={sw}
            strokeLinecap="round"
            fill="none"
          />
          {/* Brazo derecho */}
          <path
            d={`M ${shoulderRightX - 6} ${shoulderY + 8} Q ${elbowR.x} ${elbowR.y} ${handR.x} ${handR.y}`}
            stroke={OUTLINE}
            strokeWidth={sw + 7}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${shoulderRightX - 6} ${shoulderY + 8} Q ${elbowR.x} ${elbowR.y} ${handR.x} ${handR.y}`}
            stroke={spec.sleeveColor}
            strokeWidth={sw}
            strokeLinecap="round"
            fill="none"
          />
          {/* Control clásico NES en manos */}
          <g transform={`translate(${ctrlX - 38}, ${ctrlY - 12})`}>
            <rect
              x="0"
              y="0"
              width="76"
              height="32"
              rx="4"
              fill="#d4d4d8"
              stroke={OUTLINE}
              strokeWidth="3.5"
            />
            <rect x="6" y="6" width="64" height="20" rx="2" fill="#27272a" />
            {/* D-pad */}
            <path d="M 16 11 h 5 v 4 h 4 v 5 h -4 v 4 h -5 v -4 h -4 v -5 h 4 z" fill="#111827" stroke="#52525b" strokeWidth="1" />
            {/* Select / Start */}
            <rect x="31" y="18" width="6" height="3" rx="1" fill="#71717a" />
            <rect x="40" y="18" width="6" height="3" rx="1" fill="#71717a" />
            {/* Botones B / A rojos */}
            <circle cx="54" cy="17" r="4" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1" />
            <circle cx="64" cy="17" r="4" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1" />
            {/* Cable saliendo del control */}
            <path d="M 38 0 C 38 -20, 82 -26, 118 -14" stroke="#18181b" strokeWidth="3.5" fill="none" />
          </g>
          {/* Manos sujetando el control */}
          <circle cx={handL.x} cy={handL.y + thumbTap * 0.4} r={12} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handR.x} cy={handR.y - thumbTap * 0.5} r={12} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          {/* Chispas de dolor nervioso si paralyzed_pain */}
          {activePose === "paralyzed_pain" && (
            <g opacity={0.75 + Math.sin(frame * 0.9) * 0.25}>
              <path
                d={`M ${handL.x - 18} ${handL.y - 14} L ${handL.x - 8} ${handL.y - 4} M ${handL.x - 16} ${handL.y + 12} L ${handL.x - 6} ${handL.y + 4}`}
                stroke="#ef4444"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d={`M ${handR.x + 18} ${handR.y - 14} L ${handR.x + 8} ${handR.y - 4} M ${handR.x + 16} ${handR.y + 12} L ${handR.x + 6} ${handR.y + 4}`}
                stroke="#ef4444"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          )}
        </g>
      );
    }

    if (activePose === "hand_cartridge") {
      const handRX = cx + 114;
      const handRY = shoulderY + 52 + Math.sin(frame * 0.08) * 3;
      const handLX = shoulderLeftX - 18;
      const handLY = hipY + 12;
      return (
        <g>
          {/* Brazo izquierdo relajado */}
          <path
            d={`M ${shoulderLeftX + 6} ${shoulderY + 8} Q ${shoulderLeftX - 24} ${shoulderY + 80} ${handLX} ${handLY}`}
            stroke={OUTLINE}
            strokeWidth={sw + 7}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${shoulderLeftX + 6} ${shoulderY + 8} Q ${shoulderLeftX - 24} ${shoulderY + 80} ${handLX} ${handLY}`}
            stroke={spec.sleeveColor}
            strokeWidth={sw}
            strokeLinecap="round"
            fill="none"
          />
          <circle cx={handLX} cy={handLY + 6} r={12} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          {/* Brazo derecho extendido entregando cartucho NES */}
          <path
            d={`M ${shoulderRightX - 6} ${shoulderY + 8} Q ${shoulderRightX + 44} ${shoulderY + 56} ${handRX} ${handRY}`}
            stroke={OUTLINE}
            strokeWidth={sw + 7}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${shoulderRightX - 6} ${shoulderY + 8} Q ${shoulderRightX + 44} ${shoulderY + 56} ${handRX} ${handRY}`}
            stroke={spec.sleeveColor}
            strokeWidth={sw}
            strokeLinecap="round"
            fill="none"
          />
          {/* Cartucho NES Godzilla */}
          <g transform={`translate(${handRX - 14}, ${handRY - 44}) rotate(-8)`}>
            <rect x="0" y="0" width="54" height="62" rx="4" fill="#9ca3af" stroke={OUTLINE} strokeWidth="3.5" />
            <rect x="6" y="4" width="12" height="54" fill="#6b7280" />
            <rect x="20" y="8" width="28" height="40" rx="2" fill="#111827" stroke="#374151" strokeWidth="1.5" />
            <rect x="23" y="12" width="22" height="12" fill="#dc2626" />
            <rect x="23" y="27" width="22" height="16" fill="#0e7490" />
            <line x1="25" y1="18" x2="43" y2="18" stroke="#fde047" strokeWidth="2.5" />
          </g>
          <circle cx={handRX} cy={handRY} r={13} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "hold_cartridge_dilemma") {
      const cartX = cx - 28;
      const cartY = shoulderY + 76 + breath * 0.6;
      return (
        <g>
          {/* Ambos brazos sosteniendo el cartucho al frente */}
          <path
            d={`M ${shoulderLeftX + 6} ${shoulderY + 8} Q ${shoulderLeftX - 18} ${shoulderY + 74} ${cx - 28} ${cartY + 34}`}
            stroke={OUTLINE}
            strokeWidth={sw + 7}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${shoulderLeftX + 6} ${shoulderY + 8} Q ${shoulderLeftX - 18} ${shoulderY + 74} ${cx - 28} ${cartY + 34}`}
            stroke={spec.sleeveColor}
            strokeWidth={sw}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${shoulderRightX - 6} ${shoulderY + 8} Q ${shoulderRightX + 18} ${shoulderY + 74} ${cx + 28} ${cartY + 34}`}
            stroke={OUTLINE}
            strokeWidth={sw + 7}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${shoulderRightX - 6} ${shoulderY + 8} Q ${shoulderRightX + 18} ${shoulderY + 74} ${cx + 28} ${cartY + 34}`}
            stroke={spec.sleeveColor}
            strokeWidth={sw}
            strokeLinecap="round"
            fill="none"
          />
          {/* Cartucho NES central */}
          <g transform={`translate(${cartX}, ${cartY})`}>
            <rect x="0" y="0" width="56" height="66" rx="4" fill="#9ca3af" stroke={OUTLINE} strokeWidth="3.5" />
            <rect x="6" y="4" width="12" height="58" fill="#6b7280" />
            <rect x="21" y="9" width="29" height="42" rx="2" fill="#0f172a" />
            <rect x="24" y="13" width="23" height="12" fill="#b91c1c" />
            <rect x="24" y="28" width="23" height="18" fill="#155e75" />
          </g>
          <circle cx={cx - 28} cy={cartY + 36} r={12} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={cx + 28} cy={cartY + 36} r={12} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "draw_pixelart") {
      const handLX = cx - 42;
      const handLY = hipY - 26;
      const handRX = cx + 62 + drawStrokeX;
      const handRY = hipY - 30 + drawStrokeY;
      return (
        <g>
          <path
            d={`M ${shoulderLeftX + 6} ${shoulderY + 8} Q ${shoulderLeftX - 18} ${shoulderY + 70} ${handLX} ${handLY}`}
            stroke={OUTLINE}
            strokeWidth={sw + 7}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${shoulderLeftX + 6} ${shoulderY + 8} Q ${shoulderLeftX - 18} ${shoulderY + 70} ${handLX} ${handLY}`}
            stroke={spec.sleeveColor}
            strokeWidth={sw}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${shoulderRightX - 6} ${shoulderY + 8} Q ${shoulderRightX + 26} ${shoulderY + 64} ${handRX} ${handRY}`}
            stroke={OUTLINE}
            strokeWidth={sw + 7}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${shoulderRightX - 6} ${shoulderY + 8} Q ${shoulderRightX + 26} ${shoulderY + 64} ${handRX} ${handRY}`}
            stroke={spec.sleeveColor}
            strokeWidth={sw}
            strokeLinecap="round"
            fill="none"
          />
          {/* Stylus / pluma de dibujo */}
          <line
            x1={handRX - 4}
            y1={handRY + 4}
            x2={handRX + 22}
            y2={handRY - 18}
            stroke="#e2e8f0"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx={handLX} cy={handLY} r={11} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={11} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    // Default: stand_moon_trance
    const sway = Math.sin(frame * 0.06) * 3;
    const handLX = shoulderLeftX - 12 + sway * 0.5;
    const handLY = hipY + 24;
    const handRX = shoulderRightX + 12 - sway * 0.5;
    const handRY = hipY + 24;
    return (
      <g>
        <path
          d={`M ${shoulderLeftX + 6} ${shoulderY + 10} Q ${shoulderLeftX - 16} ${shoulderY + 88} ${handLX} ${handLY}`}
          stroke={OUTLINE}
          strokeWidth={sw + 7}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${shoulderLeftX + 6} ${shoulderY + 10} Q ${shoulderLeftX - 16} ${shoulderY + 88} ${handLX} ${handLY}`}
          stroke={spec.sleeveColor}
          strokeWidth={sw}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${shoulderRightX - 6} ${shoulderY + 10} Q ${shoulderRightX + 16} ${shoulderY + 88} ${handRX} ${handRY}`}
          stroke={OUTLINE}
          strokeWidth={sw + 7}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${shoulderRightX - 6} ${shoulderY + 10} Q ${shoulderRightX + 16} ${shoulderY + 88} ${handRX} ${handRY}`}
          stroke={spec.sleeveColor}
          strokeWidth={sw}
          strokeLinecap="round"
          fill="none"
        />
        <circle cx={handLX} cy={handLY + 6} r={10} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        <circle cx={handRX} cy={handRY + 6} r={10} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
      </g>
    );
  };

  // Piernas ancladas a HIP_X / HIP_Y y llegando exactamente a FLOOR_Y
  const renderLegs = () => {
    const lw = m.legW;
    if (isSeated) {
      // Piernas sentadas con rodillas dobladas apoyadas en silla/suelo (FLOOR_Y)
      const kneeLX = cx - m.hipHalf * 0.55 + 14;
      const kneeRX = cx + m.hipHalf * 0.65 + 22;
      const kneeY = hipY + 56;
      const footLX = kneeLX + 10;
      const footRX = kneeRX + 14;
      const footY = FLOOR_Y - 12;
      return (
        <g>
          {/* Pierna trasera */}
          <path
            d={`M ${hipLeftX + 14} ${hipY} L ${kneeLX} ${kneeY} L ${footLX} ${footY}`}
            stroke={OUTLINE}
            strokeWidth={lw + 7}
            strokeLinejoin="round"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${hipLeftX + 14} ${hipY} L ${kneeLX} ${kneeY} L ${footLX} ${footY}`}
            stroke={spec.bottomShadow}
            strokeWidth={lw}
            strokeLinejoin="round"
            strokeLinecap="round"
            fill="none"
          />
          {/* Pierna delantera */}
          <path
            d={`M ${hipRightX - 14} ${hipY} L ${kneeRX} ${kneeY} L ${footRX} ${footY}`}
            stroke={OUTLINE}
            strokeWidth={lw + 7}
            strokeLinejoin="round"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${hipRightX - 14} ${hipY} L ${kneeRX} ${kneeY} L ${footRX} ${footY}`}
            stroke={spec.bottomMain}
            strokeWidth={lw}
            strokeLinejoin="round"
            strokeLinecap="round"
            fill="none"
          />
          {/* Zapatos firmemente plantados en FLOOR_Y */}
          <g>
            <path
              d={`M ${footLX - 14} ${footY - 4} L ${footLX + 24} ${footY - 2} Q ${footLX + 32} ${footY + 6} ${footLX + 26} ${FLOOR_Y} L ${footLX - 16} ${FLOOR_Y} Z`}
              fill={spec.shoeMain}
              stroke={OUTLINE}
              strokeWidth="3.5"
            />
            <line x1={footLX - 14} y1={FLOOR_Y - 2} x2={footLX + 26} y2={FLOOR_Y - 2} stroke={spec.shoeSole} strokeWidth="4" />
            <path
              d={`M ${footRX - 14} ${footY - 4} L ${footRX + 24} ${footY - 2} Q ${footRX + 32} ${footY + 6} ${footRX + 26} ${FLOOR_Y} L ${footRX - 16} ${FLOOR_Y} Z`}
              fill={spec.shoeMain}
              stroke={OUTLINE}
              strokeWidth="3.5"
            />
            <line x1={footRX - 14} y1={FLOOR_Y - 2} x2={footRX + 26} y2={FLOOR_Y - 2} stroke={spec.shoeSole} strokeWidth="4" />
          </g>
        </g>
      );
    }

    // De pie, pies exactamente en FLOOR_Y
    const footLX = cx - m.hipHalf * 0.58;
    const footRX = cx + m.hipHalf * 0.58;
    const ankleY = FLOOR_Y - 14;

    if (spec.isCardiganSkirt) {
      return (
        <g>
          {/* Medias / piernas esbeltas */}
          <path
            d={`M ${cx - 16} ${hipY + 56} L ${footLX} ${ankleY}`}
            stroke={OUTLINE}
            strokeWidth={lw + 5}
            strokeLinecap="round"
          />
          <path
            d={`M ${cx - 16} ${hipY + 56} L ${footLX} ${ankleY}`}
            stroke="#1e293b"
            strokeWidth={lw - 2}
            strokeLinecap="round"
          />
          <path
            d={`M ${cx + 16} ${hipY + 56} L ${footRX} ${ankleY}`}
            stroke={OUTLINE}
            strokeWidth={lw + 5}
            strokeLinecap="round"
          />
          <path
            d={`M ${cx + 16} ${hipY + 56} L ${footRX} ${ankleY}`}
            stroke="#27344e"
            strokeWidth={lw - 2}
            strokeLinecap="round"
          />
          {/* Falda plisada con movimiento leve */}
          <path
            d={`M ${hipLeftX} ${hipY - 8} L ${hipRightX} ${hipY - 8} L ${hipRightX + 16 + hairSway * 0.3} ${hipY + 92} Q ${cx} ${hipY + 100} ${hipLeftX - 16 + hairSway * 0.3} ${hipY + 92} Z`}
            fill={spec.bottomMain}
            stroke={OUTLINE}
            strokeWidth="3.5"
          />
          <line x1={cx - 12} y1={hipY + 4} x2={cx - 18} y2={hipY + 90} stroke={spec.bottomShadow} strokeWidth="3" />
          <line x1={cx + 12} y1={hipY + 4} x2={cx + 18} y2={hipY + 90} stroke={spec.bottomShadow} strokeWidth="3" />
          {/* Zapatos planos sobre FLOOR_Y */}
          <path
            d={`M ${footLX - 13} ${ankleY} L ${footLX + 18} ${ankleY + 2} Q ${footLX + 24} ${FLOOR_Y} ${footLX + 18} ${FLOOR_Y} L ${footLX - 14} ${FLOOR_Y} Z`}
            fill={spec.shoeMain}
            stroke={OUTLINE}
            strokeWidth="3"
          />
          <path
            d={`M ${footRX - 13} ${ankleY} L ${footRX + 18} ${ankleY + 2} Q ${footRX + 24} ${FLOOR_Y} ${footRX + 18} ${FLOOR_Y} L ${footRX - 14} ${FLOOR_Y} Z`}
            fill={spec.shoeMain}
            stroke={OUTLINE}
            strokeWidth="3"
          />
        </g>
      );
    }

    return (
      <g>
        {/* Pierna izquierda */}
        <path
          d={`M ${cx - m.hipHalf * 0.55} ${hipY - 4} L ${footLX} ${ankleY}`}
          stroke={OUTLINE}
          strokeWidth={lw + 7}
          strokeLinecap="round"
        />
        <path
          d={`M ${cx - m.hipHalf * 0.55} ${hipY - 4} L ${footLX} ${ankleY}`}
          stroke={spec.bottomShadow}
          strokeWidth={lw}
          strokeLinecap="round"
        />
        {/* Pierna derecha */}
        <path
          d={`M ${cx + m.hipHalf * 0.55} ${hipY - 4} L ${footRX} ${ankleY}`}
          stroke={OUTLINE}
          strokeWidth={lw + 7}
          strokeLinecap="round"
        />
        <path
          d={`M ${cx + m.hipHalf * 0.55} ${hipY - 4} L ${footRX} ${ankleY}`}
          stroke={spec.bottomMain}
          strokeWidth={lw}
          strokeLinecap="round"
        />
        {/* Zapatos apoyados exactamente en FLOOR_Y */}
        <path
          d={`M ${footLX - 16} ${ankleY - 2} L ${footLX + 22} ${ankleY} Q ${footLX + 30} ${FLOOR_Y - 2} ${footLX + 24} ${FLOOR_Y} L ${footLX - 18} ${FLOOR_Y} Z`}
          fill={spec.shoeMain}
          stroke={OUTLINE}
          strokeWidth="3.5"
        />
        <line x1={footLX - 16} y1={FLOOR_Y - 2} x2={footLX + 24} y2={FLOOR_Y - 2} stroke={spec.shoeSole} strokeWidth="4" />
        <path
          d={`M ${footRX - 16} ${ankleY - 2} L ${footRX + 22} ${ankleY} Q ${footRX + 30} ${FLOOR_Y - 2} ${footRX + 24} ${FLOOR_Y} L ${footRX - 18} ${FLOOR_Y} Z`}
          fill={spec.shoeMain}
          stroke={OUTLINE}
          strokeWidth="3.5"
        />
        <line x1={footRX - 16} y1={FLOOR_Y - 2} x2={footRX + 24} y2={FLOOR_Y - 2} stroke={spec.shoeSole} strokeWidth="4" />
      </g>
    );
  };

  // Expresión facial
  const renderFaceDetails = () => {
    const eyeY = headCenterY - 2;
    const leftEyeX = cx - 15;
    const rightEyeX = cx + 15;
    const mouthY = headCenterY + 25;

    const pupilShiftY = activeEmotion === "vacant_trance" ? -2.5 : 0;
    const pupilR =
      activeEmotion === "shock_stare" || activeEmotion === "agony_paralyzed"
        ? 2.2
        : activeEmotion === "vacant_trance"
          ? 4.2
          : 3.4;

    return (
      <g>
        {/* Ojeras en agonía / shock */}
        {(activeEmotion === "agony_paralyzed" || activeEmotion === "unease") && (
          <g opacity={activeEmotion === "agony_paralyzed" ? 0.65 : 0.35}>
            <path d={`M ${leftEyeX - 9} ${eyeY + 8} Q ${leftEyeX} ${eyeY + 13} ${leftEyeX + 8} ${eyeY + 8}`} stroke="#4c354a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <path d={`M ${rightEyeX - 8} ${eyeY + 8} Q ${rightEyeX} ${eyeY + 13} ${rightEyeX + 9} ${eyeY + 8}`} stroke="#4c354a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          </g>
        )}

        {/* Ojos */}
        {isBlinking ? (
          <g stroke={OUTLINE} strokeWidth="3" strokeLinecap="round">
            <line x1={leftEyeX - 7} y1={eyeY} x2={leftEyeX + 7} y2={eyeY} />
            <line x1={rightEyeX - 7} y1={eyeY} x2={rightEyeX + 7} y2={eyeY} />
          </g>
        ) : (
          <g>
            <ellipse
              cx={leftEyeX}
              cy={eyeY}
              rx={7.5}
              ry={activeEmotion === "shock_stare" || activeEmotion === "agony_paralyzed" ? 8.5 : 6.2}
              fill={activeEmotion === "vacant_trance" ? "#dbeafe" : "#f8fafc"}
              stroke={OUTLINE}
              strokeWidth="2.4"
            />
            <ellipse
              cx={rightEyeX}
              cy={eyeY}
              rx={7.5}
              ry={activeEmotion === "shock_stare" || activeEmotion === "agony_paralyzed" ? 8.5 : 6.2}
              fill={activeEmotion === "vacant_trance" ? "#dbeafe" : "#f8fafc"}
              stroke={OUTLINE}
              strokeWidth="2.4"
            />
            <circle cx={leftEyeX + 1} cy={eyeY + pupilShiftY} r={pupilR} fill={activeEmotion === "vacant_trance" ? "#64748b" : "#0f172a"} />
            <circle cx={rightEyeX + 1} cy={eyeY + pupilShiftY} r={pupilR} fill={activeEmotion === "vacant_trance" ? "#64748b" : "#0f172a"} />
            <circle cx={leftEyeX - 1.5} cy={eyeY - 2} r={1.6} fill="#ffffff" />
            <circle cx={rightEyeX - 1.5} cy={eyeY - 2} r={1.6} fill="#ffffff" />
          </g>
        )}

        {/* Cejas */}
        {activeEmotion === "agony_paralyzed" ? (
          <g stroke={spec.hair} strokeWidth="3.6" strokeLinecap="round">
            <path d={`M ${leftEyeX - 9} ${eyeY - 11} L ${leftEyeX + 8} ${eyeY - 15}`} />
            <path d={`M ${rightEyeX - 8} ${eyeY - 15} L ${rightEyeX + 9} ${eyeY - 11}`} />
          </g>
        ) : activeEmotion === "unease" || activeEmotion === "melancholy" ? (
          <g stroke={spec.hair} strokeWidth="3.2" strokeLinecap="round">
            <path d={`M ${leftEyeX - 9} ${eyeY - 11} L ${leftEyeX + 7} ${eyeY - 14}`} />
            <path d={`M ${rightEyeX - 7} ${eyeY - 14} L ${rightEyeX + 9} ${eyeY - 11}`} />
          </g>
        ) : activeEmotion === "shock_stare" ? (
          <g stroke={spec.hair} strokeWidth="3.2" strokeLinecap="round" fill="none">
            <path d={`M ${leftEyeX - 9} ${eyeY - 15} Q ${leftEyeX} ${eyeY - 21} ${leftEyeX + 8} ${eyeY - 15}`} />
            <path d={`M ${rightEyeX - 8} ${eyeY - 15} Q ${rightEyeX} ${eyeY - 21} ${rightEyeX + 9} ${eyeY - 15}`} />
          </g>
        ) : (
          <g stroke={spec.hair} strokeWidth="3" strokeLinecap="round" fill="none">
            <path d={`M ${leftEyeX - 8} ${eyeY - 12} Q ${leftEyeX} ${eyeY - 15} ${leftEyeX + 7} ${eyeY - 12}`} />
            <path d={`M ${rightEyeX - 7} ${eyeY - 12} Q ${rightEyeX} ${eyeY - 15} ${rightEyeX + 8} ${eyeY - 12}`} />
          </g>
        )}

        {/* Nariz sutil */}
        <path
          d={`M ${cx + 1} ${eyeY + 4} L ${cx + 4} ${eyeY + 15} L ${cx - 2} ${eyeY + 16}`}
          stroke={spec.skinShadow}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Boca */}
        {activeEmotion === "friendly_smile" || activeEmotion === "nostalgic_smile" ? (
          <path
            d={`M ${cx - 12} ${mouthY - 1} Q ${cx} ${mouthY + 11} ${cx + 13} ${mouthY - 1}`}
            stroke={OUTLINE}
            strokeWidth="3"
            fill={activeEmotion === "friendly_smile" ? "#f8fafc" : "none"}
            strokeLinecap="round"
          />
        ) : activeEmotion === "gentle_smile" ? (
          <path
            d={`M ${cx - 9} ${mouthY} Q ${cx} ${mouthY + 6} ${cx + 9} ${mouthY}`}
            stroke={OUTLINE}
            strokeWidth="2.6"
            fill="none"
            strokeLinecap="round"
          />
        ) : activeEmotion === "agony_paralyzed" ? (
          <g>
            <rect
              x={cx - 13}
              y={mouthY - 4}
              width="26"
              height="11"
              rx="4"
              fill="#f8fafc"
              stroke={OUTLINE}
              strokeWidth="2.6"
            />
            <line x1={cx - 12} y1={mouthY + 1.5} x2={cx + 12} y2={mouthY + 1.5} stroke={OUTLINE} strokeWidth="2" />
            {/* Gotas de sudor frío */}
            <path
              d={`M ${cx + 28} ${headCenterY - 14} Q ${cx + 33} ${headCenterY - 4} ${cx + 28} ${headCenterY - 2} Q ${cx + 23} ${headCenterY - 4} ${cx + 28} ${headCenterY - 14} Z`}
              fill="#93c5fd"
              stroke={OUTLINE}
              strokeWidth="1.5"
            />
          </g>
        ) : activeEmotion === "shock_stare" ? (
          <ellipse cx={cx} cy={mouthY + 2} rx="7" ry="9" fill="#3f1318" stroke={OUTLINE} strokeWidth="2.8" />
        ) : activeEmotion === "vacant_trance" ? (
          <ellipse cx={cx} cy={mouthY + 1} rx="5.5" ry="4" fill="#52252b" stroke={OUTLINE} strokeWidth="2.2" />
        ) : (
          <path
            d={`M ${cx - 10} ${mouthY + 3} Q ${cx} ${mouthY - 2} ${cx + 10} ${mouthY + 3}`}
            stroke={OUTLINE}
            strokeWidth="2.8"
            fill="none"
            strokeLinecap="round"
          />
        )}

        {/* Lentes para Cosbydaf */}
        {spec.hasGlasses && (
          <g>
            <rect x={leftEyeX - 13} y={eyeY - 10} width="25" height="19" rx="3" fill="rgba(125,211,252,0.18)" stroke="#18181b" strokeWidth="3" />
            <rect x={rightEyeX - 12} y={eyeY - 10} width="25" height="19" rx="3" fill="rgba(125,211,252,0.18)" stroke="#18181b" strokeWidth="3" />
            <line x1={leftEyeX + 12} y1={eyeY - 1} x2={rightEyeX - 12} y2={eyeY - 1} stroke="#18181b" strokeWidth="3" />
            <line x1={leftEyeX - 9} y1={eyeY - 6} x2={leftEyeX - 2} y2={eyeY + 4} stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
          </g>
        )}
      </g>
    );
  };

  // Peinados y gorras/gorros claramente diferenciados
  const renderHairBack = () => {
    if (preset === "melissa") {
      return (
        <path
          d={`M ${cx - 42} ${headCenterY - 16}
             C ${cx - 52} ${headCenterY + 35}, ${cx - 54 + hairSway} ${headCenterY + 122}, ${cx - 34 + hairSway} ${headCenterY + 165}
             L ${cx + 38 + hairSway * 0.8} ${headCenterY + 165}
             C ${cx + 56 + hairSway} ${headCenterY + 120}, ${cx + 52} ${headCenterY + 35}, ${cx + 42} ${headCenterY - 16} Z`}
          fill={spec.hair}
          stroke={OUTLINE}
          strokeWidth="3.5"
        />
      );
    }
    return null;
  };

  const renderHairFront = () => {
    if (preset === "zach") {
      // Cabello castaño despeinado en capas
      return (
        <g>
          <path
            d={`M ${cx - 41} ${headCenterY - 4}
               C ${cx - 46} ${headCenterY - 42}, ${cx - 20} ${headCenterY - 58}, ${cx + 4} ${headCenterY - 56}
               C ${cx + 30} ${headCenterY - 54}, ${cx + 46} ${headCenterY - 34}, ${cx + 42} ${headCenterY - 4}
               L ${cx + 32} ${headCenterY - 22}
               L ${cx + 18} ${headCenterY - 10}
               L ${cx + 8} ${headCenterY - 24}
               L ${cx - 10} ${headCenterY - 9}
               L ${cx - 24} ${headCenterY - 22}
               L ${cx - 34} ${headCenterY - 12} Z`}
            fill={spec.hair}
            stroke={OUTLINE}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d={`M ${cx - 20} ${headCenterY - 42} Q ${cx} ${headCenterY - 48} ${cx + 22} ${headCenterY - 36}`}
            stroke={spec.hairHighlight}
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      );
    }

    if (preset === "billy") {
      // Cabello corto + gorra universitaria hacia atrás
      return (
        <g>
          <path
            d={`M ${cx - 42} ${headCenterY - 14} C ${cx - 40} ${headCenterY - 52}, ${cx + 40} ${headCenterY - 52}, ${cx + 42} ${headCenterY - 14} Z`}
            fill="#991b1b"
            stroke={OUTLINE}
            strokeWidth="3.5"
          />
          {/* Visera hacia atrás (izquierda) */}
          <path
            d={`M ${cx - 38} ${headCenterY - 24} L ${cx - 72} ${headCenterY - 18} Q ${cx - 76} ${headCenterY - 10} ${cx - 64} ${headCenterY - 9} L ${cx - 36} ${headCenterY - 13} Z`}
            fill="#1e293b"
            stroke={OUTLINE}
            strokeWidth="3.2"
          />
          <rect x={cx - 41} y={headCenterY - 22} width="82" height="10" rx="4" fill="#1e293b" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Mechón frontal asomando */}
          <path d={`M ${cx + 24} ${headCenterY - 14} L ${cx + 38} ${headCenterY - 6} L ${cx + 36} ${headCenterY - 16} Z`} fill={spec.hair} />
        </g>
      );
    }

    if (preset === "melissa") {
      return (
        <g>
          <path
            d={`M ${cx - 38} ${headCenterY - 6}
               C ${cx - 42} ${headCenterY - 48}, ${cx + 42} ${headCenterY - 48}, ${cx + 38} ${headCenterY - 6}
               C ${cx + 28} ${headCenterY - 24}, ${cx + 6} ${headCenterY - 30}, ${cx - 4} ${headCenterY - 26}
               C ${cx - 18} ${headCenterY - 22}, ${cx - 30} ${headCenterY - 16}, ${cx - 38} ${headCenterY - 6} Z`}
            fill={spec.hair}
            stroke={OUTLINE}
            strokeWidth="3.2"
          />
          <path
            d={`M ${cx - 18} ${headCenterY - 36} Q ${cx + 4} ${headCenterY - 42} ${cx + 24} ${headCenterY - 28}`}
            stroke={spec.hairHighlight}
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      );
    }

    // Cosbydaf: gorro beanie oscuro
    return (
      <g>
        <path
          d={`M ${cx - 38} ${headCenterY - 16} C ${cx - 40} ${headCenterY - 62}, ${cx + 40} ${headCenterY - 62}, ${cx + 38} ${headCenterY - 16} Z`}
          fill="#27272a"
          stroke={OUTLINE}
          strokeWidth="3.5"
        />
        <rect x={cx - 40} y={headCenterY - 26} width="80" height="14" rx="5" fill="#3f3f46" stroke={OUTLINE} strokeWidth="3" />
        <line x1={cx - 20} y1={headCenterY - 25} x2={cx - 20} y2={headCenterY - 13} stroke="#18181b" strokeWidth="2" />
        <line x1={cx} y1={headCenterY - 25} x2={cx} y2={headCenterY - 13} stroke="#18181b" strokeWidth="2" />
        <line x1={cx + 20} y1={headCenterY - 25} x2={cx + 20} y2={headCenterY - 13} stroke="#18181b" strokeWidth="2" />
      </g>
    );
  };

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${facing === "left" ? -scale : scale}, ${scale})`}
    >
      {/* Sombra de contacto real sobre FLOOR_Y */}
      {showContactShadow && (
        <ellipse
          cx={cx + (isSeated ? 16 : 0)}
          cy={FLOOR_Y + 4}
          rx={isSeated ? 68 : 54}
          ry={12}
          fill="rgba(2, 4, 8, 0.58)"
        />
      )}

      {/* Cabello trasero (Melissa) */}
      {renderHairBack()}

      {/* Piernas y zapatos anclados a HIP_Y -> FLOOR_Y */}
      {renderLegs()}

      {/* Torso conectado exactamente a SHOULDER_X/Y y HIP_X/Y */}
      <g>
        <path
          d={`M ${shoulderLeftX} ${shoulderY}
             Q ${cx} ${shoulderY - 12} ${shoulderRightX} ${shoulderY}
             L ${cx + m.waistHalf} ${hipY}
             Q ${cx} ${hipY + 12} ${cx - m.waistHalf} ${hipY} Z`}
          fill={spec.topMain}
          stroke={OUTLINE}
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        {/* Sombra cel-shaded lateral del torso */}
        <path
          d={`M ${shoulderLeftX} ${shoulderY} L ${cx - m.waistHalf} ${hipY} L ${cx - m.waistHalf * 0.25} ${hipY + 4} L ${cx - m.shoulderHalf * 0.2} ${shoulderY} Z`}
          fill={spec.topShadow}
          opacity="0.65"
        />

        {/* Detalles específicos por vestuario */}
        {spec.isVarsity && (
          <g>
            {/* Playera clara central visible bajo chamarra universitaria */}
            <path
              d={`M ${cx - 18} ${shoulderY - 4} L ${cx + 18} ${shoulderY - 4} L ${cx + 15} ${hipY + 2} L ${cx - 15} ${hipY + 2} Z`}
              fill={spec.topAccent}
              stroke={OUTLINE}
              strokeWidth="2.5"
            />
            {/* Parche letra "B" universitaria */}
            <rect x={cx + 24} y={shoulderY + 34} width="16" height="18" rx="3" fill="#e7e1d5" stroke={OUTLINE} strokeWidth="2" />
            {/* Pretina rayada */}
            <rect x={cx - m.waistHalf} y={hipY - 12} width={m.waistHalf * 2} height="12" rx="3" fill="#1e293b" stroke={OUTLINE} strokeWidth="2.5" />
          </g>
        )}

        {spec.isCardiganSkirt && (
          <g>
            {/* Cuello crema y abertura vertical del cárdigan */}
            <path
              d={`M ${cx - 14} ${shoulderY - 4} L ${cx} ${shoulderY + 26} L ${cx + 14} ${shoulderY - 4} Z`}
              fill={spec.topAccent}
              stroke={OUTLINE}
              strokeWidth="2.4"
            />
            <line x1={cx} y1={shoulderY + 26} x2={cx} y2={hipY + 4} stroke={OUTLINE} strokeWidth="2.6" />
            <circle cx={cx - 7} cy={shoulderY + 52} r="2.6" fill="#eef1fa" />
            <circle cx={cx - 7} cy={shoulderY + 84} r="2.6" fill="#eef1fa" />
            <circle cx={cx - 7} cy={shoulderY + 116} r="2.6" fill="#eef1fa" />
          </g>
        )}

        {spec.hasHoodieStrings && (
          <g>
            <path
              d={`M ${cx - 24} ${shoulderY - 4} Q ${cx} ${shoulderY + 18} ${cx + 24} ${shoulderY - 4}`}
              fill={spec.topShadow}
              stroke={OUTLINE}
              strokeWidth="3"
            />
            <line x1={cx - 11} y1={shoulderY + 10} x2={cx - 13} y2={shoulderY + 48} stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" />
            <line x1={cx + 11} y1={shoulderY + 10} x2={cx + 13} y2={shoulderY + 48} stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        )}

        {spec.hasPocket && (
          <path
            d={`M ${cx - 28} ${hipY - 46} L ${cx + 28} ${hipY - 46} L ${cx + 34} ${hipY - 12} L ${cx - 34} ${hipY - 12} Z`}
            fill={spec.topShadow}
            stroke={OUTLINE}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        )}
      </g>

      {/* Cuello rígido proporcional en NECK_Y */}
      <rect
        x={cx - m.neckW / 2}
        y={NECK_Y - 4 + breath + agonyTensionY * 0.8}
        width={m.neckW}
        height={26}
        rx={7}
        fill={spec.skinShadow}
        stroke={OUTLINE}
        strokeWidth="3.2"
      />

      {/* Cabeza + Rostro + Cabello */}
      <g transform={`rotate(${tranceTilt}, ${cx}, ${NECK_Y})`}>
        {/* Orejas */}
        <circle cx={cx - 38} cy={headCenterY + 4} r="8.5" fill={spec.skinShadow} stroke={OUTLINE} strokeWidth="2.8" />
        <circle cx={cx + 38} cy={headCenterY + 4} r="8.5" fill={spec.skin} stroke={OUTLINE} strokeWidth="2.8" />
        {/* Cráneo/rostro */}
        <path d={headPath} fill={spec.skin} stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
        {/* Rim light opcional (CRT rojo / luz lunar) */}
        {rimLightColor && (
          <path
            d={headPath}
            fill="none"
            stroke={rimLightColor}
            strokeWidth="4"
            opacity="0.45"
          />
        )}
        {renderFaceDetails()}
        {renderHairFront()}
      </g>

      {/* Brazos delanteros */}
      {renderArms()}
    </g>
  );
};
