import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * HumanBase v11 — Stock Vectorial 2.5D (El Jugador de 1996).
 *
 * Constantes matemáticas rígidas de anclaje (CERO extremidades despegadas):
 *   ViewBox: 0 0 360 620 | Centro X: 180 | Piso: FLOOR_Y = 580
 */
export const HUMAN_VIEWBOX = "0 0 360 620";
export const HUMAN_CENTER_X = 180;
export const NECK_Y = 178;
export const SHOULDER_X = 56;
export const SHOULDER_Y = 204;
export const HIP_X = 40;
export const HIP_Y = 365;
export const FLOOR_Y = 580;

export type HumanPreset = "player_96";
export type HumanPose = "sit_playing_focused" | "sit_shocked_recoil";
export type HumanEmotion = "curious" | "unease" | "horrified";

export interface HumanBaseProps {
  preset?: HumanPreset;
  pose?: HumanPose;
  emotion?: HumanEmotion;
  facing?: "left" | "right";
  scale?: number;
  x?: number;
  y?: number;
  /** Muestra la silla de escritorio de 1996 anclada al piso para apoyo físico */
  showChair?: boolean;
  /** Muestra sombra elíptica de contacto sobre FLOOR_Y */
  showContactShadow?: boolean;
  /** Luz de contorno del monitor CRT (p. ej. azul/cian o rojo sangre) */
  rimLightColor?: string;
  frameOverride?: number;
}

const OUTLINE = "#0b0f17";

