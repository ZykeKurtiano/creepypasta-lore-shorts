import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * GodzillaKaijuRigs v11 — Stock Vectorial 2.5D de Kaijus y Aliados VIP.
 *
 * Incluye los 8 personajes icónicos de NES Godzilla Creepypasta con diseño
 * complejo, articulación independiente y paletas fieles al juego original:
 *   1. GodzillaRig     (viewBox 0 0 420 420, piso y=390)
 *   2. NotGezoraRig    (viewBox 0 0 420 500, piso y=475)
 *   3. FaceRig         (viewBox 0 0 320 320, centrado 160,160)
 *   4. SolomonRig      (viewBox 0 0 460 440, piso y=410)
 *   5. AnguirusRig     (viewBox 0 0 480 340, piso y=315)
 *   6. MothraRig       (viewBox 0 0 540 360, centrado 270,180)
 *   7. BlueAngelRig    (viewBox 0 0 320 460, flotante centrado)
 *   8. AcaciusRig      (viewBox 0 0 460 460, piso y=430)
 */

const INK = "#06080c";

/* ============================================================================
 * 1. GODZILLA RIG (NES Cyan/Teal Retro Chunky Kaiju)
 * ========================================================================== */
export type GodzillaMode = "idle" | "march" | "run_panic" | "atomic_breath";

export interface GodzillaRigProps {
  mode?: GodzillaMode;
  facing?: "right" | "left";
  scale?: number;
  x?: number;
  y?: number;
  frameOverride?: number;
}

