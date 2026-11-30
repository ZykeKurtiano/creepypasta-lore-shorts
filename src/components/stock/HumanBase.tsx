import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * HumanBase.tsx — Stock Vectorial Humano 2.5D Reutilizable (Estándar v10).
 *
 * PROHIBIDO MODIFICAR POR OPENCODE: Propiedad exclusiva de Gemini.
 *
 * Mejoras v10:
 *  - Anatomía orgánica continua (mandíbula suave, puente cuello-hombros sin
 *    separaciones, articulaciones de codo/rodilla sin costuras visibles).
 *  - Anclajes matemáticos compartidos (`HUMAN_ANCHORS`) con sombra en FLOOR_Y.
 *  - Accesorios auténticos 1996: gorra roja/blanca de entrenador de Kanto
 *    (`wearCap`), audífonos retro (`wearHeadphones`), lentes (`glasses`),
 *    sangrado nasal sutil (`nosebleed`).
 *  - Poses vivas y deterministas: `play_handheld` (pulgares moviéndose),
 *    `headache` (balanceo lento de malestar), `sit_bed` (sentado real en borde
 *    de cama), `present_diagram` (gesto natural señalando diagrama), `stand_idle`.
 */

export const HUMAN_ANCHORS = {
  VIEWBOX_W: 360,
  VIEWBOX_H: 640,
  CX: 180,
  HEAD_CY: 134,
  NECK_Y: 204,
  SHOULDER_X: 50,
  SHOULDER_Y: 236,
  UPPER_ARM_LEN: 72,
  FOREARM_LEN: 66,
  HIP_X: 24,
  HIP_Y: 378,
  THIGH_LEN: 100,
  SHIN_LEN: 96,
  FOOT_H: 26,
  /** 378 + 100 + 96 + 26 = 600 — suelas apoyadas exactamente en FLOOR_Y. */
  FLOOR_Y: 600,
} as const;

export type HumanVariant = "kid_96" | "investigator";

export type HumanEmotion =
  | "happy_play"
  | "unease"
  | "headache"
  | "empty_stare"
  | "serious";

export type HumanPose =
  | "play_handheld"
  | "headache"
  | "sit_bed"
  | "present_diagram"
  | "stand_idle";

export interface HumanBaseProps {
  variant?: HumanVariant;
  pose?: HumanPose;
  emotion?: HumanEmotion;
  /** Gorra roja y blanca icónica de entrenador de Kanto (1996). */
  wearCap?: boolean;
  /** Audífonos retro de diadema. */
  wearHeadphones?: boolean;
  /** Lentes opcionales (ideal para investigator). */
  glasses?: boolean;
  /** 0..1 sangrado nasal sutil. */
  nosebleed?: number;
  facing?: "right" | "left";
  shirtColor?: string;
  shirtAccent?: string;
  pantsColor?: string;
  skinTone?: string;
  hairColor?: string;
  rimColor?: string;
  rimIntensity?: number;
  eyeLookX?: number;
  eyeLookY?: number;
  showShadow?: boolean;
  localFrame?: number;
  idPrefix?: string;
  style?: React.CSSProperties;
}

const OUTLINE = "#0B0914";
const SW = 2.8;

interface PoseData {
  pelvisY: number;
  torsoTilt: number;
  headRot: number;
  lSh: number;
  lEl: number;
  rSh: number;
  rEl: number;
  lHip: number;
  lKnee: number;
  rHip: number;
  rKnee: number;
  bothArmsFront?: boolean;
  thumbTap?: number;
}

