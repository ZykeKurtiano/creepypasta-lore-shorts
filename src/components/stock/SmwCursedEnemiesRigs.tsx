import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * SmwCursedEnemiesRigs v11 — Criaturas Malditas de Super Mario World: I HATE YOU
 * Estética 100% vectorial 2.5D cel-shaded SNES Horror con animación determinista.
 */

const OUTLINE = "#0b0d14";

/* ============================================================================
 * 1. BlindBooRig — Boo blanco-azulado flotante SIN OJOS y boca cerrada zigzag
 *    ViewBox sugerido: 0 0 220 220
 * ============================================================================ */
export interface BlindBooRigProps {
  scale?: number;
  x?: number;
  y?: number;
  facing?: "left" | "right";
  reactBounce?: boolean;
  seedOffset?: number;
  frameOverride?: number;
}

export const BlindBooRig: React.FC<BlindBooRigProps> = ({
  scale = 1,
  x = 0,
  y = 0,
  facing = "left",
  reactBounce = false,
  seedOffset = 0,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const floatY = Math.sin((frame + seedOffset * 17) * 0.1) * 7;
  const bumpY = reactBounce ? -Math.abs(Math.sin((frame + seedOffset * 7) * 0.38)) * 10 : 0;
  const armWave = Math.sin((frame + seedOffset * 11) * 0.14) * 8;

  const flip =
    facing === "right"
      ? `translate(${x}, ${y}) scale(${-scale}, ${scale}) translate(-220, 0)`
      : `translate(${x}, ${y}) scale(${scale})`;

  return (
    <g transform={flip}>
      <g transform={`translate(0, ${floatY + bumpY})`}>
        {/* Halo espectral frío */}
        <circle cx="110" cy="112" r="88" fill="rgba(186,230,253,0.12)" />

        {/* Brazo trasero */}
        <path
          d={`M 48 112 Q 22 ${104 + armWave} 28 128 Q 36 142 58 134 Z`}
          fill="#cbd5e1"
          stroke={OUTLINE}
          strokeWidth="4.2"
        />

        {/* Cuerpo esférico fantasmagórico + cola trasera */}
        <path
          d="M 110 34 C 156 34, 186 68, 186 108 C 186 124, 198 132, 204 140 C 190 152, 174 156, 162 162 C 148 178, 130 186, 108 186 C 64 186, 36 154, 36 110 C 36 66, 66 34, 110 34 Z"
          fill="#eef4fb"
          stroke={OUTLINE}
          strokeWidth="5"
        />
        {/* Sombreado 2.5D inferior-derecho azul pálido */}
        <path
          d="M 168 68 C 178 96, 164 144, 128 164 C 98 178, 66 172, 52 154 C 66 178, 92 184, 114 184 C 148 184, 178 160, 198 140 C 188 130, 184 114, 184 96 C 184 82, 178 72, 168 68 Z"
          fill="#94a3b8"
          opacity="0.55"
        />
        {/* Brillo superior fantasma */}
        <path
          d="M 68 58 Q 100 40 138 50"
          stroke="#ffffff"
          strokeWidth="7"
          strokeLinecap="round"
          opacity="0.85"
          fill="none"
        />

        {/* Zona LISA SIN OJOS — ligera sombra vacía perturbadora donde deberían ir */}
        <ellipse cx="78" cy="96" rx="14" ry="10" fill="#cbd5e1" opacity="0.45" />
        <ellipse cx="116" cy="96" rx="14" ry="10" fill="#cbd5e1" opacity="0.45" />
        <path
          d="M 66 96 Q 78 92 90 96 M 104 96 Q 116 92 128 96"
          stroke="#94a3b8"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.55"
          fill="none"
        />

        {/* Boca cerrada en zigzag inquietante */}
        <path
          d="M 60 128 L 72 120 L 82 132 L 94 120 L 106 132 L 118 120 L 130 130 L 140 122"
          stroke={OUTLINE}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Sombra sutil bajo los labios apretados */}
        <path
          d="M 66 136 Q 98 144 134 134"
          stroke="#94a3b8"
          strokeWidth="3"
          opacity="0.5"
          fill="none"
        />

        {/* Brazo delantero rechoncho (despejando la boca zigzag) */}
        <path
          d={`M 148 124 Q 182 ${120 - armWave} 176 142 Q 168 156 142 146 Z`}
          fill="#e2e8f0"
          stroke={OUTLINE}
          strokeWidth="4.2"
        />
      </g>
    </g>
  );
};

