import React from "react";
import { random, useCurrentFrame } from "remotion";

/**
 * ThePrincessRig v11 — Entidad VIP Low-Poly 2.5D ("La Princesa", N64 Sin Terminar).
 *
 * Estética inconfundible:
 *  - Figura femenina estilizada low-poly de N64 sin texturas (95–120 <path>).
 *  - Cabello rojo carmesí en mechones geométricos facetados con aristas wireframe.
 *  - Vestido largo blanco/plata puro sin texturas, dividido en facetas triangulares 3D.
 *  - Piernas inferiores translúcidas con polígonos faltantes flotando sobre sombra.
 *  - Cabeza completamente en blanco SIN ojos ni boca (solo una sutil arista poligonal de nariz).
 *
 * ViewBox: 0 0 420 680 | Centro X: 210 | Piso de referencia: Y = 648
 */
export const PRINCESS_VIEWBOX = "0 0 420 680";

export type PrincessMode =
  | "tpose_float"
  | "glitch_vibrate"
  | "boss_red_particles"
  | "camera_stare";

export interface ThePrincessRigProps {
  mode?: PrincessMode;
  scale?: number;
  x?: number;
  y?: number;
  opacity?: number;
  showShadow?: boolean;
  wireframeIntensity?: number;
  frameOverride?: number;
}

const WIRE = "#64748b";
const WIRE_DARK = "#334155";
const OUTLINE = "#0b0f19";