function getPose(pose: HumanPose, f: number): PoseData {
  const breathe = Math.sin(f * 0.075);
  const micro = Math.sin(f * 0.042 + 0.9);
  const sway = Math.sin(f * 0.09);
  const tap = Math.sin(f * 0.42);

  switch (pose) {
    case "play_handheld":
      return {
        pelvisY: 36 + breathe * 1.4,
        torsoTilt: 5 + breathe * 0.6,
        headRot: 12 + micro * 1.4,
        lSh: 26 + breathe * 1.2,
        lEl: -88 + tap * 2.2,
        rSh: -26 - breathe * 1.2,
        rEl: 88 - tap * 2.2,
        lHip: -54,
        lKnee: 64,
        rHip: -46,
        rKnee: 56,
        bothArmsFront: true,
        thumbTap: tap,
      };
    case "headache":
      return {
        pelvisY: 10 + breathe * 1.6,
        torsoTilt: 6 + sway * 1.8,
        headRot: 5 + sway * 3.2,
        lSh: 124 + sway * 1.5,
        lEl: 112 - sway * 1.2,
        rSh: -124 - sway * 1.5,
        rEl: -112 + sway * 1.2,
        lHip: -8,
        lKnee: 12,
        rHip: 8,
        rKnee: -8,
        bothArmsFront: true,
      };
    case "sit_bed":
      return {
        pelvisY: 42 + breathe * 1.3,
        torsoTilt: 4 + breathe * 0.5,
        headRot: 4 + micro * 1.2,
        lSh: 14 + breathe * 0.8,
        lEl: -34,
        rSh: -14 - breathe * 0.8,
        rEl: 34,
        lHip: -62,
        lKnee: 74,
        rHip: -54,
        rKnee: 66,
        bothArmsFront: true,
      };
    case "present_diagram":
      return {
        pelvisY: breathe * 1.3,
        torsoTilt: -2 + breathe * 0.5,
        headRot: -3 + micro * 1.6,
        lSh: 14 + breathe * 1.2,
        lEl: -12,
        rSh: -64 + Math.sin(f * 0.06) * 5,
        rEl: -26 + Math.cos(f * 0.06) * 4,
        lHip: -4,
        lKnee: 3,
        rHip: 5,
        rKnee: -2,
      };
    case "stand_idle":
    default:
      return {
        pelvisY: breathe * 1.5,
        torsoTilt: breathe * 0.6,
        headRot: micro * 1.6,
        lSh: 12 + breathe * 1.2,
        lEl: -10,
        rSh: -12 - breathe * 1.2,
        rEl: 10,
        lHip: -3,
        lKnee: 2,
        rHip: 3,
        rKnee: -2,
      };
  }
}