/* ============================================================================
 * 2. FuriousGiantBooRig — Boo gigante azul-pálido furioso con boca en espiral carmesí
 *    ViewBox sugerido: 0 0 320 320
 * ============================================================================ */
export interface FuriousGiantBooRigProps {
  scale?: number;
  x?: number;
  y?: number;
  facing?: "left" | "right";
  frameOverride?: number;
}

export const FuriousGiantBooRig: React.FC<FuriousGiantBooRigProps> = ({
  scale = 1,
  x = 0,
  y = 0,
  facing = "left",
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const lungeY = Math.sin(frame * 0.14) * 9;
  const spiralRot = (frame * 5) % 360;
  const mouthPulse = 1 + Math.sin(frame * 0.35) * 0.05;

  const flip =
    facing === "right"
      ? `translate(${x}, ${y}) scale(${-scale}, ${scale}) translate(-320, 0)`
      : `translate(${x}, ${y}) scale(${scale})`;

  return (
    <g transform={flip}>
      <g transform={`translate(0, ${lungeY})`}>
        {/* Aura oscura azul-carmesí */}
        <circle cx="160" cy="160" r="144" fill="rgba(59,130,246,0.14)" />
        <circle cx="160" cy="160" r="126" fill="rgba(185,28,28,0.12)" />

        {/* Brazo trasero */}
        <path
          d="M 52 154 C 14 134, 10 176, 42 192 L 70 184 Z"
          fill="#93c5fd"
          stroke={OUTLINE}
          strokeWidth="5.5"
        />

        {/* Cuerpo masivo pale-blue */}
        <path
          d="M 162 28 C 232 28, 282 82, 282 150 C 282 178, 304 192, 312 206 C 292 224, 266 232, 248 242 C 226 270, 194 286, 154 286 C 84 286, 34 234, 34 158 C 34 82, 92 28, 162 28 Z"
          fill="#dbeafe"
          stroke={OUTLINE}
          strokeWidth="6.5"
        />
        {/* Sombreado volumétrico 2.5D */}
        <path
          d="M 244 66 C 266 114, 246 196, 196 238 C 150 272, 94 268, 62 232 C 84 274, 126 284, 162 284 C 212 284, 258 248, 304 206 C 286 190, 278 164, 278 134 C 278 104, 264 80, 244 66 Z"
          fill="#60a5fa"
          opacity="0.52"
        />
        {/* Brillo frío en la coronilla */}
        <path
          d="M 94 64 Q 148 36 212 52"
          stroke="#ffffff"
          strokeWidth="9"
          strokeLinecap="round"
          opacity="0.85"
          fill="none"
        />

        {/* Ojos feroces inyectados bajo cejas furiosas marcadas */}
        <g>
          <path
            d="M 72 104 L 122 126 L 116 146 Q 90 148 72 132 Z"
            fill="#fef2f2"
            stroke={OUTLINE}
            strokeWidth="4.5"
          />
          <path
            d="M 196 104 L 146 126 L 152 146 Q 178 148 196 132 Z"
            fill="#fef2f2"
            stroke={OUTLINE}
            strokeWidth="4.5"
          />
          <circle cx="102" cy="130" r="8" fill="#dc2626" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="101" cy="130" r="3.8" fill="#090c12" />
          <circle cx="166" cy="130" r="8" fill="#dc2626" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="165" cy="130" r="3.8" fill="#090c12" />
          {/* Cejas negras gruesas furiosas en V */}
          <path
            d="M 62 90 L 128 122"
            stroke={OUTLINE}
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 206 90 L 140 122"
            stroke={OUTLINE}
            strokeWidth="12"
            strokeLinecap="round"
          />
        </g>

        {/* Boca enorme abierta con GARGANTA CARMESÍ EN ESPIRAL y colmillos */}
        <g transform={`translate(134, 206) scale(${mouthPulse}) translate(-134, -206)`}>
          <path
            d="M 64 166 C 88 152, 180 152, 204 166 C 216 206, 194 256, 134 258 C 74 256, 52 206, 64 166 Z"
            fill="#450a0a"
            stroke={OUTLINE}
            strokeWidth="6"
          />
          {/* Espiral carmesí hipnótica girando en la garganta */}
          <g transform={`rotate(${spiralRot} 134 208)`}>
            <path
              d="M 134 208 m 0 -4 a 4 4 0 1 1 -4 4 a 10 10 0 1 1 10 10 a 18 18 0 1 1 -18 -18 a 28 28 0 1 1 28 28 a 38 38 0 1 1 -38 -38"
              fill="none"
              stroke="#dc2626"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <path
              d="M 134 208 m 0 -8 a 8 8 0 1 1 -8 8 a 16 16 0 1 1 16 16 a 26 26 0 1 1 -26 -26"
              fill="none"
              stroke="#ef4444"
              strokeWidth="3.2"
              opacity="0.85"
            />
          </g>
          {/* Colmillos superiores afilados */}
          <path
            d="M 74 166 L 86 196 L 100 164 L 116 184 L 134 162 L 152 184 L 168 164 L 182 196 L 194 166 Z"
            fill="#f8fafc"
            stroke={OUTLINE}
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          {/* Colmillos inferiores */}
          <path
            d="M 84 242 L 96 220 L 110 248 L 134 232 L 158 248 L 172 220 L 184 242 Z"
            fill="#f1f5f9"
            stroke={OUTLINE}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Brazo delantero furioso */}
        <path
          d="M 218 168 C 258 156, 266 198, 232 212 L 204 198 Z"
          fill="#bfdbfe"
          stroke={OUTLINE}
          strokeWidth="5.5"
        />
      </g>
    </g>
  );
};