export const GodzillaRig: React.FC<GodzillaRigProps> = ({
  mode = "march",
  facing = "right",
  scale = 1,
  x = 0,
  y = 0,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;

  const isPanic = mode === "run_panic";
  const isBreath = mode === "atomic_breath";
  const speed = isPanic ? 0.44 : mode === "march" ? 0.18 : 0.08;
  const stepL = Math.sin(frame * speed) * (isPanic ? 24 : mode === "march" ? 12 : 2);
  const stepR = -stepL;
  const bob = Math.abs(Math.sin(frame * speed)) * (isPanic ? -12 : -5);
  const tailWag = Math.sin(frame * (isPanic ? 0.35 : 0.14)) * 14;
  const breathPulse = 0.8 + Math.sin(frame * 0.5) * 0.2;

  const DARK_TEAL = "#073842";
  const MID_TEAL = "#0d5c6b";
  const LIGHT_TEAL = "#1ca3b8";
  const FIN_CYAN = "#5ff2f2";
  const BELLY = "#147b8c";

  return (
    <g transform={`translate(${x}, ${y}) scale(${facing === "left" ? -scale : scale}, ${scale})`}>
      {/* Sombra de contacto */}
      <ellipse cx={215} cy={392} rx={115} ry={16} fill="rgba(2,6,12,0.62)" />

      {/* Cola gruesa articulada con escamas y placas */}
      <g transform={`translate(0, ${bob * 0.5})`}>
        <path
          d={`M 160 285 Q 92 ${312 + tailWag * 0.4} 26 ${280 + tailWag} Q 68 ${345 + tailWag * 0.6} 168 345 Z`}
          fill={MID_TEAL}
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path
          d={`M 150 302 Q 95 ${322 + tailWag * 0.4} 44 ${296 + tailWag * 0.8}`}
          stroke={DARK_TEAL}
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />
        {/* Placas dorsales en la cola */}
        <path d={`M 122 292 L 106 ${266 + tailWag * 0.2} L 138 286 Z`} fill={FIN_CYAN} stroke={INK} strokeWidth="3" />
        <path d={`M 88 295 L 72 ${272 + tailWag * 0.5} L 102 292 Z`} fill={FIN_CYAN} stroke={INK} strokeWidth="2.8" />
        <path d={`M 58 292 L 45 ${274 + tailWag * 0.8} L 70 292 Z`} fill={FIN_CYAN} stroke={INK} strokeWidth="2.5" />
      </g>

      {/* Pierna trasera */}
      <g transform={`translate(${stepL * 0.7}, ${Math.min(0, stepL * 0.35)})`}>
        <path
          d="M 165 275 C 145 315, 148 355, 154 384 L 204 386 L 208 370 L 188 362 L 198 282 Z"
          fill={DARK_TEAL}
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path d="M 196 386 L 214 388 L 204 374 Z" fill="#e0f2fe" stroke={INK} strokeWidth="2.4" />
        <path d="M 180 386 L 196 388 L 188 375 Z" fill="#e0f2fe" stroke={INK} strokeWidth="2.4" />
      </g>

      {/* Placas dorsales gigantes dentadas (brillan intensamente en atomic_breath) */}
      <g transform={`translate(0, ${bob})`}>
        {[
          { x: 185, y: 122, s: 1.0 },
          { x: 162, y: 158, s: 1.3 },
          { x: 146, y: 204, s: 1.45 },
          { x: 142, y: 252, s: 1.15 },
        ].map((p, idx) => (
          <g key={`plate-${idx}`} transform={`translate(${p.x}, ${p.y}) scale(${p.s})`}>
            <path
              d="M 12 -14 L -26 -24 L -10 -4 L -32 8 L -6 14 L -18 28 L 14 20 Z"
              fill={isBreath ? "#e0f2fe" : FIN_CYAN}
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M 6 -6 L -14 -12 L -2 4 L -16 8 L 4 12" stroke={LIGHT_TEAL} strokeWidth="2.5" fill="none" />
          </g>
        ))}

        {/* Torso chunky retro clásico de Godzilla NES */}
        <path
          d="M 178 112
             C 146 158, 134 225, 152 292
             C 166 335, 224 345, 266 322
             C 300 302, 304 245, 286 196
             C 272 158, 262 126, 250 105 Z"
          fill={MID_TEAL}
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Sombra lateral izquierda del torso */}
        <path
          d="M 176 122 C 150 170, 144 235, 162 295 C 174 326, 204 335, 222 330 C 194 300, 184 220, 196 130 Z"
          fill={DARK_TEAL}
          opacity="0.7"
        />
        {/* Placas escamosas del pecho y vientre */}
        <path
          d="M 225 148 C 258 168, 282 222, 274 282 C 264 316, 232 325, 212 315 C 232 265, 234 202, 225 148 Z"
          fill={BELLY}
          stroke={INK}
          strokeWidth="3"
        />
        {[172, 198, 224, 250, 276, 300].map((sy, i) => (
          <path
            key={`scale-${i}`}
            d={`M ${222 - i * 2} ${sy} Q 254 ${sy + 9} ${274 - Math.abs(i - 2.5) * 4} ${sy - 2}`}
            stroke={LIGHT_TEAL}
            strokeWidth="3.2"
            fill="none"
            strokeLinecap="round"
          />
        ))}
        {/* Escamas de textura en flanco */}
        <path d="M 188 188 q 10 8 20 0 M 182 216 q 10 8 20 0 M 188 244 q 10 8 20 0 M 196 272 q 10 8 20 0" stroke={LIGHT_TEAL} strokeWidth="2.8" fill="none" opacity="0.65" />

        {/* Brazo trasero */}
        <path
          d={`M 268 178 Q 308 ${186 - (isPanic ? 28 : 0)} 326 ${204 - (isPanic ? 34 : 0)}`}
          stroke={INK}
          strokeWidth="22"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M 268 178 Q 308 ${186 - (isPanic ? 28 : 0)} 326 ${204 - (isPanic ? 34 : 0)}`}
          stroke={DARK_TEAL}
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
        />

        {/* Cabeza icónica de Godzilla */}
        <g transform={`rotate(${isPanic ? -8 : isBreath ? -12 : 0}, 235, 110)`}>
          <path
            d="M 184 114
               C 182 72, 208 46, 246 48
               L 272 56 L 284 44 L 296 62
               L 326 68 Q 340 76 334 92
               L 294 98 L 328 110 Q 332 124 314 128
               L 252 128 L 210 132 Z"
            fill={MID_TEAL}
            stroke={INK}
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Luz superior cabeza */}
          <path d="M 206 58 Q 252 50 288 64 L 272 72 Q 238 66 206 72 Z" fill={LIGHT_TEAL} opacity="0.7" />
          {/* Cejas agresivas + ojo brillante */}
          <path d="M 252 68 L 286 72 L 266 84 Z" fill={INK} />
          <ellipse cx={270} cy={76} rx="7.5" ry="5" fill={isBreath ? "#5ff2f2" : "#fde047"} stroke={INK} strokeWidth="2" />
          <circle cx={272} cy={76} r="2.6" fill={INK} />
          {/* Fosa nasal y colmillos */}
          <circle cx={320} cy={76} r="2.8" fill={INK} />
          <path d="M 278 96 L 326 92 L 322 110 L 278 108 Z" fill="#450a0a" stroke={INK} strokeWidth="2.5" />
          <path d="M 288 96 L 292 104 L 296 96 M 304 95 L 308 103 L 312 95 M 294 110 L 298 102 L 302 110 M 310 110 L 314 102 L 318 110" fill="#f8fafc" stroke={INK} strokeWidth="1.2" />

          {/* Aliento atómico azul opcional */}
          {isBreath && (
            <g opacity={breathPulse}>
              <path
                d="M 326 98 L 490 52 L 500 138 L 326 112 Z"
                fill="#38bdf8"
                opacity="0.45"
              />
              <path
                d="M 326 101 L 490 72 L 495 120 L 326 109 Z"
                fill="#7dd3fc"
                opacity="0.8"
              />
              <path
                d="M 328 103 L 485 90 L 488 104 L 328 107 Z"
                fill="#ffffff"
              />
            </g>
          )}
        </g>

        {/* Brazo delantero con garras */}
        <path
          d={`M 232 192 Q 272 ${210 - (isPanic ? 36 : 0)} 304 ${224 - (isPanic ? 42 : 0)}`}
          stroke={INK}
          strokeWidth="24"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M 232 192 Q 272 ${210 - (isPanic ? 36 : 0)} 304 ${224 - (isPanic ? 42 : 0)}`}
          stroke={LIGHT_TEAL}
          strokeWidth="15"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M 302 ${216 - (isPanic ? 42 : 0)} L 322 ${212 - (isPanic ? 42 : 0)} M 304 ${224 - (isPanic ? 42 : 0)} L 326 ${226 - (isPanic ? 42 : 0)} M 300 ${231 - (isPanic ? 42 : 0)} L 318 ${239 - (isPanic ? 42 : 0)}`}
          stroke="#e0f2fe"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </g>

      {/* Pierna delantera musculosa con garras sobre y=390 */}
      <g transform={`translate(${stepR}, ${Math.min(0, stepR * 0.45)})`}>
        <path
          d="M 208 268 C 194 316, 206 355, 214 388 L 278 388 Q 284 374 268 366 L 248 362 L 260 278 Z"
          fill={MID_TEAL}
          stroke={INK}
          strokeWidth="4.8"
          strokeLinejoin="round"
        />
        <path d="M 218 286 Q 238 300 248 334" stroke={LIGHT_TEAL} strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M 264 388 L 288 390 L 274 374 Z" fill="#e0f2fe" stroke={INK} strokeWidth="2.5" />
        <path d="M 244 388 L 266 390 L 254 375 Z" fill="#e0f2fe" stroke={INK} strokeWidth="2.5" />
        <path d="M 224 388 L 244 390 L 234 376 Z" fill="#e0f2fe" stroke={INK} strokeWidth="2.5" />
      </g>
    </g>
  );
};

/* ============================================================================
 * 2. NOT-GEZORA RIG (Pale Biomechanical One-Eyed Aberration)
 * ========================================================================== */
export interface NotGezoraRigProps {
  facing?: "left" | "right";
  scale?: number;
  x?: number;
  y?: number;
  eyeTwitch?: number;
  frameOverride?: number;
}

export const NotGezoraRig: React.FC<NotGezoraRigProps> = ({
  facing = "left",
  scale = 1,
  x = 0,
  y = 0,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;

  const hover = Math.sin(frame * 0.11) * 7;
  const w1 = Math.sin(frame * 0.17) * 18;
  const w2 = Math.cos(frame * 0.19 + 1.2) * 20;
  const pupilJitX = Math.sin(frame * 0.65) * 2.5;
  const pupilJitY = Math.cos(frame * 0.52) * 2;

  const PALE = "#dbeafe";
  const PALE_MID = "#93c5fd";
  const PALE_DARK = "#475569";

  return (
    <g transform={`translate(${x}, ${y}) scale(${facing === "right" ? -scale : scale}, ${scale})`}>
      <ellipse cx={210} cy={476} rx={112} ry={16} fill="rgba(2,6,14,0.62)" />

      {/* 4 Piernas largas y sinuosas de tentáculo llegando al suelo y=475 */}
      {[
        { bx: 168, fx: 96, phase: w1, col: PALE_DARK },
        { bx: 192, fx: 165, phase: -w2 * 0.7, col: PALE_MID },
        { bx: 226, fx: 254, phase: w2, col: PALE },
        { bx: 250, fx: 324, phase: -w1 * 0.85, col: PALE_MID },
      ].map((leg, i) => (
        <g key={`ng-leg-${i}`}>
          <path
            d={`M ${leg.bx} ${312 + hover * 0.4}
               C ${leg.bx + leg.phase * 1.1} 375, ${leg.fx - leg.phase * 0.8} 422, ${leg.fx} 474`}
            stroke={INK}
            strokeWidth="26"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${leg.bx} ${312 + hover * 0.4}
               C ${leg.bx + leg.phase * 1.1} 375, ${leg.fx - leg.phase * 0.8} 422, ${leg.fx} 474`}
            stroke={leg.col}
            strokeWidth="17"
            strokeLinecap="round"
            fill="none"
          />
          {/* Ventosas / nódulos biomecánicos */}
          <circle cx={(leg.bx + leg.fx) * 0.5 + leg.phase * 0.3} cy={390} r="4.5" fill="#1e293b" stroke={INK} strokeWidth="1.5" />
          <circle cx={(leg.bx + leg.fx * 2) / 3} cy={436} r="4" fill="#1e293b" stroke={INK} strokeWidth="1.5" />
        </g>
      ))}

      {/* Brazos delgados tipo tentáculo con garras finas */}
      <g transform={`translate(0, ${hover * 0.7})`}>
        <path
          d={`M 160 226 Q ${104 + w1 * 0.6} 262 ${76 + w2 * 0.6} 312`}
          stroke={INK}
          strokeWidth="18"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M 160 226 Q ${104 + w1 * 0.6} 262 ${76 + w2 * 0.6} 312`}
          stroke={PALE}
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        {/* Garras finas izquierdas */}
        <path d={`M ${76 + w2 * 0.6} 312 L ${52 + w2 * 0.6} 332 M ${76 + w2 * 0.6} 312 L ${68 + w2 * 0.6} 342 M ${76 + w2 * 0.6} 312 L ${86 + w2 * 0.6} 336`} stroke="#f8fafc" strokeWidth="3.5" strokeLinecap="round" />

        <path
          d={`M 258 228 Q ${318 - w2 * 0.5} 254 ${342 - w1 * 0.6} 302`}
          stroke={INK}
          strokeWidth="18"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M 258 228 Q ${318 - w2 * 0.5} 254 ${342 - w1 * 0.6} 302`}
          stroke={PALE_MID}
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        <path d={`M ${342 - w1 * 0.6} 302 L ${364 - w1 * 0.6} 320 M ${342 - w1 * 0.6} 302 L ${350 - w1 * 0.6} 332 M ${342 - w1 * 0.6} 302 L ${332 - w1 * 0.6} 328`} stroke="#f8fafc" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Torso esquelético pálido con costillas visibles */}
      <g transform={`translate(0, ${hover})`}>
        <path
          d="M 168 188 C 146 230, 152 292, 174 328 L 246 328 C 268 292, 274 230, 252 188 Z"
          fill={PALE_MID}
          stroke={INK}
          strokeWidth="4.8"
        />
        {/* Cavidad torácica oscura */}
        <path
          d="M 184 206 C 174 240, 178 286, 192 314 L 228 314 C 242 286, 246 240, 236 206 Z"
          fill="#0f172a"
          stroke={INK}
          strokeWidth="3"
        />
        {/* 5 pares de costillas biomecánicas */}
        {[218, 238, 258, 278, 298].map((ry, i) => (
          <g key={`ng-rib-${i}`}>
            <path d={`M 164 ${ry} Q 190 ${ry + 10} 210 ${ry + 4} Q 230 ${ry + 10} 256 ${ry}`} stroke={PALE} strokeWidth="6.5" fill="none" strokeLinecap="round" />
            <path d={`M 164 ${ry} Q 190 ${ry + 10} 210 ${ry + 4} Q 230 ${ry + 10} 256 ${ry}`} stroke={INK} strokeWidth="1.6" fill="none" />
          </g>
        ))}
        {/* Esternón central */}
        <line x1="210" y1="205" x2="210" y2="312" stroke={PALE} strokeWidth="6" strokeLinecap="round" />

        {/* Cabeza esférica biomecánica reticulada gigante */}
        <circle cx={210} cy={112} r={86} fill={PALE} stroke={INK} strokeWidth="5.2" />
        {/* Sombra derecha de la esfera */}
        <path d="M 220 28 A 86 86 0 0 1 220 196 A 64 86 0 0 0 220 28 Z" fill={PALE_MID} opacity="0.7" />
        {/* Malla / retícula biomecánica sobre el cráneo */}
        <path d="M 155 46 Q 210 66 268 48 M 132 82 Q 210 100 288 82 M 130 142 Q 210 162 288 142 M 156 176 Q 210 190 264 176" stroke={PALE_DARK} strokeWidth="2.4" fill="none" opacity="0.55" />
        <path d="M 176 34 Q 160 112 178 190 M 244 34 Q 262 112 244 190 M 272 56 Q 286 112 270 168" stroke={PALE_DARK} strokeWidth="2.2" fill="none" opacity="0.5" />

        {/* ENORME OJO ÚNICO INYECTADO EN SANGRE (mirando hacia la izquierda / perfil) */}
        <ellipse cx={178} cy={112} rx={44} ry={40} fill="#1e293b" stroke={INK} strokeWidth="4.5" />
        <ellipse cx={178} cy={112} rx={38} ry={34} fill="#fef2f2" stroke={INK} strokeWidth="2.8" />
        {/* Venas inyectadas en sangre */}
        <path d="M 144 102 L 158 106 L 152 114 M 146 124 L 162 118 M 208 92 L 194 102 L 200 108 M 210 128 L 194 120 L 202 114 M 176 80 L 178 94" stroke="#dc2626" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        {/* Iris y pupila roja perturbadora */}
        <circle cx={172 + pupilJitX} cy={112 + pupilJitY} r={19} fill="#b91c1c" stroke={INK} strokeWidth="2.5" />
        <circle cx={171 + pupilJitX} cy={112 + pupilJitY} r={11} fill="#ef4444" />
        <circle cx={170 + pupilJitX} cy={112 + pupilJitY} r={5.5} fill="#050505" />
        <circle cx={164 + pupilJitX} cy={104 + pupilJitY} r={4} fill="#ffffff" opacity="0.9" />
      </g>
    </g>
  );
};

