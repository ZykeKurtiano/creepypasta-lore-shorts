import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * HumanBase.tsx — Stock Vectorial Humano 2.5D Reutilizable (Estándar v10 — The Rake).
 *
 * PROHIBIDO MODIFICAR POR OPENCODE: Propiedad exclusiva de Gemini.
 *
 * - Anatomía simple, sólida y orgánica (~35-42 formas limpias) heredada de la
 *   identidad visual clásica del canal (contorno oscuro uniforme, sombreado
 *   cel-shaded suave y rim light lunar).
 * - Anclajes matemáticos compartidos (`HUMAN_ANCHORS`): cuello, hombros,
 *   caderas, brazos y piernas nacen EXACTAMENTE de constantes fijas para evitar
 *   extremidades despegadas o cinturas partidas.
 * - Variantes:
 *   * `mother`: cabello oscuro en 3 capas limpias, pijama nocturna o suéter
 *     oscuro, poses `sit_bed_alert`, `hold_recorder`, `recoil_panic`, `stand_idle`
 *     y emociones limpias `calm`, `startled`, `panic`, `exhausted`.
 *   * `patient`: bata hospitalaria gris-azulada con `mutationProgress` (0..1)
 *     que transforma tono de piel, postura encorvada, longitud/sombra de manos y
 *     ojos negros manteniendo todas las articulaciones 100% conectadas.
 */

export const HUMAN_ANCHORS = {
  VIEWBOX_W: 360,
  VIEWBOX_H: 640,
  CX: 180,
  HEAD_CY: 134,
  NECK_Y: 204,
  SHOULDER_X: 46,
  SHOULDER_Y: 236,
  UPPER_ARM_LEN: 72,
  FOREARM_LEN: 66,
  HIP_X: 23,
  HIP_Y: 378,
  THIGH_LEN: 100,
  SHIN_LEN: 96,
  FOOT_H: 26,
  /** 378 + 100 + 96 + 26 = 600 — plantas apoyadas exactamente en FLOOR_Y. */
  FLOOR_Y: 600,
} as const;

export type HumanVariant = "mother" | "patient";

export type HumanOutfit = "pajama" | "sweater" | "hospital_gown";

export type HumanEmotion = "calm" | "startled" | "panic" | "exhausted";

export type HumanPose =
  | "sit_bed_alert"
  | "hold_recorder"
  | "recoil_panic"
  | "stand_idle";

export interface HumanBaseProps {
  variant?: HumanVariant;
  outfit?: HumanOutfit;
  pose?: HumanPose;
  emotion?: HumanEmotion;
  /** 0..1 mutación biológica progresiva (para variant="patient"). */
  mutationProgress?: number;
  facing?: "right" | "left";
  /** -1..1 giro suave de cabeza adicional. */
  headTurnOffset?: number;
  shirtColor?: string;
  pantsColor?: string;
  skinTone?: string;
  hairColor?: string;
  rimColor?: string;
  rimIntensity?: number;
  eyeLookX?: number;
  eyeLookY?: number;
  showShadow?: boolean;
  /** Oculta piernas por debajo de cadera cuando está metida dentro de la colcha. */
  hideLowerLegs?: boolean;
  localFrame?: number;
  idPrefix?: string;
  style?: React.CSSProperties;
}

const OUTLINE = "#080B12";
const SW = 2.8;

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function lerpNum(a: number, b: number, t: number): number {
  return a + (b - a) * clamp01(t);
}

function lerpHex(hexA: string, hexB: string, t: number): string {
  const k = clamp01(t);
  const a = parseInt(hexA.replace("#", ""), 16);
  const b = parseInt(hexB.replace("#", ""), 16);
  const ar = (a >> 16) & 255;
  const ag = (a >> 8) & 255;
  const ab = a & 255;
  const br = (b >> 16) & 255;
  const bg = (b >> 8) & 255;
  const bb = b & 255;
  const rr = Math.round(ar + (br - ar) * k);
  const rg = Math.round(ag + (bg - ag) * k);
  const rb = Math.round(ab + (bb - ab) * k);
  return `#${((1 << 24) + (rr << 16) + (rg << 8) + rb).toString(16).slice(1)}`;
}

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
}