/* ============================================================================
 * 3. BleedingBanzaiBillRig — Banzai Bill metálica gigante sangrando por el ojo
 *    ViewBox sugerido: 0 0 440 280
 * ============================================================================ */
export interface BleedingBanzaiBillRigProps {
  scale?: number;
  x?: number;
  y?: number;
  frameOverride?: number;
}

export const BleedingBanzaiBillRig: React.FC<BleedingBanzaiBillRigProps> = ({
  scale = 1,
  x = 0,
  y = 0,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const hover = Math.sin(frame * 0.25) * 4;
  const veinWiggle = Math.sin(frame * 0.45) * 7;
  const drip1 = (frame * 5) % 90;
  const drip2 = ((frame + 18) * 5) % 90;

  return (
    <g transform={`translate(${x}, ${y + hover}) scale(${scale})`}>
      {/* Rastro de sangre y humo carmesí detrás del propulsor */}
      <path
        d={`M 366 106 Q 402 ${94 + veinWiggle} 436 108 Q 412 136 438 152 Q 400 166 434 186 Q 396 196 364 178 Z`}
        fill="#7f1d1d"
        opacity="0.72"
      />
      <circle cx={386 + drip1 * 0.55} cy={128 + Math.sin(frame * 0.2) * 8} r="9" fill="#dc2626" opacity="0.85" />
      <circle cx={392 + drip2 * 0.55} cy={166 - Math.cos(frame * 0.2) * 8} r="7" fill="#ef4444" opacity="0.8" />

      {/* Propulsor trasero metálico */}
      <path
        d="M 332 62 L 386 48 C 402 48, 412 88, 412 140 C 412 192, 402 232, 386 232 L 332 218 Z"
        fill="#1e293b"
        stroke={OUTLINE}
        strokeWidth="6"
      />
      <ellipse cx="386" cy="140" rx="18" ry="86" fill="#0f172a" stroke={OUTLINE} strokeWidth="5" />
      <path d="M 340 76 L 378 68 M 342 204 L 378 212" stroke="#475569" strokeWidth="5" />

      {/* Cuerpo principal de la bala negra metálica */}
      <path
        d="M 164 34 L 338 34 C 354 34, 366 80, 366 140 C 366 200, 354 246, 338 246 L 164 246 C 72 246, 18 202, 18 140 C 18 78, 72 34, 164 34 Z"
        fill="#111827"
        stroke={OUTLINE}
        strokeWidth="6.5"
      />
      {/* Brillo metálico blanco-plateado superior (clásico SMW 2.5D) */}
      <path
        d="M 110 62 C 148 48, 240 48, 326 52 C 322 68, 240 66, 156 72 C 118 76, 94 84, 80 92 C 86 76, 96 68, 110 62 Z"
        fill="#f8fafc"
        opacity="0.9"
      />
      <path
        d="M 156 82 L 318 82"
        stroke="#94a3b8"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.45"
      />
      {/* Sombra inferior profunda */}
      <path
        d="M 62 206 C 110 232, 232 238, 344 234 C 330 246, 224 246, 158 246 C 102 246, 72 228, 62 206 Z"
        fill="#030712"
      />

      {/* BOCA DENTADA CARMESÍ FEROZ */}
      <g>
        <path
          d="M 52 172 C 98 158, 198 156, 268 176 C 244 222, 162 236, 86 218 C 66 212, 54 192, 52 172 Z"
          fill="#7f1d1d"
          stroke={OUTLINE}
          strokeWidth="5.5"
        />
        <path
          d="M 74 184 Q 162 174 244 188 Q 214 218 148 218 Q 96 216 74 184 Z"
          fill="#dc2626"
        />
        {/* Dientes superiores e inferiores afilados */}
        <path
          d="M 64 172 L 80 192 L 98 168 L 118 190 L 140 166 L 162 188 L 184 168 L 208 190 L 230 172 L 252 188"
          fill="#f8fafc"
          stroke={OUTLINE}
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <path
          d="M 86 214 L 104 198 L 122 218 L 144 200 L 166 220 L 188 202 L 210 214"
          fill="#f1f5f9"
          stroke={OUTLINE}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Sangre goteando de la mandíbula */}
        <path
          d="M 114 218 L 112 248 Q 116 256 121 246 L 122 220 Z"
          fill="#dc2626"
        />
        <path
          d="M 188 214 L 186 238 Q 190 245 194 237 L 195 214 Z"
          fill="#b91c1c"
        />
      </g>

      {/* OJO GIGANTE INYECTADO CON ZARCILLO/VENA ROSA-ROJA SALIENDO DE LA PUPILA */}
      <g>
        <path
          d="M 92 104 C 110 82, 166 80, 198 106 C 188 144, 140 156, 102 142 C 90 136, 86 118, 92 104 Z"
          fill="#fff1f2"
          stroke={OUTLINE}
          strokeWidth="5.2"
        />
        {/* Venas sangrantes en la esclerótica */}
        <path
          d="M 102 104 L 126 112 M 186 108 L 162 114 M 114 136 L 134 126 M 176 134 L 158 124"
          stroke="#ef4444"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Ceja furiosa inclinada */}
        <path
          d="M 84 94 L 204 106"
          stroke={OUTLINE}
          strokeWidth="11"
          strokeLinecap="round"
        />
        {/* Pupila ensangrentada */}
        <ellipse cx="144" cy="118" rx="16" ry="18" fill="#180509" stroke="#991b1b" strokeWidth="4" />
        <circle cx="140" cy="114" r="5" fill="#fda4af" />
        {/* Zarcillo / vena rosa-roja perturbadora saliendo de la pupila hacia atrás */}
        <path
          d={`M 146 120 C 178 ${112 + veinWiggle}, 212 ${134 - veinWiggle}, 256 ${116 + veinWiggle * 0.8} C 288 ${104 - veinWiggle}, 318 ${126 + veinWiggle * 0.5}, 354 ${114 - veinWiggle * 0.6}`}
          fill="none"
          stroke="#f43f5e"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d={`M 146 120 C 178 ${112 + veinWiggle}, 212 ${134 - veinWiggle}, 256 ${116 + veinWiggle * 0.8} C 288 ${104 - veinWiggle}, 318 ${126 + veinWiggle * 0.5}, 354 ${114 - veinWiggle * 0.6}`}
          fill="none"
          stroke="#fecdd3"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Rastro de sangre cayendo desde el ojo */}
        <path
          d="M 118 140 C 134 150, 168 152, 206 148 L 194 162 Q 148 164 114 152 Z"
          fill="#dc2626"
          opacity="0.92"
        />
        <circle cx={216 + (drip1 % 45)} cy={146 + Math.sin(frame * 0.3) * 5} r="5.5" fill="#ef4444" />
      </g>
    </g>
  );
};