/* ============================================================================
 * 3. FACE RIG (Floating Uncanny Yellow-Green Sphere)
 * ========================================================================== */
export type FaceExpression = "neutral_grin" | "manic" | "glitched_melt";

export interface FaceRigProps {
  expression?: FaceExpression;
  scale?: number;
  x?: number;
  y?: number;
  frameOverride?: number;
}

export const FaceRig: React.FC<FaceRigProps> = ({
  expression = "neutral_grin",
  scale = 1,
  x = 0,
  y = 0,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;

  const floatY = Math.sin(frame * 0.1) * 10;
  const isManic = expression === "manic";
  const isMelt = expression === "glitched_melt";
  const glitchOff = isMelt ? Math.sin(frame * 1.1) * 8 : 0;

  return (
    <g transform={`translate(${x}, ${y + floatY}) scale(${scale})`}>
      {/* Halo inquietante */}
      <circle
        cx={160}
        cy={160}
        r={126}
        fill={isMelt ? "rgba(220,38,38,0.22)" : "rgba(190,242,100,0.18)"}
      />
      {/* Esfera principal amarillo-verdosa */}
      <circle
        cx={160}
        cy={160}
        r={104}
        fill={isMelt ? "#a3be4c" : "#d9f99d"}
        stroke={INK}
        strokeWidth="5.5"
      />
      {/* Volumen sombreado y textura 8-bit */}
      <path
        d="M 178 58 A 104 104 0 0 1 178 262 A 74 104 0 0 0 178 58 Z"
        fill={isMelt ? "#65a30d" : "#a3e635"}
        opacity="0.72"
      />
      <ellipse cx={124} cy={106} rx="28" ry="18" fill="#ecfccb" opacity="0.65" />

      {/* Goteo y cortes glitch en glitched_melt */}
      {isMelt && (
        <g>
          <path d="M 96 238 L 96 292 Q 104 304 112 292 L 112 246 Z" fill="#84cc16" stroke={INK} strokeWidth="3.5" />
          <path d="M 148 258 L 148 310 Q 158 320 168 310 L 168 258 Z" fill="#dc2626" stroke={INK} strokeWidth="3.5" />
          <path d="M 204 242 L 204 288 Q 212 298 220 288 L 220 236 Z" fill="#65a30d" stroke={INK} strokeWidth="3.5" />
          <rect x={58 + glitchOff} y={122} width="204" height="12" fill="#dc2626" opacity="0.45" />
          <rect x={68 - glitchOff} y={182} width="184" height="9" fill="#09090b" opacity="0.6" />
        </g>
      )}

      {/* Ojos enormes sin parpadear */}
      <g transform={`translate(${glitchOff * 0.4}, 0)`}>
        <ellipse cx={118} cy={136} rx={isManic ? 28 : 24} ry={isManic ? 32 : 26} fill={isMelt ? "#18181b" : "#ffffff"} stroke={INK} strokeWidth="4.5" />
        <ellipse cx={202} cy={136} rx={isManic ? 28 : 24} ry={isManic ? 32 : 26} fill={isMelt ? "#18181b" : "#ffffff"} stroke={INK} strokeWidth="4.5" />
        {/* Anillos bajo los ojos */}
        <path d="M 96 164 Q 118 174 140 164 M 180 164 Q 202 174 224 164" stroke="#4d7c0f" strokeWidth="3" fill="none" />
        {/* Pupilas */}
        <circle cx={118} cy={136} r={isManic ? 4.5 : isMelt ? 7 : 8} fill={isMelt ? "#ef4444" : INK} />
        <circle cx={202} cy={136} r={isManic ? 4.5 : isMelt ? 7 : 8} fill={isMelt ? "#ef4444" : INK} />
        {!isMelt && (
          <>
            <circle cx={114} cy={130} r="3" fill="#ffffff" />
            <circle cx={198} cy={130} r="3" fill="#ffffff" />
          </>
        )}
      </g>

      {/* Sonrisa amplia e inquietante */}
      {isMelt ? (
        <path
          d="M 96 196 Q 160 250 224 196 Q 160 218 96 196 Z"
          fill="#450a0a"
          stroke={INK}
          strokeWidth="4.5"
        />
      ) : (
        <g>
          <path
            d={
              isManic
                ? "M 88 182 Q 160 256 232 182 Q 160 202 88 182 Z"
                : "M 94 188 Q 160 238 226 188 Q 160 214 94 188 Z"
            }
            fill="#ffffff"
            stroke={INK}
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Dientes delineados estilo retro perturbador */}
          {[116, 138, 160, 182, 204].map((tx) => (
            <line key={`ft-${tx}`} x1={tx} y1={194} x2={tx} y2={isManic ? 228 : 216} stroke={INK} strokeWidth="2.8" />
          ))}
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * 4. SOLOMON RIG (Demonic Navy-Slate Ally with Glowing Cyan Eyes & Bat Wings)
 * ========================================================================== */
export interface SolomonRigProps {
  wingsOpen?: boolean;
  showBanner?: boolean;
  facing?: "right" | "left";
  scale?: number;
  x?: number;
  y?: number;
  frameOverride?: number;
}

export const SolomonRig: React.FC<SolomonRigProps> = ({
  wingsOpen = true,
  showBanner = false,
  facing = "right",
  scale = 1,
  x = 0,
  y = 0,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const bob = Math.sin(frame * 0.1) * 5;
  const wingFlap = Math.sin(frame * 0.14) * (wingsOpen ? 10 : 3);

  const NAVY_DARK = "#0f172a";
  const NAVY_MID = "#1e293b";
  const SLATE_HI = "#475569";
  const CYAN_EYE = "#22d3ee";

  return (
    <g transform={`translate(${x}, ${y}) scale(${facing === "left" ? -scale : scale}, ${scale})`}>
      <ellipse cx={230} cy={412} rx={115} ry={16} fill="rgba(2,5,12,0.62)" />

      {/* Alas de murciélago / capa replegada o desplegada */}
      <g transform={`translate(0, ${bob * 0.6})`}>
        {/* Ala izquierda */}
        <path
          d={
            wingsOpen
              ? `M 192 175 L ${48} ${92 + wingFlap} Q 72 175 44 252 Q 108 232 138 272 Q 162 238 194 265 Z`
              : `M 188 175 L 116 142 L 106 312 Q 150 296 184 316 Z`
          }
          fill={NAVY_DARK}
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path
          d={wingsOpen ? `M 192 175 L 48 ${92 + wingFlap} M 186 200 L 76 ${182 + wingFlap * 0.5} M 184 226 L 112 246` : "M 184 185 L 122 162 M 180 235 L 118 242"}
          stroke={SLATE_HI}
          strokeWidth="4"
          fill="none"
        />
        {/* Ala derecha */}
        <path
          d={
            wingsOpen
              ? `M 268 175 L ${412} ${92 + wingFlap} Q 388 175 416 252 Q 352 232 322 272 Q 298 238 266 265 Z`
              : `M 272 175 L 344 142 L 354 312 Q 310 296 276 316 Z`
          }
          fill={NAVY_DARK}
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path
          d={wingsOpen ? `M 268 175 L 412 ${92 + wingFlap} M 274 200 L 384 ${182 + wingFlap * 0.5} M 276 226 L 348 246` : "M 276 185 L 338 162 M 280 235 L 342 242"}
          stroke={SLATE_HI}
          strokeWidth="4"
          fill="none"
        />
      </g>

      {/* Piernas heroicas musculosas orgánicas plantadas en y=410 */}
      <path
        d="M 190 292 C 170 330, 162 368, 164 406 L 210 406 C 216 372, 218 336, 224 304 Z"
        fill={NAVY_MID}
        stroke={INK}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path
        d="M 270 292 C 290 330, 298 368, 296 406 L 250 406 C 244 372, 242 336, 236 304 Z"
        fill={NAVY_MID}
        stroke={INK}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path d="M 176 346 Q 194 358 206 344 M 284 346 Q 266 358 254 344" stroke={SLATE_HI} strokeWidth="3.5" fill="none" />
      {/* Garras en los pies */}
      <path d="M 164 406 L 142 411 L 166 392 Z M 182 406 L 176 412 L 190 398 Z M 296 406 L 318 411 L 294 392 Z M 278 406 L 284 412 L 270 398 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />

      {/* Torso demoníaco esculpido en V */}
      <g transform={`translate(0, ${bob})`}>
        <path
          d="M 156 172 C 178 154, 282 154, 304 172 C 298 220, 282 256, 270 302 Q 230 316 190 302 C 178 256, 162 220, 156 172 Z"
          fill={NAVY_MID}
          stroke={INK}
          strokeWidth="4.8"
          strokeLinejoin="round"
        />
        {/* Hombros con púas y pectorales */}
        <path d="M 156 172 L 138 156 L 176 164 Z M 304 172 L 322 156 L 284 164 Z" fill={SLATE_HI} stroke={INK} strokeWidth="3" />
        <path d="M 176 186 Q 206 218 230 202 Q 254 218 284 186" stroke={SLATE_HI} strokeWidth="4.5" fill="none" />
        <path d="M 196 232 Q 230 242 264 232 M 200 258 Q 230 268 260 258 M 204 282 Q 230 292 256 282 M 230 202 L 230 296" stroke={NAVY_DARK} strokeWidth="3.8" fill="none" />

        {/* Brazos musculosos con garras afiladas */}
        <path d="M 164 184 Q 124 226 144 278" stroke={INK} strokeWidth="26" strokeLinecap="round" fill="none" />
        <path d="M 164 184 Q 124 226 144 278" stroke={NAVY_MID} strokeWidth="17" strokeLinecap="round" fill="none" />
        <path d="M 136 278 L 122 308 M 144 282 L 142 314 M 152 278 L 160 306" stroke="#cbd5e1" strokeWidth="4.2" strokeLinecap="round" />

        <path d="M 296 184 Q 336 226 316 278" stroke={INK} strokeWidth="26" strokeLinecap="round" fill="none" />
        <path d="M 296 184 Q 336 226 316 278" stroke={NAVY_MID} strokeWidth="17" strokeLinecap="round" fill="none" />
        <path d="M 324 278 L 338 308 M 316 282 L 318 314 M 308 278 L 300 306" stroke="#cbd5e1" strokeWidth="4.2" strokeLinecap="round" />

        {/* Cabeza de calavera demoníaca gruñona con cuernos y halo cian */}
        <path
          d="M 186 116 C 184 72, 276 72, 274 116 L 266 158 L 230 176 L 194 158 Z"
          fill="#334155"
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Cuernos curvos feroces */}
        <path d="M 192 98 Q 168 78 154 54 Q 178 96 184 118 Z" fill={SLATE_HI} stroke={INK} strokeWidth="3.5" />
        <path d="M 268 98 Q 292 78 306 54 Q 282 96 276 118 Z" fill={SLATE_HI} stroke={INK} strokeWidth="3.5" />
        {/* Halo y ojos cian brillantes */}
        <path d="M 194 110 L 224 122 L 198 131 Z" fill={INK} />
        <path d="M 266 110 L 236 122 L 262 131 Z" fill={INK} />
        <ellipse cx={209} cy={121} rx="14" ry="8" fill={CYAN_EYE} opacity="0.35" />
        <ellipse cx={251} cy={121} rx="14" ry="8" fill={CYAN_EYE} opacity="0.35" />
        <polygon points="200,117 220,123 203,128" fill={CYAN_EYE} />
        <polygon points="260,117 240,123 257,128" fill={CYAN_EYE} />
        {/* Mandíbula gruñona */}
        <path d="M 204 148 Q 230 136 256 148 L 250 162 Q 230 155 210 162 Z" fill={INK} />
        <path d="M 213 149 L 213 158 M 224 146 L 224 157 M 236 146 L 236 157 M 247 149 L 247 158" stroke="#e2e8f0" strokeWidth="2.8" />
      </g>

      {/* Banner icónico opcional "STILL THE BEST 1973" */}
      {showBanner && (
        <g transform="translate(88, 12)">
          <rect x="0" y="0" width="284" height="44" rx="6" fill="#090d16" stroke={CYAN_EYE} strokeWidth="3" />
          <text
            x="142"
            y="29"
            textAnchor="middle"
            fill="#e0f2fe"
            fontFamily='Consolas, "Courier New", monospace'
            fontWeight="900"
            fontSize="21"
            letterSpacing="1.5"
          >
            STILL THE BEST 1973
          </text>
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * 5. ANGUIRUS RIG (Spiked Quadruped Rust-Orange Kaiju)
 * ========================================================================== */
export interface AnguirusRigProps {
  facing?: "right" | "left";
  scale?: number;
  x?: number;
  y?: number;
  frameOverride?: number;
}

export const AnguirusRig: React.FC<AnguirusRigProps> = ({
  facing = "right",
  scale = 1,
  x = 0,
  y = 0,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const stride = Math.sin(frame * 0.22) * 14;
  const bob = Math.abs(Math.sin(frame * 0.22)) * -5;
  const tailSwing = Math.sin(frame * 0.18) * 10;

  const RUST = "#c2410c";
  const BROWN = "#7c2d12";
  const ORANGE_HI = "#ea580c";
  const SPIKE = "#fef3c7";

  return (
    <g transform={`translate(${x}, ${y}) scale(${facing === "left" ? -scale : scale}, ${scale})`}>
      <ellipse cx={255} cy={316} rx={165} ry={16} fill="rgba(4,5,8,0.6)" />

      {/* Cola espinosa larga */}
      <g transform={`translate(0, ${bob * 0.4})`}>
        <path
          d={`M 162 216 Q 94 ${248 + tailSwing} 18 ${222 + tailSwing} Q 84 ${272 + tailSwing * 0.7} 168 258 Z`}
          fill={BROWN}
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {[46, 78, 110, 140].map((tx, i) => (
          <path
            key={`at-${i}`}
            d={`M ${tx} ${234 + tailSwing * (1 - i * 0.2)} L ${tx - 8} ${210 + tailSwing * (1 - i * 0.2)} L ${tx + 12} ${236 + tailSwing * (1 - i * 0.2)} Z`}
            fill={SPIKE}
            stroke={INK}
            strokeWidth="2.4"
          />
        ))}
      </g>

      {/* Patas traseras (capa de fondo) */}
      <path d={`M ${174 + stride * 0.6} 240 L ${156 + stride} 312 L ${196 + stride} 312 L ${206 + stride * 0.5} 245 Z`} fill={BROWN} stroke={INK} strokeWidth="4.2" />
      <path d={`M ${308 - stride * 0.6} 236 L ${302 - stride} 312 L ${342 - stride} 312 L ${344 - stride * 0.5} 240 Z`} fill={BROWN} stroke={INK} strokeWidth="4.2" />

      {/* Caparazón acorazado lleno de púas claras */}
      <g transform={`translate(0, ${bob})`}>
        {/* Púas del lomo (fila trasera y fila principal) */}
        {[
          { x: 162, y: 158, r: -28 },
          { x: 196, y: 128, r: -14 },
          { x: 238, y: 112, r: 0 },
          { x: 282, y: 118, r: 12 },
          { x: 320, y: 138, r: 24 },
          { x: 182, y: 176, r: -20 },
          { x: 224, y: 156, r: -6 },
          { x: 268, y: 154, r: 6 },
          { x: 306, y: 172, r: 18 },
        ].map((sp, i) => (
          <g key={`asp-${i}`} transform={`translate(${sp.x}, ${sp.y}) rotate(${sp.r})`}>
            <path d="M -11 16 L 0 -30 L 11 16 Z" fill={SPIKE} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          </g>
        ))}

        {/* Cuerpo / caparazón principal */}
        <path
          d="M 136 226 C 148 134, 294 114, 356 186 C 370 218, 352 260, 298 264 L 182 262 C 148 258, 134 244, 136 226 Z"
          fill={RUST}
          stroke={INK}
          strokeWidth="5"
        />
        {/* Placas hexagonales del caparazón */}
        <path d="M 168 212 Q 248 164 334 204 M 160 238 Q 248 202 342 232" stroke={BROWN} strokeWidth="4" fill="none" />
        <path d="M 204 162 L 210 248 M 252 150 L 254 252 M 296 160 L 296 248" stroke={ORANGE_HI} strokeWidth="3" opacity="0.65" />

        {/* Cabeza cornuda + corona de púas */}
        <g transform="translate(344, 178)">
          {/* Corona de 4 cuernos detrás de la cabeza */}
          <path d="M -8 -16 L -28 -54 L 6 -22 Z" fill={SPIKE} stroke={INK} strokeWidth="3" />
          <path d="M 8 -20 L -2 -62 L 22 -22 Z" fill={SPIKE} stroke={INK} strokeWidth="3" />
          <path d="M 20 -18 L 28 -54 L 34 -16 Z" fill={SPIKE} stroke={INK} strokeWidth="3" />
          {/* Cráneo y hocico con cuerno nasal */}
          <path
            d="M -6 -12 L 58 -16 L 98 6 Q 106 18 94 28 L 46 34 L 90 42 Q 86 56 62 56 L 0 46 Z"
            fill={ORANGE_HI}
            stroke={INK}
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Cuerno nasal */}
          <path d="M 74 -2 L 98 -28 L 90 6 Z" fill={SPIKE} stroke={INK} strokeWidth="3" />
          {/* Ojo fiero */}
          <polygon points="36,-2 54,2 40,12" fill="#fde047" stroke={INK} strokeWidth="2.2" />
          <circle cx="44" cy="4" r="2.6" fill={INK} />
          {/* Fauces y dientes */}
          <path d="M 46 34 L 88 26 L 84 42 L 46 42 Z" fill="#450a0a" stroke={INK} strokeWidth="2" />
          <path d="M 54 32 L 58 39 L 62 31 M 68 30 L 72 37 L 76 29" fill="#ffffff" />
        </g>
      </g>

      {/* Patas delanteras (capa frontal) plantadas en y=315 */}
      <g transform={`translate(${-stride * 0.7}, ${Math.min(0, -stride * 0.35)})`}>
        <path d="M 192 234 L 180 314 L 228 314 L 236 244 Z" fill={RUST} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M 218 314 L 238 316 L 228 302 Z M 202 314 L 218 316 L 210 302 Z" fill={SPIKE} stroke={INK} strokeWidth="2.2" />
      </g>
      <g transform={`translate(${stride * 0.7}, ${Math.min(0, stride * 0.35)})`}>
        <path d="M 294 234 L 296 314 L 344 314 L 336 238 Z" fill={ORANGE_HI} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M 334 314 L 354 316 L 344 302 Z M 316 314 L 334 316 L 324 302 Z" fill={SPIKE} stroke={INK} strokeWidth="2.2" />
      </g>
    </g>
  );
};

/* ============================================================================
 * 6. MOTHRA RIG (Giant Divine Moth — Royal Blue, Gold Veins, Red Eyespots)
 * ========================================================================== */
export interface MothraRigProps {
  scale?: number;
  x?: number;
  y?: number;
  frameOverride?: number;
}

export const MothraRig: React.FC<MothraRigProps> = ({
  scale = 1,
  x = 0,
  y = 0,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const flap = Math.sin(frame * 0.28);
  const wingScaleY = 0.72 + flap * 0.28;
  const hoverY = -flap * 12;

  const ROYAL_BLUE = "#1d4ed8";
  const DEEP_BLUE = "#1e3a8a";
  const GOLD = "#f59e0b";
  const GOLD_BRIGHT = "#fde047";

  const renderWingSide = (dir: -1 | 1) => (
    <g transform={`translate(270, 175) scale(${dir}, ${wingScaleY})`}>
      {/* Ala superior masiva */}
      <path
        d="M 14 -16 C 72 -118, 194 -146, 250 -92 C 266 -46, 232 14, 174 34 L 18 22 Z"
        fill={ROYAL_BLUE}
        stroke={INK}
        strokeWidth="4.8"
        strokeLinejoin="round"
      />
      {/* Ala inferior lobulada */}
      <path
        d="M 16 14 L 182 28 C 204 72, 168 128, 108 134 C 58 138, 22 96, 12 46 Z"
        fill={DEEP_BLUE}
        stroke={INK}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Venas y bandas naranja-doradas */}
      <path
        d="M 24 -8 Q 112 -84 226 -78 M 28 2 Q 124 -38 228 -26 M 28 12 Q 116 4 178 24"
        stroke={GOLD}
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 24 -8 Q 112 -84 226 -78 M 28 2 Q 124 -38 228 -26"
        stroke={GOLD_BRIGHT}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 24 30 Q 94 74 150 96 M 22 44 Q 68 92 104 124"
        stroke={GOLD}
        strokeWidth="6.5"
        fill="none"
        strokeLinecap="round"
      />
      {/* Ocelo gigante rojo-negro-dorado en ala superior */}
      <ellipse cx={162} cy={-44} rx={36} ry={26} fill={GOLD_BRIGHT} stroke={INK} strokeWidth="3.5" />
      <ellipse cx={162} cy={-44} rx={24} ry={17} fill="#dc2626" stroke={INK} strokeWidth="2.8" />
      <ellipse cx={162} cy={-44} rx={11} ry={9} fill={INK} />
      <circle cx={156} cy={-49} r="4" fill="#ffffff" />
      {/* Ocelo secundario en ala inferior */}
      <circle cx={106} cy={78} r={20} fill={GOLD} stroke={INK} strokeWidth="3" />
      <circle cx={106} cy={78} r={11} fill="#b91c1c" stroke={INK} strokeWidth="2.4" />
      <circle cx={106} cy={78} r={5} fill={INK} />
    </g>
  );

  return (
    <g transform={`translate(${x}, ${y + hoverY}) scale(${scale})`}>
      {renderWingSide(-1)}
      {renderWingSide(1)}

      {/* Cuerpo peludo dorado segmentado */}
      <path
        d="M 244 134 C 242 96, 298 96, 296 134 L 292 232 C 288 268, 252 268, 248 232 Z"
        fill={GOLD}
        stroke={INK}
        strokeWidth="4.5"
      />
      {/* Bandas peludas del abdomen */}
      {[162, 184, 206, 228, 246].map((by, i) => (
        <path key={`mb-${i}`} d={`M 248 ${by} Q 270 ${by + 10} 292 ${by}`} stroke="#78350f" strokeWidth="5.5" fill="none" />
      ))}
      <ellipse cx={270} cy={146} rx="24" ry="18" fill={GOLD_BRIGHT} stroke={INK} strokeWidth="3" />

      {/* Antenas emplumadas */}
      <path d="M 258 104 Q 236 62 212 52 M 282 104 Q 304 62 328 52" stroke={GOLD_BRIGHT} strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d="M 232 68 L 222 76 M 242 78 L 234 86 M 308 68 L 318 76 M 298 78 L 306 86" stroke={GOLD} strokeWidth="3" />

      {/* Ojos rojos brillantes */}
      <ellipse cx={256} cy={118} rx="9" ry="11" fill="#dc2626" stroke={INK} strokeWidth="2.8" />
      <ellipse cx={284} cy={118} rx="9" ry="11" fill="#dc2626" stroke={INK} strokeWidth="2.8" />
      <circle cx={254} cy={114} r="3" fill="#fecaca" />
      <circle cx={282} cy={114} r="3" fill="#fecaca" />
    </g>
  );
};

/* ============================================================================
 * 7. BLUE ANGEL RIG (Melissa — Armless Floating Metallic Sky-Blue Angel)
 * ========================================================================== */
export interface BlueAngelRigProps {
  cryingBlood?: boolean;
  scale?: number;
  x?: number;
  y?: number;
  frameOverride?: number;
}

export const BlueAngelRig: React.FC<BlueAngelRigProps> = ({
  cryingBlood = false,
  scale = 1,
  x = 0,
  y = 0,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const hover = Math.sin(frame * 0.08) * 11;
  const haloPulse = 0.85 + Math.sin(frame * 0.14) * 0.15;
  const ribbonWave = Math.sin(frame * 0.11) * 12;

  const SKY_DARK = "#0369a1";
  const SKY_MID = "#38bdf8";
  const SKY_LIGHT = "#bae6fd";
  const SILVER = "#e2e8f0";

  return (
    <g transform={`translate(${x}, ${y + hover}) scale(${scale})`}>
      {/* Resplandor celestial vertical */}
      <ellipse cx={160} cy={220} rx={115 * haloPulse} ry={190 * haloPulse} fill="rgba(56,189,248,0.16)" />
      <ellipse cx={160} cy={92} rx={64} ry={16} fill="none" stroke={SKY_LIGHT} strokeWidth="4.5" opacity={haloPulse} />

      {/* Alas / listones etéreos traseros (NO brazos: figura estrictamente sin brazos) */}
      <path
        d={`M 140 164 Q ${74 + ribbonWave} 186 ${62 - ribbonWave} 288 Q 108 262 138 296 Z`}
        fill={SKY_DARK}
        stroke={INK}
        strokeWidth="3.5"
        opacity="0.88"
      />
      <path
        d={`M 180 164 Q ${246 - ribbonWave} 186 ${258 + ribbonWave} 288 Q 212 262 182 296 Z`}
        fill={SKY_DARK}
        stroke={INK}
        strokeWidth="3.5"
        opacity="0.88"
      />
      <path
        d={`M 136 184 Q ${92 + ribbonWave * 0.7} 214 ${86 - ribbonWave * 0.6} 274`}
        stroke={SKY_LIGHT}
        strokeWidth="3.5"
        fill="none"
      />
      <path
        d={`M 184 184 Q ${228 - ribbonWave * 0.7} 214 ${234 + ribbonWave * 0.6} 274`}
        stroke={SKY_LIGHT}
        strokeWidth="3.5"
        fill="none"
      />

      {/* Silueta esbelta vertical SIN BRAZOS en tonos azul cielo metálico y plata */}
      <path
        d="M 132 152
           Q 160 138 188 152
           C 192 204, 184 264, 198 352
           Q 178 408 160 434
           Q 142 408 122 352
           C 136 264, 128 204, 132 152 Z"
        fill={SKY_MID}
        stroke={INK}
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      {/* Pliegues plateados metálicos verticales */}
      <path
        d="M 146 156 L 138 364 Q 160 404 160 426 Q 160 404 182 364 L 174 156 Z"
        fill={SKY_LIGHT}
        opacity="0.65"
      />
      <path d="M 160 162 L 160 412 M 144 218 Q 160 232 176 218 M 140 278 Q 160 294 180 278" stroke={SKY_DARK} strokeWidth="3" fill="none" />
      {/* Emblema plateado en el pecho */}
      <polygon points="160,174 176,198 160,224 144,198" fill={SILVER} stroke={SKY_DARK} strokeWidth="2.8" />

      {/* Cuello esbelto */}
      <rect x={151} y={128} width={18} height={26} rx={6} fill={SKY_LIGHT} stroke={INK} strokeWidth="3" />

      {/* Cabeza serena tipo máscara plateada-celeste */}
      <path
        d="M 126 92 C 124 48, 196 48, 194 92 C 192 126, 174 142, 160 144 C 146 142, 128 126, 126 92 Z"
        fill={SILVER}
        stroke={INK}
        strokeWidth="4"
      />
      {/* Corona / diadema celeste */}
      <path d="M 128 84 Q 160 54 192 84 L 184 62 L 160 44 L 136 62 Z" fill={SKY_MID} stroke={INK} strokeWidth="3" />
      {/* Ojos luminosos serenos */}
      <ellipse cx={145} cy={96} rx="8.5" ry="5.5" fill="#ffffff" stroke={SKY_DARK} strokeWidth="2.4" />
      <ellipse cx={175} cy={96} rx="8.5" ry="5.5" fill="#ffffff" stroke={SKY_DARK} strokeWidth="2.4" />
      <circle cx={145} cy={96} r="3" fill={SKY_MID} />
      <circle cx={175} cy={96} r="3" fill={SKY_MID} />

      {/* Lágrimas de sangre opcionales durante el sacrificio en el cementerio */}
      {cryingBlood && (
        <g>
          <path d="M 144 102 L 142 134 Q 145 140 148 134 L 147 102 Z" fill="#dc2626" />
          <path d="M 174 102 L 172 136 Q 175 142 178 136 L 177 102 Z" fill="#dc2626" />
          {/* Tajo carmesí en el pecho por el ataque de RED */}
          <path d="M 134 192 L 188 242 M 142 184 L 194 232" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * 8. ACACIUS RIG (The Fifth Monster — Radiant Golden Warrior)
 * ========================================================================== */
export interface AcaciusRigProps {
  firingBeam?: boolean;
  facing?: "right" | "left";
  scale?: number;
  x?: number;
  y?: number;
  frameOverride?: number;
}

export const AcaciusRig: React.FC<AcaciusRigProps> = ({
  firingBeam = false,
  facing = "right",
  scale = 1,
  x = 0,
  y = 0,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const bob = Math.sin(frame * 0.1) * 5;
  const auraPulse = 0.8 + Math.sin(frame * 0.24) * 0.2;

  const GOLD_DARK = "#a16207";
  const GOLD_MID = "#eab308";
  const GOLD_BRIGHT = "#fde047";
  const GOLD_WHITE = "#fef9c3";

  return (
    <g transform={`translate(${x}, ${y}) scale(${facing === "left" ? -scale : scale}, ${scale})`}>
      <ellipse cx={225} cy={432} rx={125} ry={18} fill="rgba(4,4,8,0.62)" />

      {/* Aura dorada radiante */}
      <ellipse cx={225} cy={225} rx={165 * auraPulse} ry={195 * auraPulse} fill="rgba(250,204,21,0.18)" />
      <path
        d="M 120 390 Q 95 240 165 100 Q 225 40 295 105 Q 355 235 320 390 Z"
        fill="rgba(253,224,71,0.16)"
      />

      {/* Púas dorsales largas curvadas hacia atrás en la espalda */}
      <g transform={`translate(0, ${bob})`}>
        {[
          { y: 112, len: 108, w: 22 },
          { y: 152, len: 132, w: 26 },
          { y: 196, len: 118, w: 24 },
          { y: 242, len: 92, w: 20 },
        ].map((sp, i) => (
          <path
            key={`ac-sp-${i}`}
            d={`M 188 ${sp.y} Q ${188 - sp.len * 0.55} ${sp.y - 34} ${188 - sp.len} ${sp.y - 54} Q ${188 - sp.len * 0.45} ${sp.y - 4} 192 ${sp.y + sp.w} Z`}
            fill={i % 2 === 0 ? GOLD_BRIGHT : GOLD_MID}
            stroke={INK}
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
        ))}
      </g>

      {/* Piernas blindadas doradas atléticas plantadas en y=430 */}
      <path
        d="M 194 288 C 174 334, 166 378, 164 428 L 214 428 C 218 386, 224 344, 232 302 Z"
        fill={GOLD_DARK}
        stroke={INK}
        strokeWidth="4.6"
        strokeLinejoin="round"
      />
      <path
        d="M 244 288 C 266 334, 286 378, 294 428 L 336 428 C 322 374, 304 332, 282 296 Z"
        fill={GOLD_MID}
        stroke={INK}
        strokeWidth="4.6"
        strokeLinejoin="round"
      />
      {/* Rodilleras y grebas luminosas */}
      <polygon points="182,354 206,334 216,368 186,378" fill={GOLD_WHITE} stroke={INK} strokeWidth="2.8" />
      <polygon points="274,354 298,334 310,368 282,378" fill={GOLD_WHITE} stroke={INK} strokeWidth="2.8" />
      <path d="M 204 428 L 226 430 L 212 414 Z M 322 428 L 348 430 L 332 414 Z" fill={GOLD_WHITE} stroke={INK} strokeWidth="2.5" />

      {/* Torso dorado heroico esculpido con hombreras aladas */}
      <g transform={`translate(0, ${bob})`}>
        {/* Brazo trasero izquierdo */}
        <path d="M 190 174 Q 150 212 146 258" stroke={INK} strokeWidth="24" strokeLinecap="round" fill="none" />
        <path d="M 190 174 Q 150 212 146 258" stroke={GOLD_DARK} strokeWidth="15" strokeLinecap="round" fill="none" />
        <path d="M 140 256 L 122 276 M 146 260 L 140 286 M 154 256 L 160 282" stroke={GOLD_BRIGHT} strokeWidth="4.5" strokeLinecap="round" />

        {/* Silueta orgánica en V */}
        <path
          d="M 172 152 C 194 134, 282 134, 306 154 C 296 208, 284 252, 274 298 Q 236 312 196 298 C 186 252, 178 208, 172 152 Z"
          fill={GOLD_MID}
          stroke={INK}
          strokeWidth="4.8"
          strokeLinejoin="round"
        />
        {/* Hombreras doradas afiladas */}
        <path d="M 168 158 L 136 128 L 194 142 Z" fill={GOLD_BRIGHT} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M 304 158 L 344 128 L 284 142 Z" fill={GOLD_BRIGHT} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        {/* Coraza pectoral radiante */}
        <path
          d="M 184 156 C 218 148, 258 148, 294 158 L 274 226 L 238 248 L 200 226 Z"
          fill={GOLD_BRIGHT}
          stroke={INK}
          strokeWidth="3.5"
        />
        {/* Núcleo luminoso en el pecho */}
        <polygon points="238,172 260,198 238,224 216,198" fill={GOLD_WHITE} stroke={GOLD_DARK} strokeWidth="3" />
        <path d="M 206 254 Q 238 266 270 254 M 212 276 Q 238 288 264 276" stroke={GOLD_DARK} strokeWidth="4" fill="none" />

        {/* Cabeza estilizada con cresta dorada y visera luminosa */}
        <path
          d="M 196 120 C 196 72, 274 70, 280 118 L 266 150 L 210 150 Z"
          fill={GOLD_BRIGHT}
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Cresta angular heroica */}
        <path d="M 218 82 L 170 40 L 238 74 L 260 38 L 268 82 Z" fill={GOLD_WHITE} stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
        {/* Visera luminosa blanca-dorada */}
        <path d="M 212 106 L 278 102 L 268 124 L 218 122 Z" fill="#ffffff" stroke={GOLD_DARK} strokeWidth="3" />
        <line x1="222" y1="113" x2="270" y2="112" stroke="#fef08a" strokeWidth="4.5" />

        {/* Brazo derecho con garras doradas perforadoras */}
        <path
          d={firingBeam ? "M 284 174 L 352 178 L 386 174" : "M 284 174 Q 326 206 348 248"}
          stroke={INK}
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d={firingBeam ? "M 284 174 L 352 178 L 386 174" : "M 284 174 Q 326 206 348 248"}
          stroke={GOLD_BRIGHT}
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Garras perforadoras */}
        <path
          d={
            firingBeam
              ? "M 384 162 L 428 156 M 388 174 L 438 174 M 384 186 L 428 192"
              : "M 342 246 L 372 264 M 346 254 L 368 286 M 338 256 L 350 288"
          }
          stroke={GOLD_WHITE}
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Rayo dorado perforador opcional */}
        {firingBeam && (
          <g opacity={auraPulse}>
            <circle cx={408} cy={174} r={32} fill="#fef08a" opacity="0.85" />
            <path d="M 408 134 L 740 90 L 740 258 L 408 214 Z" fill="#facc15" opacity="0.45" />
            <path d="M 408 152 L 740 132 L 740 216 L 408 196 Z" fill="#fef08a" opacity="0.85" />
            <path d="M 408 166 L 740 162 L 740 186 L 408 182 Z" fill="#ffffff" />
          </g>
        )}
      </g>
    </g>
  );
};