function getPose(
  pose: HumanPose,
  f: number,
  isPatient: boolean,
  mut: number,
  headTurnOffset: number
): PoseData {
  const breatheRate = pose === "recoil_panic" ? 0.14 : 0.07;
  const breatheAmp = pose === "recoil_panic" ? 2.1 : 1.3;
  const breathe = Math.sin(f * breatheRate);
  const micro = Math.sin(f * 0.045 + 0.7);
  const headExtra = headTurnOffset * 10;

  if (isPatient) {
    // Postura de pie en sala de aislamiento que se encorva suavemente con mutationProgress
    const hunch = mut * 12;
    const armLift = mut * 38;
    const elbowCurl = mut * 30;
    const tremor = mut > 0.45 ? Math.sin(f * 0.24) * mut * 1.4 : 0;
    return {
      pelvisY: mut * 14 + breathe * breatheAmp,
      torsoTilt: hunch + breathe * 0.7,
      headRot: -mut * 5 + micro * 1.8 + headExtra,
      lSh: 11 + armLift * 0.65 + tremor,
      lEl: -8 - elbowCurl,
      rSh: -11 - armLift * 0.85 - tremor,
      rEl: 8 - elbowCurl * 1.15,
      lHip: -3 - mut * 5,
      lKnee: 3 + mut * 9,
      rHip: 3 - mut * 3,
      rKnee: -2 + mut * 6,
      bothArmsFront: mut > 0.35,
    };
  }

  switch (pose) {
    case "sit_bed_alert":
      return {
        pelvisY: 38 + breathe * breatheAmp,
        torsoTilt: 5 + breathe * 0.6,
        headRot: 4 + micro * 1.3 + headExtra,
        lSh: 20 + breathe * 1.1,
        lEl: -42,
        rSh: -18 - breathe * 1.1,
        rEl: -26,
        lHip: -64,
        lKnee: 72,
        rHip: -56,
        rKnee: 64,
        bothArmsFront: true,
      };
    case "hold_recorder":
      return {
        pelvisY: breathe * 1.2,
        torsoTilt: 2.5 + breathe * 0.5,
        headRot: 8 + micro * 1.1 + headExtra,
        lSh: 26 + breathe * 0.9,
        lEl: -92,
        rSh: -24 - breathe * 0.9,
        rEl: 92,
        lHip: -3,
        lKnee: 3,
        rHip: 3,
        rKnee: -2,
        bothArmsFront: true,
      };
    case "recoil_panic":
      return {
        pelvisY: 6 + breathe * breatheAmp,
        torsoTilt: -8 + breathe * 0.9,
        headRot: 5 + micro * 1.4 + headExtra,
        lSh: 38 + breathe * 1.5,
        lEl: -96,
        rSh: -34 - breathe * 1.5,
        rEl: 86,
        lHip: -8,
        lKnee: 10,
        rHip: 7,
        rKnee: -6,
        bothArmsFront: true,
      };
    case "stand_idle":
    default:
      return {
        pelvisY: breathe * 1.3,
        torsoTilt: breathe * 0.5,
        headRot: micro * 1.4 + headExtra,
        lSh: 11 + breathe * 1.0,
        lEl: -9,
        rSh: -11 - breathe * 1.0,
        rEl: 9,
        lHip: -3,
        lKnee: 2,
        rHip: 3,
        rKnee: -2,
      };
  }
}