export const HumanBase: React.FC<HumanBaseProps> = ({
  variant = "kid_96",
  pose = "stand_idle",
  emotion = "serious",
  wearCap = false,
  wearHeadphones = false,
  glasses = false,
  nosebleed = 0,
  facing = "right",
  shirtColor,
  shirtAccent,
  pantsColor,
  skinTone,
  hairColor,
  rimColor = "#A78BFA",
  rimIntensity = 0.7,
  eyeLookX = 0,
  eyeLookY = 0,
  showShadow = true,
  localFrame,
  idPrefix = "hb10",
  style,
}) => {
  const ctxFrame = useCurrentFrame();
  const f = localFrame ?? ctxFrame;

  const isKid = variant === "kid_96";
  const finalShirt = shirtColor ?? (isKid ? "#37427A" : "#222C3E");
  const finalAccent = shirtAccent ?? (isKid ? "#E2E8F0" : "#64748B");
  const finalPants = pantsColor ?? (isKid ? "#1E2540" : "#141824");
  const finalSkin = skinTone ?? "#ECCBB6";
  const finalHair = hairColor ?? "#161624";
  const finalShoe = isKid ? "#DC2626" : "#282D3B";

  const bodyScaleY = isKid ? 0.94 : 1.03;
  const headScale = isKid ? 1.04 : 0.96;
  const sx = isKid ? 48 : 53;

  const rig = getPose(pose, f);
  const {
    CX,
    HEAD_CY,
    NECK_Y,
    SHOULDER_Y,
    HIP_Y,
    HIP_X,
    FLOOR_Y,
    UPPER_ARM_LEN,
    FOREARM_LEN,
    THIGH_LEN,
    SHIN_LEN,
  } = HUMAN_ANCHORS;

  const blinkCycle = f % 112;
  const isBlinking =
    emotion !== "empty_stare" &&
    emotion !== "headache" &&
    blinkCycle >= 102 &&
    blinkCycle <= 106;

  const lx = Math.max(-5, Math.min(5, eyeLookX));
  const ly = Math.max(-3.5, Math.min(3.5, eyeLookY));
  const bleed = Math.max(0, Math.min(1, nosebleed));

  const renderArm = (side: "left" | "right") => {
    const isLeft = side === "left";
    const ax = isLeft ? CX - sx : CX + sx;
    const sh = isLeft ? rig.lSh : rig.rSh;
    const el = isLeft ? rig.lEl : rig.rEl;
    const thumbOffset =
      rig.thumbTap !== undefined ? (isLeft ? rig.thumbTap * 2.2 : -rig.thumbTap * 2.2) : 0;

    return (
      <g key={side} transform={`translate(${ax}, ${SHOULDER_Y}) rotate(${sh})`}>
        {/* Upper arm anchored cleanly into rounded shoulder */}
        <rect
          x={-13.5}
          y={-13}
          width={27}
          height={UPPER_ARM_LEN + 22}
          rx={13.5}
          fill={`url(#${idPrefix}-shirt)`}
          stroke={OUTLINE}
          strokeWidth={SW}
        />
        {/* Rim accent */}
        <path
          d={isLeft ? `M -9.5 4 L -9.5 ${UPPER_ARM_LEN - 6}` : `M 9.5 4 L 9.5 ${UPPER_ARM_LEN - 6}`}
          stroke={rimColor}
          strokeWidth={2.2}
          strokeLinecap="round"
          opacity={rimIntensity * 0.5}
        />
        {/* Forearm nested at exact elbow pivot */}
        <g transform={`translate(0, ${UPPER_ARM_LEN}) rotate(${el})`}>
          <rect
            x={-11.5}
            y={-10}
            width={23}
            height={FOREARM_LEN - 4}
            rx={11.5}
            fill={`url(#${idPrefix}-shirt)`}
            stroke={OUTLINE}
            strokeWidth={SW}
          />
          {/* Seamless elbow joint patch */}
          <circle cx={0} cy={0} r={10.4} fill={`url(#${idPrefix}-shirt)`} />
          {/* Sleeve cuff */}
          <rect
            x={-11.5}
            y={FOREARM_LEN - 23}
            width={23}
            height={8.5}
            rx={4}
            fill={finalAccent}
            stroke={OUTLINE}
            strokeWidth={2}
          />
          {/* Organic stylized hand */}
          <g transform={`translate(0, ${FOREARM_LEN - 9})`}>
            <path
              d="M -9 0 C -11 10, -8 21, 0 22 C 8 21, 11 10, 9 0 Z"
              fill={`url(#${idPrefix}-skin)`}
              stroke={OUTLINE}
              strokeWidth={SW - 0.3}
            />
            <path
              d={
                isLeft
                  ? `M 7 ${4 + thumbOffset} C 13 ${6 + thumbOffset}, 13 ${13 + thumbOffset}, 8 ${15 + thumbOffset}`
                  : `M -7 ${4 + thumbOffset} C -13 ${6 + thumbOffset}, -13 ${13 + thumbOffset}, -8 ${15 + thumbOffset}`
              }
              fill={`url(#${idPrefix}-skin)`}
              stroke={OUTLINE}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
          </g>
        </g>
      </g>
    );
  };

  const renderLeg = (side: "left" | "right") => {
    const isLeft = side === "left";
    const ax = isLeft ? CX - HIP_X : CX + HIP_X;
    const hip = isLeft ? rig.lHip : rig.rHip;
    const knee = isLeft ? rig.lKnee : rig.rKnee;

    return (
      <g key={side} transform={`translate(${ax}, ${HIP_Y}) rotate(${hip})`}>
        <rect
          x={-16}
          y={-14}
          width={32}
          height={THIGH_LEN + 24}
          rx={15}
          fill={`url(#${idPrefix}-pants)`}
          stroke={OUTLINE}
          strokeWidth={SW}
        />
        <g transform={`translate(0, ${THIGH_LEN}) rotate(${knee})`}>
          <rect
            x={-13.5}
            y={-10}
            width={27}
            height={SHIN_LEN + 14}
            rx={13}
            fill={`url(#${idPrefix}-pants)`}
            stroke={OUTLINE}
            strokeWidth={SW}
          />
          {/* Seamless knee joint patch */}
          <circle cx={0} cy={0} r={12.4} fill={`url(#${idPrefix}-pants)`} />
          {/* Trainer sneaker anchored at ankle, bottom at y=+26 => FLOOR_Y */}
          <g transform={`translate(0, ${SHIN_LEN})`}>
            <path
              d="M -14 0 L 14 0 C 18 4, 24 10, 24 19 C 24 23, 21 26, 16 26 L -15 26 C -19 26, -20 22, -19 16 Z"
              fill={finalShoe}
              stroke={OUTLINE}
              strokeWidth={SW}
            />
            {isKid && (
              <path
                d="M -6 14 L 18 14"
                stroke="#F8FAFC"
                strokeWidth={3.2}
                strokeLinecap="round"
              />
            )}
            <path
              d="M -18 20 L 23 20 L 23 24 C 23 25.5, 20 26, 16 26 L -15 26 C -18 26, -19 24, -18 20 Z"
              fill="#F1F5F9"
              stroke={OUTLINE}
              strokeWidth={1.6}
            />
          </g>
        </g>
      </g>
    );
  };

  const renderEyes = () => {
    const leftX = CX - 13;
    const rightX = CX + 25;
    const ey = HEAD_CY + 4;

    if (isBlinking || emotion === "headache") {
      const curve = emotion === "headache" ? -6 : 4;
      return (
        <g stroke={OUTLINE} strokeWidth={3.2} strokeLinecap="round" fill="none">
          <path d={`M ${leftX - 10} ${ey} Q ${leftX} ${ey + curve}, ${leftX + 10} ${ey}`} />
          <path d={`M ${rightX - 10} ${ey} Q ${rightX} ${ey + curve}, ${rightX + 10} ${ey}`} />
        </g>
      );
    }

    const pupilR = emotion === "empty_stare" ? 2.6 : emotion === "unease" ? 4.0 : 5.2;
    const showBags = emotion === "empty_stare" || emotion === "unease";

    return (
      <g>
        {showBags && (
          <g stroke="#7A668A" strokeWidth={2.2} opacity={0.55} fill="none" strokeLinecap="round">
            <path d={`M ${leftX - 10} ${ey + 14} Q ${leftX} ${ey + 18}, ${leftX + 9} ${ey + 13}`} />
            <path d={`M ${rightX - 9} ${ey + 13} Q ${rightX} ${ey + 18}, ${rightX + 10} ${ey + 14}`} />
          </g>
        )}
        {[leftX, rightX].map((ex, i) => (
          <g key={i}>
            <ellipse
              cx={ex}
              cy={ey}
              rx={10.2}
              ry={emotion === "empty_stare" ? 11.8 : 10.6}
              fill={emotion === "empty_stare" ? "#E2E6F2" : "#FAF9F6"}
              stroke={OUTLINE}
              strokeWidth={2.4}
            />
            <circle cx={ex + lx} cy={ey + ly} r={pupilR} fill="#0D0C18" />
            {emotion !== "empty_stare" && (
              <circle
                cx={ex + lx - 2}
                cy={ey + ly - 2.3}
                r={1.9}
                fill="#FFFFFF"
                opacity={0.95}
              />
            )}
          </g>
        ))}
      </g>
    );
  };

  const renderEyebrows = () => {
    const leftX = CX - 13;
    const rightX = CX + 25;
    const by = HEAD_CY - 14;
    if (emotion === "happy_play") {
      return (
        <g stroke={OUTLINE} strokeWidth={3} strokeLinecap="round" fill="none">
          <path d={`M ${leftX - 10} ${by - 2} Q ${leftX} ${by - 8}, ${leftX + 10} ${by - 2}`} />
          <path d={`M ${rightX - 10} ${by - 2} Q ${rightX} ${by - 8}, ${rightX + 10} ${by - 2}`} />
        </g>
      );
    }
    if (emotion === "headache" || emotion === "serious") {
      return (
        <g stroke={OUTLINE} strokeWidth={3.3} strokeLinecap="round" fill="none">
          <path d={`M ${leftX - 11} ${by - 1} L ${leftX + 10} ${by + 3.5}`} />
          <path d={`M ${rightX - 10} ${by + 3.5} L ${rightX + 11} ${by - 1}`} />
        </g>
      );
    }
    if (emotion === "unease") {
      return (
        <g stroke={OUTLINE} strokeWidth={3} strokeLinecap="round" fill="none">
          <path d={`M ${leftX - 11} ${by + 2} Q ${leftX} ${by - 3}, ${leftX + 10} ${by - 5}`} />
          <path d={`M ${rightX - 10} ${by - 5} Q ${rightX} ${by - 3}, ${rightX + 11} ${by + 2}`} />
        </g>
      );
    }
    return (
      <g stroke={OUTLINE} strokeWidth={2.8} strokeLinecap="round" fill="none">
        <path d={`M ${leftX - 10} ${by} Q ${leftX} ${by - 2}, ${leftX + 10} ${by}`} />
        <path d={`M ${rightX - 10} ${by} Q ${rightX} ${by - 2}, ${rightX + 10} ${by}`} />
      </g>
    );
  };

  const renderMouth = () => {
    const mx = CX + 6;
    const my = HEAD_CY + 31;
    switch (emotion) {
      case "happy_play":
        return (
          <path
            d={`M ${mx - 11} ${my - 1} Q ${mx} ${my + 10}, ${mx + 11} ${my - 1}`}
            fill="none"
            stroke={OUTLINE}
            strokeWidth={2.9}
            strokeLinecap="round"
          />
        );
      case "headache":
        return (
          <path
            d={`M ${mx - 11} ${my + 5} Q ${mx} ${my - 4}, ${mx + 11} ${my + 5}`}
            fill="none"
            stroke={OUTLINE}
            strokeWidth={3}
            strokeLinecap="round"
          />
        );
      case "unease":
        return (
          <path
            d={`M ${mx - 10} ${my + 4} Q ${mx} ${my}, ${mx + 10} ${my + 4}`}
            fill="none"
            stroke={OUTLINE}
            strokeWidth={2.8}
            strokeLinecap="round"
          />
        );
      case "empty_stare":
      case "serious":
      default:
        return (
          <line
            x1={mx - 9}
            y1={my + 2}
            x2={mx + 9}
            y2={my + 2}
            stroke={OUTLINE}
            strokeWidth={2.7}
            strokeLinecap="round"
          />
        );
    }
  };

  const flip =
    facing === "left" ? `translate(${HUMAN_ANCHORS.VIEWBOX_W}, 0) scale(-1, 1)` : undefined;

  return (
    <svg
      viewBox={`0 0 ${HUMAN_ANCHORS.VIEWBOX_W} ${HUMAN_ANCHORS.VIEWBOX_H}`}
      style={{ overflow: "visible", ...style }}
    >
      <defs>
        <linearGradient id={`${idPrefix}-skin`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={finalSkin} />
          <stop offset="76%" stopColor={finalSkin} />
          <stop offset="100%" stopColor="#C19B86" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-shirt`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={finalShirt} />
          <stop offset="100%" stopColor="#141628" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-pants`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={finalPants} />
          <stop offset="100%" stopColor="#0C0E1A" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-cap`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#B91C1C" />
        </linearGradient>
      </defs>

      <g transform={flip}>
        {/* Ground Contact Shadow at FLOOR_Y */}
        {showShadow && (
          <ellipse cx={CX} cy={FLOOR_Y + 3} rx={70} ry={14} fill="#04030A" opacity={0.6} />
        )}

        <g
          transform={`translate(0, ${rig.pelvisY}) translate(${CX}, ${FLOOR_Y}) scale(1, ${bodyScaleY}) translate(${-CX}, ${-FLOOR_Y})`}
        >
          {/* Back Arm */}
          {!rig.bothArmsFront && (
            <g transform={`rotate(${rig.torsoTilt}, ${CX}, ${HIP_Y})`}>{renderArm("left")}</g>
          )}

          {/* Legs */}
          {renderLeg("left")}
          {renderLeg("right")}

          {/* Torso + Integrated Neck + Head */}
          <g transform={`rotate(${rig.torsoTilt}, ${CX}, ${HIP_Y})`}>
            {/* Pelvis bridge */}
            <rect
              x={CX - 43}
              y={HIP_Y - 22}
              width={86}
              height={34}
              rx={14}
              fill={finalPants}
              stroke={OUTLINE}
              strokeWidth={SW}
            />

            {/* Integrated Neck Base (rendered BEHIND collar so ZERO gap ever occurs) */}
            <rect
              x={CX - 15}
              y={NECK_Y - 18}
              width={30}
              height={54}
              rx={11}
              fill={`url(#${idPrefix}-skin)`}
              stroke={OUTLINE}
              strokeWidth={SW}
            />

            {/* Main Torso with rounded organic shoulders */}
            <path
              d={`M ${CX - sx - 2} ${SHOULDER_Y - 4}
                  C ${CX - sx} ${SHOULDER_Y - 24}, ${CX - 24} ${SHOULDER_Y - 24}, ${CX} ${SHOULDER_Y - 20}
                  C ${CX + 24} ${SHOULDER_Y - 24}, ${CX + sx} ${SHOULDER_Y - 24}, ${CX + sx + 2} ${SHOULDER_Y - 4}
                  L ${CX + 44} ${HIP_Y - 8}
                  Q ${CX} ${HIP_Y + 3}, ${CX - 44} ${HIP_Y - 8} Z`}
              fill={`url(#${idPrefix}-shirt)`}
              stroke={OUTLINE}
              strokeWidth={SW}
            />

            {/* Jacket / Sweater Collar */}
            <path
              d={`M ${CX - 22} ${SHOULDER_Y - 18} Q ${CX} ${SHOULDER_Y + 8}, ${CX + 22} ${SHOULDER_Y - 18}`}
              fill="none"
              stroke={finalAccent}
              strokeWidth={6}
              strokeLinecap="round"
            />
            {isKid ? (
              <line
                x1={CX}
                y1={SHOULDER_Y - 2}
                x2={CX}
                y2={HIP_Y - 10}
                stroke={finalAccent}
                strokeWidth={2.4}
                opacity={0.45}
              />
            ) : (
              /* Investigator crisp lapel V */
              <path
                d={`M ${CX - 24} ${SHOULDER_Y - 14} L ${CX} ${SHOULDER_Y + 34} L ${CX + 24} ${SHOULDER_Y - 14}`}
                fill="none"
                stroke="#475569"
                strokeWidth={3}
                strokeLinejoin="round"
              />
            )}

            {/* Right rim highlight */}
            <path
              d={`M ${CX + sx - 2} ${SHOULDER_Y - 4} L ${CX + 41} ${HIP_Y - 12}`}
              stroke={rimColor}
              strokeWidth={2.8}
              strokeLinecap="round"
              opacity={rimIntensity * 0.6}
            />

            {/* Head Group pivoting smoothly around (CX, NECK_Y) */}
            <g
              transform={`translate(${CX}, ${NECK_Y}) rotate(${rig.headRot}) scale(${headScale}) translate(${-CX}, ${-NECK_Y})`}
            >
              {/* Chin-to-neck shadow */}
              <ellipse cx={CX} cy={NECK_Y - 10} rx={14} ry={6} fill={OUTLINE} opacity={0.22} />

              {/* Hair back silhouette */}
              <path
                d={`M ${CX - 58} ${HEAD_CY + 14}
                    C ${CX - 64} ${HEAD_CY - 38}, ${CX - 34} ${HEAD_CY - 68}, ${CX + 2} ${HEAD_CY - 66}
                    C ${CX + 40} ${HEAD_CY - 64}, ${CX + 58} ${HEAD_CY - 36}, ${CX + 55} ${HEAD_CY + 8}
                    L ${CX - 58} ${HEAD_CY + 14} Z`}
                fill={finalHair}
                stroke={OUTLINE}
                strokeWidth={SW}
              />

              {/* Back Ear */}
              <circle
                cx={CX - 49}
                cy={HEAD_CY + 7}
                r={10.5}
                fill={`url(#${idPrefix}-skin)`}
                stroke={OUTLINE}
                strokeWidth={SW}
              />

              {/* Organic Soft-Jawed Head */}
              <path
                d={`M ${CX - 50} ${HEAD_CY - 4}
                    C ${CX - 52} ${HEAD_CY - 48}, ${CX - 22} ${HEAD_CY - 58}, ${CX + 2} ${HEAD_CY - 58}
                    C ${CX + 30} ${HEAD_CY - 58}, ${CX + 54} ${HEAD_CY - 44}, ${CX + 53} ${HEAD_CY - 2}
                    C ${CX + 52} ${HEAD_CY + 34}, ${CX + 30} ${HEAD_CY + 56}, ${CX + 4} ${HEAD_CY + 57}
                    C ${CX - 26} ${HEAD_CY + 57}, ${CX - 48} ${HEAD_CY + 34}, ${CX - 50} ${HEAD_CY - 4} Z`}
                fill={`url(#${idPrefix}-skin)`}
                stroke={OUTLINE}
                strokeWidth={SW}
              />

              {/* Subtle warm cheek glow */}
              {emotion === "happy_play" && (
                <g fill="#F43F5E" opacity={0.14}>
                  <ellipse cx={CX - 22} cy={HEAD_CY + 20} rx={9} ry={5} />
                  <ellipse cx={CX + 32} cy={HEAD_CY + 20} rx={9} ry={5} />
                </g>
              )}

              {/* Rim light along right head contour */}
              <path
                d={`M ${CX + 39} ${HEAD_CY - 34} C ${CX + 50} ${HEAD_CY - 12}, ${CX + 50} ${HEAD_CY + 16}, ${CX + 38} ${HEAD_CY + 34}`}
                fill="none"
                stroke={rimColor}
                strokeWidth={3}
                strokeLinecap="round"
                opacity={rimIntensity * 0.65}
              />

              {renderEyebrows()}
              {renderEyes()}

              {/* Clean Nose */}
              <path
                d={`M ${CX + 8} ${HEAD_CY + 12} L ${CX + 12} ${HEAD_CY + 20} L ${CX + 6} ${HEAD_CY + 21}`}
                fill="none"
                stroke="#9E7B68"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Subtle Nosebleed */}
              {bleed > 0.02 && (
                <path
                  d={`M ${CX + 9} ${HEAD_CY + 21} C ${CX + 10} ${HEAD_CY + 23 + bleed * 10}, ${CX + 8.5} ${HEAD_CY + 25 + bleed * 18}, ${CX + 9.5} ${HEAD_CY + 26 + bleed * 22}`}
                  fill="none"
                  stroke="#DC2626"
                  strokeWidth={2.6}
                  strokeLinecap="round"
                />
              )}

              {renderMouth()}

              {/* Optional Glasses */}
              {glasses && (
                <g stroke="#CBD5E1" strokeWidth={2.3} fill="rgba(56,189,248,0.12)">
                  <rect x={CX - 26} y={HEAD_CY - 8} width={27} height={21} rx={6} />
                  <rect x={CX + 11} y={HEAD_CY - 8} width={27} height={21} rx={6} />
                  <line x1={CX + 1} y1={HEAD_CY + 2} x2={CX + 11} y2={HEAD_CY + 2} />
                </g>
              )}

              {/* Hair Front (peeks naturally under Kanto cap or full neat bangs) */}
              <path
                d={`M ${CX - 56} ${HEAD_CY + 4}
                    C ${CX - 60} ${HEAD_CY - 52}, ${CX - 22} ${HEAD_CY - 70}, ${CX + 6} ${HEAD_CY - 68}
                    C ${CX + 38} ${HEAD_CY - 66}, ${CX + 56} ${HEAD_CY - 40}, ${CX + 54} ${HEAD_CY - 12}
                    C ${CX + 40} ${HEAD_CY - 24}, ${CX + 26} ${HEAD_CY - 16}, ${CX + 16} ${HEAD_CY - 28}
                    C ${CX + 4} ${HEAD_CY - 14}, ${CX - 10} ${HEAD_CY - 28}, ${CX - 24} ${HEAD_CY - 14}
                    C ${CX - 36} ${HEAD_CY - 22}, ${CX - 46} ${HEAD_CY - 2}, ${CX - 56} ${HEAD_CY + 4} Z`}
                fill={finalHair}
                stroke={OUTLINE}
                strokeWidth={SW}
              />
              {!wearCap && (
                <path
                  d={`M ${CX - 24} ${HEAD_CY - 48} Q ${CX + 6} ${HEAD_CY - 58}, ${CX + 30} ${HEAD_CY - 44}`}
                  fill="none"
                  stroke="#3E4266"
                  strokeWidth={3.6}
                  strokeLinecap="round"
                  opacity={0.7}
                />
              )}

              {/* ICONIC 1996 KANTO TRAINER RED & WHITE CAP */}
              {wearCap && (
                <g>
                  {/* Red crown */}
                  <path
                    d={`M ${CX - 56} ${HEAD_CY - 24}
                        C ${CX - 54} ${HEAD_CY - 76}, ${CX - 18} ${HEAD_CY - 90}, ${CX + 6} ${HEAD_CY - 88}
                        C ${CX + 36} ${HEAD_CY - 86}, ${CX + 54} ${HEAD_CY - 62}, ${CX + 54} ${HEAD_CY - 24} Z`}
                    fill={`url(#${idPrefix}-cap)`}
                    stroke={OUTLINE}
                    strokeWidth={SW}
                  />
                  {/* Classic White Front Panel */}
                  <path
                    d={`M ${CX - 12} ${HEAD_CY - 25}
                        C ${CX - 10} ${HEAD_CY - 66}, ${CX + 10} ${HEAD_CY - 86}, ${CX + 24} ${HEAD_CY - 84}
                        C ${CX + 42} ${HEAD_CY - 80}, ${CX + 52} ${HEAD_CY - 58}, ${CX + 53} ${HEAD_CY - 25} Z`}
                    fill="#F8FAFC"
                    stroke={OUTLINE}
                    strokeWidth={2.4}
                  />
                  {/* Classic Green Stylized League Emblem */}
                  <path
                    d={`M ${CX + 12} ${HEAD_CY - 46} A 13 13 0 1 1 ${CX + 34} ${HEAD_CY - 46}`}
                    fill="none"
                    stroke="#16A34A"
                    strokeWidth={4.5}
                    strokeLinecap="round"
                  />
                  {/* Top Cap Button */}
                  <ellipse
                    cx={CX + 4}
                    cy={HEAD_CY - 89}
                    rx={7}
                    ry={3.5}
                    fill="#B91C1C"
                    stroke={OUTLINE}
                    strokeWidth={2}
                  />
                  {/* Red Curved Visor projecting forward (right) */}
                  <path
                    d={`M ${CX - 48} ${HEAD_CY - 26}
                        C ${CX - 10} ${HEAD_CY - 34}, ${CX + 48} ${HEAD_CY - 34}, ${CX + 82} ${HEAD_CY - 16}
                        C ${CX + 84} ${HEAD_CY - 10}, ${CX + 76} ${HEAD_CY - 8}, ${CX + 52} ${HEAD_CY - 14}
                        C ${CX + 18} ${HEAD_CY - 20}, ${CX - 22} ${HEAD_CY - 18}, ${CX - 48} ${HEAD_CY - 26} Z`}
                    fill="#DC2626"
                    stroke={OUTLINE}
                    strokeWidth={SW}
                  />
                </g>
              )}

              {/* Retro 1996 Over-Ear Headphones */}
              {wearHeadphones && (
                <g>
                  <path
                    d={`M ${CX - 54} ${HEAD_CY - 2} C ${CX - 62} ${HEAD_CY - 82}, ${CX + 58} ${HEAD_CY - 84}, ${CX + 54} ${HEAD_CY - 12}`}
                    fill="none"
                    stroke="#334155"
                    strokeWidth={7.5}
                    strokeLinecap="round"
                  />
                  <path
                    d={`M ${CX - 54} ${HEAD_CY - 2} C ${CX - 62} ${HEAD_CY - 82}, ${CX + 58} ${HEAD_CY - 84}, ${CX + 54} ${HEAD_CY - 12}`}
                    fill="none"
                    stroke="#94A3B8"
                    strokeWidth={2.2}
                    strokeLinecap="round"
                  />
                  {/* Left earcup */}
                  <rect
                    x={CX - 64}
                    y={HEAD_CY - 12}
                    width={22}
                    height={38}
                    rx={9}
                    fill="#1E293B"
                    stroke={OUTLINE}
                    strokeWidth={2.8}
                  />
                  <rect
                    x={CX - 59}
                    y={HEAD_CY - 6}
                    width={8}
                    height={26}
                    rx={4}
                    fill="#8BAC0F"
                    opacity={0.85}
                  />
                  {/* Audio cord descending smoothly */}
                  <path
                    d={`M ${CX - 53} ${HEAD_CY + 26} C ${CX - 50} ${NECK_Y + 10}, ${CX - 34} ${NECK_Y + 20}, ${CX - 22} ${NECK_Y + 34}`}
                    fill="none"
                    stroke="#0F172A"
                    strokeWidth={2.8}
                    strokeLinecap="round"
                  />
                </g>
              )}
            </g>

            {/* Front Arms */}
            {rig.bothArmsFront && renderArm("left")}
            {renderArm("right")}
          </g>
        </g>
      </g>
    </svg>
  );
};
