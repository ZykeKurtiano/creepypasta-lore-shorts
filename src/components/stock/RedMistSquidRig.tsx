import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

/**
 * RedMistSquidRig v12 — Entidad VIP 2.5D Studio Grade (95–130 <path>).
 *
 * Personaje cefalópodo verde-azulado desaturado con degradados Studio Grade,
 * halo de contraluz (Backlight Halo) y 5 modos narrativos:
 *   - "clarinet_stage": concierto con clarinete y caída física al fallar
 *   - "bed_weeping": sentado encorvado llorando en la cama y apartando tentáculos
 *   - "redmist_stare": primer plano de alto impacto con ojos inyectados y lágrimas rojas (sin gore)
 *   - "fnf_doomsday": versión Mistful Crimson Morning con micrófono y poses rítmicas
 *   - "amateur_cel_retake": acetato pintado a mano estilo documental Raroy 2005
 */
export type RedMistSquidMode =
  | "clarinet_stage"
  | "bed_weeping"
  | "redmist_stare"
  | "fnf_doomsday"
  | "amateur_cel_retake";

export type FnfPose = "idle" | "left" | "down" | "up" | "right";

export interface RedMistSquidRigProps {
  mode?: RedMistSquidMode;
  x?: number;
  y?: number;
  scale?: number;
  /** 0 = tocando normalmente; 1 = clarinete soltado cayendo + pánico */
  clarinetDropProgress?: number;
  /** 0 = rostro cubierto llorando; 1 = tentáculos bajando revelando mirada */
  handsOpenProgress?: number;
  /** 0..1 intensidad de venas, brillo carmesí y lágrimas rojas */
  redMistIntensity?: number;
  /** Pose rítmica activa en modo fnf_doomsday */
  fnfPose?: FnfPose;
  /** Color del halo de contraluz (Backlight Halo) */
  backlightColor?: string;
  /** Intensidad 0..1 del halo de contraluz */
  backlightIntensity?: number;
  frameOverride?: number;
}

const INK = "#080c10";