export const HumanBase: React.FC<HumanBaseProps> = ({
  variant = "mother",
  outfit,
  pose = "stand_idle",
  emotion = "calm",
  mutationProgress = 0,
  facing = "right",
  headTurnOffset = 0,
  shirtColor,
  pantsColor,
  skinTone,
  hairColor,
  rimColor = "#7E96B8",
  rimIntensity = 0.72,
  eyeLookX = 0,
  eyeLookY = 0,
  showShadow = true,
  hideLowerLegs = false,
  localFrame,
  idPrefix = "hbr10",
  style,
}) => {
  const ctxFrame = useCurrentFrame();
  const f = localFrame ?? ctxFrame;

  const isPatient = variant === "patient";
  const mut = isPatient ? clamp01(mutationProgress) : 0;
  const resolvedOutfit: HumanOutfit =
    outfit ?? (isPatient ? "hospital_gown" : pose === "hold_recorder" ? "sweater" : "pajama");

  // Colores armónicos nocturnos / clínicos
  const baseSkin = skinTone ?? "#E6C7B2";
  const finalSkin = isPatient ? lerpHex(baseSkin, "#9CA8A6", mut) : baseSkin;
  const skinShadow = isPatient ? lerpHex("#BD9A86", "#647274", mut) : "#BC9884";
  const finalHair = hairColor ?? (isPatient ? "#1A2029" : "#101422");

  const finalShirt =
    shirtColor ??
    (resolvedOutfit === "hospital_gown"
      ? lerpHex("#355B60", "#223E42", mut)
      : resolvedOutfit === "sweater"
        ? "#222B3B"
        : "#273A57");
  const finalShirtDark =
    resolvedOutfit === "hospital_gown"
      ? "#132629"
      : resolvedOutfit === "sweater"
        ? "#111722"
        : "#142033";
  const finalCollar =
    resolvedOutfit === "hospital_gown"
      ? "#5E868B"
      : resolvedOutfit === "sweater"
        ? "#475569"
        : "#94A3B8";
  const finalPants =
    pantsColor ??
    (resolvedOutfit === "hospital_gown"
      ? finalSkin
      : resolvedOutfit === "sweater"
        ? "#141926"
        : "#1A263C");

  const sx = isPatient ? 48 : 44;
  const rig = getPose(pose, f, isPatient, mut, headTurnOffset);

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

  const blinkCycle = f % 118;
  const isBlinking =
    emotion !== "panic" &&
    mut < 0.6 &&
    blinkCycle >= 108 &&
    blinkCycle <= 112;

  const lx = Math.max(-4.5, Math.min(4.5, eyeLookX));
  const ly = Math.max(-3.2, Math.min(3.2, eyeLookY));

  const renderArm = (side: "left" | "right") => {
    const isLeft = side === "left";
    const ax = isLeft ? CX - sx : CX + sx;
    const sh = isLeft ? rig.lSh : rig.rSh;
    const el = isLeft ? rig.lEl : rig.rEl;
    const isShortSleeve = resolvedOutfit === "hospital_gown";
    const handScaleY = isPatient ? lerpNum(1.0, 1.42, mut) : 1.0;
    const handFill = isPatient
      ? lerpHex(finalSkin, "#4B5659", mut * 0.85)
      : `url(#${idPrefix}-skin)`;

    return (
      <g key={side} transform={`translate(${ax}, ${SHOULDER_Y}) rotate(${sh})`}>
        {/* Brazo superior rígidamente anclado en (ax, SHOULDER_Y) */}
        <rect
          x={-12.5}
          y={-12}
          width={25}
          height={UPPER_ARM_LEN + 20}
          rx={12.5}
          fill={isShortSleeve ? `url(#${idPrefix}-skin)` : `url(#${idPrefix}-shirt)`}
          stroke={OUTLINE}
          strokeWidth={SW}
        />
        {isShortSleeve && (
          <rect
            x={-14}
            y={-13}
            width={28}
            height={UPPER_ARM_LEN * 0.66}
            rx={13}
            fill={`url(#${idPrefix}-shirt)`}
            stroke={OUTLINE}
            strokeWidth={SW}
          />
        )}
        <path
          d={isLeft ? `M -8.5 6 L -8.5 ${UPPER_ARM_LEN - 8}` : `M 8.5 6 L 8.5 ${UPPER_ARM_LEN - 8}`}
          stroke={rimColor}
          strokeWidth={2}
          strokeLinecap="round"
          opacity={rimIntensity * 0.45}
        />
        {/* Antebrazo pivotando exactamente en el codo (0, UPPER_ARM_LEN) */}
        <g transform={`translate(0, ${UPPER_ARM_LEN}) rotate(${el})`}>
          <rect
            x={-10.5}
            y={-9}
            width={21}
            height={FOREARM_LEN - 4}
            rx={10.5}
            fill={isShortSleeve ? `url(#${idPrefix}-skin)` : `url(#${idPrefix}-shirt)`}
            stroke={OUTLINE}
            strokeWidth={SW}
          />
          <circle
            cx={0}
            cy={0}
            r={9.6}
            fill={isShortSleeve ? `url(#${idPrefix}-skin)` : `url(#${idPrefix}-shirt)`}
          />
          {!isShortSleeve && (
            <rect
              x={-10.5}
              y={FOREARM_LEN - 20}
              width={21}
              height={7}
              rx={3.5}
              fill={finalCollar}
              stroke={OUTLINE}
              strokeWidth={1.8}
            />
          )}
          {/* Mano estilizada (se alarga sutilmente en sombra para patient mutado) */}
          <g transform={`translate(0, ${FOREARM_LEN - 8}) scale(1, ${handScaleY})`}>
            <path
              d={
                isPatient && mut > 0.45
                  ? "M -8.5 0 C -11 10, -9 22, -4 28 C -1 22, 0 28, 2 29 C 5 22, 8 24, 9 14 C 10 8, 9 2, 8.5 0 Z"
                  : "M -8.5 0 C -10.5 9, -7.5 19, 0 20 C 7.5 19, 10.5 9, 8.5 0 Z"
              }
              fill={handFill}
              stroke={OUTLINE}
              strokeWidth={SW - 0.3}
              strokeLinejoin="round"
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
    const bareLegs = resolvedOutfit === "hospital_gown";
    const legFill = bareLegs ? `url(#${idPrefix}-skin)` : `url(#${idPrefix}-pants)`;

    return (
      <g key={side} transform={`translate(${ax}, ${HIP_Y}) rotate(${hip})`}>
        <rect
          x={-15}
          y={-14}
          width={30}
          height={THIGH_LEN + 24}
          rx={14}
          fill={legFill}
          stroke={OUTLINE}
          strokeWidth={SW}
        />
        <g transform={`translate(0, ${THIGH_LEN}) rotate(${knee})`}>
          <rect
            x={-12.5}
            y={-10}
            width={25}
            height={SHIN_LEN + 14}
            rx={12}
            fill={legFill}
            stroke={OUTLINE}
            strokeWidth={SW}
          />
          <circle cx={0} cy={-2} r={11.8} fill={legFill} />
          {/* Pie / pantufla nocturna exactamente apoyado en y=+26 => FLOOR_Y=600 */}
          <g transform={`translate(0, ${SHIN_LEN})`}>
            <path
              d="M -12 2 L 12 2 C 16 6, 21 12, 21 20 C 21 24, 18 26, 14 26 L -13 26 C -17 26, -18 22, -16 15 Z"
              fill={bareLegs ? `url(#${idPrefix}-skin)` : "#1B2233"}
              stroke={OUTLINE}
              strokeWidth={SW}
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

    if (isBlinking) {
      return (
        <g stroke={OUTLINE} strokeWidth={3} strokeLinecap="round" fill="none">
          <path d={`M ${leftX - 10} ${ey + 1} Q ${leftX} ${ey + 5}, ${leftX + 10} ${ey + 1}`} />
          <path d={`M ${rightX - 10} ${ey + 1} Q ${rightX} ${ey + 5}, ${rightX + 10} ${ey + 1}`} />
        </g>
      );
    }

    const scleraFill = isPatient ? lerpHex("#F8FAFC", "#070A10", mut) : "#FAF9F6";
    const pupilR =
      emotion === "panic"
        ? 3.1
        : emotion === "startled"
          ? 3.8
          : 4.8;
    const eyeRy = emotion === "panic" ? 11.8 : emotion === "exhausted" ? 8.2 : 10.2;
    const showBags = emotion === "exhausted" || emotion === "panic" || mut > 0.25;

    return (
      <g>
        {showBags && (
          <g
            stroke={isPatient ? "#3C4C52" : "#5B6480"}
            strokeWidth={2.2}
            opacity={emotion === "exhausted" ? 0.65 : 0.42 + mut * 0.35}
            fill="none"
            strokeLinecap="round"
          >
            <path d={`M ${leftX - 10} ${ey + 14} Q ${leftX} ${ey + 18}, ${leftX + 9} ${ey + 13}`} />
            <path d={`M ${rightX - 9} ${ey + 13} Q ${rightX} ${ey + 18}, ${rightX + 10} ${ey + 14}`} />
          </g>
        )}
        {[leftX, rightX].map((ex, i) => (
          <g key={i}>
            <ellipse
              cx={ex}
              cy={ey}
              rx={10}
              ry={eyeRy}
              fill={scleraFill}
              stroke={OUTLINE}
              strokeWidth={2.4}
            />
            {mut < 0.78 ? (
              <>
                <circle cx={ex + lx} cy={ey + ly} r={pupilR} fill="#090D16" />
                <circle
                  cx={ex + lx - 1.8}
                  cy={ey + ly - 2.0}
                  r={1.7}
                  fill="#FFFFFF"
                  opacity={0.9 * (1 - mut)}
                />
              </>
            ) : (
              /* Ojos completamente negros en mutación avanzada con tenue reflejo frío */
              <circle
                cx={ex + lx * 0.4 - 2.2}
                cy={ey + ly * 0.4 - 2.5}
                r={1.5}
                fill="#A5F3FC"
                opacity={0.35}
              />
            )}
            {emotion === "exhausted" && (
              <path
                d={`M ${ex - 10} ${ey - 4} Q ${ex} ${ey - 1}, ${ex + 10} ${ey - 4}`}
                stroke={OUTLINE}
                strokeWidth={2.2}
                fill="none"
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
    if (emotion === "panic" || emotion === "startled") {
      const lift = emotion === "panic" ? 5 : 2.5;
      return (
        <g stroke={OUTLINE} strokeWidth={3} strokeLinecap="round" fill="none">
          <path d={`M ${leftX - 11} ${by + 1 - lift} Q ${leftX} ${by - 6 - lift}, ${leftX + 10} ${by - 4 - lift}`} />
          <path d={`M ${rightX - 10} ${by - 4 - lift} Q ${rightX} ${by - 6 - lift}, ${rightX + 11} ${by + 1 - lift}`} />
        </g>
      );
    }
    if (emotion === "exhausted") {
      return (
        <g stroke={OUTLINE} strokeWidth={2.8} strokeLinecap="round" fill="none">
          <path d={`M ${leftX - 10} ${by + 1} L ${leftX + 10} ${by - 1.5}`} />
          <path d={`M ${rightX - 10} ${by - 1.5} L ${rightX + 10} ${by + 1}`} />
        </g>
      );
    }
    return (
      <g stroke={OUTLINE} strokeWidth={2.7} strokeLinecap="round" fill="none">
        <path d={`M ${leftX - 10} ${by} Q ${leftX} ${by - 2.5}, ${leftX + 10} ${by}`} />
        <path d={`M ${rightX - 10} ${by} Q ${rightX} ${by - 2.5}, ${rightX + 10} ${by}`} />
      </g>
    );
  };

  const renderMouth = () => {
    const mx = CX + 6;
    const my = HEAD_CY + 31;
    if (emotion === "panic" || (isPatient && mut > 0.65)) {
      return (
        <ellipse
          cx={mx}
          cy={my + 2}
          rx={8.5}
          ry={emotion === "panic" ? 6.5 : 5.2}
          fill="#1B1218"
          stroke={OUTLINE}
          strokeWidth={2.4}
        />
      );
    }
    if (emotion === "startled") {
      return (
        <ellipse
          cx={mx}
          cy={my + 2}
          rx={6}
          ry={4.2}
          fill="#1B1218"
          stroke={OUTLINE}
          strokeWidth={2.3}
        />
      );
    }
    if (emotion === "exhausted") {
      return (
        <path
          d={`M ${mx - 9} ${my + 3} Q ${mx} ${my}, ${mx + 9} ${my + 3}`}
          fill="none"
          stroke={OUTLINE}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      );
    }
    return (
      <path
        d={`M ${mx - 8} ${my + 1} Q ${mx} ${my + 3}, ${mx + 8} ${my + 1}`}
        fill="none"
        stroke={OUTLINE}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
    );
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
          <stop offset="100%" stopColor={skinShadow} />
        </linearGradient>
        <linearGradient id={`${idPrefix}-shirt`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={finalShirt} />
          <stop offset="100%" stopColor={finalShirtDark} />
        </linearGradient>
        <linearGradient id={`${idPrefix}-pants`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={finalPants} />
          <stop offset="100%" stopColor="#0A0D17" />
        </linearGradient>
      </defs>

      <g transform={flip}>
        {/* Sombra elíptica de contacto real en FLOOR_Y */}
        {showShadow && !hideLowerLegs && (
          <ellipse cx={CX} cy={FLOOR_Y + 3} rx={68} ry={13} fill="#03050A" opacity={0.62} />
        )}

        <g transform={`translate(0, ${rig.pelvisY})`}>
          {/* Brazo trasero */}
          {!rig.bothArmsFront && (
            <g transform={`rotate(${rig.torsoTilt}, ${CX}, ${HIP_Y})`}>{renderArm("left")}</g>
          )}

          {/* Piernas (ancladas en HIP_Y -> FLOOR_Y) */}
          {!hideLowerLegs && (
            <>
              {renderLeg("left")}
              {renderLeg("right")}
            </>
          )}

          {/* Torso + Cuello Integrado + Cabeza */}
          <g transform={`rotate(${rig.torsoTilt}, ${CX}, ${HIP_Y})`}>
            {/* Cabello largo trasero para variant="mother" (capa 1 de 3) */}
            {!isPatient && (
              <path
                d={`M ${CX - 62} ${HEAD_CY + 10}
                    C ${CX - 70} ${HEAD_CY + 70}, ${CX - 66} ${SHOULDER_Y + 55}, ${CX - 48} ${SHOULDER_Y + 68}
                    L ${CX + 46} ${SHOULDER_Y + 62}
                    C ${CX + 62} ${SHOULDER_Y + 42}, ${CX + 64} ${HEAD_CY + 64}, ${CX + 58} ${HEAD_CY + 6} Z`}
                fill={finalHair}
                stroke={OUTLINE}
                strokeWidth={SW}
              />
            )}

            {/* Puente pélvico (impide cintura partida) */}
            <rect
              x={CX - 42}
              y={HIP_Y - 22}
              width={84}
              height={34}
              rx={14}
              fill={resolvedOutfit === "hospital_gown" ? `url(#${idPrefix}-shirt)` : finalPants}
              stroke={OUTLINE}
              strokeWidth={SW}
            />

            {/* Cuello integrado detrás del cuello de ropa */}
            <rect
              x={CX - 14}
              y={NECK_Y - 18}
              width={28}
              height={54}
              rx={11}
              fill={`url(#${idPrefix}-skin)`}
              stroke={OUTLINE}
              strokeWidth={SW}
            />

            {/* Torso principal / Bata hospitalaria */}
            {resolvedOutfit === "hospital_gown" ? (
              <path
                d={`M ${CX - sx - 2} ${SHOULDER_Y - 4}
                    C ${CX - sx} ${SHOULDER_Y - 24}, ${CX - 22} ${SHOULDER_Y - 24}, ${CX} ${SHOULDER_Y - 20}
                    C ${CX + 22} ${SHOULDER_Y - 24}, ${CX + sx} ${SHOULDER_Y - 24}, ${CX + sx + 2} ${SHOULDER_Y - 4}
                    L ${CX + 56} ${HIP_Y + 64}
                    Q ${CX} ${HIP_Y + 76}, ${CX - 56} ${HIP_Y + 64} Z`}
                fill={`url(#${idPrefix}-shirt)`}
                stroke={OUTLINE}
                strokeWidth={SW}
              />
            ) : (
              <path
                d={`M ${CX - sx - 2} ${SHOULDER_Y - 4}
                    C ${CX - sx} ${SHOULDER_Y - 24}, ${CX - 22} ${SHOULDER_Y - 24}, ${CX} ${SHOULDER_Y - 20}
                    C ${CX + 22} ${SHOULDER_Y - 24}, ${CX + sx} ${SHOULDER_Y - 24}, ${CX + sx + 2} ${SHOULDER_Y - 4}
                    L ${CX + 42} ${HIP_Y - 8}
                    Q ${CX} ${HIP_Y + 4}, ${CX - 42} ${HIP_Y - 8} Z`}
                fill={`url(#${idPrefix}-shirt)`}
                stroke={OUTLINE}
                strokeWidth={SW}
              />
            )}

            {/* Cuello de prenda */}
            <path
              d={`M ${CX - 20} ${SHOULDER_Y - 17} Q ${CX} ${SHOULDER_Y + 7}, ${CX + 20} ${SHOULDER_Y - 17}`}
              fill="none"
              stroke={finalCollar}
              strokeWidth={5.2}
              strokeLinecap="round"
            />
            {resolvedOutfit === "pajama" && (
              <line
                x1={CX}
                y1={SHOULDER_Y + 2}
                x2={CX}
                y2={HIP_Y - 12}
                stroke={finalCollar}
                strokeWidth={2.2}
                opacity={0.45}
              />
            )}

            {/* Rim light derecho del torso */}
            <path
              d={`M ${CX + sx - 2} ${SHOULDER_Y - 4} L ${CX + (resolvedOutfit === "hospital_gown" ? 50 : 39)} ${resolvedOutfit === "hospital_gown" ? HIP_Y + 56 : HIP_Y - 12}`}
              stroke={rimColor}
              strokeWidth={2.6}
              strokeLinecap="round"
              opacity={rimIntensity * 0.58}
            />

            {/* Grupo de cabeza pivotando exactamente en (CX, NECK_Y) */}
            <g transform={`translate(${CX}, ${NECK_Y}) rotate(${rig.headRot}) translate(${-CX}, ${-NECK_Y})`}>
              {/* Sombra bajo barbilla */}
              <ellipse cx={CX} cy={NECK_Y - 10} rx={13} ry={5.5} fill={OUTLINE} opacity={0.22} />

              {/* Capa 2 de cabello (coronilla trasera) */}
              <path
                d={`M ${CX - 58} ${HEAD_CY + 14}
                    C ${CX - 64} ${HEAD_CY - 40}, ${CX - 34} ${HEAD_CY - 68}, ${CX + 2} ${HEAD_CY - 66}
                    C ${CX + 40} ${HEAD_CY - 64}, ${CX + 58} ${HEAD_CY - 36}, ${CX + 55} ${HEAD_CY + 12}
                    L ${CX - 58} ${HEAD_CY + 14} Z`}
                fill={finalHair}
                stroke={OUTLINE}
                strokeWidth={SW}
              />

              {/* Oreja trasera */}
              <circle
                cx={CX - 48}
                cy={HEAD_CY + 7}
                r={9.5}
                fill={`url(#${idPrefix}-skin)`}
                stroke={OUTLINE}
                strokeWidth={SW}
              />

              {/* Cabeza orgánica de mandíbula suave */}
              <path
                d={`M ${CX - 49} ${HEAD_CY - 4}
                    C ${CX - 51} ${HEAD_CY - 46}, ${CX - 22} ${HEAD_CY - 57}, ${CX + 2} ${HEAD_CY - 57}
                    C ${CX + 30} ${HEAD_CY - 57}, ${CX + 53} ${HEAD_CY - 43}, ${CX + 52} ${HEAD_CY - 2}
                    C ${CX + 51} ${HEAD_CY + 34}, ${CX + 29} ${HEAD_CY + 55}, ${CX + 4} ${HEAD_CY + 56}
                    C ${CX - 25} ${HEAD_CY + 56}, ${CX - 47} ${HEAD_CY + 33}, ${CX - 49} ${HEAD_CY - 4} Z`}
                fill={`url(#${idPrefix}-skin)`}
                stroke={OUTLINE}
                strokeWidth={SW}
              />

              {/* Sombras sutiles de demacración en mutación avanzada */}
              {isPatient && mut > 0.3 && (
                <g fill="#2C383B" opacity={mut * 0.28}>
                  <ellipse cx={CX - 26} cy={HEAD_CY + 24} rx={11} ry={6} />
                  <ellipse cx={CX + 34} cy={HEAD_CY + 24} rx={9} ry={5.5} />
                </g>
              )}

              {/* Rim light lunar en contorno derecho de cabeza */}
              <path
                d={`M ${CX + 38} ${HEAD_CY - 33} C ${CX + 49} ${HEAD_CY - 11}, ${CX + 49} ${HEAD_CY + 15}, ${CX + 37} ${HEAD_CY + 33}`}
                fill="none"
                stroke={rimColor}
                strokeWidth={2.8}
                strokeLinecap="round"
                opacity={rimIntensity * 0.65}
              />

              {renderEyebrows()}
              {renderEyes()}

              {/* Nariz limpia */}
              <path
                d={`M ${CX + 8} ${HEAD_CY + 12} L ${CX + 12} ${HEAD_CY + 20} L ${CX + 6} ${HEAD_CY + 21}`}
                fill="none"
                stroke={skinShadow}
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {renderMouth()}

              {/* Capa 3 de cabello (flequillo orgánico limpio) */}
              <path
                d={
                  isPatient
                    ? `M ${CX - 54} ${HEAD_CY - 2}
                       C ${CX - 56} ${HEAD_CY - 50}, ${CX - 20} ${HEAD_CY - 66}, ${CX + 6} ${HEAD_CY - 64}
                       C ${CX + 36} ${HEAD_CY - 62}, ${CX + 54} ${HEAD_CY - 38}, ${CX + 51} ${HEAD_CY - 16}
                       C ${CX + 34} ${HEAD_CY - 34}, ${CX + 14} ${HEAD_CY - 28}, ${CX - 4} ${HEAD_CY - 38}
                       C ${CX - 24} ${HEAD_CY - 26}, ${CX - 42} ${HEAD_CY - 16}, ${CX - 54} ${HEAD_CY - 2} Z`
                    : `M ${CX - 56} ${HEAD_CY + 22}
                       C ${CX - 62} ${HEAD_CY - 48}, ${CX - 24} ${HEAD_CY - 69}, ${CX + 6} ${HEAD_CY - 67}
                       C ${CX + 38} ${HEAD_CY - 65}, ${CX + 56} ${HEAD_CY - 40}, ${CX + 54} ${HEAD_CY - 10}
                       C ${CX + 38} ${HEAD_CY - 28}, ${CX + 22} ${HEAD_CY - 20}, ${CX + 8} ${HEAD_CY - 34}
                       C ${CX - 12} ${HEAD_CY - 18}, ${CX - 34} ${HEAD_CY - 26}, ${CX - 44} ${HEAD_CY - 4}
                       C ${CX - 48} ${HEAD_CY + 8}, ${CX - 50} ${HEAD_CY + 18}, ${CX - 56} ${HEAD_CY + 22} Z`
                }
                fill={finalHair}
                stroke={OUTLINE}
                strokeWidth={SW}
              />
              {/* Brillo suave lunar en cabello */}
              <path
                d={`M ${CX - 24} ${HEAD_CY - 49} Q ${CX + 6} ${HEAD_CY - 58}, ${CX + 30} ${HEAD_CY - 45}`}
                fill="none"
                stroke={rimColor}
                strokeWidth={3.2}
                strokeLinecap="round"
                opacity={0.42}
              />
            </g>

            {/* Brazos delanteros */}
            {rig.bothArmsFront ? (
              <>
                {renderArm("left")}
                {renderArm("right")}
              </>
            ) : (
              renderArm("right")
            )}
          </g>
        </g>
      </g>
    </svg>
  );
};
