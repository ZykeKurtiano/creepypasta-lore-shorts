import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * SuicideMouseRig — Entidad VIP Rubber-Hose 2.5D (Estándar v11, ~105+ <path>)
 *
 * Modos:
 *  - "sad_walk": caminata encorvada de agotamiento de los años 30 en escala de grises.
 *  - "twisted_grin": sonrisa desproporcionada, ojos caídos hacia las mejillas y tinta goteando (terror psicológico sin gore).
 *  - "fnf_rhythm_pose": versión estilizada de los mods de Friday Night Funkin' con micrófono y poses al compás.
 *  - "larry_retake": Larry el Ratón (1928) en estética sepia/carbón (boceto feliz inicial o cuadro melancólico del sabotaje).
 *
 * ViewBox fijo: "0 0 420 560" | Centro X: 210 | Piso: 518
 */

export type SuicideMouseMode =
  | "sad_walk"
  | "twisted_grin"
  | "fnf_rhythm_pose"
  | "larry_retake";

export type FnfPoseDir = "idle" | "left" | "down" | "up" | "right";
export type LarryVariant = "happy_sketch" | "melancholic_sabotage";

export interface SuicideMouseRigProps {
  mode: SuicideMouseMode;
  x?: number;
  y?: number;
  scale?: number;
  facing?: "left" | "right";
  /** Nivel de deformación psicológica (0..1) en twisted_grin o sad_walk */
  distortion?: number;
  /** Pose rítmica FNF; si se omite en fnf_rhythm_pose, cicla al compás de frame */
  fnfPose?: FnfPoseDir;
  /** Variante visual para Larry el Ratón (1928) */
  larryVariant?: LarryVariant;
  /** Luz de contorno direccional opcional (ej. haz proyector o foco FNF) */
  rimLightColor?: string;
  showContactShadow?: boolean;
  frameOverride?: number;
}

export const SMOUSE_VIEWBOX = "0 0 420 560";
export const SMOUSE_FLOOR_Y = 518;