export const RedMistSquidRig: React.FC<RedMistSquidRigProps> = ({
  mode = "clarinet_stage",
  x = 0,
  y = 0,
  scale = 1,
  clarinetDropProgress = 0,
  handsOpenProgress = 0,
  redMistIntensity = 0.85,
  fnfPose = "idle",
  backlightColor,
  backlightIntensity = 0.72,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const uid = `rm-squid-${mode}`;
  const isCel = mode === "amateur_cel_retake";
  const isStare = mode === "redmist_stare";
  const isFnf = mode === "fnf_doomsday";
  const isBed = mode === "bed_weeping";

  // Micro-respiración y vida continua determinista (CERO shake)
  const breath = Math.sin(frame * (isFnf ? 0.24 : 0.08)) * (isFnf ? 4.5 : 2.6);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.14);

  // Colores Studio Grade por modo
  const skinLight = isCel
    ? "#7b9e95"
    : isStare || isFnf
      ? "#5f8580"
      : isBed
        ? "#638a85"
        : "#7caea6";
  const skinMid = isCel
    ? "#5b7d75"
    : isStare || isFnf
      ? "#3f605d"
      : isBed
        ? "#456865"
        : "#5c8c85";
  const skinDark = isCel
    ? "#364d48"
    : isStare || isFnf
      ? "#1e3333"
      : "#2a4543";
  const shirtLight = isCel ? "#8c613c" : isStare || isFnf ? "#694127" : "#8f5b34";
  const shirtDark = isCel ? "#4a301c" : "#3a2113";

  const haloCol =
    backlightColor ??
    (isStare || isFnf
      ? "#dc2626"
      : isCel
        ? "#94a3b8"
        : isBed
          ? "#991b1b"
          : "#38bdf8");

  // Offset de pose FNF
  const fnfOffset = (() => {
    if (!isFnf) return { dx: 0, dy: 0, rot: 0, mouthOpen: 0 };
    switch (fnfPose) {
      case "left":
        return { dx: -18, dy: 4, rot: -6, mouthOpen: 1 };
      case "right":
        return { dx: 18, dy: 4, rot: 6, mouthOpen: 1 };
      case "up":
        return { dx: 0, dy: -16, rot: 0, mouthOpen: 1.15 };
      case "down":
        return { dx: 0, dy: 18, rot: -2, mouthOpen: 0.9 };
      default:
        return { dx: 0, dy: breath * 0.8, rot: Math.sin(frame * 0.12) * 1.5, mouthOpen: 0.25 };
    }
  })();

  // Parámetros del clarinete cayendo con gravedad en modo clarinet_stage
  const dropClamped = Math.max(0, Math.min(1, clarinetDropProgress));
  const clarinetDropY = dropClamped * dropClamped * 240;
  const clarinetDropRot = interpolate(dropClamped, [0, 0.7, 1], [-18, 42, 74]);
  const panicLevel = interpolate(dropClamped, [0.05, 0.35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Lágrimas rojas animadas deterministamente
  const tearSlide1 = (frame * 1.35) % 42;
  const tearSlide2 = ((frame * 1.15) + 19) % 46;

  // Render especial de alto impacto para primer plano: redmist_stare (80+ paths detallados)
  if (isStare) {
    const rmi = Math.max(0, Math.min(1, redMistIntensity));
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        <defs>
          <radialGradient id={`${uid}-halo`} cx="50%" cy="46%" r="54%">
            <stop offset="0%" stopColor={haloCol} stopOpacity={0.52 * backlightIntensity} />
            <stop offset="55%" stopColor="#7f1d1d" stopOpacity={0.24 * backlightIntensity} />
            <stop offset="100%" stopColor="#050608" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${uid}-headGrad`} cx="48%" cy="32%" r="68%">
            <stop offset="0%" stopColor={skinLight} />
            <stop offset="55%" stopColor={skinMid} />
            <stop offset="100%" stopColor={skinDark} />
          </radialGradient>
          <linearGradient id={`${uid}-noseGrad`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={skinLight} />
            <stop offset="65%" stopColor={skinMid} />
            <stop offset="100%" stopColor={skinDark} />
          </linearGradient>
          <radialGradient id={`${uid}-irisRed`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#090203" />
            <stop offset="28%" stopColor="#450a0a" />
            <stop offset="58%" stopColor="#dc2626" />
            <stop offset="82%" stopColor="#7f1d1d" />
            <stop offset="100%" stopColor="#1c0406" />
          </radialGradient>
          <radialGradient id={`${uid}-socketGrad`} cx="50%" cy="50%" r="54%">
            <stop offset="0%" stopColor="#090305" />
            <stop offset="72%" stopColor="#1e0a0e" />
            <stop offset="100%" stopColor={skinDark} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-shirtGrad`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={shirtLight} />
            <stop offset="100%" stopColor={shirtDark} />
          </linearGradient>
          <linearGradient id={`${uid}-tearGrad`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#991b1b" />
            <stop offset="60%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#450a0a" />
          </linearGradient>
        </defs>

        {/* Backlight Halo carmesí */}
        <circle cx="240" cy="310" r="265" fill={`url(#${uid}-halo)`} />

        {/* Hombros y camisa marrón en penumbra */}
        <g transform={`translate(0, ${breath * 0.5})`}>
          <path
            d="M 102 640 C 106 555, 134 504, 186 490 L 294 490 C 346 504, 374 555, 378 640 Z"
            fill={`url(#${uid}-shirtGrad)`}
            stroke={INK}
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path d="M 110 638 C 122 572, 152 522, 192 504 L 182 638 Z" fill="#1b0d07" opacity="0.55" />
          <path d="M 370 638 C 358 572, 328 522, 288 504 L 298 638 Z" fill="#1b0d07" opacity="0.6" />
          <path d="M 186 490 L 218 538 L 240 516 L 262 538 L 294 490 Z" fill="#4f2d18" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M 240 516 L 240 636" stroke={INK} strokeWidth="4" opacity="0.7" />
          <path d="M 148 566 Q 178 584 202 574" stroke={INK} strokeWidth="3" fill="none" opacity="0.45" />
          <path d="M 332 566 Q 302 584 278 574" stroke={INK} strokeWidth="3" fill="none" opacity="0.45" />

          {/* Cuello tenso con tendones */}
          <path d="M 206 436 L 200 512 Q 240 532 280 512 L 274 436 Z" fill={skinDark} stroke={INK} strokeWidth="5.5" />
          <path d="M 216 456 Q 222 486 218 512" stroke="#101d1d" strokeWidth="3.5" fill="none" opacity="0.7" />
          <path d="M 264 456 Q 258 486 262 512" stroke="#101d1d" strokeWidth="3.5" fill="none" opacity="0.7" />
          <path d="M 238 468 L 238 510" stroke="#101d1d" strokeWidth="2.8" opacity="0.45" />

          {/* Cabeza cefalópoda voluminosa Studio Grade */}
          <path
            d="M 118 228 C 82 146, 128 52, 240 52 C 352 52, 398 146, 362 228 C 344 268, 332 296, 330 342 C 328 398, 306 446, 240 456 C 174 446, 152 398, 150 342 C 148 296, 136 268, 118 228 Z"
            fill={`url(#${uid}-headGrad)`}
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />

          {/* Borde de contraluz rojo carmesí alrededor del cráneo */}
          <path
            d="M 122 216 C 92 146, 134 62, 240 60 C 346 62, 388 146, 358 216"
            stroke="#ef4444"
            strokeWidth="4.5"
            fill="none"
            opacity={0.42 + pulse * 0.24}
          />

          {/* Sombras faciales profundas (pómulos hundidos y sienes) */}
          <path d="M 118 228 C 102 180, 112 118, 156 86 C 134 134, 136 188, 156 248 L 154 344 C 160 398, 184 434, 212 448 C 166 436, 152 392, 150 342 C 148 296, 136 268, 118 228 Z" fill="#132222" opacity="0.68" />
          <path d="M 362 228 C 378 180, 368 118, 324 86 C 346 134, 344 188, 324 248 L 326 344 C 320 398, 296 434, 268 448 C 314 436, 328 392, 330 342 C 332 296, 344 268, 362 228 Z" fill="#0d1819" opacity="0.72" />
          <path d="M 164 332 Q 180 356 172 392" stroke="#162828" strokeWidth="5" fill="none" opacity="0.65" />
          <path d="M 316 332 Q 300 356 308 392" stroke="#162828" strokeWidth="5" fill="none" opacity="0.65" />

          {/* Arrugas y poros frontales hiperdetallados */}
          <path d="M 176 116 Q 240 100 304 116" stroke="#182b2b" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.72" />
          <path d="M 162 138 Q 240 124 318 138" stroke="#182b2b" strokeWidth="4.2" strokeLinecap="round" fill="none" opacity="0.8" />
          <path d="M 188 158 Q 240 148 292 158" stroke="#182b2b" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.7" />
          <path d="M 148 164 Q 160 154 172 166" stroke="#1e3535" strokeWidth="2.6" fill="none" opacity="0.6" />
          <path d="M 332 164 Q 320 154 308 166" stroke="#1e3535" strokeWidth="2.6" fill="none" opacity="0.6" />
          <path d="M 156 96 Q 168 88 180 94" stroke="#8ab5ae" strokeWidth="3" fill="none" opacity="0.28" />
          <path d="M 296 90 Q 312 96 322 108" stroke="#8ab5ae" strokeWidth="2.8" fill="none" opacity="0.22" />

          {/* Cuencas oculares hundidas sombrías */}
          <path d="M 150 228 C 150 184, 224 184, 228 232 C 230 282, 152 292, 150 228 Z" fill={`url(#${uid}-socketGrad)`} />
          <path d="M 330 228 C 330 184, 256 184, 252 232 C 250 282, 328 292, 330 228 Z" fill={`url(#${uid}-socketGrad)`} />

          {/* Ojo Izquierdo Hiperdetallado con iris carmesí y venas sutiles */}
          <path
            d="M 160 226 C 160 194, 220 194, 222 230 C 222 268, 160 272, 160 226 Z"
            fill="#14080a"
            stroke={INK}
            strokeWidth="4.5"
          />
          <path
            d="M 166 226 C 167 202, 215 202, 216 230 C 216 260, 166 262, 166 226 Z"
            fill="#2b1216"
          />
          {/* Capilares rojos sutiles en esclerótica oscura */}
          <path d="M 167 222 Q 176 224 181 228" stroke="#dc2626" strokeWidth="1.8" fill="none" opacity={0.75 * rmi} />
          <path d="M 170 242 Q 179 238 184 236" stroke="#b91c1c" strokeWidth="1.5" fill="none" opacity={0.7 * rmi} />
          <path d="M 214 220 Q 207 224 203 227" stroke="#dc2626" strokeWidth="1.7" fill="none" opacity={0.75 * rmi} />
          <path d="M 213 244 Q 205 240 201 236" stroke="#b91c1c" strokeWidth="1.5" fill="none" opacity={0.7 * rmi} />
          <path d="M 190 205 Q 192 212 192 216" stroke="#ef4444" strokeWidth="1.4" fill="none" opacity={0.6 * rmi} />
          {/* Iris carmesí inyectado + pupila fija */}
          <circle cx="192" cy="231" r="19" fill={`url(#${uid}-irisRed)`} stroke="#450a0a" strokeWidth="2" />
          <path d="M 192 214 L 192 221 M 192 241 L 192 248 M 175 231 L 182 231 M 202 231 L 209 231" stroke="#fca5a5" strokeWidth="1.2" opacity={0.55 * rmi} />
          <path d="M 180 219 L 185 224 M 199 238 L 204 243 M 204 219 L 199 224 M 185 238 L 180 243" stroke="#ef4444" strokeWidth="1.2" opacity={0.65 * rmi} />
          <circle cx="192" cy="231" r="7.5" fill="#030102" />
          <circle cx="187" cy="225" r="3.4" fill="#fee2e2" opacity="0.88" />
          <circle cx="198" cy="236" r="1.6" fill="#fecaca" opacity="0.65" />

          {/* Ojo Derecho Hiperdetallado */}
          <path
            d="M 320 226 C 320 194, 260 194, 258 230 C 258 268, 320 272, 320 226 Z"
            fill="#14080a"
            stroke={INK}
            strokeWidth="4.5"
          />
          <path
            d="M 314 226 C 313 202, 265 202, 264 230 C 264 260, 314 262, 314 226 Z"
            fill="#2b1216"
          />
          <path d="M 313 222 Q 304 224 299 228" stroke="#dc2626" strokeWidth="1.8" fill="none" opacity={0.75 * rmi} />
          <path d="M 310 242 Q 301 238 296 236" stroke="#b91c1c" strokeWidth="1.5" fill="none" opacity={0.7 * rmi} />
          <path d="M 266 220 Q 273 224 277 227" stroke="#dc2626" strokeWidth="1.7" fill="none" opacity={0.75 * rmi} />
          <path d="M 267 244 Q 275 240 279 236" stroke="#b91c1c" strokeWidth="1.5" fill="none" opacity={0.7 * rmi} />
          <path d="M 290 205 Q 288 212 288 216" stroke="#ef4444" strokeWidth="1.4" fill="none" opacity={0.6 * rmi} />
          <circle cx="288" cy="231" r="19" fill={`url(#${uid}-irisRed)`} stroke="#450a0a" strokeWidth="2" />
          <path d="M 288 214 L 288 221 M 288 241 L 288 248 M 271 231 L 278 231 M 298 231 L 305 231" stroke="#fca5a5" strokeWidth="1.2" opacity={0.55 * rmi} />
          <path d="M 276 219 L 281 224 M 295 238 L 300 243 M 300 219 L 295 224 M 281 238 L 276 243" stroke="#ef4444" strokeWidth="1.2" opacity={0.65 * rmi} />
          <circle cx="288" cy="231" r="7.5" fill="#030102" />
          <circle cx="283" cy="225" r="3.4" fill="#fee2e2" opacity="0.88" />
          <circle cx="294" cy="236" r="1.6" fill="#fecaca" opacity="0.65" />

          {/* Párpados pesados y ojeras profundas */}
          <path d="M 155 212 Q 192 194 226 214" stroke={INK} strokeWidth="5.5" strokeLinecap="round" fill="none" />
          <path d="M 325 212 Q 288 194 254 214" stroke={INK} strokeWidth="5.5" strokeLinecap="round" fill="none" />
          <path d="M 158 266 Q 190 282 220 268" stroke="#182b2b" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M 322 266 Q 290 282 260 268" stroke="#182b2b" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M 164 278 Q 190 292 214 282" stroke="#122121" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.72" />
          <path d="M 316 278 Q 290 292 266 282" stroke="#122121" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.72" />

          {/* Cejas pesadas caídas con angustia */}
          <path d="M 148 198 Q 190 176 229 196" stroke={INK} strokeWidth="7.5" strokeLinecap="round" fill="none" />
          <path d="M 332 198 Q 290 176 251 196" stroke={INK} strokeWidth="7.5" strokeLinecap="round" fill="none" />
          <path d="M 232 194 L 236 214 M 248 194 L 244 214" stroke="#152626" strokeWidth="3" strokeLinecap="round" />

          {/* Lágrimas rojas brillantes bajando por las mejillas (estilizadas, sin gore) */}
          {rmi > 0.15 && (
            <g opacity={rmi}>
              <path
                d="M 176 264 C 174 294, 178 322, 175 358 C 173 368, 183 368, 183 358 C 184 322, 184 294, 186 264 Z"
                fill={`url(#${uid}-tearGrad)`}
              />
              <path
                d="M 200 266 C 199 286, 202 308, 200 326 C 199 334, 206 334, 206 326 C 207 308, 206 286, 207 266 Z"
                fill={`url(#${uid}-tearGrad)`}
                opacity="0.82"
              />
              <path
                d="M 294 264 C 296 294, 294 328, 296 364 C 297 374, 306 374, 305 364 C 304 328, 304 294, 304 264 Z"
                fill={`url(#${uid}-tearGrad)`}
              />
              <path
                d="M 274 266 C 275 288, 272 306, 274 322 C 275 330, 281 330, 281 322 C 280 306, 281 288, 281 266 Z"
                fill={`url(#${uid}-tearGrad)`}
                opacity="0.8"
              />
              {/* Gota deslizándose suavemente */}
              <path
                d={`M 179 ${286 + tearSlide1} Q 174 ${298 + tearSlide1} 179 ${303 + tearSlide1} Q 184 ${298 + tearSlide1} 179 ${286 + tearSlide1} Z`}
                fill="#ef4444"
              />
              <path
                d={`M 300 ${282 + tearSlide2} Q 295 ${294 + tearSlide2} 300 ${299 + tearSlide2} Q 305 ${294 + tearSlide2} 300 ${282 + tearSlide2} Z`}
                fill="#ef4444"
              />
              <path d="M 178 274 L 178 338" stroke="#fca5a5" strokeWidth="1.5" opacity="0.45" />
              <path d="M 299 274 L 299 342" stroke="#fca5a5" strokeWidth="1.5" opacity="0.45" />
            </g>
          )}

          {/* Nariz cefalópoda larga y caída con sombreado 2.5D */}
          <path
            d="M 225 244 C 216 286, 200 338, 206 374 C 212 404, 268 404, 274 374 C 280 338, 264 286, 255 244 C 248 238, 232 238, 225 244 Z"
            fill={`url(#${uid}-noseGrad)`}
            stroke={INK}
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          <path
            d="M 218 272 C 210 314, 206 356, 214 382 C 224 396, 240 398, 244 394 C 226 382, 222 332, 228 274 Z"
            fill="#192f2e"
            opacity="0.62"
          />
          <path d="M 248 270 Q 258 320 256 362" stroke="#9ec4bd" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.28" />

          {/* Boca tensa entreabierta con pliegues nasolabiales profundos */}
          <path d="M 178 394 Q 204 376 218 392" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M 302 394 Q 276 376 262 392" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
          <path
            d="M 186 410 Q 240 392 294 410 Q 240 426 186 410 Z"
            fill="#14080a"
            stroke={INK}
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path d="M 202 409 Q 240 403 278 409" stroke="#cbd5e1" strokeWidth="2.4" fill="none" opacity="0.38" />
          <path d="M 214 434 Q 240 442 266 434" stroke="#182b2b" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </g>
      </g>
    );
  }

  // Cuerpo completo / 3/4 para: clarinet_stage, bed_weeping, fnf_doomsday, amateur_cel_retake
  const isWeepingCovered = isBed && handsOpenProgress < 0.85;
  const openT = Math.max(0, Math.min(1, handsOpenProgress));
  const headDropY = isBed ? interpolate(openT, [0, 1], [18, 4]) : fnfOffset.dy * 0.4;
  const torsoLeanRot = isBed ? 6 : fnfOffset.rot;

  const eyeIrisColor =
    isFnf || (isBed && openT > 0.35) || (mode === "clarinet_stage" && panicLevel > 0.5)
      ? "#dc2626"
      : isCel
        ? "#7f1d1d"
        : "#78350f";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <radialGradient id={`${uid}-halo`} cx="50%" cy="44%" r="52%">
          <stop offset="0%" stopColor={haloCol} stopOpacity={0.48 * backlightIntensity} />
          <stop offset="60%" stopColor={haloCol} stopOpacity={0.14 * backlightIntensity} />
          <stop offset="100%" stopColor="#050608" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-skin`} cx="45%" cy="32%" r="65%">
          <stop offset="0%" stopColor={skinLight} />
          <stop offset="58%" stopColor={skinMid} />
          <stop offset="100%" stopColor={skinDark} />
        </radialGradient>
        <linearGradient id={`${uid}-shirt`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={shirtLight} />
          <stop offset="100%" stopColor={shirtDark} />
        </linearGradient>
        <linearGradient id={`${uid}-clarinet`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1e222a" />
          <stop offset="50%" stopColor="#333b48" />
          <stop offset="100%" stopColor="#0b0d12" />
        </linearGradient>
      </defs>

      {/* Halo de contraluz Studio Grade */}
      <circle cx="240" cy="300" r="235" fill={`url(#${uid}-halo)`} />

      {/* Niebla carmesí envolvente en modo FNF */}
      {isFnf && (
        <g opacity={0.55 + pulse * 0.25}>
          <path d="M 60 540 Q 140 480 230 520 Q 330 560 420 500 L 440 620 L 40 620 Z" fill="#7f1d1d" opacity="0.55" />
          <path d="M 88 470 Q 160 420 240 456 Q 320 492 396 446" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.32" />
          <path d="M 70 360 Q 110 310 92 246" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.28" />
          <path d="M 408 356 Q 372 302 392 238" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.28" />
        </g>
      )}

      {/* Marco y perforaciones de acetato artesanal en modo amateur_cel_retake */}
      {isCel && (
        <g opacity="0.42">
          <rect x="34" y="24" width="412" height="632" rx="4" fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="14 8" />
          <circle cx="140" cy="44" r="7" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
          <rect x="220" y="37" width="40" height="14" rx="7" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
          <circle cx="340" cy="44" r="7" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
          <path d="M 54 112 L 424 106 M 62 560 L 418 572" stroke="#cbd5e1" strokeWidth="1.2" opacity="0.3" />
        </g>
      )}

      {/* Sombra de contacto firme en el suelo/cama */}
      <ellipse cx="240" cy={isBed ? 574 : 626} rx={isBed ? 112 : 96} ry={16} fill="#040609" opacity="0.62" />

      <g transform={`translate(${fnfOffset.dx}, ${breath * 0.65}) rotate(${torsoLeanRot} 240 460)`}>
        {/* 4 Tentáculos inferiores anclados al torso */}
        <g>
          {/* Tentáculo trasero izq */}
          <path
            d={
              isBed
                ? "M 206 472 C 186 516, 174 552, 160 572 C 154 580, 174 584, 184 574 C 198 552, 210 518, 220 478 Z"
                : "M 208 468 C 196 524, 176 574, 166 616 C 164 628, 192 630, 196 616 C 204 576, 218 526, 224 474 Z"
            }
            fill={skinDark}
            stroke={INK}
            strokeWidth="4.8"
            strokeLinejoin="round"
          />
          {/* Tentáculo trasero der */}
          <path
            d={
              isBed
                ? "M 274 472 C 294 516, 306 552, 320 572 C 326 580, 306 584, 296 574 C 282 552, 270 518, 260 478 Z"
                : "M 272 468 C 284 524, 304 574, 314 616 C 316 628, 288 630, 284 616 C 276 576, 262 526, 256 474 Z"
            }
            fill={skinDark}
            stroke={INK}
            strokeWidth="4.8"
            strokeLinejoin="round"
          />
          {/* Tentáculo frontal izq */}
          <path
            d={
              isBed
                ? "M 222 476 C 212 524, 206 562, 198 584 C 194 594, 220 596, 224 584 C 230 558, 234 522, 238 480 Z"
                : "M 224 472 C 218 532, 210 582, 202 622 C 200 634, 232 634, 234 622 C 236 580, 238 532, 240 476 Z"
            }
            fill={`url(#${uid}-skin)`}
            stroke={INK}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Tentáculo frontal der */}
          <path
            d={
              isBed
                ? "M 258 476 C 268 524, 274 562, 282 584 C 286 594, 260 596, 256 584 C 250 558, 246 522, 242 480 Z"
                : "M 256 472 C 262 532, 270 582, 278 622 C 280 634, 248 634, 246 622 C 244 580, 242 532, 240 476 Z"
            }
            fill={`url(#${uid}-skin)`}
            stroke={INK}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Ventosas sutiles en pies */}
          <ellipse cx={isBed ? 174 : 182} cy={isBed ? 574 : 622} rx="12" ry="4.5" fill="#9fbdb7" opacity="0.45" />
          <ellipse cx={isBed ? 212 : 218} cy={isBed ? 586 : 626} rx="13" ry="5" fill="#9fbdb7" opacity="0.52" />
          <ellipse cx={isBed ? 268 : 262} cy={isBed ? 586 : 626} rx="13" ry="5" fill="#9fbdb7" opacity="0.52" />
          <ellipse cx={isBed ? 306 : 298} cy={isBed ? 574 : 622} rx="12" ry="4.5" fill="#9fbdb7" opacity="0.45" />
        </g>

        {/* Torso con camisa marrón clásica y pliegues Studio Grade */}
        <path
          d="M 192 318 C 194 304, 286 304, 288 318 L 298 474 C 296 488, 184 488, 182 474 Z"
          fill={`url(#${uid}-shirt)`}
          stroke={INK}
          strokeWidth="5.5"
          strokeLinejoin="round"
        />
        {/* Sombra lateral izquierda y pliegues de tela */}
        <path d="M 192 318 L 216 322 L 208 480 L 182 474 Z" fill="#231209" opacity="0.52" />
        <path d="M 214 316 L 240 348 L 266 316 L 284 322 L 254 362 L 240 348 L 226 362 L 196 322 Z" fill={shirtDark} stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
        <path d="M 240 348 L 240 478" stroke={INK} strokeWidth="3" opacity="0.55" />
        <path d="M 196 414 Q 240 426 284 414" stroke="#241209" strokeWidth="3.2" fill="none" opacity="0.55" />
        <path d="M 190 456 Q 240 468 290 456" stroke="#241209" strokeWidth="3" fill="none" opacity="0.55" />
        {/* Mangas cortas ancladas a hombros */}
        <path d="M 196 320 L 160 356 L 178 380 L 200 354 Z" fill={shirtDark} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M 284 320 L 320 356 L 302 380 L 280 354 Z" fill={shirtLight} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />

        {/* Cuello largo y delgado firmemente conectado */}
        <path
          d={`M 224 ${248 + headDropY} L 220 326 Q 240 338 260 326 L 256 ${248 + headDropY} Z`}
          fill={skinDark}
          stroke={INK}
          strokeWidth="5"
        />
        <path d={`M 233 ${262 + headDropY} L 232 324`} stroke="#142626" strokeWidth="2.6" opacity="0.6" />

        {/* Cabeza cefalópoda 2.5D */}
        <g transform={`translate(0, ${headDropY})`}>
          <path
            d="M 164 166 C 142 110, 174 56, 240 56 C 306 56, 338 110, 316 166 C 304 196, 294 218, 292 246 C 290 278, 272 296, 240 298 C 208 296, 190 278, 188 246 C 186 218, 176 196, 164 166 Z"
            fill={`url(#${uid}-skin)`}
            stroke={INK}
            strokeWidth={isCel ? "6" : "5.5"}
            strokeLinejoin="round"
          />
          {/* Trazo doble irregular en modo acetato artesanal Raroy */}
          {isCel && (
            <path
              d="M 167 168 C 146 112, 178 60, 241 59 C 303 59, 334 111, 314 167 C 302 197, 292 220, 290 247"
              fill="none"
              stroke="#1e293b"
              strokeWidth="2.4"
              strokeDasharray="18 6 9 4"
              opacity="0.7"
            />
          )}

          {/* Sombras y brillo rim-light en cráneo */}
          <path d="M 166 164 C 148 118, 172 72, 212 62 C 188 92, 182 142, 194 186 L 194 256 C 198 278, 212 290, 224 294 C 200 288, 190 270, 188 246 C 186 218, 176 196, 166 164 Z" fill="#182c2c" opacity="0.58" />
          <path d="M 278 68 C 312 84, 326 124, 312 162" stroke={haloCol} strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.55" />

          {/* Arrugas frontales */}
          <path d="M 196 106 Q 240 94 284 106" stroke="#1e3838" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.72" />
          <path d="M 188 124 Q 240 114 292 124" stroke="#1e3838" strokeWidth="3.4" strokeLinecap="round" fill="none" opacity="0.78" />
          <path d="M 204 140 Q 240 132 276 140" stroke="#1e3838" strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.65" />

          {/* Ojos expresivos según modo */}
          {(() => {
            const eyeFill =
              isFnf || (isBed && openT > 0.35)
                ? "#1b0b0e"
                : mode === "clarinet_stage" && panicLevel > 0.45
                  ? "#fef2f2"
                  : isCel
                    ? "#e2e8f0"
                    : "#fef08a";
            const pupilR =
              isFnf || panicLevel > 0.45 || isCel ? 4.2 : 5.5;
            const irisR =
              isFnf || (isBed && openT > 0.35) ? 11.5 : 9.5;
            return (
              <g>
                {/* Ojo izq */}
                <ellipse cx="212" cy="182" rx="22" ry="26" fill={eyeFill} stroke={INK} strokeWidth="4.2" />
                <circle cx="212" cy="184" r={irisR} fill={eyeIrisColor} />
                <circle cx="212" cy="184" r={pupilR} fill="#050203" />
                <circle cx="209" cy="180" r="2.2" fill="#ffffff" opacity="0.82" />
                {/* Ojo der */}
                <ellipse cx="268" cy="182" rx="22" ry="26" fill={eyeFill} stroke={INK} strokeWidth="4.2" />
                <circle cx="268" cy="184" r={irisR} fill={eyeIrisColor} />
                <circle cx="268" cy="184" r={pupilR} fill="#050203" />
                <circle cx="265" cy="180" r="2.2" fill="#ffffff" opacity="0.82" />

                {/* Párpados y cejas */}
                {mode === "clarinet_stage" && panicLevel < 0.35 ? (
                  <>
                    <path d="M 190 174 L 234 174 C 234 156, 190 156, 190 174 Z" fill={skinMid} stroke={INK} strokeWidth="3.8" />
                    <path d="M 246 174 L 290 174 C 290 156, 246 156, 246 174 Z" fill={skinMid} stroke={INK} strokeWidth="3.8" />
                    <path d="M 188 158 Q 212 152 234 160" stroke={INK} strokeWidth="5.5" strokeLinecap="round" fill="none" />
                    <path d="M 292 158 Q 268 152 246 160" stroke={INK} strokeWidth="5.5" strokeLinecap="round" fill="none" />
                  </>
                ) : isFnf ? (
                  <>
                    <path d="M 186 160 L 236 172" stroke={INK} strokeWidth="6.5" strokeLinecap="round" />
                    <path d="M 294 160 L 244 172" stroke={INK} strokeWidth="6.5" strokeLinecap="round" />
                    <path d="M 194 210 Q 212 220 230 212" stroke="#991b1b" strokeWidth="3" fill="none" />
                    <path d="M 250 212 Q 268 220 286 210" stroke="#991b1b" strokeWidth="3" fill="none" />
                    {/* Lágrimas carmesí FNF */}
                    <path d="M 206 206 L 204 244" stroke="#dc2626" strokeWidth="4.2" strokeLinecap="round" opacity="0.88" />
                    <path d="M 274 206 L 276 248" stroke="#dc2626" strokeWidth="4.2" strokeLinecap="round" opacity="0.88" />
                  </>
                ) : (
                  <>
                    <path d="M 186 162 Q 210 148 234 164" stroke={INK} strokeWidth="5.5" strokeLinecap="round" fill="none" />
                    <path d="M 294 162 Q 270 148 246 164" stroke={INK} strokeWidth="5.5" strokeLinecap="round" fill="none" />
                    {(isBed || isCel) && (
                      <>
                        <path d="M 204 208 L 202 246" stroke={isBed ? "#dc2626" : "#334155"} strokeWidth="3.8" strokeLinecap="round" opacity="0.82" />
                        <path d="M 276 208 L 278 246" stroke={isBed ? "#dc2626" : "#334155"} strokeWidth="3.8" strokeLinecap="round" opacity="0.82" />
                      </>
                    )}
                  </>
                )}
              </g>
            );
          })()}

          {/* Nariz larga en forma de pera */}
          <path
            d="M 231 190 C 224 216, 214 246, 219 266 C 224 282, 256 282, 261 266 C 266 246, 256 216, 249 190 Z"
            fill={`url(#${uid}-skin)`}
            stroke={INK}
            strokeWidth="4.6"
            strokeLinejoin="round"
          />
          <path d="M 226 212 C 220 236, 218 258, 226 272 C 232 276, 238 276, 240 274 C 230 264, 228 236, 232 212 Z" fill="#182e2e" opacity="0.58" />

          {/* Boca según modo */}
          {isFnf ? (
            <path
              d={`M 206 274 Q 240 ${264 - fnfOffset.mouthOpen * 6} 274 274 Q 240 ${288 + fnfOffset.mouthOpen * 16} 206 274 Z`}
              fill="#1a0508"
              stroke={INK}
              strokeWidth="4.2"
            />
          ) : mode === "clarinet_stage" && panicLevel > 0.35 ? (
            <ellipse cx="240" cy="278" rx="14" ry="11" fill="#1a080a" stroke={INK} strokeWidth="4" />
          ) : (
            <path
              d={isBed || isCel ? "M 206 282 Q 240 268 274 282" : "M 210 274 Q 240 280 270 274"}
              stroke={INK}
              strokeWidth="4.4"
              strokeLinecap="round"
              fill="none"
            />
          )}
        </g>

        {/* Brazos Tentáculo + Props (Clarinete / Micrófono FNF / Llanto) */}
        {mode === "clarinet_stage" && (
          <g>
            {/* Clarinete con caída física real */}
            <g transform={`translate(244, ${282 + clarinetDropY}) rotate(${clarinetDropRot})`}>
              <rect x="-8" y="-12" width="16" height="162" rx="5" fill={`url(#${uid}-clarinet)`} stroke={INK} strokeWidth="3.5" />
              {/* Boquilla */}
              <polygon points="-6,-12 6,-12 4,-30 -4,-30" fill="#0f172a" stroke={INK} strokeWidth="3" />
              {/* Campana inferior */}
              <path d="M -9 144 L -20 176 L 20 176 L 9 144 Z" fill="#14171f" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
              <ellipse cx="0" cy="176" rx="19" ry="5" fill="#050608" stroke="#cbd5e1" strokeWidth="2.2" />
              {/* Llaves plateadas del clarinete */}
              <circle cx="0" cy="20" r="4.5" fill="#cbd5e1" stroke={INK} strokeWidth="1.6" />
              <circle cx="0" cy="40" r="4.5" fill="#cbd5e1" stroke={INK} strokeWidth="1.6" />
              <circle cx="0" cy="60" r="4.5" fill="#cbd5e1" stroke={INK} strokeWidth="1.6" />
              <circle cx="0" cy="84" r="5" fill="#cbd5e1" stroke={INK} strokeWidth="1.6" />
              <circle cx="0" cy="106" r="5" fill="#cbd5e1" stroke={INK} strokeWidth="1.6" />
              <line x1="-10" y1="30" x2="-10" y2="118" stroke="#94a3b8" strokeWidth="2.4" />
              <line x1="10" y1="44" x2="10" y2="124" stroke="#94a3b8" strokeWidth="2.4" />
            </g>

            {/* Brazo Izquierdo */}
            <path
              d={
                panicLevel > 0.3
                  ? "M 174 358 C 138 386, 128 332, 152 292"
                  : "M 174 358 C 154 388, 182 378, 224 344"
              }
              stroke={INK}
              strokeWidth="26"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={
                panicLevel > 0.3
                  ? "M 174 358 C 138 386, 128 332, 152 292"
                  : "M 174 358 C 154 388, 182 378, 224 344"
              }
              stroke={skinMid}
              strokeWidth="17"
              strokeLinecap="round"
              fill="none"
            />
            {/* Brazo Derecho */}
            <path
              d={
                panicLevel > 0.3
                  ? "M 306 358 C 342 386, 352 332, 328 292"
                  : "M 306 358 C 324 398, 294 402, 260 384"
              }
              stroke={INK}
              strokeWidth="26"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={
                panicLevel > 0.3
                  ? "M 306 358 C 342 386, 352 332, 328 292"
                  : "M 306 358 C 324 398, 294 402, 260 384"
              }
              stroke={skinLight}
              strokeWidth="17"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}

        {isBed && (
          <g>
            {/* Tentáculos cubriendo el rostro -> bajando suavemente según handsOpenProgress */}
            {(() => {
              const handLY = interpolate(openT, [0, 1], [218, 396]);
              const handLX = interpolate(openT, [0, 1], [202, 168]);
              const handRY = interpolate(openT, [0, 1], [218, 396]);
              const handRX = interpolate(openT, [0, 1], [278, 312]);
              return (
                <>
                  <path
                    d={`M 174 362 C 136 376, 146 300, ${handLX} ${handLY}`}
                    stroke={INK}
                    strokeWidth="26"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d={`M 174 362 C 136 376, 146 300, ${handLX} ${handLY}`}
                    stroke={skinMid}
                    strokeWidth="17"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d={`M 306 362 C 344 376, 334 300, ${handRX} ${handRY}`}
                    stroke={INK}
                    strokeWidth="26"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d={`M 306 362 C 344 376, 334 300, ${handRX} ${handRY}`}
                    stroke={skinLight}
                    strokeWidth="17"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {isWeepingCovered && (
                    <g opacity={1 - openT}>
                      <circle cx={handLX} cy={handLY} r="13" fill={skinMid} stroke={INK} strokeWidth="3.5" />
                      <circle cx={handRX} cy={handRY} r="13" fill={skinLight} stroke={INK} strokeWidth="3.5" />
                    </g>
                  )}
                </>
              );
            })()}
          </g>
        )}

        {isFnf && (
          <g>
            {/* Brazo izquierdo dinámico */}
            <path
              d={
                fnfPose === "left"
                  ? "M 174 358 C 122 366, 98 320, 82 280"
                  : fnfPose === "up"
                    ? "M 174 358 C 132 330, 128 260, 142 222"
                    : "M 174 358 C 136 408, 134 452, 150 482"
              }
              stroke={INK}
              strokeWidth="26"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={
                fnfPose === "left"
                  ? "M 174 358 C 122 366, 98 320, 82 280"
                  : fnfPose === "up"
                    ? "M 174 358 C 132 330, 128 260, 142 222"
                    : "M 174 358 C 136 408, 134 452, 150 482"
              }
              stroke={skinMid}
              strokeWidth="17"
              strokeLinecap="round"
              fill="none"
            />
            {/* Brazo derecho con Micrófono FNF */}
            {(() => {
              const micX =
                fnfPose === "right" ? 392 : fnfPose === "up" ? 344 : fnfPose === "down" ? 340 : 352;
              const micY =
                fnfPose === "right" ? 286 : fnfPose === "up" ? 228 : fnfPose === "down" ? 372 : 308;
              return (
                <>
                  <path
                    d={`M 306 358 C 348 394, 368 358, ${micX} ${micY}`}
                    stroke={INK}
                    strokeWidth="26"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d={`M 306 358 C 348 394, 368 358, ${micX} ${micY}`}
                    stroke={skinLight}
                    strokeWidth="17"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {/* Micrófono oscuro con anillo carmesí */}
                  <g transform={`translate(${micX}, ${micY}) rotate(${fnfPose === "right" ? 32 : -22})`}>
                    <rect x="-8" y="-8" width="16" height="58" rx="6" fill="#18181b" stroke={INK} strokeWidth="3.5" />
                    <rect x="-8" y="4" width="16" height="6" fill="#dc2626" />
                    <circle cx="0" cy="-20" r="18" fill="#3f3f46" stroke={INK} strokeWidth="4" />
                    <path d="M -16 -20 L 16 -20 M -12 -28 L 12 -28 M -12 -12 L 12 -12" stroke="#18181b" strokeWidth="2.2" />
                    <circle cx="-5" cy="-25" r="4" fill="#fca5a5" opacity="0.45" />
                  </g>
                </>
              );
            })()}
          </g>
        )}

        {isCel && (
          <g>
            {/* Brazos rígidos ligeramente colgantes estilo celuloide amateur 2005 */}
            <path d="M 176 358 C 154 410, 152 462, 162 508" stroke={INK} strokeWidth="25" strokeLinecap="round" fill="none" />
            <path d="M 176 358 C 154 410, 152 462, 162 508" stroke={skinMid} strokeWidth="16" strokeLinecap="round" fill="none" />
            <path d="M 304 358 C 326 410, 328 462, 318 508" stroke={INK} strokeWidth="25" strokeLinecap="round" fill="none" />
            <path d="M 304 358 C 326 410, 328 462, 318 508" stroke={skinLight} strokeWidth="16" strokeLinecap="round" fill="none" />
          </g>
        )}
      </g>
    </g>
  );
};
