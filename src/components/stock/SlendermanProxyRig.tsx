import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * SlendermanProxyRig v11 — Entidad VIP 2.5D de Alta Presencia (90+ <path>)
 *
 * Modos:
 *   - "streetlight_watch": Figura desproporcionadamente alta de cuerpo completo
 *     (viewBox 0 0 460 820), traje negro impecable con solapas, camisa blanca,
 *     corbata oscura/roja, rostro ovalado blanco completamente liso sin rasgos,
 *     manos blancas huesudas de dedos alargados, 6 tentáculos de sombra sutiles
 *     y halo atmosférico de estática.
 *   - "nightmare_tower": Plano imponente alzándose tras siluetas sombrías de
 *     pesadilla con ojos oscuros vacíos y tentáculos desplegados.
 *   - "shoulder_hand_claim": Acercamiento cinematográfico (540x540) de la mano
 *     blanca huesuda con dedos alargados y manga de traje negro descendiendo para
 *     posarse sobre el hombro encapuchado de Toby entre el resplandor del fuego.
 */

export const SLENDER_VIEWBOX = "0 0 460 820";
export const SLENDER_CLAIM_VIEWBOX = "0 0 540 540";
export const SLENDER_CENTER_X = 230;
export const SLENDER_FLOOR_Y = 785;

export type SlendermanMode =
  | "streetlight_watch"
  | "nightmare_tower"
  | "shoulder_hand_claim";

export interface SlendermanProxyRigProps {
  mode: SlendermanMode;
  scale?: number;
  x?: number;
  y?: number;
  rimLightColor?: string;
  /** Progreso 0..1 del descenso de la mano en shoulder_hand_claim */
  claimProgress?: number;
  showContactShadow?: boolean;
  frameOverride?: number;
}

const INK = "#04060a";