export const ThePrincessRig: React.FC<ThePrincessRigProps> = ({
  mode = "tpose_float",
  scale = 1,
  x = 0,
  y = 0,
  opacity = 1,
  showShadow = true,
  wireframeIntensity = 0.55,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const isGlitch = mode === "glitch_vibrate";
  const isBoss = mode === "boss_red_particles";
  const isStare = mode === "camera_stare";

  // Levitación sutil y antinatural (inmovilidad rígida, sin vibración global)
  const floatY = Math.sin(frame * 0.045) * (isBoss ? 8 : 4.5);
  const torsoTilt = isGlitch ? 6.5 + Math.sin(frame * 0.35) * 1.5 : 0;

  // Brazo izquierdo errático solo en modo glitch_vibrate
  const leftArmTwitchY = isGlitch
    ? (random(`arm-y-${Math.floor(frame / 3)}`) - 0.5) * 14
    : 0;
  const leftArmTwitchRot = isGlitch
    ? -6 + (random(`arm-r-${Math.floor(frame / 2)}`) - 0.5) * 9
    : 0;

  // Giro inquietante SOLO de cabeza en camera_stare
  const headTilt = isStare
    ? Math.sin(frame * 0.06) * 4.5
    : isGlitch
      ? -7
      : 0;
  const headScaleX = isStare ? 1.04 : 1;

  // Partículas carmesí deterministas para boss_red_particles / glitch / stare
  const particleCount = isBoss ? 22 : isGlitch ? 12 : isStare ? 10 : 5;
  const particles = Array.from({ length: particleCount }, (_, i) => {
    const seedA = random(`pr-a-${i}`);
    const seedB = random(`pr-b-${i}`);
    const angle = seedA * Math.PI * 2 + frame * (isBoss ? 0.025 : 0.008) * (i % 2 === 0 ? 1 : -1);
    const radiusX = (isBoss ? 105 : 72) + seedB * (isBoss ? 88 : 55);
    const radiusY = (isBoss ? 220 : 180) + seedA * 90;
    const px = 210 + Math.cos(angle) * radiusX;
    const py = 320 + Math.sin(angle) * radiusY - ((frame * (1.2 + seedB * 1.5) + i * 37) % 240) + 110;
    const sz = 4 + seedB * (isBoss ? 9 : 5);
    return { px, py, sz, i, crimson: isBoss || i % 3 === 0 };
  });

  const wireOp = Math.min(1, wireframeIntensity + (isGlitch || isBoss ? 0.25 : 0));

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      {/* Sombra elíptica flotante en el suelo (confirma levitación de varios centímetros) */}
      {showShadow && (
        <g>
          <ellipse cx="210" cy="648" rx={isBoss ? 86 : 62} ry="13" fill="#020308" opacity="0.62" />
          <ellipse cx="210" cy="648" rx={isBoss ? 54 : 36} ry="7" fill={isBoss ? "#7f1d1d" : "#0f172a"} opacity="0.45" />
        </g>
      )}

      {/* Aura de distorsión detrás en modos boss / stare */}
      {(isBoss || isStare) && (
        <g opacity={isBoss ? 0.55 : 0.4}>
          <path
            d="M 210 56 L 318 168 L 348 390 L 294 606 L 126 606 L 72 390 L 102 168 Z"
            fill={isBoss ? "#450a0a" : "#0f172a"}
            stroke={isBoss ? "#dc2626" : "#38bdf8"}
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <path
            d="M 210 88 L 288 188 L 310 384 L 266 576 L 154 576 L 110 384 L 132 188 Z"
            fill="none"
            stroke={isBoss ? "#ef4444" : "#94a3b8"}
            strokeWidth="1.1"
            opacity="0.7"
          />
        </g>
      )}

      {/* Grupo principal levitando */}
      <g transform={`translate(0, ${floatY}) rotate(${torsoTilt}, 210, 340)`}>
        {/* ============================================================
            1. CABELLO TRASERO FACETADO LOW-POLY (ROJO CARMESÍ PROFUNDO)
            ============================================================ */}
        <g>
          {/* Bloques poligonales traseros cayendo hasta la espalda */}
          <path d="M 164 118 L 138 176 L 154 242 L 178 214 L 178 142 Z" fill="#7f1d1d" stroke={OUTLINE} strokeWidth="2.4" strokeLinejoin="bevel" />
          <path d="M 256 118 L 282 176 L 266 242 L 242 214 L 242 142 Z" fill="#7f1d1d" stroke={OUTLINE} strokeWidth="2.4" strokeLinejoin="bevel" />
          <path d="M 154 242 L 144 302 L 174 282 L 178 214 Z" fill="#991b1b" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="bevel" />
          <path d="M 266 242 L 276 302 L 246 282 L 242 214 Z" fill="#991b1b" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="bevel" />
          <path d="M 178 142 L 210 132 L 242 142 L 244 268 L 210 296 L 176 268 Z" fill="#631212" stroke={OUTLINE} strokeWidth="2" />
          {/* Aristas wireframe traseras */}
          <path d="M 138 176 L 178 214 M 282 176 L 242 214 M 154 242 L 174 282 M 266 242 L 246 282" stroke="#fca5a5" strokeWidth="0.9" opacity={wireOp * 0.55} />
        </g>

        {/* ============================================================
            2. PIERNAS INFERIORES CON POLÍGONOS FALTANTES TRANSLÚCIDOS
            ============================================================ */}
        <g>
          {/* Pierna izquierda incompleta / translúcida */}
          <path d="M 188 532 L 204 532 L 201 584 L 190 584 Z" fill="#cbd5e1" fillOpacity="0.48" stroke={WIRE} strokeWidth="1.4" />
          <path d="M 190 584 L 201 584 L 204 618 L 192 618 Z" fill="#e2e8f0" fillOpacity="0.28" stroke={WIRE} strokeWidth="1.2" strokeDasharray="4 3" />
          <path d="M 188 532 L 201 584 M 204 532 L 190 584" stroke="#94a3b8" strokeWidth="0.9" opacity={wireOp} />
          {/* Pie izquierdo rígido apuntando hacia abajo */}
          <path d="M 192 618 L 204 618 L 202 634 L 194 630 Z" fill="#f1f5f9" fillOpacity="0.45" stroke={WIRE} strokeWidth="1.4" />

          {/* Pierna derecha incompleta / translúcida */}
          <path d="M 216 532 L 232 532 L 230 584 L 219 584 Z" fill="#94a3b8" fillOpacity="0.44" stroke={WIRE} strokeWidth="1.4" />
          <path d="M 219 584 L 230 584 L 228 618 L 216 618 Z" fill="#cbd5e1" fillOpacity="0.26" stroke={WIRE} strokeWidth="1.2" strokeDasharray="4 3" />
          <path d="M 216 532 L 230 584 M 232 532 L 219 584" stroke="#94a3b8" strokeWidth="0.9" opacity={wireOp} />
          {/* Pie derecho rígido junto al izquierdo */}
          <path d="M 216 618 L 228 618 L 226 630 L 218 634 Z" fill="#e2e8f0" fillOpacity="0.42" stroke={WIRE} strokeWidth="1.4" />

          {/* Triángulos poligonales faltantes / desprendidos bajo la falda */}
          <path d="M 164 560 L 178 546 L 182 570 Z" fill="#e2e8f0" fillOpacity="0.24" stroke="#94a3b8" strokeWidth="1" />
          <path d="M 244 554 L 258 566 L 238 576 Z" fill="#cbd5e1" fillOpacity="0.22" stroke="#94a3b8" strokeWidth="1" />
          <path d="M 184 596 L 174 608 L 190 612 Z" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3 2" />
          <path d="M 234 594 L 246 606 L 230 610 Z" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3 2" />
        </g>

        {/* ============================================================
            3. VESTIDO LARGO BLANCO SIN TEXTURAS — FACETADO LOW-POLY N64
            ============================================================ */}
        <g>
          {/* Contorno exterior del vestido largo para lectura silueta 2.5D */}
          <path
            d="M 176 206 L 210 198 L 244 206 L 240 264 L 228 310 L 266 436 L 284 544 L 248 538 L 210 554 L 172 538 L 136 544 L 154 436 L 192 310 L 180 264 Z"
            fill="#e2e8f0"
            stroke={OUTLINE}
            strokeWidth="3.2"
            strokeLinejoin="bevel"
          />

          {/* --- CORPIÑO (Facetas superiores low-poly) --- */}
          <path d="M 176 206 L 210 198 L 210 246 L 180 264 Z" fill="#f8fafc" stroke={WIRE} strokeWidth="0.9" strokeOpacity={wireOp} />
          <path d="M 210 198 L 244 206 L 240 264 L 210 246 Z" fill="#dce4ee" stroke={WIRE} strokeWidth="0.9" strokeOpacity={wireOp} />
          <path d="M 180 264 L 210 246 L 192 310 Z" fill="#e2e8f0" stroke={WIRE} strokeWidth="0.9" strokeOpacity={wireOp} />
          <path d="M 210 246 L 240 264 L 228 310 Z" fill="#cbd5e1" stroke={WIRE} strokeWidth="0.9" strokeOpacity={wireOp} />
          <path d="M 210 246 L 228 310 L 192 310 Z" fill="#f1f5f9" stroke={WIRE} strokeWidth="0.9" strokeOpacity={wireOp} />

          {/* Escote poligonal + sombras claviculares */}
          <path d="M 188 202 L 210 218 L 232 202 L 210 196 Z" fill="#cbd5e1" stroke={WIRE_DARK} strokeWidth="1" />

          {/* --- CINTURA Y CADERA FACETADA --- */}
          <path d="M 192 310 L 210 318 L 174 378 L 154 436 Z" fill="#f1f5f9" stroke={WIRE} strokeWidth="0.9" strokeOpacity={wireOp} />
          <path d="M 192 310 L 210 318 L 198 396 L 174 378 Z" fill="#ffffff" stroke={WIRE} strokeWidth="0.9" strokeOpacity={wireOp} />
          <path d="M 210 318 L 228 310 L 246 378 L 222 396 Z" fill="#d3dce7" stroke={WIRE} strokeWidth="0.9" strokeOpacity={wireOp} />
          <path d="M 228 310 L 266 436 L 246 378 Z" fill="#b8c4d4" stroke={WIRE} strokeWidth="0.9" strokeOpacity={wireOp} />
          <path d="M 210 318 L 222 396 L 198 396 Z" fill="#e6edf5" stroke={WIRE} strokeWidth="0.9" strokeOpacity={wireOp} />

          {/* --- FALDA INFERIOR (Pliegues triangulares low-poly) --- */}
          {/* Fila media-baja */}
          <path d="M 174 378 L 198 396 L 176 472 L 154 436 Z" fill="#e2e8f0" stroke={WIRE} strokeWidth="0.9" strokeOpacity={wireOp} />
          <path d="M 198 396 L 210 476 L 176 472 Z" fill="#f8fafc" stroke={WIRE} strokeWidth="0.9" strokeOpacity={wireOp} />
          <path d="M 198 396 L 222 396 L 210 476 Z" fill="#ffffff" stroke={WIRE} strokeWidth="0.9" strokeOpacity={wireOp} />
          <path d="M 222 396 L 244 472 L 210 476 Z" fill="#cbd5e1" stroke={WIRE} strokeWidth="0.9" strokeOpacity={wireOp} />
          <path d="M 222 396 L 246 378 L 266 436 L 244 472 Z" fill="#b6c3d3" stroke={WIRE} strokeWidth="0.9" strokeOpacity={wireOp} />

          {/* Fila dobladillo (borde roto / sin terminar) */}
          <path d="M 154 436 L 176 472 L 136 544 Z" fill="#dce5ef" stroke={WIRE} strokeWidth="0.95" strokeOpacity={wireOp} />
          <path d="M 176 472 L 172 538 L 136 544 Z" fill="#cbd5e1" stroke={WIRE} strokeWidth="0.95" strokeOpacity={wireOp} />
          <path d="M 176 472 L 210 476 L 172 538 Z" fill="#f1f5f9" stroke={WIRE} strokeWidth="0.95" strokeOpacity={wireOp} />
          <path d="M 210 476 L 210 554 L 172 538 Z" fill="#f8fafc" stroke={WIRE} strokeWidth="0.95" strokeOpacity={wireOp} />
          <path d="M 210 476 L 248 538 L 210 554 Z" fill="#dce4ee" stroke={WIRE} strokeWidth="0.95" strokeOpacity={wireOp} />
          <path d="M 210 476 L 244 472 L 248 538 Z" fill="#cbd5e1" stroke={WIRE} strokeWidth="0.95" strokeOpacity={wireOp} />
          <path d="M 244 472 L 284 544 L 248 538 Z" fill="#9fb0c4" stroke={WIRE} strokeWidth="0.95" strokeOpacity={wireOp} />
          <path d="M 266 436 L 284 544 L 244 472 Z" fill="#aebdcf" stroke={WIRE} strokeWidth="0.95" strokeOpacity={wireOp} />

          {/* Venas wireframe rojas sutiles en modo combate */}
          {isBoss && (
            <path
              d="M 210 246 L 198 396 L 210 476 L 244 472 M 180 264 L 192 310 L 174 378 M 228 310 L 246 378"
              stroke="#dc2626"
              strokeWidth="1.5"
              opacity="0.72"
              fill="none"
            />
          )}
        </g>

        {/* ============================================================
            4. BRAZOS EXTENDIDOS EN POSE DE T RÍGIDA (MANGAS BLANCAS LOW-POLY)
            ============================================================ */}
        {/* Brazo Izquierdo (con twitch errático solo si mode="glitch_vibrate") */}
        <g transform={`translate(0, ${leftArmTwitchY}) rotate(${leftArmTwitchRot}, 176, 214)`}>
          {/* Hombro / Manga abombada low-poly */}
          <path d="M 176 206 L 154 200 L 146 218 L 156 232 L 178 228 Z" fill="#f8fafc" stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="bevel" />
          <path d="M 176 206 L 146 218 L 178 228 Z" fill="#dce4ee" stroke={WIRE} strokeWidth="0.9" strokeOpacity={wireOp} />
          {/* Brazo superior rígido horizontal */}
          <path d="M 150 208 L 96 211 L 96 227 L 152 228 Z" fill="#f1f5f9" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="bevel" />
          <path d="M 150 208 L 96 227 M 152 228 L 96 211" stroke={WIRE} strokeWidth="0.85" strokeOpacity={wireOp} />
          {/* Antebrazo rígido horizontal */}
          <path d="M 96 211 L 46 214 L 46 226 L 96 227 Z" fill="#e2e8f0" stroke={OUTLINE} strokeWidth="2.4" strokeLinejoin="bevel" />
          <path d="M 96 211 L 46 226" stroke={WIRE} strokeWidth="0.85" strokeOpacity={wireOp} />
          {/* Mano poligonal plana rígida (sin dedos separados, estética N64) */}
          <path d="M 46 214 L 22 216 L 18 222 L 26 228 L 46 226 Z" fill="#f8fafc" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="bevel" />
          <path d="M 38 226 L 30 232 L 26 227" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="1.8" />
          {/* Rastro fantasma poligonal en glitch */}
          {isGlitch && (
            <path d="M 140 202 L 32 206 L 32 218 L 140 218 Z" fill="#dc2626" fillOpacity="0.22" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 3" />
          )}
        </g>

        {/* Brazo Derecho (rígido horizontal en cruz perfecta) */}
        <g>
          <path d="M 244 206 L 266 200 L 274 218 L 264 232 L 242 228 Z" fill="#dce4ee" stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="bevel" />
          <path d="M 244 206 L 274 218 L 242 228 Z" fill="#cbd5e1" stroke={WIRE} strokeWidth="0.9" strokeOpacity={wireOp} />
          <path d="M 270 208 L 324 211 L 324 227 L 268 228 Z" fill="#dce4ee" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="bevel" />
          <path d="M 270 208 L 324 227 M 268 228 L 324 211" stroke={WIRE} strokeWidth="0.85" strokeOpacity={wireOp} />
          <path d="M 324 211 L 374 214 L 374 226 L 324 227 Z" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="2.4" strokeLinejoin="bevel" />
          <path d="M 324 211 L 374 226" stroke={WIRE} strokeWidth="0.85" strokeOpacity={wireOp} />
          <path d="M 374 214 L 398 216 L 402 222 L 394 228 L 374 226 Z" fill="#e2e8f0" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="bevel" />
          <path d="M 382 226 L 390 232 L 394 227" fill="#94a3b8" stroke={OUTLINE} strokeWidth="1.8" />
        </g>

        {/* ============================================================
            5. CUELLO Y CABEZA COMPLETAMENTE SIN ROSTRO (LOW-POLY BLANCO)
            ============================================================ */}
        <g transform={`translate(210, 178) rotate(${headTilt}) scale(${headScaleX}, 1) translate(-210, -178)`}>
          {/* Cuello facetado sin textura */}
          <path d="M 199 172 L 221 172 L 224 204 L 210 212 L 196 204 Z" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="2.4" strokeLinejoin="bevel" />
          <path d="M 199 172 L 210 212 L 196 204 Z" fill="#e2e8f0" />

          {/* Cabeza poligonal blanca — CERO ojos, CERO boca, SOLO planos facetados */}
          <path
            d="M 176 112 L 192 92 L 228 92 L 244 112 L 242 152 L 226 178 L 210 186 L 194 178 L 178 152 Z"
            fill="#f1f5f9"
            stroke={OUTLINE}
            strokeWidth="3"
            strokeLinejoin="bevel"
          />
          {/* Facetas faciales suaves (frente, mejillas, mandíbula — completamente en blanco) */}
          <path d="M 176 112 L 210 106 L 210 140 L 178 152 Z" fill="#ffffff" stroke={WIRE} strokeWidth="0.7" strokeOpacity={wireOp * 0.6} />
          <path d="M 210 106 L 244 112 L 242 152 L 210 140 Z" fill="#e2e8f0" stroke={WIRE} strokeWidth="0.7" strokeOpacity={wireOp * 0.6} />
          <path d="M 178 152 L 210 140 L 194 178 Z" fill="#e8eef5" stroke={WIRE} strokeWidth="0.7" strokeOpacity={wireOp * 0.6} />
          <path d="M 242 152 L 210 140 L 226 178 Z" fill="#cbd5e1" stroke={WIRE} strokeWidth="0.7" strokeOpacity={wireOp * 0.6} />
          <path d="M 194 178 L 210 140 L 210 186 Z" fill="#dce4ee" stroke={WIRE} strokeWidth="0.7" strokeOpacity={wireOp * 0.6} />
          <path d="M 226 178 L 210 140 L 210 186 Z" fill="#c2cedc" stroke={WIRE} strokeWidth="0.7" strokeOpacity={wireOp * 0.6} />

          {/* Sutil arista poligonal de nariz (único rasgo geométrico del modelo sin terminar) */}
          <path d="M 210 128 L 205 148 L 210 151 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="0.8" />
          <path d="M 210 128 L 215 148 L 210 151 Z" fill="#b8c5d6" stroke="#64748b" strokeWidth="0.8" />

          {/* ============================================================
              6. CABELLO FRONTAL ROJO INTENSO FACETADO LOW-POLY
              ============================================================ */}
          {/* Corona superior */}
          <path d="M 170 116 L 184 82 L 210 74 L 210 104 L 180 116 Z" fill="#dc2626" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="bevel" />
          <path d="M 210 74 L 236 82 L 250 116 L 240 116 L 210 104 Z" fill="#b91c1c" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="bevel" />
          {/* Brillo geométrico superior */}
          <path d="M 184 82 L 210 74 L 204 96 L 182 98 Z" fill="#ef4444" stroke="#fca5a5" strokeWidth="0.8" strokeOpacity="0.6" />
          <path d="M 210 74 L 236 82 L 232 98 L 204 96 Z" fill="#dc2626" stroke="#fca5a5" strokeWidth="0.6" strokeOpacity="0.4" />

          {/* Flequillos afilados low-poly enmarcando la cara en blanco */}
          <path d="M 170 116 L 194 102 L 188 128 L 172 134 Z" fill="#b91c1c" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="bevel" />
          <path d="M 194 102 L 212 100 L 206 122 L 194 118 Z" fill="#dc2626" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="bevel" />
          <path d="M 212 100 L 230 104 L 222 124 L 208 118 Z" fill="#991b1b" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="bevel" />
          <path d="M 230 104 L 250 116 L 248 136 L 232 128 Z" fill="#991b1b" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="bevel" />

          {/* Mechones laterales largos facetados cayendo sobre hombros */}
          <path d="M 170 116 L 154 156 L 166 204 L 180 186 L 178 134 Z" fill="#dc2626" stroke={OUTLINE} strokeWidth="2.4" strokeLinejoin="bevel" />
          <path d="M 154 156 L 146 218 L 166 204 Z" fill="#b91c1c" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="bevel" />
          <path d="M 166 204 L 156 260 L 174 242 L 180 186 Z" fill="#991b1b" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="bevel" />

          <path d="M 250 116 L 266 156 L 254 204 L 240 186 L 242 134 Z" fill="#b91c1c" stroke={OUTLINE} strokeWidth="2.4" strokeLinejoin="bevel" />
          <path d="M 266 156 L 274 218 L 254 204 Z" fill="#991b1b" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="bevel" />
          <path d="M 254 204 L 264 260 L 246 242 L 240 186 Z" fill="#7f1d1d" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="bevel" />

          {/* Diadema/borde wireframe poligonal sobre el rostro en camera_stare */}
          {isStare && (
            <g opacity="0.65">
              <path d="M 164 140 L 256 140 M 210 86 L 210 192" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 4" />
              <path d="M 170 100 L 250 100 L 250 186 L 170 186 Z" fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="8 6" />
            </g>
          )}
        </g>
      </g>

      {/* ============================================================
          7. PARTÍCULAS CARMESÍ Y FRAGMENTOS DE POLÍGONOS FLOTANDO
          ============================================================ */}
      <g>
        {particles.map(({ px, py, sz, i, crimson }) => (
          <path
            key={i}
            d={`M ${px} ${py - sz} L ${px + sz * 0.85} ${py + sz * 0.7} L ${px - sz * 0.85} ${py + sz * 0.5} Z`}
            fill={crimson ? "#dc2626" : "#e2e8f0"}
            fillOpacity={isBoss ? 0.85 : 0.55}
            stroke={crimson ? "#fca5a5" : "#64748b"}
            strokeWidth="0.9"
          />
        ))}
      </g>
    </g>
  );
};