/* ============================================================================
 * 4. BloodyThwompRig — Bloque de piedra gris con púas y sangre escurriendo
 *    ViewBox sugerido: 0 0 260 290
 * ============================================================================ */
export interface BloodyThwompRigProps {
  scale?: number;
  x?: number;
  y?: number;
  slamming?: boolean;
  frameOverride?: number;
}

export const BloodyThwompRig: React.FC<BloodyThwompRigProps> = ({
  scale = 1,
  x = 0,
  y = 0,
  slamming = false,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const drip = (frame * 2.4) % 34;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Púas de piedra perimetrales */}
      <path
        d="M 54 34 L 78 6 L 102 34 L 130 4 L 158 34 L 182 6 L 206 34
           L 226 52 L 254 84 L 226 114 L 254 146 L 226 178 L 254 210 L 226 238
           L 206 254 L 182 282 L 158 254 L 130 284 L 102 254 L 78 282 L 54 254
           L 34 238 L 6 210 L 34 178 L 6 146 L 34 114 L 6 84 L 34 52 Z"
        fill="#475569"
        stroke={OUTLINE}
        strokeWidth="5.5"
        strokeLinejoin="round"
      />
      {/* Bloque principal biselado 2.5D */}
      <rect
        x="38"
        y="38"
        width="184"
        height="212"
        rx="10"
        fill="#64748b"
        stroke={OUTLINE}
        strokeWidth="5"
      />
      {/* Biseles de luz y sombra de piedra */}
      <path d="M 42 42 L 218 42 L 202 58 L 58 58 Z" fill="#94a3b8" />
      <path d="M 42 42 L 58 58 L 58 232 L 42 246 Z" fill="#94a3b8" opacity="0.6" />
      <path d="M 218 42 L 202 58 L 202 232 L 218 246 Z" fill="#334155" />
      <path d="M 42 246 L 58 232 L 202 232 L 218 246 Z" fill="#1e293b" />
      {/* Grietas en la roca */}
      <path
        d="M 56 76 L 76 92 L 68 106 M 198 68 L 184 86 L 194 98 M 196 196 L 178 212"
        stroke="#1e293b"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Ojos rabiosos hundidos en la piedra */}
      <path d="M 64 96 L 118 118 L 112 138 L 66 132 Z" fill="#0f172a" stroke={OUTLINE} strokeWidth="4" />
      <path d="M 196 96 L 142 118 L 148 138 L 194 132 Z" fill="#0f172a" stroke={OUTLINE} strokeWidth="4" />
      <circle cx="94" cy="120" r={slamming ? 10 : 8} fill="#ef4444" />
      <circle cx="94" cy="120" r="4" fill="#fef08a" />
      <circle cx="166" cy="120" r={slamming ? 10 : 8} fill="#ef4444" />
      <circle cx="166" cy="120" r="4" fill="#fef08a" />
      {/* Ceño de piedra en V */}
      <path d="M 58 88 L 130 122 L 202 88" stroke="#1e293b" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Boca apretada con dientes ensangrentados */}
      <rect x="66" y="164" width="128" height="46" rx="6" fill="#2a070b" stroke={OUTLINE} strokeWidth="4.5" />
      {/* Hileras de dientes de piedra */}
      <path
        d="M 70 166 L 190 166 L 190 186 L 70 186 Z"
        fill="#e2e8f0"
        stroke={OUTLINE}
        strokeWidth="2.8"
      />
      <path
        d="M 70 188 L 190 188 L 190 208 L 70 208 Z"
        fill="#cbd5e1"
        stroke={OUTLINE}
        strokeWidth="2.8"
      />
      <path
        d="M 90 166 L 90 208 M 110 166 L 110 208 M 130 166 L 130 208 M 150 166 L 150 208 M 170 166 L 170 208"
        stroke={OUTLINE}
        strokeWidth="3.5"
      />

      {/* MANCHAS GRUESAS DE SANGRE ESCURRIENDO POR DIENTES Y BASE */}
      <g>
        {/* Sangre desde los ojos */}
        <path d="M 88 134 L 84 162 L 94 162 L 96 134 Z" fill="#991b1b" />
        <path d="M 164 134 L 160 158 L 170 158 L 172 134 Z" fill="#991b1b" />
        {/* Sangre cubriendo dientes y mandíbula */}
        <path
          d="M 72 184 Q 94 176 116 190 Q 142 174 168 192 Q 182 184 192 194 L 192 246 L 68 246 L 68 196 Z"
          fill="#991b1b"
          opacity="0.86"
        />
        <path
          d="M 52 232 Q 92 220 130 236 Q 168 220 208 232 L 204 256 L 182 280 L 158 254 L 130 282 L 102 254 L 78 280 L 56 254 Z"
          fill="#b91c1c"
          opacity="0.92"
        />
        {/* Gotas de sangre cayendo desde las púas inferiores */}
        <path
          d={`M 78 ${278 + drip} Q 73 ${288 + drip} 78 ${292 + drip} Q 83 ${288 + drip} 78 ${278 + drip} Z`}
          fill="#dc2626"
        />
        <path
          d={`M 130 ${282 + ((drip + 16) % 34)} Q 124 ${292 + ((drip + 16) % 34)} 130 ${296 + ((drip + 16) % 34)} Q 136 ${292 + ((drip + 16) % 34)} 130 ${282 + ((drip + 16) % 34)} Z`}
          fill="#ef4444"
        />
        <path
          d={`M 182 ${278 + ((drip + 8) % 34)} Q 177 ${288 + ((drip + 8) % 34)} 182 ${292 + ((drip + 8) % 34)} Q 187 ${288 + ((drip + 8) % 34)} 182 ${278 + ((drip + 8) % 34)} Z`}
          fill="#dc2626"
        />
      </g>
    </g>
  );
};