export const SuicideMouseRig: React.FC<SuicideMouseRigProps> = ({
  mode,
  x = 0,
  y = 0,
  scale = 1,
  facing = "right",
  distortion = 0,
  fnfPose,
  larryVariant = "happy_sketch",
  rimLightColor,
  showContactShadow = true,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const isLarry = mode === "larry_retake";
  const isFnf = mode === "fnf_rhythm_pose";
  const isTwisted = mode === "twisted_grin";
  const isSad = mode === "sad_walk";
  const dist = Math.max(0, Math.min(1, distortion));

  // Paleta monocromática 1930s vs sepia/carbón 1928
  const pal = isLarry
    ? {
        ink: "#15100b",
        bodyDark: "#241b13",
        bodyMid: "#382a1e",
        faceLight: "#ece0ca",
        faceShade: "#cbb898",
        shorts: "#3d2d20",
        shortsShade: "#211710",
        button: "#efe4cf",
        glove: "#f3e9d6",
        gloveShade: "#d4c3a6",
        shoe: "#2e2218",
        shoeHighlight: "#69523d",
        rim: rimLightColor ?? "#d9b98b",
        aura: "#1c130c",
      }
    : {
        ink: "#070709",
        bodyDark: "#141418",
        bodyMid: "#26262c",
        faceLight: "#e8e8e2",
        faceShade: "#b8b8b2",
        shorts: "#25252b",
        shortsShade: "#111115",
        button: "#e2e2dc",
        glove: "#f0f0ea",
        gloveShade: "#c4c4be",
        shoe: "#1e1e24",
        shoeHighlight: "#5a5a66",
        rim: rimLightColor ?? (isFnf ? "#b4b4c2" : "#9c9ca6"),
        aura: "#050507",
      };

  // Animación determinista según el modo
  const walkSpeed = isTwisted ? 0.14 : 0.16;
  const walkPhase = frame * walkSpeed;
  const stride = isSad || isTwisted ? Math.sin(walkPhase) : 0;
  const strideOpp = isSad || isTwisted ? Math.sin(walkPhase + Math.PI) : 0;
  const walkBob = isSad || isTwisted ? Math.abs(Math.sin(walkPhase)) * 8 : 0;

  // FNF bounce determinista al ritmo (120 BPM @ 30fps = 15 frames por beat)
  const beatCycle = (frame % 15) / 15;
  const fnfBounce = isFnf ? Math.exp(-beatCycle * 5.2) * 12 : 0;
  const autoFnfDirs: FnfPoseDir[] = ["left", "down", "up", "right", "idle"];
  const activeFnfPose: FnfPoseDir =
    fnfPose ?? autoFnfDirs[Math.floor(frame / 18) % autoFnfDirs.length];

  const fnfLeanX =
    !isFnf
      ? 0
      : activeFnfPose === "left"
        ? -20
        : activeFnfPose === "right"
          ? 20
          : 0;
  const fnfLeanY =
    !isFnf
      ? 0
      : activeFnfPose === "down"
        ? 18
        : activeFnfPose === "up"
          ? -14
          : 0;
  const fnfHeadTilt =
    !isFnf
      ? 0
      : activeFnfPose === "left"
        ? -12
        : activeFnfPose === "right"
          ? 12
          : activeFnfPose === "down"
            ? 8
            : activeFnfPose === "up"
              ? -9
              : Math.sin(frame * 0.18) * 3;

  // Postura del cuerpo
  const hunchX = isSad ? 16 : isTwisted ? 10 : isLarry && larryVariant === "melancholic_sabotage" ? 12 : 0;
  const hunchY = isSad ? 16 : isTwisted ? 8 : isLarry && larryVariant === "melancholic_sabotage" ? 14 : 0;
  const breathe = Math.sin(frame * 0.08) * 2.5;

  const hipX = 205 + fnfLeanX * 0.3;
  const hipY = 342 + walkBob * 0.5 + fnfBounce * 0.65 + fnfLeanY * 0.35 + hunchY * 0.4;
  const torsoTopX = hipX + hunchX + fnfLeanX * 0.65;
  const torsoTopY = hipY - 94 + breathe + fnfLeanY * 0.4;
  const headX = torsoTopX + (isSad ? 18 : isTwisted ? 10 : isFnf ? fnfLeanX * 0.35 : 4);
  const headY = torsoTopY - 58 + (isSad ? 14 : 0) + (isLarry && larryVariant === "melancholic_sabotage" ? 10 : 0);
  const headRot = isSad
    ? 14 + Math.sin(walkPhase) * 3
    : isTwisted
      ? -7 + Math.sin(frame * 0.11) * 4 * (0.4 + dist * 0.6)
      : isFnf
        ? fnfHeadTilt
        : isLarry && larryVariant === "melancholic_sabotage"
          ? 12
          : Math.sin(frame * 0.07) * 2.5;

  // Pies anclados sobre SMOUSE_FLOOR_Y (518)
  const leftFootX = hipX - 28 + stride * 44;
  const leftFootY = SMOUSE_FLOOR_Y - Math.max(0, Math.cos(walkPhase)) * (isSad || isTwisted ? 16 : 0);
  const rightFootX = hipX + 30 + strideOpp * 44;
  const rightFootY = SMOUSE_FLOOR_Y - Math.max(0, Math.cos(walkPhase + Math.PI)) * (isSad || isTwisted ? 16 : 0);

  const leftKneeX = (hipX - 18 + leftFootX) * 0.5 + (isSad ? 12 : 6);
  const leftKneeY = (hipY + 34 + leftFootY) * 0.5 - 6;
  const rightKneeX = (hipX + 18 + rightFootX) * 0.5 + (isSad ? 16 : 8);
  const rightKneeY = (hipY + 34 + rightFootY) * 0.5 - 6;

  // Cola rubber-hose ondulante
  const tailWag = Math.sin(frame * 0.11) * (isFnf ? 18 : 8);

  // Manos y brazos según modo
  const leftShoulderX = torsoTopX - 24;
  const leftShoulderY = torsoTopY + 12;
  const rightShoulderX = torsoTopX + 26;
  const rightShoulderY = torsoTopY + 14;

  // Posiciones de manos
  let lHandX = leftShoulderX - 26;
  let lHandY = hipY + 38;
  let rHandX = rightShoulderX + 24;
  let rHandY = hipY + 42;

  if (isSad) {
    // Brazos caídos cansados o parcialmente detrás de la espalda
    lHandX = hipX - 42 - stride * 12;
    lHandY = hipY + 46 + stride * 6;
    rHandX = hipX + 16 + stride * 14;
    rHandY = hipY + 56 - stride * 5;
  } else if (isTwisted) {
    // Brazos tensos adelantados con dedos crispados en guantes
    lHandX = torsoTopX - 66 - dist * 12;
    lHandY = hipY + 16 - dist * 18;
    rHandX = torsoTopX + 74 + dist * 14;
    rHandY = hipY + 10 - dist * 22;
  } else if (isFnf) {
    // Mano derecha sosteniendo micrófono hacia la boca; mano izquierda gesticulando al ritmo
    rHandX = headX + 66 + (activeFnfPose === "right" ? 18 : activeFnfPose === "up" ? 8 : 0);
    rHandY = headY + 36 + (activeFnfPose === "up" ? -28 : activeFnfPose === "down" ? 26 : 0);
    lHandX = torsoTopX - 78 + (activeFnfPose === "left" ? -24 : 0);
    lHandY = torsoTopY + 58 + (activeFnfPose === "up" ? -34 : activeFnfPose === "down" ? 28 : 0);
  } else if (isLarry) {
    if (larryVariant === "happy_sketch") {
      // Pose clásica alegre de dibujo animado 1928 saludando
      lHandX = torsoTopX - 58;
      lHandY = hipY - 12;
      rHandX = torsoTopX + 76;
      rHandY = torsoTopY - 22 + Math.sin(frame * 0.2) * 8;
    } else {
      lHandX = hipX - 36;
      lHandY = hipY + 52;
      rHandX = hipX + 34;
      rHandY = hipY + 54;
    }
  }

  const renderShoe = (fx: number, fy: number, rotDeg: number, isBack: boolean) => (
    <g transform={`translate(${fx}, ${fy}) rotate(${rotDeg})`}>
      {/* Cuerpo principal del zapato grande rubber-hose */}
      <path
        d="M -26 -24 C -30 -4, -26 2, -16 3 L 40 3 C 54 3, 58 -14, 42 -24 C 28 -32, 6 -30, -8 -24 Z"
        fill={isBack ? pal.ink : pal.shoe}
        stroke={pal.ink}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Suela gruesa */}
      <path
        d="M -24 -2 L 46 -2 C 50 2, 46 6, 36 6 L -18 6 C -26 6, -28 1, -24 -2 Z"
        fill={pal.bodyDark}
        stroke={pal.ink}
        strokeWidth="3"
      />
      {/* Pliegue y brillo vintage de cuero */}
      <path
        d="M 10 -22 C 22 -24, 34 -20, 40 -12"
        stroke={pal.shoeHighlight}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        opacity="0.68"
      />
      <path
        d="M -6 -16 Q 4 -12 10 -6"
        stroke={pal.ink}
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      {/* Cuello del tobillo */}
      <path
        d="M -18 -24 Q -6 -18 6 -24"
        stroke={pal.rim}
        strokeWidth="2.2"
        fill="none"
        opacity="0.45"
      />
    </g>
  );

  const renderGlove = (gx: number, gy: number, rotDeg: number, clenched: boolean) => (
    <g transform={`translate(${gx}, ${gy}) rotate(${rotDeg})`}>
      {/* Puño abombado del guante */}
      <path
        d="M -16 -12 C -20 -4, -18 8, -10 12 L 10 12 C 18 8, 20 -4, 16 -12 Z"
        fill={pal.gloveShade}
        stroke={pal.ink}
        strokeWidth="3.8"
      />
      {/* Palma y dedos clásicos de caricatura */}
      {clenched ? (
        <path
          d="M -16 2 C -22 14, -18 28, -6 30 L 14 30 C 24 26, 26 12, 16 2 Z"
          fill={pal.glove}
          stroke={pal.ink}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M -16 2 C -26 8, -26 20, -16 24 C -18 32, -8 36, -2 28 C 2 36, 12 36, 14 26 C 22 30, 28 20, 20 12 C 26 6, 22 -2, 12 2 Z"
          fill={pal.glove}
          stroke={pal.ink}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      )}
      {/* Sombra interior de palma */}
      <path
        d="M -12 18 Q 2 24 14 16"
        stroke={pal.gloveShade}
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Tres líneas negras icónicas del guante rubber-hose */}
      <path d="M -8 4 L -10 16" stroke={pal.ink} strokeWidth="3" strokeLinecap="round" />
      <path d="M 0 3 L 0 17" stroke={pal.ink} strokeWidth="3" strokeLinecap="round" />
      <path d="M 8 4 L 10 16" stroke={pal.ink} strokeWidth="3" strokeLinecap="round" />
    </g>
  );

  const flipScaleX = facing === "left" ? -1 : 1;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g transform={`translate(210, 0) scale(${flipScaleX}, 1) translate(-210, 0)`}>
        {/* Aura oscura psicológica y goteos de tinta cuando está distorsionado o en twisted_grin */}
        {(isTwisted || dist > 0.25) && (
          <g opacity={isTwisted ? 0.72 : dist * 0.65}>
            <path
              d={`M ${headX - 96} ${headY + 12} C ${headX - 118} ${headY - 82}, ${headX + 118} ${headY - 82}, ${headX + 96} ${headY + 12} C ${headX + 108} ${hipY + 80}, ${headX - 108} ${hipY + 80}, ${headX - 96} ${headY + 12} Z`}
              fill={pal.aura}
              opacity="0.38"
            />
            {/* Filtración sutil de color imposible (carmesí / violeta oscuro) solo si distortion > 0.45 */}
            {dist > 0.45 && (
              <>
                <path
                  d={`M ${headX - 78} ${headY - 40} Q ${headX - 104} ${headY + 40} ${headX - 74} ${hipY + 20}`}
                  stroke="#7e1b2d"
                  strokeWidth="6"
                  fill="none"
                  opacity={dist * 0.45}
                />
                <path
                  d={`M ${headX + 82} ${headY - 30} Q ${headX + 108} ${headY + 50} ${headX + 76} ${hipY + 30}`}
                  stroke="#50226b"
                  strokeWidth="5"
                  fill="none"
                  opacity={dist * 0.4}
                />
              </>
            )}
            {/* Zarcillos / gotas de tinta goteando */}
            <path
              d={`M ${headX - 62} ${headY + 58} C ${headX - 68} ${headY + 118}, ${headX - 52} ${headY + 148}, ${headX - 58} ${headY + 188}`}
              stroke={pal.ink}
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M ${headX + 58} ${headY + 62} C ${headX + 66} ${headY + 114}, ${headX + 50} ${headY + 150}, ${headX + 56} ${headY + 194}`}
              stroke={pal.ink}
              strokeWidth="5.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M ${torsoTopX - 46} ${torsoTopY + 32} Q ${torsoTopX - 54} ${hipY + 24} ${torsoTopX - 44} ${hipY + 66}`}
              stroke={pal.ink}
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M ${torsoTopX + 48} ${torsoTopY + 42} Q ${torsoTopX + 56} ${hipY + 32} ${torsoTopX + 46} ${hipY + 74}`}
              stroke={pal.ink}
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}

        {/* Sombra de contacto firme sobre SMOUSE_FLOOR_Y */}
        {showContactShadow && (
          <path
            d={`M ${hipX - 88} ${SMOUSE_FLOOR_Y + 4} C ${hipX - 88} ${SMOUSE_FLOOR_Y - 12}, ${hipX + 94} ${SMOUSE_FLOOR_Y - 12}, ${hipX + 94} ${SMOUSE_FLOOR_Y + 4} C ${hipX + 94} ${SMOUSE_FLOOR_Y + 18}, ${hipX - 88} ${SMOUSE_FLOOR_Y + 18}, ${hipX - 88} ${SMOUSE_FLOOR_Y + 4} Z`}
            fill={pal.ink}
            opacity="0.52"
          />
        )}

        {/* Cola fina rubber-hose */}
        <path
          d={`M ${hipX - 38} ${hipY + 16} C ${hipX - 96} ${hipY + 22 + tailWag}, ${hipX - 118} ${hipY - 36 - tailWag}, ${hipX - 144} ${hipY - 12 + tailWag * 0.6}`}
          stroke={pal.ink}
          strokeWidth="9.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${hipX - 38} ${hipY + 16} C ${hipX - 96} ${hipY + 22 + tailWag}, ${hipX - 118} ${hipY - 36 - tailWag}, ${hipX - 144} ${hipY - 12 + tailWag * 0.6}`}
          stroke={pal.bodyMid}
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Brazo trasero (izquierdo) */}
        <path
          d={`M ${leftShoulderX} ${leftShoulderY} Q ${leftShoulderX - 38} ${(leftShoulderY + lHandY) * 0.5} ${lHandX} ${lHandY}`}
          stroke={pal.ink}
          strokeWidth="24"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${leftShoulderX} ${leftShoulderY} Q ${leftShoulderX - 38} ${(leftShoulderY + lHandY) * 0.5} ${lHandX} ${lHandY}`}
          stroke={pal.bodyDark}
          strokeWidth="15"
          strokeLinecap="round"
          fill="none"
        />
        {renderGlove(lHandX, lHandY, isFnf ? -35 : isTwisted ? 22 : 12, isTwisted)}

        {/* Pierna trasera (izquierda) + Zapato izquierdo */}
        <path
          d={`M ${hipX - 16} ${hipY + 34} Q ${leftKneeX} ${leftKneeY} ${leftFootX} ${leftFootY - 18}`}
          stroke={pal.ink}
          strokeWidth="24"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${hipX - 16} ${hipY + 34} Q ${leftKneeX} ${leftKneeY} ${leftFootX} ${leftFootY - 18}`}
          stroke={pal.bodyDark}
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
        />
        {renderShoe(leftFootX, leftFootY, stride * 12, true)}

        {/* Pierna delantera (derecha) + Zapato derecho */}
        <path
          d={`M ${hipX + 18} ${hipY + 34} Q ${rightKneeX} ${rightKneeY} ${rightFootX} ${rightFootY - 18}`}
          stroke={pal.ink}
          strokeWidth="24"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${hipX + 18} ${hipY + 34} Q ${rightKneeX} ${rightKneeY} ${rightFootX} ${rightFootY - 18}`}
          stroke={pal.bodyMid}
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
        />
        {/* Rim light en pierna */}
        <path
          d={`M ${hipX + 24} ${hipY + 42} Q ${rightKneeX + 6} ${rightKneeY} ${rightFootX + 5} ${rightFootY - 24}`}
          stroke={pal.rim}
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
          opacity="0.42"
        />
        {renderShoe(rightFootX, rightFootY, strideOpp * 12, false)}

        {/* Torso periforme rubber-hose 2.5D */}
        <path
          d={`M ${torsoTopX - 30} ${torsoTopY}
             C ${torsoTopX - 42} ${torsoTopY + 34}, ${hipX - 48} ${hipY - 14}, ${hipX - 44} ${hipY + 18}
             L ${hipX + 46} ${hipY + 18}
             C ${hipX + 50} ${hipY - 14}, ${torsoTopX + 42} ${torsoTopY + 34}, ${torsoTopX + 30} ${torsoTopY}
             Q ${torsoTopX} ${torsoTopY - 12} ${torsoTopX - 30} ${torsoTopY} Z`}
          fill={pal.bodyDark}
          stroke={pal.ink}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Volumen y sombreado de pecho 2.5D */}
        <path
          d={`M ${torsoTopX - 18} ${torsoTopY + 8}
             C ${torsoTopX - 24} ${torsoTopY + 38}, ${hipX - 22} ${hipY - 12}, ${hipX - 18} ${hipY + 8}
             L ${hipX + 26} ${hipY + 8}
             C ${hipX + 30} ${hipY - 12}, ${torsoTopX + 26} ${torsoTopY + 34}, ${torsoTopX + 18} ${torsoTopY + 8} Z`}
          fill={pal.bodyMid}
          opacity="0.65"
        />
        {/* Hachurado de tinta vintage bajo los hombros */}
        <path d={`M ${torsoTopX - 28} ${torsoTopY + 24} L ${torsoTopX - 14} ${torsoTopY + 28}`} stroke={pal.ink} strokeWidth="2.2" opacity="0.6" />
        <path d={`M ${torsoTopX - 30} ${torsoTopY + 34} L ${torsoTopX - 12} ${torsoTopY + 38}`} stroke={pal.ink} strokeWidth="2.2" opacity="0.6" />
        <path d={`M ${torsoTopX - 32} ${torsoTopY + 44} L ${torsoTopX - 16} ${torsoTopY + 48}`} stroke={pal.ink} strokeWidth="2.2" opacity="0.6" />

        {/* Pañuelo clásico de aviador / cuello para Larry el Ratón (1928) */}
        {isLarry && (
          <g>
            <path
              d={`M ${torsoTopX - 32} ${torsoTopY + 2} Q ${torsoTopX} ${torsoTopY + 24} ${torsoTopX + 32} ${torsoTopY + 2} L ${torsoTopX + 26} ${torsoTopY + 20} Q ${torsoTopX} ${torsoTopY + 36} ${torsoTopX - 26} ${torsoTopY + 20} Z`}
              fill="#8f5c34"
              stroke={pal.ink}
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d={`M ${torsoTopX - 10} ${torsoTopY + 24} L ${torsoTopX - 24} ${torsoTopY + 58} L ${torsoTopX - 4} ${torsoTopY + 50} L ${torsoTopX + 4} ${torsoTopY + 24} Z`}
              fill="#754926"
              stroke={pal.ink}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d={`M ${torsoTopX - 18} ${torsoTopY + 12} Q ${torsoTopX} ${torsoTopY + 22} ${torsoTopX + 18} ${torsoTopY + 12}`} stroke="#d8b589" strokeWidth="2" fill="none" opacity="0.7" />
          </g>
        )}

        {/* Pantalones cortos clásicos con dos botones ovalados */}
        <path
          d={`M ${hipX - 46} ${hipY - 6}
             Q ${hipX} ${hipY + 8} ${hipX + 48} ${hipY - 6}
             C ${hipX + 54} ${hipY + 24}, ${hipX + 46} ${hipY + 52}, ${hipX + 28} ${hipY + 54}
             L ${hipX + 6} ${hipY + 48}
             L ${hipX} ${hipY + 34}
             L ${hipX - 6} ${hipY + 48}
             L ${hipX - 28} ${hipY + 54}
             C ${hipX - 46} ${hipY + 52}, ${hipX - 54} ${hipY + 24}, ${hipX - 46} ${hipY - 6} Z`}
          fill={pal.shorts}
          stroke={pal.ink}
          strokeWidth="4.8"
          strokeLinejoin="round"
        />
        {/* Sombra lateral 2.5D de pantalón */}
        <path
          d={`M ${hipX - 46} ${hipY - 4} L ${hipX - 16} ${hipY + 2} L ${hipX - 18} ${hipY + 50} L ${hipX - 28} ${hipY + 52} C ${hipX - 44} ${hipY + 48}, ${hipX - 50} ${hipY + 24}, ${hipX - 46} ${hipY - 4} Z`}
          fill={pal.shortsShade}
          opacity="0.72"
        />
        {/* Pliegues de tela del pantalón */}
        <path d={`M ${hipX - 26} ${hipY + 34} Q ${hipX - 18} ${hipY + 44} ${hipX - 24} ${hipY + 50}`} stroke={pal.ink} strokeWidth="2.4" fill="none" />
        <path d={`M ${hipX + 26} ${hipY + 34} Q ${hipX + 18} ${hipY + 44} ${hipX + 24} ${hipY + 50}`} stroke={pal.ink} strokeWidth="2.4" fill="none" />
        {/* Botón izquierdo */}
        <path
          d={`M ${hipX - 18} ${hipY + 12} C ${hipX - 26} ${hipY + 12}, ${hipX - 26} ${hipY + 34}, ${hipX - 16} ${hipY + 34} C ${hipX - 8} ${hipY + 34}, ${hipX - 8} ${hipY + 12}, ${hipX - 18} ${hipY + 12} Z`}
          fill={pal.button}
          stroke={pal.ink}
          strokeWidth="3.2"
        />
        <path d={`M ${hipX - 18} ${hipY + 18} L ${hipX - 16} ${hipY + 28}`} stroke={pal.ink} strokeWidth="2" strokeLinecap="round" opacity="0.4" />
        {/* Botón derecho */}
        <path
          d={`M ${hipX + 16} ${hipY + 12} C ${hipX + 8} ${hipY + 12}, ${hipX + 8} ${hipY + 34}, ${hipX + 18} ${hipY + 34} C ${hipX + 26} ${hipY + 34}, ${hipX + 26} ${hipY + 12}, ${hipX + 16} ${hipY + 12} Z`}
          fill={pal.button}
          stroke={pal.ink}
          strokeWidth="3.2"
        />
        <path d={`M ${hipX + 16} ${hipY + 18} L ${hipX + 18} ${hipY + 28}`} stroke={pal.ink} strokeWidth="2" strokeLinecap="round" opacity="0.4" />

        {/* === CABEZA RUBBER-HOSE 2.5D HIPERDETALLADA === */}
        <g transform={`translate(${headX}, ${headY}) rotate(${headRot})`}>
          {/* Oreja izquierda grande redonda */}
          <path
            d="M -68 -48 C -98 -68, -94 -122, -48 -118 C -16 -114, -10 -72, -32 -44 Z"
            fill={pal.bodyDark}
            stroke={pal.ink}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path
            d="M -70 -56 C -88 -72, -82 -108, -48 -106 C -26 -104, -22 -74, -38 -52 Z"
            fill={pal.bodyMid}
            opacity="0.55"
          />
          <path
            d="M -66 -98 Q -46 -110 -30 -96"
            stroke={pal.rim}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            opacity="0.48"
          />

          {/* Oreja derecha grande redonda */}
          <path
            d="M 32 -44 C 10 -72, 16 -114, 52 -118 C 96 -122, 100 -68, 68 -48 Z"
            fill={pal.bodyDark}
            stroke={pal.ink}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path
            d="M 38 -52 C 22 -74, 28 -104, 52 -106 C 82 -108, 86 -72, 68 -56 Z"
            fill={pal.bodyMid}
            opacity="0.65"
          />
          <path
            d="M 42 -102 Q 66 -108 78 -86"
            stroke={pal.rim}
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
            opacity="0.58"
          />

          {/* Gorro de aviador retro 1928 sobre la cabeza si es Larry happy_sketch */}
          {isLarry && larryVariant === "happy_sketch" && (
            <g>
              <path
                d="M -52 -42 C -46 -78, 46 -78, 52 -42 C 28 -52, -28 -52, -52 -42 Z"
                fill="#59402b"
                stroke={pal.ink}
                strokeWidth="3.8"
              />
              {/* Gafas de aviador sobre la frente */}
              <path d="M -32 -54 C -36 -66, -10 -66, -12 -52 C -14 -42, -30 -42, -32 -54 Z" fill="#d9c49e" stroke={pal.ink} strokeWidth="3" />
              <path d="M 12 -52 C 10 -66, 36 -66, 32 -54 C 30 -42, 14 -42, 12 -52 Z" fill="#d9c49e" stroke={pal.ink} strokeWidth="3" />
              <path d="M -12 -54 L 12 -54" stroke={pal.ink} strokeWidth="3.2" />
            </g>
          )}

          {/* Cráneo oscuro principal */}
          <path
            d="M -64 -6 C -68 -56, -34 -72, 0 -72 C 34 -72, 68 -56, 64 -6 C 64 42, 36 62, 0 62 C -36 62, -64 42, -64 -6 Z"
            fill={pal.bodyDark}
            stroke={pal.ink}
            strokeWidth="5.2"
            strokeLinejoin="round"
          />
          {/* Volumen lateral del cráneo */}
          <path
            d="M 18 -64 C 46 -56, 60 -32, 58 -2 C 58 26, 46 44, 28 52 C 40 34, 46 12, 44 -14 C 42 -40, 32 -54, 18 -64 Z"
            fill={pal.bodyMid}
            opacity="0.7"
          />

          {/* Máscara facial pálida icónica (dos arcos frontales + mejillas amplias) */}
          <path
            d="M -46 -10
               C -46 -44, -18 -54, -4 -30
               C 0 -24, 4 -24, 8 -30
               C 22 -54, 48 -44, 48 -10
               C 64 -2, 66 26, 46 44
               C 32 58, 16 62, 0 62
               C -16 62, -34 58, -48 44
               C -66 26, -64 -2, -46 -10 Z"
            fill={pal.faceLight}
            stroke={pal.ink}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          {/* Sombreado 2.5D de grano / sombra bajo mejillas y frente */}
          <path
            d="M -52 14 C -54 34, -36 52, -10 56 C -26 48, -38 34, -40 16 Z"
            fill={pal.faceShade}
            opacity="0.75"
          />
          <path
            d="M -42 -12 C -40 -34, -22 -44, -8 -28 C -20 -34, -32 -26, -34 -10 Z"
            fill={pal.faceShade}
            opacity="0.55"
          />
          <path
            d="M 48 18 C 52 34, 38 50, 14 56 C 30 48, 40 34, 42 18 Z"
            fill={pal.faceShade}
            opacity="0.5"
          />
          {/* Líneas sutiles de tinta / desgaste vintage en mejilla */}
          <path d="M -48 22 L -36 24" stroke={pal.ink} strokeWidth="1.6" opacity="0.35" />
          <path d="M -44 30 L -32 32" stroke={pal.ink} strokeWidth="1.6" opacity="0.35" />
          <path d="M 38 24 L 48 22" stroke={pal.ink} strokeWidth="1.6" opacity="0.35" />

          {/* === EXPRESIÓN FACIAL SEGÚN MODO === */}
          {isTwisted ? (
            <g>
              {/* Ojos descendiendo/desencajados hacia las mejillas (terror psicológico, separación limpia sobre hocico) */}
              <path
                d={`M -36 ${-18 + dist * 9} C -40 ${-36 + dist * 7}, -10 ${-36 + dist * 7}, -12 ${-14 + dist * 10} C -14 ${2 + dist * 11}, -34 ${2 + dist * 11}, -36 ${-18 + dist * 9} Z`}
                fill="#0b0b0e"
                stroke={pal.ink}
                strokeWidth="3.2"
              />
              <path
                d={`M 14 ${-16 + dist * 10} C 12 ${-36 + dist * 7}, 42 ${-36 + dist * 7}, 38 ${-14 + dist * 10} C 36 ${4 + dist * 11}, 16 ${4 + dist * 11}, 14 ${-16 + dist * 10} Z`}
                fill="#0b0b0e"
                stroke={pal.ink}
                strokeWidth="3.2"
              />
              {/* Esclerótica pálida hundida + pupilas diminutas fijas */}
              <path
                d={`M -31 ${-14 + dist * 9} C -32 ${-28 + dist * 7}, -16 ${-28 + dist * 7}, -16 ${-12 + dist * 10} C -16 ${-1 + dist * 10}, -31 ${-1 + dist * 10}, -31 ${-14 + dist * 9} Z`}
                fill="#e8e8df"
              />
              <path
                d={`M 18 ${-12 + dist * 10} C 18 ${-26 + dist * 7}, 34 ${-26 + dist * 7}, 34 ${-10 + dist * 10} C 34 ${1 + dist * 10}, 18 ${1 + dist * 10}, 18 ${-12 + dist * 10} Z`}
                fill="#e8e8df"
              />
              <path d={`M -25 ${-10 + dist * 10} a 3.4 3.4 0 1 0 0.1 0 Z`} fill={pal.ink} />
              <path d={`M 27 ${-8 + dist * 10} a 3.4 3.4 0 1 0 0.1 0 Z`} fill={pal.ink} />
              {/* Ojeras / surcos de tinta cayendo desde los ojos hacia las mejillas */}
              <path d={`M -35 ${-1 + dist * 10} Q -28 ${12 + dist * 9} -32 ${20 + dist * 6}`} stroke={pal.ink} strokeWidth="2.8" fill="none" />
              <path d={`M 36 ${1 + dist * 10} Q 30 ${14 + dist * 9} 34 ${22 + dist * 6}`} stroke={pal.ink} strokeWidth="2.8" fill="none" />
              {/* Arrugas tensas en el entrecejo */}
              <path d="M -28 -36 Q -10 -28 2 -34 Q 16 -28 32 -36" stroke={pal.ink} strokeWidth="3.2" fill="none" />

              {/* Sonrisa antinaturalmente ancha con dientes detallados e irregulares */}
              <path
                d="M -54 22 C -42 62, 44 62, 56 20 C 34 36, -32 36, -54 22 Z"
                fill="#09090c"
                stroke={pal.ink}
                strokeWidth="4.2"
                strokeLinejoin="round"
              />
              {/* Fila superior de dientes irregulares */}
              <path
                d="M -46 28 L -36 42 L -25 31 L -14 44 L -2 33 L 10 45 L 22 32 L 35 43 L 46 27 C 26 34, -24 34, -46 28 Z"
                fill="#e8e8df"
                stroke={pal.ink}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              {/* Fila inferior de dientes */}
              <path
                d="M -40 44 L -29 37 L -18 49 L -6 39 L 6 50 L 18 39 L 31 48 L 41 40 C 24 56, -22 56, -40 44 Z"
                fill="#d4d4cc"
                stroke={pal.ink}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              {/* Comisuras rasgadas de caricatura */}
              <path d="M -58 18 L -50 26" stroke={pal.ink} strokeWidth="3.5" strokeLinecap="round" />
              <path d="M 60 16 L 52 24" stroke={pal.ink} strokeWidth="3.5" strokeLinecap="round" />
              {/* Gotas de tinta desde el mentón */}
              <path d="M -18 58 Q -20 76 -16 84" stroke={pal.ink} strokeWidth="4" strokeLinecap="round" fill="none" />
              <path d="M 22 57 Q 25 78 20 90" stroke={pal.ink} strokeWidth="3.5" strokeLinecap="round" fill="none" />
            </g>
          ) : isFnf ? (
            <g>
              {/* Ojeras marcadas estilo Friday Night Funkin' */}
              <path d="M -36 10 Q -20 22 -8 10" stroke={pal.ink} strokeWidth="3" fill="none" opacity="0.72" />
              <path d="M 8 10 Q 22 22 36 10" stroke={pal.ink} strokeWidth="3" fill="none" opacity="0.72" />
              {/* Ojos ovalados expresivos con pupilas tensas */}
              <path
                d="M -28 -26 C -34 -26, -34 6, -18 6 C -6 6, -6 -26, -20 -26 Z"
                fill="#f4f4ee"
                stroke={pal.ink}
                strokeWidth="3.8"
              />
              <path
                d="M 18 -26 C 6 -26, 6 6, 20 6 C 34 6, 34 -26, 26 -26 Z"
                fill="#f4f4ee"
                stroke={pal.ink}
                strokeWidth="3.8"
              />
              {/* Párpados inclinados maniáticos */}
              <path d="M -34 -18 L -6 -10" stroke={pal.ink} strokeWidth="4.5" strokeLinecap="round" />
              <path d="M 34 -18 L 6 -10" stroke={pal.ink} strokeWidth="4.5" strokeLinecap="round" />
              {/* Pupilas FNF */}
              <path d="M -18 -8 a 5.5 7 0 1 0 0.1 0 Z" fill={pal.ink} />
              <path d="M 22 -8 a 5.5 7 0 1 0 0.1 0 Z" fill={pal.ink} />
              <path d="M -16 -11 a 2 2 0 1 0 0.1 0 Z" fill="#ffffff" />
              <path d="M 24 -11 a 2 2 0 1 0 0.1 0 Z" fill="#ffffff" />

              {/* Boca cantando / sonrisa maniática al ritmo */}
              {activeFnfPose === "idle" ? (
                <g>
                  <path
                    d="M -38 24 C -24 46, 28 46, 42 22 C 22 34, -20 34, -38 24 Z"
                    fill="#0d0d10"
                    stroke={pal.ink}
                    strokeWidth="3.8"
                  />
                  <path d="M -30 28 L 32 27 L 24 38 L -22 38 Z" fill="#f0f0e8" stroke={pal.ink} strokeWidth="2" />
                  <path d="M -14 28 L -14 38 M 0 28 L 0 38 M 14 28 L 14 38" stroke={pal.ink} strokeWidth="2" />
                </g>
              ) : (
                <g>
                  {/* Boca abierta cantando hacia el micrófono */}
                  <path
                    d="M -32 22 C -34 52, 36 52, 38 20 C 18 28, -14 28, -32 22 Z"
                    fill="#0a0a0d"
                    stroke={pal.ink}
                    strokeWidth="4"
                  />
                  <path d="M -24 25 L 28 24 L 22 32 L -18 32 Z" fill="#f2f2ea" stroke={pal.ink} strokeWidth="2" />
                  <path d="M -16 44 Q 4 36 20 44" stroke="#6b6b76" strokeWidth="4" strokeLinecap="round" fill="none" />
                </g>
              )}
            </g>
          ) : isLarry && larryVariant === "happy_sketch" ? (
            <g>
              {/* Ojos pie-cut clásicos felices de 1928 */}
              <path
                d="M -24 -24 C -30 -24, -30 4, -18 4 C -8 4, -8 -24, -18 -24 Z"
                fill={pal.ink}
              />
              <path d="M -14 -14 L -8 -18 L -8 -8 Z" fill={pal.faceLight} />
              <path
                d="M 20 -24 C 10 -24, 10 4, 20 4 C 30 4, 30 -24, 24 -24 Z"
                fill={pal.ink}
              />
              <path d="M 24 -14 L 30 -18 L 30 -8 Z" fill={pal.faceLight} />
              {/* Sonrisa clásica simpática de caricatura de 1928 */}
              <path
                d="M -30 22 Q 4 42 36 20"
                stroke={pal.ink}
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <path d="M -14 30 Q 4 46 20 29" fill="#2c1d13" stroke={pal.ink} strokeWidth="2.8" />
              <path d="M -34 18 Q -30 24 -26 22" stroke={pal.ink} strokeWidth="2.6" fill="none" />
              <path d="M 32 18 Q 38 22 40 16" stroke={pal.ink} strokeWidth="2.6" fill="none" />
            </g>
          ) : (
            <g>
              {/* Ojos ovalados caídos y expresión sombría vacía (sad_walk o larry melancholic_sabotage) */}
              <path
                d="M -30 -20 C -34 -20, -34 6, -18 6 C -8 6, -8 -20, -20 -20 Z"
                fill={pal.ink}
              />
              <path
                d="M 18 -20 C 8 -20, 8 6, 20 6 C 34 6, 34 -20, 26 -20 Z"
                fill={pal.ink}
              />
              {/* Párpados pesados caídos */}
              <path
                d="M -36 -18 L -4 -8 L -8 -28 L -34 -28 Z"
                fill={pal.faceLight}
                stroke={pal.ink}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <path
                d="M 36 -18 L 4 -8 L 8 -28 L 34 -28 Z"
                fill={pal.faceLight}
                stroke={pal.ink}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              {/* Brillo apagado diminuto */}
              <path d="M -22 -4 a 2.2 2.2 0 1 0 0.1 0 Z" fill={pal.faceLight} opacity="0.7" />
              <path d="M 22 -4 a 2.2 2.2 0 1 0 0.1 0 Z" fill={pal.faceLight} opacity="0.7" />
              {/* Ojeras cansadas */}
              <path d="M -32 11 Q -18 17 -8 10" stroke={pal.ink} strokeWidth="2.4" fill="none" opacity="0.55" />
              <path d="M 8 10 Q 20 17 32 11" stroke={pal.ink} strokeWidth="2.4" fill="none" opacity="0.55" />
              {/* Surco de tristeza / boca caída vacía */}
              <path
                d="M -28 38 Q 2 24 30 38"
                stroke={pal.ink}
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <path d="M -14 44 Q 2 40 16 44" stroke={pal.ink} strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.55" />
              {/* Lágrima de carbón sutil si es Larry en sabotaje */}
              {isLarry && larryVariant === "melancholic_sabotage" && (
                <>
                  <path d="M -20 12 Q -22 24 -18 30" stroke={pal.ink} strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.7" />
                  <path d="M 22 12 Q 24 22 20 28" stroke={pal.ink} strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.7" />
                </>
              )}
            </g>
          )}

          {/* Hocico y nariz ovalada brillante (siempre sobre la línea de ojos/mejillas) */}
          <path
            d="M -18 10 Q 6 2 32 10"
            stroke={pal.ink}
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M -10 10 C -14 0, 26 -2, 26 10 C 26 20, -8 22, -10 10 Z"
            fill={pal.ink}
            stroke={pal.ink}
            strokeWidth="2.5"
          />
          {/* Brillo clásico en la nariz */}
          <path
            d="M 2 5 C 6 2, 16 3, 18 7"
            stroke={pal.faceLight}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            opacity="0.82"
          />
        </g>

        {/* Brazo delantero (derecho) + Guante + Micrófono si es FNF */}
        <path
          d={`M ${rightShoulderX} ${rightShoulderY} Q ${rightShoulderX + 36} ${(rightShoulderY + rHandY) * 0.5 + 16} ${rHandX} ${rHandY}`}
          stroke={pal.ink}
          strokeWidth="24"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${rightShoulderX} ${rightShoulderY} Q ${rightShoulderX + 36} ${(rightShoulderY + rHandY) * 0.5 + 16} ${rHandX} ${rHandY}`}
          stroke={pal.bodyMid}
          strokeWidth="15"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${rightShoulderX + 6} ${rightShoulderY + 4} Q ${rightShoulderX + 42} ${(rightShoulderY + rHandY) * 0.5 + 16} ${rHandX + 4} ${rHandY}`}
          stroke={pal.rim}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.45"
        />

        {/* Micrófono retro en mano derecha para FNF */}
        {isFnf && (
          <g transform={`translate(${rHandX + 8}, ${rHandY - 12}) rotate(${activeFnfPose === "up" ? -28 : -16})`}>
            {/* Cable colgando */}
            <path d="M 4 38 C 12 68, -8 86, 6 112" stroke={pal.ink} strokeWidth="5" fill="none" />
            {/* Mango del micrófono */}
            <path d="M -8 -6 L 8 -6 L 6 38 L -6 38 Z" fill="#2d2d34" stroke={pal.ink} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M -3 -2 L -2 34" stroke="#767682" strokeWidth="2.5" strokeLinecap="round" />
            {/* Rejilla esférica vintage */}
            <path d="M -18 -24 C -20 -44, 20 -44, 18 -24 C 18 -8, -18 -8, -18 -24 Z" fill="#9a9aa4" stroke={pal.ink} strokeWidth="4" />
            <path d="M -18 -24 L 18 -24" stroke={pal.ink} strokeWidth="3.2" />
            <path d="M -14 -32 L 14 -32 M -14 -16 L 14 -16" stroke={pal.ink} strokeWidth="2" opacity="0.7" />
            <path d="M -6 -38 Q 0 -32 -4 -12 M 6 -38 Q 10 -24 4 -12" stroke={pal.ink} strokeWidth="1.8" fill="none" opacity="0.65" />
            {/* Brillo metálico */}
            <path d="M -10 -34 Q -2 -38 6 -34" stroke="#f4f4f0" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          </g>
        )}

        {renderGlove(
          rHandX,
          rHandY,
          isFnf ? -24 : isLarry && larryVariant === "happy_sketch" ? -42 : isTwisted ? -18 : -10,
          isFnf || isTwisted
        )}
      </g>
    </g>
  );
};