export const HumanBase: React.FC<HumanBaseProps> = ({
  preset = "player_96",
  pose = "sit_playing_focused",
  emotion = "curious",
  facing = "right",
  scale = 1,
  x = 0,
  y = 0,
  showChair = true,
  showContactShadow = true,
  rimLightColor = "#7dd3fc",
  frameOverride,
}) => {
  void preset;
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const isRecoil = pose === "sit_shocked_recoil";
  const breathSpeed = emotion === "horrified" ? 0.22 : 0.07;
  const breathAmp = emotion === "horrified" ? 2.4 : 1.7;
  const breath = Math.sin(frame * breathSpeed) * breathAmp;
  const hairWave = Math.sin(frame * 0.075) * 3.2;
  const thumbTap = isRecoil ? 0 : Math.sin(frame * 0.52) * 2.4;

  // Parpadeo natural (anulado en estado de horror)
  const blinkCycle = frame % 128;
  const isBlinking =
    emotion !== "horrified" && blinkCycle >= 122 && blinkCycle <= 126;

  // Postura rígida anclada a las constantes
  const torsoShiftX = isRecoil ? -12 : 8;
  const torsoShiftY = isRecoil ? -4 + breath : 2 + breath;
  const headShiftX = isRecoil ? -16 : 12;
  const headShiftY = isRecoil ? -8 + breath * 0.9 : 4 + breath * 0.9;

  const cx = HUMAN_CENTER_X;
  const sLX = cx - SHOULDER_X + torsoShiftX;
  const sRX = cx + SHOULDER_X + torsoShiftX;
  const sY = SHOULDER_Y + torsoShiftY;
  const hLX = cx - HIP_X;
  const hRX = cx + HIP_X;
  const hY = HIP_Y + breath * 0.25;
  const headCX = cx + headShiftX;
  const headCY = NECK_Y - 38 + headShiftY;

  // Puntos de brazos y manos sosteniendo el control retro (SNES/PC 1996)
  const ctrlX = isRecoil ? cx + 40 : cx + 66;
  const ctrlY = isRecoil ? hY - 66 + breath * 0.5 : hY - 48 + breath * 0.4;
  const elbowL = {
    x: sLX - (isRecoil ? 14 : 6),
    y: sY + (isRecoil ? 74 : 78),
  };
  const elbowR = {
    x: sRX + (isRecoil ? 12 : 24),
    y: sY + (isRecoil ? 66 : 70),
  };
  const handL = { x: ctrlX - 34, y: ctrlY + 6 };
  const handR = { x: ctrlX + 34, y: ctrlY + 6 };

  // Piernas sentadas con rodillas al frente y pies firmes sobre FLOOR_Y = 580
  const kneeLX = cx + 48;
  const kneeLY = hY + 34;
  const kneeRX = cx + 76;
  const kneeRY = hY + 30;
  const ankleLX = cx + 32;
  const ankleRX = cx + 66;
  const shoeY = FLOOR_Y - 14;

  const flipTransform =
    facing === "left"
      ? `translate(${x}, ${y}) scale(${-scale}, ${scale}) translate(-360, 0)`
      : `translate(${x}, ${y}) scale(${scale})`;

  // Paleta de jugador noventero (1996)
  const skin = "#e7c3a3";
  const skinShadow = "#c2926e";
  const skinDeep = "#9b6b4a";
  const hairBase = "#3e2417";
  const hairMid = "#5b3724";
  const hairLight = "#7d4f36";
  const hoodieMain = "#1e293b";
  const hoodieShadow = "#0f172a";
  const hoodieHighlight = "#334155";
  const teeBase = "#e5dfd3";
  const teeStripeA = "#1d4e6b";
  const teeStripeB = "#8c2738";
  const jeansMain = "#1e3a5f";
  const jeansShadow = "#12243d";
  const shoeMain = "#27272a";
  const shoeAccent = "#dc2626";
  const shoeSole = "#e2e8f0";

  return (
    <g transform={flipTransform}>
      {/* 1. Sombra elíptica de contacto sobre el suelo FLOOR_Y */}
      {showContactShadow && (
        <g>
          <ellipse
            cx={cx + 12}
            cy={FLOOR_Y + 4}
            rx={112}
            ry={16}
            fill="rgba(2, 6, 14, 0.72)"
          />
          <ellipse
            cx={cx + 18}
            cy={FLOOR_Y + 2}
            rx={78}
            ry={9}
            fill="rgba(0, 0, 0, 0.55)"
          />
        </g>
      )}

      {/* 2. Silla de escritorio retro de 1996 (apoyo físico detrás del cuerpo) */}
      {showChair && (
        <g>
          {/* Base de estrella y ruedas firmes en FLOOR_Y */}
          <path
            d={`M ${cx - 26} ${hY + 62} L ${cx - 26} ${FLOOR_Y - 18}`}
            stroke="#334155"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d={`M ${cx - 26} ${hY + 62} L ${cx - 26} ${FLOOR_Y - 18}`}
            stroke="#1e293b"
            strokeWidth="8"
          />
          <path
            d={`M ${cx - 26} ${FLOOR_Y - 22} L ${cx - 88} ${FLOOR_Y - 6} M ${cx - 26} ${FLOOR_Y - 22} L ${cx + 34} ${FLOOR_Y - 6} M ${cx - 26} ${FLOOR_Y - 22} L ${cx - 26} ${FLOOR_Y - 4}`}
            stroke={OUTLINE}
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d={`M ${cx - 26} ${FLOOR_Y - 22} L ${cx - 88} ${FLOOR_Y - 6} M ${cx - 26} ${FLOOR_Y - 22} L ${cx + 34} ${FLOOR_Y - 6} M ${cx - 26} ${FLOOR_Y - 22} L ${cx - 26} ${FLOOR_Y - 4}`}
            stroke="#475569"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Rueditas apoyadas en FLOOR_Y */}
          <circle cx={cx - 88} cy={FLOOR_Y - 2} r="7" fill="#0f172a" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx={cx - 26} cy={FLOOR_Y - 1} r="7" fill="#0f172a" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx={cx + 34} cy={FLOOR_Y - 2} r="7" fill="#0f172a" stroke={OUTLINE} strokeWidth="2.5" />

          {/* Respaldo ergonómico 90s */}
          <path
            d={`M ${cx - 64} ${hY + 26} C ${cx - 88} ${hY + 8}, ${cx - 94} ${sY + 20}, ${cx - 78} ${sY - 16}`}
            stroke={OUTLINE}
            strokeWidth="16"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${cx - 64} ${hY + 26} C ${cx - 88} ${hY + 8}, ${cx - 94} ${sY + 20}, ${cx - 78} ${sY - 16}`}
            stroke="#334155"
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${cx - 96} ${sY - 24} C ${cx - 96} ${sY - 44}, ${cx - 54} ${sY - 44}, ${cx - 48} ${sY - 18} L ${cx - 40} ${hY - 8} C ${cx - 40} ${hY + 14}, ${cx - 82} ${hY + 14}, ${cx - 86} ${hY - 8} Z`}
            fill="#1f2937"
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <path
            d={`M ${cx - 88} ${sY - 18} L ${cx - 56} ${sY - 12} L ${cx - 48} ${hY - 12} L ${cx - 78} ${hY - 12} Z`}
            fill="#374151"
            opacity="0.5"
          />
          {/* Cojín del asiento bajo las caderas */}
          <path
            d={`M ${cx - 80} ${hY + 24} Q ${cx - 10} ${hY + 18} ${cx + 58} ${hY + 28} Q ${cx + 66} ${hY + 48} ${cx + 42} ${hY + 58} L ${cx - 66} ${hY + 58} Q ${cx - 86} ${hY + 48} ${cx - 80} ${hY + 24} Z`}
            fill="#1f2937"
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <path
            d={`M ${cx - 72} ${hY + 44} L ${cx + 46} ${hY + 46} L ${cx + 40} ${hY + 55} L ${cx - 64} ${hY + 55} Z`}
            fill="#0f172a"
          />
        </g>
      )}

      {/* 3. Brazo izquierdo (trasero, anclado a SHOULDER_X / SHOULDER_Y) */}
      <g>
        <path
          d={`M ${sLX + 10} ${sY + 14} Q ${elbowL.x} ${elbowL.y} ${handL.x} ${handL.y}`}
          stroke={OUTLINE}
          strokeWidth="31"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${sLX + 10} ${sY + 14} Q ${elbowL.x} ${elbowL.y} ${handL.x} ${handL.y}`}
          stroke={hoodieShadow}
          strokeWidth="23"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${sLX + 10} ${sY + 10} Q ${elbowL.x + 3} ${elbowL.y - 4} ${handL.x} ${handL.y - 4}`}
          stroke={hoodieMain}
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* 4. Pierna izquierda (trasera, anclada a HIP_Y -> FLOOR_Y) */}
      <g>
        <path
          d={`M ${hLX + 14} ${hY + 8} Q ${kneeLX + 8} ${kneeLY - 4} ${kneeLX} ${kneeLY + 14} L ${ankleLX} ${shoeY}`}
          stroke={OUTLINE}
          strokeWidth="38"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d={`M ${hLX + 14} ${hY + 8} Q ${kneeLX + 8} ${kneeLY - 4} ${kneeLX} ${kneeLY + 14} L ${ankleLX} ${shoeY}`}
          stroke={jeansShadow}
          strokeWidth="30"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Zapatilla izquierda apoyada en FLOOR_Y */}
        <path
          d={`M ${ankleLX - 14} ${shoeY - 6} L ${ankleLX + 16} ${shoeY - 6} L ${ankleLX + 44} ${shoeY + 4} Q ${ankleLX + 52} ${shoeY + 14} ${ankleLX + 40} ${FLOOR_Y} L ${ankleLX - 18} ${FLOOR_Y} Z`}
          fill="#18181b"
          stroke={OUTLINE}
          strokeWidth="3.5"
        />
        <path
          d={`M ${ankleLX - 18} ${FLOOR_Y - 5} L ${ankleLX + 44} ${FLOOR_Y - 5} L ${ankleLX + 40} ${FLOOR_Y} L ${ankleLX - 18} ${FLOOR_Y} Z`}
          fill="#cbd5e1"
        />
      </g>

      {/* 5. Pierna derecha (delantera, anclada a HIP_Y -> FLOOR_Y) */}
      <g>
        <path
          d={`M ${hLX + 34} ${hY + 10} Q ${kneeRX + 10} ${kneeRY - 8} ${kneeRX} ${kneeRY + 16} L ${ankleRX} ${shoeY}`}
          stroke={OUTLINE}
          strokeWidth="41"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d={`M ${hLX + 34} ${hY + 10} Q ${kneeRX + 10} ${kneeRY - 8} ${kneeRX} ${kneeRY + 16} L ${ankleRX} ${shoeY}`}
          stroke={jeansMain}
          strokeWidth="33"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Pliegue 2.5D e iluminado CRT en la rodilla */}
        <path
          d={`M ${kneeRX - 10} ${kneeRY - 6} Q ${kneeRX + 12} ${kneeRY + 2} ${kneeRX + 6} ${kneeRY + 22}`}
          stroke={rimLightColor}
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.45"
          fill="none"
        />
        <path
          d={`M ${hLX + 38} ${hY + 24} L ${kneeRX - 8} ${kneeRY + 22}`}
          stroke={jeansShadow}
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.65"
        />
        {/* Zapatilla derecha retro 90s apoyada en FLOOR_Y */}
        <path
          d={`M ${ankleRX - 16} ${shoeY - 8} L ${ankleRX + 16} ${shoeY - 8} L ${ankleRX + 48} ${shoeY + 4} Q ${ankleRX + 58} ${shoeY + 14} ${ankleRX + 46} ${FLOOR_Y} L ${ankleRX - 20} ${FLOOR_Y} Z`}
          fill={shoeMain}
          stroke={OUTLINE}
          strokeWidth="3.5"
        />
        <path
          d={`M ${ankleRX + 2} ${shoeY - 2} L ${ankleRX + 24} ${shoeY + 3} L ${ankleRX + 20} ${shoeY + 8} L ${ankleRX - 2} ${shoeY + 3} Z`}
          fill={shoeAccent}
        />
        <path
          d={`M ${ankleRX - 20} ${FLOOR_Y - 6} L ${ankleRX + 50} ${FLOOR_Y - 6} L ${ankleRX + 46} ${FLOOR_Y} L ${ankleRX - 20} ${FLOOR_Y} Z`}
          fill={shoeSole}
          stroke={OUTLINE}
          strokeWidth="2"
        />
      </g>

      {/* 6. Torso (sudadera abierta 90s sobre camiseta de rayas, anclado a SHOULDER_Y y HIP_Y) */}
      <g>
        {/* Capucha caída tras el cuello */}
        <path
          d={`M ${sLX + 12} ${sY - 12} Q ${cx + torsoShiftX - 18} ${sY - 30} ${sRX - 16} ${sY - 8} Q ${cx + torsoShiftX - 28} ${sY + 16} ${sLX + 4} ${sY + 18} Z`}
          fill={hoodieShadow}
          stroke={OUTLINE}
          strokeWidth="3.5"
        />
        {/* Silueta completa del torso */}
        <path
          d={`M ${sLX + 2} ${sY} C ${sLX - 6} ${sY - 14}, ${cx + torsoShiftX - 20} ${NECK_Y + 6}, ${cx + torsoShiftX} ${NECK_Y + 6} C ${cx + torsoShiftX + 20} ${NECK_Y + 6}, ${sRX + 6} ${sY - 14}, ${sRX - 2} ${sY} L ${hRX + 4} ${hY + 14} Q ${cx} ${hY + 28} ${hLX - 6} ${hY + 14} Z`}
          fill={hoodieMain}
          stroke={OUTLINE}
          strokeWidth="4"
        />
        {/* Camiseta interior retro de rayas (visible por la abertura de la sudadera) */}
        <path
          d={`M ${cx + torsoShiftX - 12} ${NECK_Y + 10} L ${cx + torsoShiftX + 34} ${NECK_Y + 12} L ${cx + torsoShiftX + 28} ${hY + 12} L ${cx + torsoShiftX - 14} ${hY + 12} Z`}
          fill={teeBase}
          stroke={OUTLINE}
          strokeWidth="2.5"
        />
        {/* Rayas horizontales 1996 en la camiseta */}
        <path
          d={`M ${cx + torsoShiftX - 12} ${sY + 26} L ${cx + torsoShiftX + 32} ${sY + 26}`}
          stroke={teeStripeA}
          strokeWidth="10"
        />
        <path
          d={`M ${cx + torsoShiftX - 12} ${sY + 48} L ${cx + torsoShiftX + 31} ${sY + 48}`}
          stroke={teeStripeB}
          strokeWidth="8"
        />
        <path
          d={`M ${cx + torsoShiftX - 13} ${sY + 72} L ${cx + torsoShiftX + 30} ${sY + 72}`}
          stroke={teeStripeA}
          strokeWidth="10"
        />
        <path
          d={`M ${cx + torsoShiftX - 13} ${sY + 96} L ${cx + torsoShiftX + 29} ${sY + 96}`}
          stroke={teeStripeB}
          strokeWidth="8"
        />
        <path
          d={`M ${cx + torsoShiftX - 14} ${sY + 120} L ${cx + torsoShiftX + 28} ${sY + 120}`}
          stroke={teeStripeA}
          strokeWidth="10"
        />
        {/* Solapas y cremallera de la sudadera abierta */}
        <path
          d={`M ${cx + torsoShiftX - 16} ${NECK_Y + 12} L ${cx + torsoShiftX - 18} ${hY + 14} L ${hLX - 4} ${hY + 12} L ${sLX + 2} ${sY} Z`}
          fill={hoodieMain}
          stroke={OUTLINE}
          strokeWidth="3.5"
        />
        <path
          d={`M ${sLX + 4} ${sY + 18} L ${hLX - 2} ${hY + 10} L ${hLX + 16} ${hY + 12} L ${sLX + 22} ${sY + 26} Z`}
          fill={hoodieShadow}
          opacity="0.7"
        />
        <path
          d={`M ${cx + torsoShiftX + 28} ${NECK_Y + 14} L ${sRX - 2} ${sY} L ${hRX + 4} ${hY + 12} L ${cx + torsoShiftX + 24} ${hY + 14} Z`}
          fill={hoodieHighlight}
          stroke={OUTLINE}
          strokeWidth="3.5"
        />
        {/* Cordones de la sudadera */}
        <path
          d={`M ${cx + torsoShiftX - 8} ${NECK_Y + 18} Q ${cx + torsoShiftX - 10} ${sY + 42} ${cx + torsoShiftX - 6} ${sY + 62}`}
          stroke="#cbd5e1"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${cx + torsoShiftX + 24} ${NECK_Y + 18} Q ${cx + torsoShiftX + 28} ${sY + 42} ${cx + torsoShiftX + 24} ${sY + 60}`}
          stroke="#cbd5e1"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        {/* Reflejo CRT en el pecho/hombro delantero */}
        <path
          d={`M ${sRX - 6} ${sY + 4} L ${hRX + 2} ${hY + 4}`}
          stroke={rimLightColor}
          strokeWidth="4.5"
          strokeLinecap="round"
          opacity="0.52"
        />
      </g>

      {/* 7. Cuello anclado en NECK_Y */}
      <g>
        <path
          d={`M ${headCX - 14} ${headCY + 34} L ${headCX + 14} ${headCY + 34} L ${cx + torsoShiftX + 16} ${NECK_Y + 20} Q ${cx + torsoShiftX} ${NECK_Y + 28} ${cx + torsoShiftX - 16} ${NECK_Y + 18} Z`}
          fill={skin}
          stroke={OUTLINE}
          strokeWidth="3.5"
        />
        <path
          d={`M ${headCX - 12} ${headCY + 36} Q ${headCX} ${headCY + 52} ${headCX + 14} ${headCY + 38} L ${headCX + 14} ${headCY + 48} Q ${headCX} ${headCY + 60} ${headCX - 12} ${headCY + 46} Z`}
          fill={skinShadow}
        />
      </g>

      {/* 8. Cabeza, rostro y cabello despeinado en 3 capas */}
      <g>
        {/* Capa 1 de cabello (trasera) */}
        <path
          d={`M ${headCX - 46} ${headCY - 12} C ${headCX - 54} ${headCY - 52}, ${headCX + 38} ${headCY - 62}, ${headCX + 46} ${headCY - 18} C ${headCX + 50} ${headCY + 8}, ${headCX - 34} ${headCY + 36}, ${headCX - 44} ${headCY + 14} Z`}
          fill={hairBase}
          stroke={OUTLINE}
          strokeWidth="4"
        />
        {/* Oreja */}
        <path
          d={`M ${headCX - 34} ${headCY - 2} C ${headCX - 46} ${headCY - 4}, ${headCX - 46} ${headCY + 22}, ${headCX - 32} ${headCY + 20} Z`}
          fill={skinShadow}
          stroke={OUTLINE}
          strokeWidth="3.2"
        />
        <path
          d={`M ${headCX - 39} ${headCY + 4} Q ${headCX - 35} ${headCY + 10} ${headCX - 38} ${headCY + 14}`}
          stroke={skinDeep}
          strokeWidth="2.2"
          fill="none"
        />

        {/* Rostro 3/4 mirando al monitor CRT */}
        <path
          d={`M ${headCX - 34} ${headCY - 14} C ${headCX - 34} ${headCY - 48}, ${headCX + 38} ${headCY - 48}, ${headCX + 40} ${headCY - 12} L ${headCX + 42} ${headCY + 6} L ${headCX + 46} ${headCY + 14} L ${headCX + 39} ${headCY + 19} L ${headCX + 36} ${headCY + 34} Q ${headCX + 26} ${headCY + 48} ${headCX + 2} ${headCY + 48} Q ${headCX - 28} ${headCY + 44} ${headCX - 34} ${headCY + 16} Z`}
          fill={skin}
          stroke={OUTLINE}
          strokeWidth="3.8"
        />
        {/* Sombra lateral izquierda del rostro (la luz viene del monitor a la derecha) */}
        <path
          d={`M ${headCX - 32} ${headCY - 10} Q ${headCX - 14} ${headCY + 10} ${headCX - 8} ${headCY + 45} Q ${headCX - 28} ${headCY + 40} ${headCX - 32} ${headCY + 14} Z`}
          fill={skinShadow}
          opacity="0.72"
        />
        {/* Brillo CRT sobre la frente, nariz y pómulo */}
        <path
          d={`M ${headCX + 32} ${headCY - 20} L ${headCX + 39} ${headCY + 6} L ${headCX + 43} ${headCY + 13} L ${headCX + 36} ${headCY + 24}`}
          stroke={rimLightColor}
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.65"
          fill="none"
        />

        {/* Expresión Facial */}
        {(() => {
          const eyeLY = headCY + 2;
          const eyeRY = headCY + 1;
          const eyeLX = headCX + 6;
          const eyeRX = headCX + 28;

          if (emotion === "horrified") {
            return (
              <g>
                {/* Ojeras profundas de horror */}
                <path
                  d={`M ${eyeLX - 10} ${eyeLY + 11} Q ${eyeLX} ${eyeLY + 17} ${eyeLX + 10} ${eyeLY + 11}`}
                  stroke="#312e81"
                  strokeWidth="3"
                  opacity="0.55"
                  fill="none"
                />
                <path
                  d={`M ${eyeRX - 9} ${eyeRY + 11} Q ${eyeRX} ${eyeRY + 17} ${eyeRX + 8} ${eyeRY + 11}`}
                  stroke="#312e81"
                  strokeWidth="3"
                  opacity="0.55"
                  fill="none"
                />
                {/* Ojos muy abiertos con pupilas minúsculas temblorosas */}
                <ellipse cx={eyeLX} cy={eyeLY} rx="9" ry="11" fill="#f8fafc" stroke={OUTLINE} strokeWidth="2.8" />
                <ellipse cx={eyeRX} cy={eyeRY} rx="8" ry="10.5" fill="#f8fafc" stroke={OUTLINE} strokeWidth="2.8" />
                <circle cx={eyeLX + 2} cy={eyeLY + 1} r="2.6" fill="#090c12" />
                <circle cx={eyeRX + 2} cy={eyeRY + 1} r="2.4" fill="#090c12" />
                <circle cx={eyeLX + 3} cy={eyeLY - 1} r="1.1" fill="#ffffff" />
                <circle cx={eyeRX + 3} cy={eyeRY - 1} r="1.1" fill="#ffffff" />
                {/* Cejas levantadas en pánico */}
                <path
                  d={`M ${eyeLX - 11} ${eyeLY - 14} Q ${eyeLX} ${eyeLY - 22} ${eyeLX + 9} ${eyeLY - 17}`}
                  stroke={hairBase}
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d={`M ${eyeRX - 7} ${eyeRY - 17} Q ${eyeRX + 2} ${eyeRY - 22} ${eyeRX + 10} ${eyeRY - 13}`}
                  stroke={hairBase}
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Boca abierta en terror congelado */}
                <path
                  d={`M ${headCX + 8} ${headCY + 28} Q ${headCX + 20} ${headCY + 23} ${headCX + 30} ${headCY + 29} Q ${headCX + 28} ${headCY + 41} ${headCX + 18} ${headCY + 41} Q ${headCX + 9} ${headCY + 40} ${headCX + 8} ${headCY + 28} Z`}
                  fill="#2a0a0d"
                  stroke={OUTLINE}
                  strokeWidth="2.8"
                />
                <path
                  d={`M ${headCX + 12} ${headCY + 29} L ${headCX + 27} ${headCY + 30}`}
                  stroke="#f1f5f9"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Gota de sudor frío */}
                <path
                  d={`M ${headCX - 10} ${headCY - 4} Q ${headCX - 16} ${headCY + 8} ${headCX - 10} ${headCY + 12} Q ${headCX - 4} ${headCY + 8} ${headCX - 10} ${headCY - 4} Z`}
                  fill="#bae6fd"
                  stroke="#0284c7"
                  strokeWidth="1.5"
                />
              </g>
            );
          }

          if (emotion === "unease") {
            return (
              <g>
                {isBlinking ? (
                  <>
                    <path d={`M ${eyeLX - 8} ${eyeLY + 1} Q ${eyeLX} ${eyeLY + 4} ${eyeLX + 8} ${eyeLY + 1}`} stroke={OUTLINE} strokeWidth="3" fill="none" />
                    <path d={`M ${eyeRX - 7} ${eyeRY + 1} Q ${eyeRX} ${eyeRY + 4} ${eyeRX + 7} ${eyeRY + 1}`} stroke={OUTLINE} strokeWidth="3" fill="none" />
                  </>
                ) : (
                  <>
                    <ellipse cx={eyeLX} cy={eyeLY} rx="8" ry="6.5" fill="#f8fafc" stroke={OUTLINE} strokeWidth="2.6" />
                    <ellipse cx={eyeRX} cy={eyeRY} rx="7" ry="6.2" fill="#f8fafc" stroke={OUTLINE} strokeWidth="2.6" />
                    <circle cx={eyeLX + 2.5} cy={eyeLY} r="3.4" fill="#1e1b18" />
                    <circle cx={eyeRX + 2.5} cy={eyeRY} r="3.2" fill="#1e1b18" />
                    <circle cx={eyeLX + 3.5} cy={eyeLY - 1.5} r="1.2" fill="#ffffff" />
                    <circle cx={eyeRX + 3.5} cy={eyeRY - 1.5} r="1.2" fill="#ffffff" />
                  </>
                )}
                {/* Cejas fruncidas con tensión */}
                <path
                  d={`M ${eyeLX - 10} ${eyeLY - 11} L ${eyeLX + 9} ${eyeLY - 8}`}
                  stroke={hairBase}
                  strokeWidth="3.8"
                  strokeLinecap="round"
                />
                <path
                  d={`M ${eyeRX - 8} ${eyeRY - 8} L ${eyeRX + 9} ${eyeRY - 11}`}
                  stroke={hairBase}
                  strokeWidth="3.8"
                  strokeLinecap="round"
                />
                {/* Boca tensa */}
                <path
                  d={`M ${headCX + 10} ${headCY + 32} Q ${headCX + 20} ${headCY + 29} ${headCX + 30} ${headCY + 33}`}
                  stroke={OUTLINE}
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            );
          }

          // curious (por defecto)
          return (
            <g>
              {isBlinking ? (
                <>
                  <path d={`M ${eyeLX - 8} ${eyeLY + 1} Q ${eyeLX} ${eyeLY + 4} ${eyeLX + 8} ${eyeLY + 1}`} stroke={OUTLINE} strokeWidth="3" fill="none" />
                  <path d={`M ${eyeRX - 7} ${eyeRY + 1} Q ${eyeRX} ${eyeRY + 4} ${eyeRX + 7} ${eyeRY + 1}`} stroke={OUTLINE} strokeWidth="3" fill="none" />
                </>
              ) : (
                <>
                  <ellipse cx={eyeLX} cy={eyeLY} rx="8" ry="7.5" fill="#f8fafc" stroke={OUTLINE} strokeWidth="2.6" />
                  <ellipse cx={eyeRX} cy={eyeRY} rx="7" ry="7" fill="#f8fafc" stroke={OUTLINE} strokeWidth="2.6" />
                  <circle cx={eyeLX + 2.5} cy={eyeLY} r="4" fill="#231710" />
                  <circle cx={eyeRX + 2.5} cy={eyeRY} r="3.8" fill="#231710" />
                  <circle cx={eyeLX + 3.8} cy={eyeLY - 2} r="1.5" fill="#ffffff" />
                  <circle cx={eyeRX + 3.8} cy={eyeRY - 2} r="1.5" fill="#ffffff" />
                </>
              )}
              <path
                d={`M ${eyeLX - 9} ${eyeLY - 12} Q ${eyeLX} ${eyeLY - 16} ${eyeLX + 8} ${eyeLY - 11}`}
                stroke={hairBase}
                strokeWidth="3.6"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M ${eyeRX - 7} ${eyeRY - 11} Q ${eyeRX + 1} ${eyeRY - 15} ${eyeRX + 9} ${eyeRY - 11}`}
                stroke={hairBase}
                strokeWidth="3.6"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M ${headCX + 10} ${headCY + 30} Q ${headCX + 21} ${headCY + 35} ${headCX + 30} ${headCY + 29}`}
                stroke={OUTLINE}
                strokeWidth="2.8"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          );
        })()}

        {/* Capa 2 de cabello (flequillo despeinado 1996 en mechones) */}
        <path
          d={`M ${headCX - 42} ${headCY - 8} C ${headCX - 48} ${headCY - 52}, ${headCX + 14} ${headCY - 64}, ${headCX + 44} ${headCY - 28} C ${headCX + 54} ${headCY - 14}, ${headCX + 46} ${headCY - 6}, ${headCX + 34} ${headCY - 12} C ${headCX + 24} ${headCY - 16}, ${headCX + 14} ${headCY - 6}, ${headCX + 4} ${headCY - 14} C ${headCX - 8} ${headCY - 22}, ${headCX - 18} ${headCY - 6}, ${headCX - 28} ${headCY + 2} C ${headCX - 36} ${headCY + 6}, ${headCX - 40} ${headCY - 2}, ${headCX - 42} ${headCY - 8} Z`}
          fill={hairMid}
          stroke={OUTLINE}
          strokeWidth="3.6"
        />
        {/* Capa 3 de cabello (mechones superiores + reflejos dinámicos) */}
        <path
          d={`M ${headCX - 28} ${headCY - 38} Q ${headCX - 6} ${headCY - 56 + hairWave * 0.4} ${headCX + 22} ${headCY - 44} Q ${headCX + 38} ${headCY - 38} ${headCX + 46 + hairWave * 0.6} ${headCY - 24} Q ${headCX + 30} ${headCY - 26} ${headCX + 14} ${headCY - 32} Q ${headCX - 6} ${headCY - 36} ${headCX - 28} ${headCY - 38} Z`}
          fill={hairLight}
          opacity="0.85"
        />
        <path
          d={`M ${headCX - 38} ${headCY - 28} Q ${headCX - 48 - hairWave * 0.5} ${headCY - 40} ${headCX - 28} ${headCY - 48} Q ${headCX - 16} ${headCY - 56} ${headCX - 4} ${headCY - 50}`}
          stroke={hairLight}
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* 9. Control clásico SNES/PC 1996 + Brazo derecho delantero */}
      <g>
        {/* Mano izquierda sobre el control */}
        <circle cx={handL.x} cy={handL.y + thumbTap * 0.4} r="12" fill={skinShadow} stroke={OUTLINE} strokeWidth="3" />

        {/* Control estilo SNES / Gravis PC Gamepad 1996 */}
        <g transform={`translate(${ctrlX - 42}, ${ctrlY - 14}) rotate(${isRecoil ? -12 : 4})`}>
          {/* Cable hacia el PC */}
          <path
            d="M 42 0 C 44 -28, 92 -30, 128 -16"
            stroke="#111827"
            strokeWidth="3.8"
            fill="none"
          />
          {/* Carcasa gris redondeada de dos lóbulos */}
          <path
            d="M 18 0 L 66 0 C 78 0, 86 8, 86 18 C 86 30, 76 38, 64 38 C 56 38, 52 32, 42 32 C 32 32, 28 38, 20 38 C 8 38, -2 30, -2 18 C -2 8, 6 0, 18 0 Z"
            fill="#cbd5e1"
            stroke={OUTLINE}
            strokeWidth="3.2"
          />
          {/* Círculos internos izquierdo y derecho */}
          <circle cx="19" cy="19" r="13" fill="#94a3b8" />
          <circle cx="65" cy="19" r="13" fill="#64748b" />
          {/* Cruceta D-pad */}
          <path
            d="M 16 11 h 6 v 5 h 5 v 6 h -5 v 5 h -6 v -5 h -5 v -6 h 5 z"
            fill="#1e293b"
            stroke="#0f172a"
            strokeWidth="1.2"
          />
          {/* Select / Start inclinados */}
          <rect x="33" y="19" width="7" height="3" rx="1.5" transform="rotate(-25 36 20)" fill="#334155" />
          <rect x="43" y="19" width="7" height="3" rx="1.5" transform="rotate(-25 46 20)" fill="#334155" />
          {/* 4 Botones morado/lavanda SNES */}
          <circle cx="65" cy="12" r="3.4" fill="#c4b5fd" stroke="#312e81" strokeWidth="1" />
          <circle cx="58" cy="19" r="3.4" fill="#c4b5fd" stroke="#312e81" strokeWidth="1" />
          <circle cx="72" cy="19" r="3.4" fill="#7c3aed" stroke="#312e81" strokeWidth="1" />
          <circle cx="65" cy="26" r="3.4" fill="#7c3aed" stroke="#312e81" strokeWidth="1" />
        </g>

        {/* Brazo derecho (delantero, anclado a SHOULDER_X / SHOULDER_Y) */}
        <path
          d={`M ${sRX - 8} ${sY + 12} Q ${elbowR.x} ${elbowR.y} ${handR.x} ${handR.y}`}
          stroke={OUTLINE}
          strokeWidth="32"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${sRX - 8} ${sY + 12} Q ${elbowR.x} ${elbowR.y} ${handR.x} ${handR.y}`}
          stroke={hoodieMain}
          strokeWidth="24"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${sRX - 6} ${sY + 8} Q ${elbowR.x + 6} ${elbowR.y - 6} ${handR.x + 2} ${handR.y - 4}`}
          stroke={hoodieHighlight}
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
        />
        {/* Puño de la manga y mano derecha */}
        <circle cx={handR.x} cy={handR.y - thumbTap * 0.5} r="13" fill={skin} stroke={OUTLINE} strokeWidth="3.2" />
        <path
          d={`M ${handR.x - 4} ${handR.y - 4} Q ${handR.x + 2} ${handR.y - 8} ${handR.x + 7} ${handR.y - 2}`}
          stroke={rimLightColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.6"
          fill="none"
        />
      </g>
    </g>
  );
};