/* ============================================================================
 * 5. DrownedMarioRig — Cadáver azulado de Mario con cuencas vacías nadando
 *    ViewBox sugerido: 0 0 240 240
 * ============================================================================ */
export interface DrownedMarioRigProps {
  scale?: number;
  x?: number;
  y?: number;
  facing?: "left" | "right";
  seedOffset?: number;
  frameOverride?: number;
}

export const DrownedMarioRig: React.FC<DrownedMarioRigProps> = ({
  scale = 1,
  x = 0,
  y = 0,
  facing = "left",
  seedOffset = 0,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const swimY = Math.sin((frame + seedOffset * 13) * 0.1) * 10;
  const kick = Math.sin((frame + seedOffset * 9) * 0.22) * 18;
  const bubbleY = ((frame + seedOffset * 23) * 2.2) % 64;

  const flip =
    facing === "right"
      ? `translate(${x}, ${y}) scale(${-scale}, ${scale}) translate(-240, 0)`
      : `translate(${x}, ${y}) scale(${scale})`;

  // Paleta cadavérica ahogada azul-grisácea
  const corpseSkin = "#8ba8bd";
  const corpseShadow = "#58728a";
  const deadCap = "#334155";
  const deadShirt = "#475569";
  const deadOverall = "#1e3a5f";

  return (
    <g transform={flip}>
      <g transform={`translate(0, ${swimY}) rotate(-10 120 120)`}>
        {/* Piernas flotando/pateando rígidas hacia atrás */}
        <g transform={`rotate(${kick} 154 134)`}>
          <path d="M 150 126 L 204 140 L 198 164 L 146 150 Z" fill={deadOverall} stroke={OUTLINE} strokeWidth="4" />
          <ellipse cx="210" cy="154" rx="16" ry="11" fill="#1e293b" stroke={OUTLINE} strokeWidth="3.5" />
        </g>
        <g transform={`rotate(${-kick * 0.8} 154 146)`}>
          <path d="M 148 142 L 202 162 L 194 184 L 142 164 Z" fill="#172554" stroke={OUTLINE} strokeWidth="4" />
          <ellipse cx="206" cy="176" rx="16" ry="11" fill="#0f172a" stroke={OUTLINE} strokeWidth="3.5" />
        </g>

        {/* Torso cadavérico */}
        <path
          d="M 96 108 L 160 116 L 154 166 L 92 158 Z"
          fill={deadShirt}
          stroke={OUTLINE}
          strokeWidth="4.2"
        />
        <path d="M 110 112 L 158 118 L 154 166 L 106 160 Z" fill={deadOverall} stroke={OUTLINE} strokeWidth="3.8" />
        <circle cx="122" cy="134" r="5.5" fill="#94a3b8" stroke={OUTLINE} strokeWidth="2.4" />

        {/* Brazos estirados hacia adelante persiguiendo */}
        <path d="M 110 132 L 54 156" stroke={OUTLINE} strokeWidth="22" strokeLinecap="round" />
        <path d="M 110 132 L 54 156" stroke={deadShirt} strokeWidth="14" strokeLinecap="round" />
        <circle cx="48" cy="158" r="12" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="3.2" />

        {/* Cabeza azulada cadavérica con CUENCAS NEGRAS VACÍAS */}
        <g transform="translate(-8, -6)">
          <path
            d="M 52 78 C 52 48, 124 48, 124 78 C 126 110, 110 132, 86 134 C 62 132, 50 110, 52 78 Z"
            fill={corpseSkin}
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <path
            d="M 92 64 C 114 70, 122 96, 112 122 C 122 104, 124 78, 118 66 Z"
            fill={corpseShadow}
          />
          {/* Cuencas oculares negras vacías */}
          <ellipse cx="70" cy="88" rx="9" ry="12" fill="#030712" stroke="#1e293b" strokeWidth="2.5" />
          <ellipse cx="96" cy="88" rx="9" ry="12" fill="#030712" stroke="#1e293b" strokeWidth="2.5" />
          {/* Fluido oscuro saliendo de las cuencas */}
          <path d="M 68 98 L 66 116 M 94 98 L 96 114" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
          {/* Boca abierta ahogada + bigote oscuro */}
          <ellipse cx="82" cy="120" rx="10" ry="7.5" fill="#090c12" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M 58 108 Q 82 102 106 108 Q 96 116 82 114 Q 68 116 58 108 Z" fill="#1e293b" />
          <ellipse cx="78" cy="100" rx="12" ry="9" fill={corpseSkin} stroke={OUTLINE} strokeWidth="3" />
          {/* Gorra descolorida empapada */}
          <path d="M 46 76 C 46 34, 128 34, 128 76 Z" fill={deadCap} stroke={OUTLINE} strokeWidth="4" />
          <path d="M 38 76 C 58 66, 108 66, 128 76 C 110 86, 56 86, 38 76 Z" fill="#1e293b" stroke={OUTLINE} strokeWidth="3.5" />
          <circle cx="80" cy="56" r="12" fill="#94a3b8" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M 73 61 L 75 51 L 80 57 L 85 51 L 87 61" stroke="#334155" strokeWidth="3" fill="none" />
        </g>

        {/* Burbujas submarinas escapando */}
        <circle cx="52" cy={96 - bubbleY} r="5" fill="rgba(186,230,253,0.55)" stroke="#e0f2fe" strokeWidth="1.5" />
        <circle cx="68" cy={72 - ((bubbleY + 26) % 64)} r="3.5" fill="rgba(186,230,253,0.45)" stroke="#e0f2fe" strokeWidth="1.2" />
      </g>
    </g>
  );
};

/* ============================================================================
 * 6. CreepyMushroomRig — Hongo rojo clásico pero con perturbadora sonrisa humana
 *    ViewBox sugerido: 0 0 220 220
 * ============================================================================ */
export interface CreepyMushroomRigProps {
  scale?: number;
  x?: number;
  y?: number;
  frameOverride?: number;
}

export const CreepyMushroomRig: React.FC<CreepyMushroomRigProps> = ({
  scale = 1,
  x = 0,
  y = 0,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const subtlePulse = 1 + Math.sin(frame * 0.08) * 0.015;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Sombra de contacto firme en el suelo */}
      <ellipse cx="110" cy="198" rx="66" ry="12" fill="rgba(0,0,0,0.62)" />

      <g transform={`translate(110, 194) scale(${subtlePulse}) translate(-110, -194)`}>
        {/* Tallo / rostro beige del champiñón */}
        <path
          d="M 58 112 L 162 112 C 170 144, 166 184, 148 194 C 126 202, 94 202, 72 194 C 54 184, 50 144, 58 112 Z"
          fill="#f5d5a8"
          stroke={OUTLINE}
          strokeWidth="5"
        />
        {/* Sombra bajo el sombrero */}
        <path
          d="M 58 116 Q 110 132 162 116 L 164 130 Q 110 144 56 130 Z"
          fill="#c99c68"
          opacity="0.75"
        />
        {/* Sombra lateral del tallo */}
        <path
          d="M 144 124 C 158 148, 154 180, 140 192 C 156 188, 166 164, 162 124 Z"
          fill="#d4a574"
          opacity="0.65"
        />

        {/* Sombrero rojo con puntos blancos clásicos de SMW */}
        <path
          d="M 24 114 C 20 46, 62 18, 110 18 C 158 18, 200 46, 196 114 C 172 128, 48 128, 24 114 Z"
          fill="#dc2626"
          stroke={OUTLINE}
          strokeWidth="5.5"
        />
        {/* Sombra 2.5D en el sombrero */}
        <path
          d="M 152 28 C 186 46, 194 86, 192 112 C 174 122, 134 124, 110 124 C 156 116, 174 78, 152 28 Z"
          fill="#991b1b"
          opacity="0.7"
        />
        {/* Grandes manchas blancas icónicas */}
        <ellipse cx="110" cy="54" rx="28" ry="22" fill="#f8fafc" stroke={OUTLINE} strokeWidth="3.2" />
        <ellipse cx="48" cy="84" rx="20" ry="24" fill="#f8fafc" stroke={OUTLINE} strokeWidth="3.2" />
        <ellipse cx="172" cy="84" rx="20" ry="24" fill="#f8fafc" stroke={OUTLINE} strokeWidth="3.2" />
        {/* Brillo en la cúpula */}
        <path d="M 78 32 Q 110 22 142 32" stroke="#fca5a5" strokeWidth="5" strokeLinecap="round" opacity="0.55" fill="none" />

        {/* === ROSTRO INQUIETANTE: OJOS PEQUEÑOS JUNTOS + SONRISA HUMANA PERTURBADORA === */}
        {/* Ojeras finas */}
        <path d="M 88 148 Q 96 154 104 148 M 116 148 Q 124 154 132 148" stroke="#9a6b42" strokeWidth="2.2" fill="none" />
        {/* Ojos pequeños, juntos, fijos y sin parpadeo */}
        <ellipse cx="96" cy="140" rx="6.5" ry="9" fill="#090c12" stroke={OUTLINE} strokeWidth="2" />
        <ellipse cx="124" cy="140" rx="6.5" ry="9" fill="#090c12" stroke={OUTLINE} strokeWidth="2" />
        {/* Brillos diminutos penetrantes */}
        <circle cx="94.5" cy="136.5" r="2.2" fill="#ffffff" />
        <circle cx="122.5" cy="136.5" r="2.2" fill="#ffffff" />

        {/* Surcos nasolabiales / mejillas tensas */}
        <path d="M 68 156 Q 74 168 78 176 M 152 156 Q 146 168 142 176" stroke="#b07f50" strokeWidth="2.6" strokeLinecap="round" fill="none" />

        {/* Sonrisa humana perturbadora con dientes marcados */}
        <path
          d="M 74 158 Q 110 170 146 158 C 146 184, 130 192, 110 192 C 90 192, 74 184, 74 158 Z"
          fill="#2a0a0e"
          stroke={OUTLINE}
          strokeWidth="3.5"
        />
        {/* Dientes humanos inquietantemente realistas/cuadrados */}
        <path
          d="M 78 161 Q 110 171 142 161 L 140 174 Q 110 180 80 174 Z"
          fill="#f8fafc"
          stroke={OUTLINE}
          strokeWidth="2"
        />
        <path
          d="M 82 177 Q 110 182 138 177 L 134 187 Q 110 191 86 187 Z"
          fill="#e2e8f0"
          stroke={OUTLINE}
          strokeWidth="2"
        />
        {/* Separaciones verticales entre los dientes */}
        <path
          d="M 88 164 L 89 186 M 98 166 L 98 188 M 110 167 L 110 189 M 122 166 L 122 188 M 132 164 L 131 186"
          stroke={OUTLINE}
          strokeWidth="2.2"
        />
      </g>
    </g>
  );
};