export const SlendermanProxyRig: React.FC<SlendermanProxyRigProps> = ({
  mode,
  scale = 1,
  x = 0,
  y = 0,
  rimLightColor = "#e86a17",
  claimProgress,
  showContactShadow = true,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const sway = Math.sin(frame * 0.045) * 3.5;
  const tendrilWave1 = Math.sin(frame * 0.065) * 14;
  const tendrilWave2 = Math.cos(frame * 0.055 + 1.2) * 16;
  const tendrilWave3 = Math.sin(frame * 0.075 + 2.4) * 12;

  if (mode === "shoulder_hand_claim") {
    // Progreso determinista suave de la mano descendiendo hacia el hombro
    const prog =
      claimProgress ?? Math.min(1, Math.max(0, (frame % 90) / 48));
    const handDropY = (1 - prog) * -72;
    const handDropX = (1 - prog) * -36;
    const fingerCurl = prog * 6;

    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        {/* Fondo sutil de aura de estática / humo detrás del hombro */}
        <path
          d="M 40 460 Q 160 360 320 390 Q 460 415 520 510 L 520 540 L 20 540 Z"
          fill="#0b0e14"
          opacity="0.55"
        />
        {/* Hombro y capucha de Toby Rogers (esquina inferior derecha, bañado en fuego) */}
        <g>
          {/* Cuerpo de la sudadera marrón-gris */}
          <path
            d="M 124 540 L 146 392 Q 180 342 266 336 L 442 362 Q 504 388 532 540 Z"
            fill="#3a312c"
            stroke={INK}
            strokeWidth="4.6"
            strokeLinejoin="round"
          />
          {/* Sombras y pliegues de tela del hombro */}
          <path d="M 152 396 Q 220 368 296 376 L 268 536 L 136 536 Z" fill="#251f1b" opacity="0.78" />
          <path d="M 294 374 Q 350 404 382 536" stroke={INK} strokeWidth="3.5" fill="none" opacity="0.55" />
          <path d="M 358 378 Q 422 426 452 536" stroke="#1c1714" strokeWidth="4" fill="none" opacity="0.65" />
          {/* Cuello y perfil lateral de la cabeza/capucha de Toby */}
          <path
            d="M 318 352 C 304 282, 324 202, 396 184 C 464 168, 522 222, 528 312 L 516 382 Z"
            fill="#463b34"
            stroke={INK}
            strokeWidth="4.6"
          />
          <path
            d="M 334 344 C 324 286, 342 224, 394 208 C 436 196, 474 224, 488 286 L 464 362 Z"
            fill="#28211d"
          />
          {/* Perfil pálido de mejilla y mechón castaño asomando bajo la capucha */}
          <path
            d="M 332 276 Q 318 296 322 324 L 348 334 L 358 274 Z"
            fill="#cbb8aa"
            stroke={INK}
            strokeWidth="2.8"
          />
          <path
            d="M 332 268 L 306 280 L 326 294 L 312 310 L 340 314 L 354 260 Z"
            fill="#472d1e"
            stroke={INK}
            strokeWidth="3"
          />
          <path d="M 326 286 L 342 278 M 322 300 L 338 296" stroke="#6d4731" strokeWidth="2.2" fill="none" />
          {/* Rim light anaranjado intenso del incendio en el hombro y capucha */}
          <path
            d="M 152 388 Q 204 344 274 338 L 324 342"
            stroke={rimLightColor}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            opacity="0.88"
          />
          <path
            d="M 326 266 C 334 214, 368 188, 412 184"
            stroke={rimLightColor}
            strokeWidth="4.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.85"
          />
          {/* Sombra proyectada por la mano de Slenderman sobre la tela */}
          <ellipse
            cx={246}
            cy={364}
            rx={68 * (0.55 + prog * 0.45)}
            ry={18 * (0.55 + prog * 0.45)}
            fill="#030508"
            opacity={0.25 + prog * 0.45}
          />
        </g>

        {/* Brazo larguísimo y mano blanca huesuda de Slenderman descendiendo desde arriba-izquierda */}
        <g transform={`translate(${handDropX}, ${handDropY})`}>
          {/* Manga de traje negro impecable */}
          <path
            d="M -28 26 L 154 226 L 96 276 L -48 112 Z"
            fill="#0b0d12"
            stroke={INK}
            strokeWidth="4.4"
            strokeLinejoin="round"
          />
          {/* Pliegue gris carbón del traje */}
          <path d="M -8 66 L 122 216 L 106 230 L -24 84 Z" fill="#1b202b" opacity="0.72" />
          {/* Borde iluminado por el fuego */}
          <path d="M -18 32 L 150 224" stroke={rimLightColor} strokeWidth="3.2" opacity="0.65" fill="none" />
          {/* Puño de camisa blanca asomando */}
          <path
            d="M 146 218 L 172 246 L 120 292 L 94 264 Z"
            fill="#e5e9f0"
            stroke={INK}
            strokeWidth="3.6"
          />
          <path d="M 110 278 L 156 236" stroke="#94a3b8" strokeWidth="2.4" />
          <circle cx="122" cy="272" r="4" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />

          {/* Palma blanca pálida huesuda */}
          <path
            d="M 164 248 L 222 276 L 244 316 L 198 342 L 152 326 L 126 286 Z"
            fill="#eef2f6"
            stroke={INK}
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          {/* Sombras anatómicas de tendones y nudillos en dorso */}
          <path d="M 152 294 L 194 314 M 166 280 L 214 300 M 178 266 L 224 286" stroke="#94a3b8" strokeWidth="2.4" opacity="0.7" />
          <path d="M 134 286 L 160 322 L 196 336 L 164 334 L 130 292 Z" fill="#cbd5e1" opacity="0.65" />

          {/* Pulgar alargado */}
          <path
            d={`M 152 320 Q 158 352 178 ${376 + fingerCurl} Q 188 ${382 + fingerCurl} 190 ${370 + fingerCurl} Q 180 344 176 322 Z`}
            fill="#e2e8f0"
            stroke={INK}
            strokeWidth="3.4"
          />
          {/* Dedo índice huesudo largo posándose */}
          <path
            d={`M 218 276 Q 262 288 296 ${320 + fingerCurl} Q 306 ${332 + fingerCurl} 294 ${338 + fingerCurl} Q 260 314 220 298 Z`}
            fill="#f1f5f9"
            stroke={INK}
            strokeWidth="3.4"
          />
          {/* Dedo medio (el más largo, envolviendo la curva del hombro) */}
          <path
            d={`M 224 294 Q 274 316 306 ${354 + fingerCurl} Q 314 ${368 + fingerCurl} 300 ${372 + fingerCurl} Q 264 342 216 314 Z`}
            fill="#f8fafc"
            stroke={INK}
            strokeWidth="3.4"
          />
          {/* Dedo anular */}
          <path
            d={`M 212 312 Q 254 340 282 ${378 + fingerCurl} Q 288 ${390 + fingerCurl} 274 ${392 + fingerCurl} Q 242 362 198 328 Z`}
            fill="#eef2f6"
            stroke={INK}
            strokeWidth="3.4"
          />
          {/* Dedo meñique */}
          <path
            d={`M 192 326 Q 226 356 248 ${392 + fingerCurl} Q 252 ${402 + fingerCurl} 240 ${404 + fingerCurl} Q 214 374 178 336 Z`}
            fill="#e2e8f0"
            stroke={INK}
            strokeWidth="3.2"
          />
          {/* Articulaciones de falanges y rim light de fuego en los dedos */}
          <path d={`M 254 298 L 260 308 M 262 326 L 268 338 M 244 346 L 250 356`} stroke="#94a3b8" strokeWidth="2.2" />
          <path d={`M 222 278 Q 262 290 295 ${322 + fingerCurl}`} stroke={rimLightColor} strokeWidth="2.6" fill="none" opacity="0.72" />
        </g>

        {/* Líneas sutiles de estática atmosférica */}
        <g opacity="0.24">
          <line x1="22" y1={140 + (frame * 7) % 120} x2="210" y2={140 + (frame * 7) % 120} stroke="#e2e8f0" strokeWidth="2" />
          <line x1="290" y1={240 + (frame * 11) % 140} x2="510" y2={240 + (frame * 11) % 140} stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="60" y1={310 + (frame * 5) % 90} x2="260" y2={310 + (frame * 5) % 90} stroke="#e2e8f0" strokeWidth="1.5" />
        </g>
      </g>
    );
  }

  // Modos de figura completa: streetlight_watch y nightmare_tower
  const cx = SLENDER_CENTER_X;
  const headY = 104 + sway * 0.4;
  const shY = 186 + sway * 0.5;
  const waistY = 394 + sway * 0.25;
  const isNightmare = mode === "nightmare_tower";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Halo de distorsión estática sutil detrás de Slenderman */}
      <g opacity={isNightmare ? 0.34 : 0.22}>
        <ellipse cx={cx} cy={headY + 12} rx="86" ry="104" fill="#0f172a" />
        <path d={`M ${cx - 110} ${headY - 20} L ${cx + 110} ${headY - 20}`} stroke="#cbd5e1" strokeWidth="2" strokeDasharray="18 28" />
        <path d={`M ${cx - 130} ${headY + 28} L ${cx + 120} ${headY + 28}`} stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="24 36" />
        <path d={`M ${cx - 96} ${shY + 42} L ${cx + 108} ${shY + 42}`} stroke="#cbd5e1" strokeWidth="1.8" strokeDasharray="14 26" />
      </g>

      {/* Siluetas de pesadilla flanqueando en modo nightmare_tower */}
      {isNightmare && (
        <g opacity="0.88">
          {[
            { sx: cx - 154, sy: 448, sc: 0.78 },
            { sx: cx - 102, sy: 486, sc: 0.68 },
            { sx: cx + 150, sy: 454, sc: 0.78 },
            { sx: cx + 104, sy: 492, sc: 0.68 },
          ].map((s, idx) => (
            <g key={idx} transform={`translate(${s.sx}, ${s.sy}) scale(${s.sc})`}>
              <ellipse cx="0" cy="-76" rx="28" ry="34" fill="#090c12" stroke="#1e293b" strokeWidth="2" />
              <path d="M -42 180 L -36 -28 Q 0 -46 36 -28 L 42 180 Z" fill="#07090e" stroke="#1e293b" strokeWidth="2" />
              {/* Ojos oscuros vacíos con tenue halo gris */}
              <ellipse cx="-10" cy="-76" rx="5" ry="3.5" fill="#020305" stroke="#64748b" strokeWidth="1.4" />
              <ellipse cx="10" cy="-76" rx="5" ry="3.5" fill="#020305" stroke="#64748b" strokeWidth="1.4" />
            </g>
          ))}
        </g>
      )}

      {/* 6 Tentáculos de sombra sinuosos emergiendo de la espalda */}
      <g>
        {/* Izquierda superior */}
        <path
          d={`M ${cx - 42} ${shY + 26} C ${cx - 124} ${shY - 10 + tendrilWave1}, ${cx - 166} ${shY - 64 - tendrilWave2}, ${cx - 214} ${shY - 122 + tendrilWave1}`}
          stroke="#06080d"
          strokeWidth="15"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${cx - 42} ${shY + 26} C ${cx - 124} ${shY - 10 + tendrilWave1}, ${cx - 166} ${shY - 64 - tendrilWave2}, ${cx - 214} ${shY - 122 + tendrilWave1}`}
          stroke="#1e293b"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        />
        {/* Izquierda media */}
        <path
          d={`M ${cx - 44} ${shY + 68} C ${cx - 122} ${shY + 62 - tendrilWave2}, ${cx - 178} ${shY + 122 + tendrilWave3}, ${cx - 222} ${shY + 96 - tendrilWave1}`}
          stroke="#06080d"
          strokeWidth="13"
          strokeLinecap="round"
          fill="none"
        />
        {/* Izquierda inferior */}
        <path
          d={`M ${cx - 38} ${shY + 116} C ${cx - 108} ${shY + 154 + tendrilWave3}, ${cx - 154} ${shY + 232 - tendrilWave1}, ${cx - 196} ${shY + 278 + tendrilWave2}`}
          stroke="#06080d"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        {/* Derecha superior */}
        <path
          d={`M ${cx + 42} ${shY + 26} C ${cx + 124} ${shY - 14 - tendrilWave1}, ${cx + 168} ${shY - 66 + tendrilWave2}, ${cx + 216} ${shY - 126 - tendrilWave3}`}
          stroke="#06080d"
          strokeWidth="15"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${cx + 42} ${shY + 26} C ${cx + 124} ${shY - 14 - tendrilWave1}, ${cx + 168} ${shY - 66 + tendrilWave2}, ${cx + 216} ${shY - 126 - tendrilWave3}`}
          stroke={rimLightColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
          opacity="0.45"
        />
        {/* Derecha media */}
        <path
          d={`M ${cx + 44} ${shY + 68} C ${cx + 126} ${shY + 64 + tendrilWave2}, ${cx + 178} ${shY + 124 - tendrilWave1}, ${cx + 224} ${shY + 92 + tendrilWave3}`}
          stroke="#06080d"
          strokeWidth="13"
          strokeLinecap="round"
          fill="none"
        />
        {/* Derecha inferior */}
        <path
          d={`M ${cx + 38} ${shY + 116} C ${cx + 108} ${shY + 154 - tendrilWave3}, ${cx + 152} ${shY + 236 + tendrilWave2}, ${cx + 198} ${shY + 282 - tendrilWave1}`}
          stroke="#06080d"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Sombra de contacto firme sobre SLENDER_FLOOR_Y */}
      {showContactShadow && (
        <ellipse cx={cx} cy={SLENDER_FLOOR_Y + 6} rx="92" ry="16" fill="#020307" opacity="0.68" />
      )}

      {/* Piernas larguísimas y delgadas de traje negro impecable */}
      <g>
        <path
          d={`M ${cx - 42} ${waistY + 18} L ${cx - 34} ${SLENDER_FLOOR_Y - 18} L ${cx - 8} ${SLENDER_FLOOR_Y - 18} L ${cx - 4} ${waistY + 44} Z`}
          fill="#0a0c11"
          stroke={INK}
          strokeWidth="3.6"
        />
        <path
          d={`M ${cx + 4} ${waistY + 44} L ${cx + 8} ${SLENDER_FLOOR_Y - 18} L ${cx + 34} ${SLENDER_FLOOR_Y - 18} L ${cx + 42} ${waistY + 18} Z`}
          fill="#0f121a"
          stroke={INK}
          strokeWidth="3.6"
        />
        {/* Pliegue vertical de planchado en pantalones */}
        <path d={`M ${cx - 22} ${waistY + 46} L ${cx - 20} ${SLENDER_FLOOR_Y - 26}`} stroke="#1f2533" strokeWidth="2.4" />
        <path d={`M ${cx + 22} ${waistY + 46} L ${cx + 20} ${SLENDER_FLOOR_Y - 26}`} stroke="#272f40" strokeWidth="2.4" />
        {/* Rim light lateral en pierna derecha */}
        <path d={`M ${cx + 39} ${waistY + 26} L ${cx + 32} ${SLENDER_FLOOR_Y - 20}`} stroke={rimLightColor} strokeWidth="2.6" opacity="0.62" />
        {/* Zapatos de vestir negros afilados */}
        <path d={`M ${cx - 38} ${SLENDER_FLOOR_Y - 20} L ${cx - 6} ${SLENDER_FLOOR_Y - 18} L ${cx - 2} ${SLENDER_FLOOR_Y} L ${cx - 46} ${SLENDER_FLOOR_Y} Q ${cx - 48} ${SLENDER_FLOOR_Y - 12} ${cx - 38} ${SLENDER_FLOOR_Y - 20} Z`} fill="#07080c" stroke={INK} strokeWidth="3" />
        <path d={`M ${cx + 6} ${SLENDER_FLOOR_Y - 18} L ${cx + 38} ${SLENDER_FLOOR_Y - 20} Q ${cx + 48} ${SLENDER_FLOOR_Y - 12} ${cx + 46} ${SLENDER_FLOOR_Y} L ${cx + 2} ${SLENDER_FLOOR_Y} Z`} fill="#0d1017" stroke={INK} strokeWidth="3" />
      </g>

      {/* Torso alargado de traje sastre impecable */}
      <g>
        <path
          d={`M ${cx - 72} ${shY - 10}
             Q ${cx} ${shY - 28} ${cx + 72} ${shY - 10}
             L ${cx + 64} ${shY + 34}
             L ${cx + 44} ${waistY + 36}
             L ${cx} ${waistY + 48}
             L ${cx - 44} ${waistY + 36}
             L ${cx - 64} ${shY + 34} Z`}
          fill="#0c0f15"
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Sombra lateral izquierda y volumen de pecho 2.5D */}
        <path d={`M ${cx - 70} ${shY - 8} L ${cx - 26} ${shY - 2} L ${cx - 22} ${waistY + 38} L ${cx - 44} ${waistY + 34} L ${cx - 62} ${shY + 34} Z`} fill="#07090d" />
        {/* Triángulo de camisa blanca impecable */}
        <path d={`M ${cx - 26} ${shY - 14} L ${cx + 26} ${shY - 14} L ${cx} ${shY + 86} Z`} fill="#f1f5f9" stroke={INK} strokeWidth="2.8" />
        {/* Solapas del cuello de camisa */}
        <path d={`M ${cx - 24} ${shY - 14} L ${cx - 6} ${shY + 12} L ${cx - 18} ${shY + 14} Z`} fill="#cbd5e1" stroke={INK} strokeWidth="2" />
        <path d={`M ${cx + 24} ${shY - 14} L ${cx + 6} ${shY + 12} L ${cx + 18} ${shY + 14} Z`} fill="#e2e8f0" stroke={INK} strokeWidth="2" />
        {/* Corbata oscura/carmesí profundo */}
        <path
          d={`M ${cx - 7} ${shY + 2} L ${cx + 7} ${shY + 2} L ${cx + 10} ${shY + 76} L ${cx} ${shY + 96} L ${cx - 10} ${shY + 76} Z`}
          fill="#7f1d1d"
          stroke={INK}
          strokeWidth="2.4"
        />
        <path d={`M ${cx - 6} ${shY - 4} L ${cx + 6} ${shY - 4} L ${cx + 5} ${shY + 8} L ${cx - 5} ${shY + 8} Z`} fill="#991b1b" stroke={INK} strokeWidth="2" />
        <path d={`M ${cx + 2} ${shY + 14} L ${cx + 4} ${shY + 72}`} stroke="#dc2626" strokeWidth="1.8" opacity="0.55" />
        {/* Solapas estructuradas del saco negro */}
        <path
          d={`M ${cx - 28} ${shY - 14} L ${cx - 48} ${shY + 22} L ${cx - 32} ${shY + 32} L ${cx - 42} ${shY + 46} L ${cx - 2} ${shY + 104} L ${cx - 16} ${shY + 12} Z`}
          fill="#171c26"
          stroke={INK}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d={`M ${cx + 28} ${shY - 14} L ${cx + 48} ${shY + 22} L ${cx + 32} ${shY + 32} L ${cx + 42} ${shY + 46} L ${cx + 2} ${shY + 104} L ${cx + 16} ${shY + 12} Z`}
          fill="#1e2433"
          stroke={INK}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Botones, costuras de sastrería, bolsillos con solapa y pañuelo */}
        <circle cx={cx} cy={shY + 118} r="4.2" fill="#273043" stroke={INK} strokeWidth="1.8" />
        <circle cx={cx} cy={shY + 150} r="4.2" fill="#273043" stroke={INK} strokeWidth="1.8" />
        <path d={`M ${cx + 24} ${shY + 44} L ${cx + 46} ${shY + 40} L ${cx + 40} ${shY + 50} L ${cx + 24} ${shY + 50} Z`} fill="#e2e8f0" stroke={INK} strokeWidth="1.8" />
        {/* Costuras de entalle y solapas de bolsillos inferiores */}
        <path d={`M ${cx - 46} ${shY + 56} Q ${cx - 34} ${shY + 120} ${cx - 38} ${waistY + 26}`} stroke="#1e2433" strokeWidth="2.2" fill="none" opacity="0.7" />
        <path d={`M ${cx + 46} ${shY + 56} Q ${cx + 34} ${shY + 120} ${cx + 38} ${waistY + 26}`} stroke="#252d40" strokeWidth="2.2" fill="none" opacity="0.7" />
        <path d={`M ${cx - 46} ${waistY - 38} L ${cx - 16} ${waistY - 32} L ${cx - 18} ${waistY - 22} L ${cx - 48} ${waistY - 28} Z`} fill="#151923" stroke={INK} strokeWidth="2.2" />
        <path d={`M ${cx + 16} ${waistY - 32} L ${cx + 46} ${waistY - 38} L ${cx + 48} ${waistY - 28} L ${cx + 18} ${waistY - 22} Z`} fill="#191f2b" stroke={INK} strokeWidth="2.2" />
        {/* Abertura inferior del saco */}
        <path d={`M ${cx} ${shY + 158} L ${cx} ${waistY + 46}`} stroke={INK} strokeWidth="3" />
        <path d={`M ${cx - 44} ${waistY + 34} L ${cx - 2} ${waistY + 46} L ${cx + 44} ${waistY + 34}`} stroke="#1e293b" strokeWidth="2.2" fill="none" opacity="0.65" />
        {/* Pliegues de tensión en hombreras y mangas */}
        <path d={`M ${cx - 64} ${shY + 10} Q ${cx - 48} ${shY + 28} ${cx - 56} ${shY + 52}`} stroke="#1f2533" strokeWidth="2.2" fill="none" opacity="0.6" />
        <path d={`M ${cx + 64} ${shY + 10} Q ${cx + 48} ${shY + 28} ${cx + 56} ${shY + 52}`} stroke="#2a3245" strokeWidth="2.2" fill="none" opacity="0.65" />
        {/* Zarcillos / hebras finas secundarias de sombra */}
        <path d={`M ${cx - 52} ${shY + 44} C ${cx - 110} ${shY + 16 + tendrilWave2}, ${cx - 154} ${shY - 20}, ${cx - 196} ${shY - 54}`} stroke="#0b0f18" strokeWidth="5.5" strokeLinecap="round" fill="none" opacity="0.8" />
        <path d={`M ${cx + 52} ${shY + 44} C ${cx + 110} ${shY + 16 - tendrilWave2}, ${cx + 154} ${shY - 20}, ${cx + 196} ${shY - 54}`} stroke="#0b0f18" strokeWidth="5.5" strokeLinecap="round" fill="none" opacity="0.8" />
        <path d={`M ${cx - 46} ${shY + 96} C ${cx - 104} ${shY + 112 + tendrilWave1}, ${cx - 144} ${shY + 166}, ${cx - 186} ${shY + 188}`} stroke="#0b0f18" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.75" />
        <path d={`M ${cx + 46} ${shY + 96} C ${cx + 104} ${shY + 112 - tendrilWave1}, ${cx + 144} ${shY + 166}, ${cx + 186} ${shY + 188}`} stroke="#0b0f18" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.75" />
        {/* Falanges oscuras sutiles en dedos largos y sombras de cuello */}
        <path d={`M ${cx - 12} ${shY - 26} Q ${cx} ${shY - 18} ${cx + 12} ${shY - 26}`} stroke="#94a3b8" strokeWidth="2" fill="none" opacity="0.65" />
        <path d={`M ${cx - 98} ${waistY + 166} L ${cx - 68} ${waistY + 166}`} stroke="#94a3b8" strokeWidth="1.6" opacity="0.55" />
        <path d={`M ${cx + 68} ${waistY + 166} L ${cx + 98} ${waistY + 166}`} stroke="#94a3b8" strokeWidth="1.6" opacity="0.55" />
        {/* Rim light del farol / fuego sobre hombro y borde del traje */}
        <path d={`M ${cx + 18} ${shY - 20} L ${cx + 71} ${shY - 8} L ${cx + 62} ${shY + 36} L ${cx + 44} ${waistY + 32}`} stroke={rimLightColor} strokeWidth="3.4" strokeLinecap="round" fill="none" opacity="0.82" />
      </g>

      {/* Brazos desproporcionadamente largos y manos blancas huesudas */}
      <g>
        {/* Brazo izquierdo */}
        <path
          d={`M ${cx - 66} ${shY + 6} Q ${cx - 94} ${shY + 154} ${cx - 84} ${waistY + 118}`}
          stroke={INK}
          strokeWidth="30"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${cx - 66} ${shY + 6} Q ${cx - 94} ${shY + 154} ${cx - 84} ${waistY + 118}`}
          stroke="#0b0e14"
          strokeWidth="23"
          strokeLinecap="round"
          fill="none"
        />
        {/* Puño blanco izquierdo */}
        <path d={`M ${cx - 94} ${waistY + 108} L ${cx - 72} ${waistY + 106} L ${cx - 72} ${waistY + 124} L ${cx - 94} ${waistY + 126} Z`} fill="#e2e8f0" stroke={INK} strokeWidth="2.6" />
        {/* Mano blanca izquierda con dedos alargados */}
        <g transform={`translate(${cx - 84}, ${waistY + 126})`}>
          <path d="M -11 0 L 11 0 L 14 26 L -14 26 Z" fill="#eef2f6" stroke={INK} strokeWidth="2.6" />
          <path d="M -12 24 L -18 62 M -5 26 L -8 70 M 3 26 L 4 72 M 11 24 L 16 60" stroke={INK} strokeWidth="6.5" strokeLinecap="round" />
          <path d="M -12 24 L -18 62 M -5 26 L -8 70 M 3 26 L 4 72 M 11 24 L 16 60" stroke="#f1f5f9" strokeWidth="3.6" strokeLinecap="round" />
        </g>

        {/* Brazo derecho */}
        <path
          d={`M ${cx + 66} ${shY + 6} Q ${cx + 96} ${shY + 154} ${cx + 86} ${waistY + 118}`}
          stroke={INK}
          strokeWidth="30"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${cx + 66} ${shY + 6} Q ${cx + 96} ${shY + 154} ${cx + 86} ${waistY + 118}`}
          stroke="#10141d"
          strokeWidth="23"
          strokeLinecap="round"
          fill="none"
        />
        <path d={`M ${cx + 76} ${shY + 24} Q ${cx + 104} ${shY + 154} ${cx + 94} ${waistY + 106}`} stroke={rimLightColor} strokeWidth="2.8" fill="none" opacity="0.72" />
        {/* Puño blanco derecho */}
        <path d={`M ${cx + 72} ${waistY + 106} L ${cx + 94} ${waistY + 108} L ${cx + 94} ${waistY + 126} L ${cx + 72} ${waistY + 124} Z`} fill="#f1f5f9" stroke={INK} strokeWidth="2.6" />
        {/* Mano blanca derecha con dedos alargados */}
        <g transform={`translate(${cx + 84}, ${waistY + 126})`}>
          <path d="M -11 0 L 11 0 L 14 26 L -14 26 Z" fill="#f8fafc" stroke={INK} strokeWidth="2.6" />
          <path d="M -11 24 L -16 60 M -3 26 L -4 72 M 5 26 L 8 70 M 12 24 L 18 62" stroke={INK} strokeWidth="6.5" strokeLinecap="round" />
          <path d="M -11 24 L -16 60 M -3 26 L -4 72 M 5 26 L 8 70 M 12 24 L 18 62" stroke="#f8fafc" strokeWidth="3.6" strokeLinecap="round" />
        </g>
      </g>

      {/* Cuello pálido alargado y Rostro Ovalado Blanco Completamente Liso */}
      <g>
        <path
          d={`M ${cx - 14} ${shY - 38} L ${cx + 14} ${shY - 38} L ${cx + 17} ${shY - 8} L ${cx - 17} ${shY - 8} Z`}
          fill="#d7dee8"
          stroke={INK}
          strokeWidth="3.2"
        />
        {/* Cabeza ovalada lisa sin ningún rasgo facial */}
        <path
          d={`M ${cx - 38} ${headY - 8}
             C ${cx - 40} ${headY - 62}, ${cx + 40} ${headY - 62}, ${cx + 38} ${headY - 8}
             C ${cx + 36} ${headY + 34}, ${cx + 18} ${headY + 58}, ${cx} ${headY + 60}
             C ${cx - 18} ${headY + 58}, ${cx - 36} ${headY + 34}, ${cx - 38} ${headY - 8} Z`}
          fill="#f1f5f9"
          stroke={INK}
          strokeWidth="4"
        />
        {/* Sombra volumétrica 2.5D sutil en sien/mejilla izquierda (mantiene lisura inquietante) */}
        <path
          d={`M ${cx - 36} ${headY - 6} C ${cx - 37} ${headY - 46}, ${cx - 14} ${headY - 56}, ${cx - 4} ${headY - 54} C ${cx - 18} ${headY - 36}, ${cx - 22} ${headY + 24}, ${cx - 2} ${headY + 57} C ${cx - 20} ${headY + 54}, ${cx - 34} ${headY + 32}, ${cx - 36} ${headY - 6} Z`}
          fill="#cbd5e1"
          opacity="0.72"
        />
        {/* Contorno luminoso direccional (farol o fuego) en lado derecho del cráneo liso */}
        <path
          d={`M ${cx + 12} ${headY - 52} C ${cx + 32} ${headY - 42}, ${cx + 38} ${headY - 12}, ${cx + 32} ${headY + 28}`}
          stroke={rimLightColor}
          strokeWidth="3.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.86"
        />
        {/* Brillo especular frío superior */}
        <path
          d={`M ${cx - 4} ${headY - 46} Q ${cx + 12} ${headY - 44} ${cx + 22} ${headY - 26}`}
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          opacity="0.75"
        />
      </g>
    </g>
  );
};
