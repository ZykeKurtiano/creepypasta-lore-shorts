import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * PhotoNegativeMickeyRig — Entidad VIP 2.5D Studio Grade (100% Vectorial)
 *
 * ViewBox nativo: 0 0 540 760 | Centro X: 270 | Piso: y = 710
 * Tres modos distintos de terror psicológico (CERO gore realista):
 *   1. "photo_negative"  : Clásico 2012 — colores fotográficamente invertidos
 *                          (rostro cian #6ec6ff, cuerpo/orejas blanco grisáceo sucio,
 *                          pantalón azul cobalto con botones negros, guantes/zapatos oscuros
 *                          invertidos, ojos huecos con puntos luminosos y Backlight Halo cian).
 *   2. "head_off_yellow" : Misma botarga invertida levantando su propia cabeza de máscara
 *                          con ambas manos mientras brota líquido amarillo espeso surrealista (#e6d635).
 *   3. "retake_pale_suit": Asesino del Retake 2007–2012 — delgado, desgarbado, colores lavados
 *                          muy pálidos/envejecidos, caminata calmada rígida y su rasgo más
 *                          inquietante: una boca completamente negra y vacía (#050507).
 */
export type MickeyEntityMode =
  | "photo_negative"
  | "head_off_yellow"
  | "retake_pale_suit";

export interface PhotoNegativeMickeyRigProps {
  mode: MickeyEntityMode;
  x?: number;
  y?: number;
  scale?: number;
  facing?: "left" | "right";
  /** 0 = encorvado/sentado en penumbra, 1 = completamente erguido (modo photo_negative) */
  riseProgress?: number;
  /** 0 = cabeza puesta, 1 = máscara separada revelando líquido amarillo espeso (modo head_off_yellow) */
  headLiftProgress?: number;
  /** Ciclo de paso calmado e inquietante (modo retake_pale_suit) */
  walkCycle?: number;
  /** Intensidad del halo de contraluz (0..1.5) */
  backlightIntensity?: number;
  /** Ocultar sombra de contacto si está dentro de una foto o monitor */
  showContactShadow?: boolean;
  frameOverride?: number;
}

const OUTLINE = "#06080d";

export const PhotoNegativeMickeyRig: React.FC<PhotoNegativeMickeyRigProps> = ({
  mode,
  x = 0,
  y = 0,
  scale = 1,
  facing = "right",
  riseProgress = 1,
  headLiftProgress = 0.85,
  walkCycle = 0,
  backlightIntensity = 1,
  showContactShadow = true,
  frameOverride,
}) => {
  const ctxFrame = useCurrentFrame();
  const frame = frameOverride ?? ctxFrame;
  const uid = `${mode}-${Math.round(x)}-${Math.round(y)}`;
  const flipX = facing === "left" ? -1 : 1;

  // ---------------------------------------------------------------------------
  // MODO 3: RETAKE PALE SUIT (Asesino delgado, pálido y boca completamente negra)
  // ---------------------------------------------------------------------------
  if (mode === "retake_pale_suit") {
    const stride = Math.sin(walkCycle * 0.16) * 14;
    const swayX = Math.sin(walkCycle * 0.08) * 5;
    const headTilt = 7 + Math.sin(frame * 0.05) * 2.5;
    const breath = Math.sin(frame * 0.06) * 2.5;
    const cx = 270;

    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        <g transform={`translate(${cx}, 0) scale(${flipX}, 1) translate(${-cx}, 0)`}>
          <defs>
            <radialGradient id={`paleHalo-${uid}`} cx="50%" cy="42%" r="50%">
              <stop offset="0%" stopColor="#cbd5e1" stopOpacity={0.28 * backlightIntensity} />
              <stop offset="55%" stopColor="#64748b" stopOpacity={0.11 * backlightIntensity} />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`paleFur-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d4d4ce" />
              <stop offset="55%" stopColor="#a9aaa2" />
              <stop offset="100%" stopColor="#6f726b" />
            </linearGradient>
            <linearGradient id={`paleMask-${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#e8e2d5" />
              <stop offset="65%" stopColor="#cbc3b2" />
              <stop offset="100%" stopColor="#948c7c" />
            </linearGradient>
            <linearGradient id={`paleShorts-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#855a5e" />
              <stop offset="60%" stopColor="#644145" />
              <stop offset="100%" stopColor="#3e272a" />
            </linearGradient>
            <linearGradient id={`paleGlove-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d6cfb8" />
              <stop offset="100%" stopColor="#9e957d" />
            </linearGradient>
            <linearGradient id={`paleShoe-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#b0a07d" />
              <stop offset="100%" stopColor="#6e6249" />
            </linearGradient>
          </defs>

          {/* Backlight Halo frío cadavérico para separar del fondo oscuro */}
          {backlightIntensity > 0 && (
            <ellipse cx={cx} cy="340" rx="185" ry="285" fill={`url(#paleHalo-${uid})`} />
          )}

          {/* Sombra de contacto firme en y = 710 */}
          {showContactShadow && (
            <ellipse cx={cx} cy="712" rx="92" ry="16" fill="#030508" opacity="0.68" />
          )}

          {/* Piernas inusualmente delgadas, tela colgante con arrugas */}
          <g>
            {/* Pierna trasera izquierda */}
            <path
              d={`M ${cx - 24} 468 L ${cx - 32 - stride * 0.5} 580 L ${cx - 38 - stride} 684`}
              stroke={OUTLINE}
              strokeWidth="30"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d={`M ${cx - 24} 468 L ${cx - 32 - stride * 0.5} 580 L ${cx - 38 - stride} 684`}
              stroke="#7e8179"
              strokeWidth="22"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Arrugas en rodilla trasera */}
            <path d={`M ${cx - 42 - stride * 0.5} 574 Q ${cx - 30 - stride * 0.5} 584 ${cx - 20 - stride * 0.5} 576`} stroke="#454842" strokeWidth="2.5" fill="none" />

            {/* Pierna delantera derecha */}
            <path
              d={`M ${cx + 22} 468 L ${cx + 28 + stride * 0.5} 582 L ${cx + 34 + stride} 686`}
              stroke={OUTLINE}
              strokeWidth="30"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d={`M ${cx + 22} 468 L ${cx + 28 + stride * 0.5} 582 L ${cx + 34 + stride} 686`}
              stroke={`url(#paleFur-${uid})`}
              strokeWidth="22"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Arrugas sueltas en pierna delantera */}
            <path d={`M ${cx + 16 + stride * 0.5} 578 Q ${cx + 28 + stride * 0.5} 588 ${cx + 40 + stride * 0.5} 580`} stroke="#545750" strokeWidth="2.4" fill="none" />
            <path d={`M ${cx + 18 + stride * 0.7} 632 Q ${cx + 30 + stride * 0.7} 640 ${cx + 42 + stride * 0.7} 634`} stroke="#545750" strokeWidth="2.2" fill="none" />

            {/* Zapatos grandes desgastados pálidos-ocre */}
            <path
              d={`M ${cx - 66 - stride} 680 Q ${cx - 40 - stride} 664 ${cx - 12 - stride} 682 L ${cx - 4 - stride} 704 Q ${cx - 36 - stride} 714 ${cx - 72 - stride} 704 Z`}
              fill="#7c6f53"
              stroke={OUTLINE}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d={`M ${cx + 8 + stride} 682 Q ${cx + 38 + stride} 662 ${cx + 76 + stride} 682 Q ${cx + 86 + stride} 706 ${cx + 68 + stride} 710 L ${cx + 8 + stride} 708 Z`}
              fill={`url(#paleShoe-${uid})`}
              stroke={OUTLINE}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path d={`M ${cx + 18 + stride} 696 Q ${cx + 46 + stride} 700 ${cx + 72 + stride} 695`} stroke="#453d2c" strokeWidth="2.5" fill="none" />
          </g>

          {/* Torso delgado, huesudo y tela holgada deslavada */}
          <g transform={`translate(${swayX}, ${breath})`}>
            {/* Brazo trasero largo y rígido */}
            <path
              d={`M ${cx - 46} 290 Q ${cx - 76} 388 ${cx - 72 + stride * 0.6} 494`}
              stroke={OUTLINE}
              strokeWidth="27"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M ${cx - 46} 290 Q ${cx - 76} 388 ${cx - 72 + stride * 0.6} 494`}
              stroke="#898c84"
              strokeWidth="19"
              strokeLinecap="round"
              fill="none"
            />
            {/* Guante sucio izquierdo colgando */}
            <g transform={`translate(${cx - 72 + stride * 0.6}, 508) rotate(8)`}>
              <path d="M -14 -16 C -22 4, -18 28, -4 34 C 8 36, 18 22, 16 -14 Z" fill="#a8a088" stroke={OUTLINE} strokeWidth="3.5" />
              <line x1="-6" y1="-2" x2="-4" y2="18" stroke="#474338" strokeWidth="2.2" />
              <line x1="3" y1="-2" x2="4" y2="18" stroke="#474338" strokeWidth="2.2" />
            </g>

            {/* Tronco estrecho y desgarbado */}
            <path
              d={`M ${cx - 48} 274 Q ${cx} 258 ${cx + 48} 274 L ${cx + 42} 418 L ${cx - 42} 418 Z`}
              fill={`url(#paleFur-${uid})`}
              stroke={OUTLINE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Pliegues de tela flácida + manchas de humedad del sótano */}
            <path d={`M ${cx - 34} 302 Q ${cx - 10} 326 ${cx - 26} 382`} stroke="#5a5e56" strokeWidth="2.8" fill="none" opacity="0.65" />
            <path d={`M ${cx + 28} 298 Q ${cx + 12} 336 ${cx + 26} 386`} stroke="#5a5e56" strokeWidth="2.8" fill="none" opacity="0.65" />
            <ellipse cx={cx - 16} cy="348" rx="14" ry="22" fill="#4f544a" opacity="0.28" />
            <ellipse cx={cx + 18} cy="322" rx="10" ry="14" fill="#4f544a" opacity="0.22" />
            {/* Costura frontal desgastada */}
            <line x1={cx} y1="274" x2={cx} y2="412" stroke="#4a4d47" strokeWidth="2" strokeDasharray="6 6" opacity="0.55" />

            {/* Pantalones cortos desteñidos (rosa-borgoña muy pálido) */}
            <path
              d={`M ${cx - 46} 404 Q ${cx} 394 ${cx + 46} 404 L ${cx + 54} 484 L ${cx + 6} 488 L ${cx} 466 L ${cx - 6} 488 L ${cx - 54} 484 Z`}
              fill={`url(#paleShorts-${uid})`}
              stroke={OUTLINE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Botones ovalados sucios y desalineados */}
            <ellipse cx={cx - 18} cy="442" rx="8.5" ry="14" fill="#d8d1be" stroke={OUTLINE} strokeWidth="2.8" transform={`rotate(-6 ${cx - 18} 442)`} />
            <ellipse cx={cx + 18} cy="445" rx="8.5" ry="14" fill="#cfc8b4" stroke={OUTLINE} strokeWidth="2.8" transform={`rotate(4 ${cx + 18} 445)`} />
            <path d={`M ${cx - 42} 418 Q ${cx} 428 ${cx + 42} 418`} stroke="#382225" strokeWidth="2.5" fill="none" opacity="0.7" />

            {/* Brazo delantero largo extendiéndose ligeramente hacia delante */}
            <path
              d={`M ${cx + 46} 290 Q ${cx + 76} 382 ${cx + 80 - stride * 0.6} 488`}
              stroke={OUTLINE}
              strokeWidth="27"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M ${cx + 46} 290 Q ${cx + 76} 382 ${cx + 80 - stride * 0.6} 488`}
              stroke={`url(#paleFur-${uid})`}
              strokeWidth="19"
              strokeLinecap="round"
              fill="none"
            />
            {/* Guante pálido amarillento con dedos delgados */}
            <g transform={`translate(${cx + 80 - stride * 0.6}, 504) rotate(-8)`}>
              <rect x="-15" y="-20" width="30" height="10" rx="4" fill="#b5ad95" stroke={OUTLINE} strokeWidth="2.8" />
              <path d="M -14 -12 C -18 10, -14 34, -2 38 C 12 40, 18 24, 15 -12 Z" fill={`url(#paleGlove-${uid})`} stroke={OUTLINE} strokeWidth="3.5" />
              <line x1="-5" y1="-2" x2="-4" y2="20" stroke="#474338" strokeWidth="2.4" />
              <line x1="3" y1="-2" x2="4" y2="20" stroke="#474338" strokeWidth="2.4" />
            </g>

            {/* Cuello flojo de botarga */}
            <path d={`M ${cx - 26} 254 L ${cx + 26} 254 L ${cx + 32} 282 L ${cx - 32} 282 Z`} fill="#4d5049" stroke={OUTLINE} strokeWidth="3.2" />

            {/* CABEZA PÁLIDA INCLINADA + BOCA COMPLETAMENTE NEGRA */}
            <g transform={`translate(${cx}, 182) rotate(${headTilt}) translate(${-cx}, -182)`}>
              {/* Orejas redondas desgastadas ligeramente asimétricas/caídas */}
              <ellipse cx={cx - 82} cy="92" rx="48" ry="44" fill={`url(#paleFur-${uid})`} stroke={OUTLINE} strokeWidth="4.4" transform={`rotate(-14 ${cx - 82} 92)`} />
              <ellipse cx={cx - 82} cy="92" rx="34" ry="30" fill="#8b8e86" opacity="0.45" transform={`rotate(-14 ${cx - 82} 92)`} />
              <ellipse cx={cx + 84} cy="98" rx="47" ry="42" fill={`url(#paleFur-${uid})`} stroke={OUTLINE} strokeWidth="4.4" transform={`rotate(18 ${cx + 84} 98)`} />
              <ellipse cx={cx + 84} cy="98" rx="32" ry="28" fill="#8b8e86" opacity="0.45" transform={`rotate(18 ${cx + 84} 98)`} />

              {/* Cráneo pálido sucio */}
              <ellipse cx={cx} cy="180" rx="82" ry="84" fill={`url(#paleFur-${uid})`} stroke={OUTLINE} strokeWidth="4.6" />
              {/* Sombra lateral izquierda 2.5D */}
              <path d={`M ${cx - 80} 170 C ${cx - 78} 102, ${cx - 18} 96, ${cx - 14} 104 C ${cx - 52} 122, ${cx - 58} 214, ${cx - 20} 258 C ${cx - 60} 252, ${cx - 82} 218, ${cx - 80} 170 Z`} fill="#545750" opacity="0.42" />

              {/* Máscara facial pálida/deslavada en forma de corazón */}
              <path
                d={`M ${cx} 138
                   C ${cx - 16} 112, ${cx - 60} 118, ${cx - 56} 166
                   C ${cx - 76} 178, ${cx - 74} 226, ${cx - 38} 248
                   C ${cx - 14} 262, ${cx + 14} 262, ${cx + 38} 248
                   C ${cx + 74} 226, ${cx + 76} 178, ${cx + 56} 166
                   C ${cx + 60} 118, ${cx + 16} 112, ${cx} 138 Z`}
                fill={`url(#paleMask-${uid})`}
                stroke={OUTLINE}
                strokeWidth="3.8"
                strokeLinejoin="round"
              />
              {/* Manchas de mugre / grietas sutiles en la máscara */}
              <path d={`M ${cx - 42} 190 Q ${cx - 26} 198 ${cx - 18} 188`} stroke="#7c7567" strokeWidth="2" fill="none" opacity="0.5" />
              <path d={`M ${cx + 38} 184 Q ${cx + 24} 196 ${cx + 16} 186`} stroke="#7c7567" strokeWidth="2" fill="none" opacity="0.5" />
              <ellipse cx={cx - 44} cy="214" rx="14" ry="8" fill="#827b6d" opacity="0.28" />

              {/* Ojos pequeños, hundidos y fríos observando fijo */}
              <ellipse cx={cx - 22} cy="162" rx="13" ry="20" fill="#16181c" stroke={OUTLINE} strokeWidth="2.8" />
              <ellipse cx={cx + 22} cy="162" rx="13" ry="20" fill="#16181c" stroke={OUTLINE} strokeWidth="2.8" />
              {/* Pupilas humanas diminutas y frías al fondo de la cuenca */}
              <circle cx={cx - 21} cy="166" r="3.4" fill="#d6d3d1" opacity="0.82" />
              <circle cx={cx - 21} cy="166" r="1.6" fill="#050507" />
              <circle cx={cx + 21} cy="166" r="3.4" fill="#d6d3d1" opacity="0.82" />
              <circle cx={cx + 21} cy="166" r="1.6" fill="#050507" />

              {/* Nariz ovalada desgastada */}
              <ellipse cx={cx} cy="192" rx="18" ry="11" fill="#3a3c3e" stroke={OUTLINE} strokeWidth="3.2" />
              <ellipse cx={cx - 5} cy="189" rx="5" ry="2.6" fill="#6b7280" opacity="0.45" />

              {/* RASGO ICÓNICO DEL RETAKE: BOCA COMPLETAMENTE NEGRA Y VACÍA (#050507) */}
              <path
                d={`M ${cx - 52} 204
                   Q ${cx} 222 ${cx + 52} 204
                   C ${cx + 48} 238, ${cx + 26} 258, ${cx} 259
                   C ${cx - 26} 258, ${cx - 48} 238, ${cx - 52} 204 Z`}
                fill="#050507"
                stroke="#18181b"
                strokeWidth="3.6"
                strokeLinejoin="round"
              />
              {/* Profundidad interna nula: sombra abismal alrededor del labio */}
              <path
                d={`M ${cx - 56} 201 Q ${cx} 219 ${cx + 56} 201`}
                stroke="#6b655a"
                strokeWidth="2.6"
                fill="none"
                opacity="0.7"
              />
              <path
                d={`M ${cx - 34} 254 Q ${cx} 266 ${cx + 34} 254`}
                stroke="#6b655a"
                strokeWidth="2.4"
                fill="none"
                opacity="0.6"
              />
            </g>
          </g>
        </g>
      </g>
    );
  }

  // ---------------------------------------------------------------------------
  // MODOS 1 & 2: PHOTO-NEGATIVE MICKEY (Clásico 2012 & Head-Off Yellow Liquid)
  // ---------------------------------------------------------------------------
  const isHeadOff = mode === "head_off_yellow";
  const rise = Math.max(0, Math.min(1, riseProgress));
  const lift = isHeadOff ? Math.max(0, Math.min(1, headLiftProgress)) : 0;
  const crouchDropY = (1 - rise) * 145;
  const hunchRotate = (1 - rise) * 14;
  const breath = Math.sin(frame * 0.08) * 3.5;
  const glowPulse = 0.88 + 0.12 * Math.sin(frame * 0.14);
  const cx = 270;

  // Desplazamiento de cabeza y manos cuando se arranca la máscara
  const headOffsetY = -lift * 96;
  const headOffsetX = lift * 16;
  const headTiltDeg = isHeadOff ? -12 * lift : Math.sin(frame * 0.05) * 3.5 + (1 - rise) * 10;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g transform={`translate(${cx}, 0) scale(${flipX}, 1) translate(${-cx}, 0)`}>
        <defs>
          {/* Backlight Halo cian-ácido foto-negativo */}
          <radialGradient id={`negHalo-${uid}`} cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.55 * backlightIntensity * glowPulse} />
            <stop offset="48%" stopColor="#0284c7" stopOpacity={0.22 * backlightIntensity} />
            <stop offset="100%" stopColor="#082f49" stopOpacity="0" />
          </radialGradient>
          {/* Cuerpo/orejas blanco grisáceo sucio invertido */}
          <linearGradient id={`negWhiteFur-${uid}`} x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#eef4fa" />
            <stop offset="52%" stopColor="#c8d4e0" />
            <stop offset="100%" stopColor="#7c8ea3" />
          </linearGradient>
          {/* Rostro azul cian/celeste invertido (#6ec6ff) */}
          <linearGradient id={`negCyanFace-${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#93dcff" />
            <stop offset="50%" stopColor="#6ec6ff" />
            <stop offset="100%" stopColor="#2685cc" />
          </linearGradient>
          {/* Pantalones azul cobalto invertido */}
          <linearGradient id={`negCobaltShorts-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="55%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#102a7a" />
          </linearGradient>
          {/* Guantes y zapatos oscuros invertidos */}
          <linearGradient id={`negDarkGlove-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1120" />
          </linearGradient>
          {/* Líquido amarillo espeso surrealista (#e6d635) */}
          <linearGradient id={`yellowOoze-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="40%" stopColor="#e6d635" />
            <stop offset="85%" stopColor="#ca8a04" />
            <stop offset="100%" stopColor="#854d0e" />
          </linearGradient>
        </defs>

        {/* Backlight Halo foto-negativo */}
        {backlightIntensity > 0 && (
          <ellipse cx={cx} cy={375 + crouchDropY * 0.4} rx="220" ry="305" fill={`url(#negHalo-${uid})`} />
        )}

        {/* Sombra de contacto firme en y = 710 */}
        {showContactShadow && (
          <ellipse cx={cx} cy="712" rx={128 + (1 - rise) * 24} ry="20" fill="#020617" opacity="0.72" />
        )}

        {/* Piernas gruesas de botarga + grandes zapatos oscuros invertidos */}
        <g>
          {/* Pierna izquierda */}
          <path
            d={`M ${cx - 40} ${480 + crouchDropY * 0.65} Q ${cx - 64} ${575 + crouchDropY * 0.35} ${cx - 56} 674`}
            stroke={OUTLINE}
            strokeWidth="44"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${cx - 40} ${480 + crouchDropY * 0.65} Q ${cx - 64} ${575 + crouchDropY * 0.35} ${cx - 56} 674`}
            stroke="#b5c4d4"
            strokeWidth="34"
            strokeLinecap="round"
            fill="none"
          />
          {/* Pierna derecha */}
          <path
            d={`M ${cx + 40} ${480 + crouchDropY * 0.65} Q ${cx + 62} ${575 + crouchDropY * 0.35} ${cx + 56} 674`}
            stroke={OUTLINE}
            strokeWidth="44"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${cx + 40} ${480 + crouchDropY * 0.65} Q ${cx + 62} ${575 + crouchDropY * 0.35} ${cx + 56} 674`}
            stroke={`url(#negWhiteFur-${uid})`}
            strokeWidth="34"
            strokeLinecap="round"
            fill="none"
          />
          {/* Pliegues de tela sucia en piernas */}
          <path d={`M ${cx - 68} 585 Q ${cx - 52} 594 ${cx - 38} 584`} stroke="#5d7085" strokeWidth="3" fill="none" />
          <path d={`M ${cx + 38} 588 Q ${cx + 56} 598 ${cx + 72} 588`} stroke="#5d7085" strokeWidth="3" fill="none" />

          {/* Zapatos gigantes de botarga (azul-carbón invertido) */}
          <path
            d={`M ${cx - 118} 676 C ${cx - 118} 648, ${cx - 46} 650, ${cx - 26} 674 L ${cx - 22} 704 C ${cx - 48} 714, ${cx - 110} 714, ${cx - 122} 700 Z`}
            fill={`url(#negDarkGlove-${uid})`}
            stroke={OUTLINE}
            strokeWidth="4.6"
            strokeLinejoin="round"
          />
          <path d={`M ${cx - 108} 696 Q ${cx - 72} 704 ${cx - 32} 698`} stroke="#38bdf8" strokeWidth="2.2" opacity="0.4" fill="none" />
          <path
            d={`M ${cx + 26} 674 C ${cx + 46} 650, ${cx + 118} 648, ${cx + 122} 676 L ${cx + 124} 700 C ${cx + 110} 714, ${cx + 48} 714, ${cx + 22} 704 Z`}
            fill={`url(#negDarkGlove-${uid})`}
            stroke={OUTLINE}
            strokeWidth="4.6"
            strokeLinejoin="round"
          />
          <path d={`M ${cx + 34} 698 Q ${cx + 76} 704 ${cx + 112} 696`} stroke="#38bdf8" strokeWidth="2.2" opacity="0.4" fill="none" />
        </g>

        {/* Torso pesado + brazos + cabeza */}
        <g transform={`translate(0, ${crouchDropY + breath}) rotate(${hunchRotate} ${cx} 450)`}>
          {/* Torso robusto de botarga blanca-grisácea invertida */}
          <path
            d={`M ${cx - 76} 290 C ${cx - 88} 348, ${cx - 84} 420, ${cx - 74} 460 L ${cx + 74} 460 C ${cx + 84} 420, ${cx + 88} 348, ${cx + 76} 290 Q ${cx} 264 ${cx - 76} 290 Z`}
            fill={`url(#negWhiteFur-${uid})`}
            stroke={OUTLINE}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Sombra volumétrica izquierda + costuras + suciedad del vestuario */}
          <path
            d={`M ${cx - 74} 294 C ${cx - 82} 352, ${cx - 78} 418, ${cx - 68} 456 L ${cx - 26} 456 C ${cx - 40} 404, ${cx - 42} 344, ${cx - 34} 288 Z`}
            fill="#64748b"
            opacity="0.38"
          />
          <path d={`M ${cx - 46} 342 Q ${cx - 12} 360 ${cx - 36} 408`} stroke="#64748b" strokeWidth="3" fill="none" opacity="0.55" />
          <path d={`M ${cx + 48} 336 Q ${cx + 20} 364 ${cx + 42} 412`} stroke="#64748b" strokeWidth="3" fill="none" opacity="0.55" />
          <ellipse cx={cx + 24} cy="356" rx="18" ry="12" fill="#475569" opacity="0.22" />

          {/* Pantalones cortos azul cobalto invertido + botones NEGROS */}
          <path
            d={`M ${cx - 82} 418 Q ${cx} 404 ${cx + 82} 418 L ${cx + 90} 512 L ${cx + 12} 516 L ${cx} 488 L ${cx - 12} 516 L ${cx - 90} 512 Z`}
            fill={`url(#negCobaltShorts-${uid})`}
            stroke={OUTLINE}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Brillo de pliegues en pantalón azul cobalto */}
          <path d={`M ${cx - 68} 432 Q ${cx} 444 ${cx + 68} 432`} stroke="#60a5fa" strokeWidth="3" opacity="0.5" fill="none" />
          <path d={`M ${cx - 74} 494 Q ${cx - 42} 504 ${cx - 16} 496`} stroke="#0f172a" strokeWidth="3.5" opacity="0.55" fill="none" />
          <path d={`M ${cx + 16} 496 Q ${cx + 44} 504 ${cx + 74} 494`} stroke="#0f172a" strokeWidth="3.5" opacity="0.55" fill="none" />
          {/* Botones NEGROS invertidos */}
          <ellipse cx={cx - 28} cy="462" rx="14" ry="22" fill="#070a10" stroke="#60a5fa" strokeWidth="2.4" />
          <ellipse cx={cx + 28} cy="462" rx="14" ry="22" fill="#070a10" stroke="#60a5fa" strokeWidth="2.4" />
          <ellipse cx={cx - 32} cy="454" rx="4" ry="7" fill="#334155" opacity="0.65" />
          <ellipse cx={cx + 24} cy="454" rx="4" ry="7" fill="#334155" opacity="0.65" />

          {/* Cavidad del cuello y LÍQUIDO AMARILLO ESPESO (en modo head_off_yellow) */}
          {isHeadOff && (
            <g>
              {/* Cavidad oscura del cuello de la botarga */}
              <ellipse cx={cx} cy="284" rx="46" ry="18" fill="#090d16" stroke={OUTLINE} strokeWidth="4" />
              {/* Chorro y hebras viscosas de líquido amarillo espeso (#e6d635) */}
              <path
                d={`M ${cx - 34} 284
                   C ${cx - 32} ${260 - lift * 44}, ${cx - 14 + headOffsetX * 0.5} ${245 - lift * 66}, ${cx - 22 + headOffsetX} ${238 + headOffsetY}
                   L ${cx + 24 + headOffsetX} ${238 + headOffsetY}
                   C ${cx + 14 + headOffsetX * 0.5} ${248 - lift * 58}, ${cx + 34} ${262 - lift * 42}, ${cx + 36} 284 Z`}
                fill={`url(#yellowOoze-${uid})`}
                stroke={OUTLINE}
                strokeWidth="3.4"
              />
              {/* Hebras colgantes tensadas entre cabeza y cuello */}
              <path
                d={`M ${cx - 40 + headOffsetX * 0.8} ${246 + headOffsetY} Q ${cx - 34} ${265 + headOffsetY * 0.4} ${cx - 42} 288`}
                stroke="#e6d635"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M ${cx + 38 + headOffsetX * 0.8} ${246 + headOffsetY} Q ${cx + 28} ${268 + headOffsetY * 0.4} ${cx + 38} 290`}
                stroke="#facc15"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
              />
              {/* Desbordamiento espeso bajando por el pecho blanco invertido */}
              <path
                d={`M ${cx - 48} 284
                   C ${cx - 52} 322, ${cx - 36} 364, ${cx - 28} 352
                   C ${cx - 22} 342, ${cx - 18} 398, ${cx - 6} 404
                   C ${cx + 8} 408, ${cx + 10} 350, ${cx + 22} 368
                   C ${cx + 32} 384, ${cx + 46} 358, ${cx + 48} 284 Z`}
                fill={`url(#yellowOoze-${uid})`}
                stroke={OUTLINE}
                strokeWidth="3.4"
                strokeLinejoin="round"
              />
              {/* Reflejos brillantes viscosos en el líquido amarillo */}
              <path d={`M ${cx - 26} 298 Q ${cx - 24} 326 ${cx - 26} 340`} stroke="#fef9c3" strokeWidth="4" strokeLinecap="round" opacity="0.82" fill="none" />
              <path d={`M ${cx - 4} 312 Q ${cx - 2} 360 ${cx - 4} 386`} stroke="#fef9c3" strokeWidth="4.5" strokeLinecap="round" opacity="0.85" fill="none" />
              <path d={`M ${cx + 28} 302 Q ${cx + 30} 332 ${cx + 26} 352`} stroke="#fef9c3" strokeWidth="3.5" strokeLinecap="round" opacity="0.78" fill="none" />
              {/* Gotas espesas cayendo animadas determinísticamente */}
              <ellipse cx={cx - 6} cy={418 + ((frame * 3.2) % 62)} rx="6" ry="10" fill="#e6d635" stroke={OUTLINE} strokeWidth="2.2" />
              <ellipse cx={cx + 26} cy={386 + (((frame + 19) * 2.8) % 74)} rx="5" ry="8.5" fill="#facc15" stroke={OUTLINE} strokeWidth="2" />
              <ellipse cx={cx - 32} cy={366 + (((frame + 35) * 2.5) % 82)} rx="4.5" ry="7.5" fill="#e6d635" stroke={OUTLINE} strokeWidth="2" />
            </g>
          )}

          {/* CABEZA DE BOTARGA PHOTO-NEGATIVE MICKEY */}
          <g
            transform={`translate(${headOffsetX}, ${headOffsetY}) rotate(${headTiltDeg} ${cx} 195)`}
          >
            {/* Orejas grandes blancas-grisáceas invertidas */}
            <circle cx={cx - 96} cy="92" r="56" fill={`url(#negWhiteFur-${uid})`} stroke={OUTLINE} strokeWidth="5" />
            <circle cx={cx - 96} cy="92" r="41" fill="#8fa0b5" opacity="0.34" />
            <path d={`M ${cx - 134} 78 Q ${cx - 102} 52 ${cx - 68} 66`} stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.45" fill="none" />

            <circle cx={cx + 96} cy="92" r="56" fill={`url(#negWhiteFur-${uid})`} stroke={OUTLINE} strokeWidth="5" />
            <circle cx={cx + 96} cy="92" r="41" fill="#8fa0b5" opacity="0.34" />
            <path d={`M ${cx + 68} 66 Q ${cx + 102} 52 ${cx + 134} 78`} stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.45" fill="none" />

            {/* Cráneo blanco sucio invertido */}
            <ellipse cx={cx} cy="186" rx="94" ry="90" fill={`url(#negWhiteFur-${uid})`} stroke={OUTLINE} strokeWidth="5" />
            {/* Contorno de luz cian foto-negativa en el borde superior */}
            <path d={`M ${cx - 72} 124 Q ${cx} 88 ${cx + 72} 124`} stroke="#7dd3fc" strokeWidth="4" opacity="0.55" fill="none" />

            {/* Máscara facial AZUL CIAN / CELESTE BRILLANTE (#6ec6ff) */}
            <path
              d={`M ${cx} 142
                 C ${cx - 18} 108, ${cx - 70} 118, ${cx - 66} 170
                 C ${cx - 92} 182, ${cx - 90} 234, ${cx - 46} 256
                 C ${cx - 16} 272, ${cx + 16} 272, ${cx + 46} 256
                 C ${cx + 90} 234, ${cx + 92} 182, ${cx + 66} 170
                 C ${cx + 70} 118, ${cx + 18} 108, ${cx} 142 Z`}
              fill={`url(#negCyanFace-${uid})`}
              stroke={OUTLINE}
              strokeWidth="4.4"
              strokeLinejoin="round"
            />
            {/* Brillos y sombreados cian 2.5D en pómulos */}
            <ellipse cx={cx - 52} cy="212" rx="18" ry="11" fill="#bae6fd" opacity="0.35" />
            <ellipse cx={cx + 52} cy="212" rx="18" ry="11" fill="#bae6fd" opacity="0.35" />

            {/* Ojos huecos profundos con pequeños puntos luminosos inquietantes */}
            <ellipse cx={cx - 24} cy="164" rx="17" ry="28" fill="#04070d" stroke={OUTLINE} strokeWidth="3.5" />
            <ellipse cx={cx + 24} cy="164" rx="17" ry="28" fill="#04070d" stroke={OUTLINE} strokeWidth="3.5" />
            {/* Puntos luminosos helados en la oscuridad de las cuencas */}
            <circle cx={cx - 22} cy="168" r="4.6" fill="#e0f7ff" opacity={0.9 * glowPulse} />
            <circle cx={cx - 22} cy="168" r="9" fill="#38bdf8" opacity={0.32 * glowPulse} />
            <circle cx={cx + 22} cy="168" r="4.6" fill="#e0f7ff" opacity={0.9 * glowPulse} />
            <circle cx={cx + 22} cy="168" r="9" fill="#38bdf8" opacity={0.32 * glowPulse} />

            {/* Nariz invertida blanca-celeste con sombra azulada */}
            <ellipse cx={cx} cy="198" rx="22" ry="13" fill="#e0f2fe" stroke={OUTLINE} strokeWidth="3.6" />
            <ellipse cx={cx - 6} cy="194" rx="7" ry="3.5" fill="#ffffff" opacity="0.85" />

            {/* Sonrisa perturbadora invertida */}
            <path
              d={`M ${cx - 58} 206
                 Q ${cx} 230 ${cx + 58} 206
                 C ${cx + 52} 244, ${cx + 24} 262, ${cx} 262
                 C ${cx - 24} 262, ${cx - 52} 244, ${cx - 58} 206 Z`}
              fill="#071324"
              stroke={OUTLINE}
              strokeWidth="3.8"
            />
            {/* Lengua azul-cian invertida al fondo de la boca */}
            <path
              d={`M ${cx - 26} 252 Q ${cx} 232 ${cx + 26} 252 Q ${cx} 262 ${cx - 26} 252 Z`}
              fill="#38bdf8"
              stroke={OUTLINE}
              strokeWidth="2.4"
              opacity="0.85"
            />
            {/* Comisuras tensas */}
            <path d={`M ${cx - 66} 202 Q ${cx - 60} 214 ${cx - 52} 206`} stroke={OUTLINE} strokeWidth="3.2" fill="none" strokeLinecap="round" />
            <path d={`M ${cx + 66} 202 Q ${cx + 60} 214 ${cx + 52} 206`} stroke={OUTLINE} strokeWidth="3.2" fill="none" strokeLinecap="round" />
          </g>

          {/* BRAZOS Y GUANTES OSCUROS INVERTIDOS */}
          {isHeadOff ? (
            /* Ambos brazos subiendo para sujetar y arrancar su propia cabeza */
            <g>
              {/* Brazo izquierdo agarrando la mejilla izquierda de la máscara */}
              <path
                d={`M ${cx - 72} 312 Q ${cx - 156} ${294 + headOffsetY * 0.4} ${cx - 88 + headOffsetX} ${212 + headOffsetY}`}
                stroke={OUTLINE}
                strokeWidth="38"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M ${cx - 72} 312 Q ${cx - 156} ${294 + headOffsetY * 0.4} ${cx - 88 + headOffsetX} ${212 + headOffsetY}`}
                stroke={`url(#negWhiteFur-${uid})`}
                strokeWidth="28"
                strokeLinecap="round"
                fill="none"
              />
              {/* Guante oscuro invertido izquierdo aferrando la cabeza */}
              <g transform={`translate(${cx - 86 + headOffsetX}, ${210 + headOffsetY}) rotate(-24)`}>
                <ellipse cx="0" cy="0" rx="28" ry="24" fill={`url(#negDarkGlove-${uid})`} stroke={OUTLINE} strokeWidth="4" />
                <line x1="-10" y1="-8" x2="10" y2="-10" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="-8" y1="2" x2="12" y2="0" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="-6" y1="10" x2="10" y2="9" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
              </g>

              {/* Brazo derecho agarrando la mejilla derecha de la máscara */}
              <path
                d={`M ${cx + 72} 312 Q ${cx + 158} ${294 + headOffsetY * 0.4} ${cx + 90 + headOffsetX} ${212 + headOffsetY}`}
                stroke={OUTLINE}
                strokeWidth="38"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M ${cx + 72} 312 Q ${cx + 158} ${294 + headOffsetY * 0.4} ${cx + 90 + headOffsetX} ${212 + headOffsetY}`}
                stroke={`url(#negWhiteFur-${uid})`}
                strokeWidth="28"
                strokeLinecap="round"
                fill="none"
              />
              {/* Guante oscuro invertido derecho aferrando la cabeza */}
              <g transform={`translate(${cx + 88 + headOffsetX}, ${210 + headOffsetY}) rotate(24)`}>
                <ellipse cx="0" cy="0" rx="28" ry="24" fill={`url(#negDarkGlove-${uid})`} stroke={OUTLINE} strokeWidth="4" />
                <line x1="-10" y1="-10" x2="10" y2="-8" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="-12" y1="0" x2="8" y2="2" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="-10" y1="9" x2="6" y2="10" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
              </g>
            </g>
          ) : (
            /* Brazos pesados levantándose lentamente de la oscuridad */
            <g>
              {/* Brazo izquierdo */}
              <path
                d={`M ${cx - 72} 310 Q ${cx - 126} 404 ${cx - 108} ${498 - rise * 14}`}
                stroke={OUTLINE}
                strokeWidth="38"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M ${cx - 72} 310 Q ${cx - 126} 404 ${cx - 108} ${498 - rise * 14}`}
                stroke="#b8c7d6"
                strokeWidth="28"
                strokeLinecap="round"
                fill="none"
              />
              {/* Guante oscuro izquierdo */}
              <g transform={`translate(${cx - 108}, ${512 - rise * 14}) rotate(12)`}>
                <rect x="-22" y="-20" width="44" height="12" rx="5" fill="#1e293b" stroke={OUTLINE} strokeWidth="3.2" />
                <path d="M -22 -10 C -30 14, -22 40, -4 44 C 14 46, 26 28, 22 -10 Z" fill={`url(#negDarkGlove-${uid})`} stroke={OUTLINE} strokeWidth="4" />
                <line x1="-8" y1="0" x2="-6" y2="22" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
                <line x1="4" y1="0" x2="5" y2="22" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
              </g>

              {/* Brazo derecho */}
              <path
                d={`M ${cx + 72} 310 Q ${cx + 128} 402 ${cx + 114} ${492 - rise * 18}`}
                stroke={OUTLINE}
                strokeWidth="38"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M ${cx + 72} 310 Q ${cx + 128} 402 ${cx + 114} ${492 - rise * 18}`}
                stroke={`url(#negWhiteFur-${uid})`}
                strokeWidth="28"
                strokeLinecap="round"
                fill="none"
              />
              {/* Guante oscuro derecho */}
              <g transform={`translate(${cx + 114}, ${508 - rise * 18}) rotate(-12)`}>
                <rect x="-22" y="-20" width="44" height="12" rx="5" fill="#1e293b" stroke={OUTLINE} strokeWidth="3.2" />
                <path d="M -22 -10 C -26 28, -14 46, 4 44 C 22 40, 30 14, 22 -10 Z" fill={`url(#negDarkGlove-${uid})`} stroke={OUTLINE} strokeWidth="4" />
                <line x1="-5" y1="0" x2="-4" y2="22" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
                <line x1="6" y1="0" x2="8" y2="22" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
              </g>
            </g>
          )}
        </g>
      </g>
    </g>
  );
};
