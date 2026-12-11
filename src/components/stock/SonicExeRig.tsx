import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

/**
 * SonicExeRig — Monstruo VIP 2.5D Vectorial Hiperdetallado (95–130 <path>).
 *
 * Modos fieles al lore clásico (2011) y referencias Sega Genesis Horror:
 *  - "floating_classic": Cuerpo completo flotante con púas cobalto sombreadas,
 *    escleróticas negras con pupilas rojas incandescentes + halo carmesí,
 *    lágrimas/grietas de sangre, sonrisa dentada irregular, guantes sucios
 *    (una mano señalando hacia arriba en burla, otra en garra) y zapatillas rojas oscurecidas.
 *  - "title_corrupt": Busto emergiendo del emblema oxidado agitando el dedo índice
 *    con sangre escurriendo y sonrisa maníaca.
 *  - "chase_smoke": Forma flotante inclinada hacia adelante rodeada de humo negro
 *    y estática oscura persiguiendo a Tails, Knuckles o Robotnik.
 *  - "iamgod_closeup": Primer plano extremo inquietante de rostro azul texturizado,
 *    cuencas negras profundas, pequeños brillos rojos y sonrisa inmensa manchada
 *    con dientes puntiagudos (opcionalmente con rótulo I AM GOD.).
 *  - "plushie_bed": Peluche de Sonic sentado inmóvil sobre almohada/sábanas con
 *    costuras visibles, sonrisa cosida y manchas rojas escurriendo de sus ojos negros.
 */

export type SonicExeMode =
  | "floating_classic"
  | "title_corrupt"
  | "chase_smoke"
  | "iamgod_closeup"
  | "plushie_bed";

export interface SonicExeRigProps {
  mode?: SonicExeMode;
  x?: number;
  y?: number;
  scale?: number;
  facing?: "left" | "right";
  showIamGodText?: boolean;
  bloodIntensity?: number;
  frameOverride?: number;
}

const OUTLINE = "#06080f";
const BLUE_MAIN = "#142c6e";
const BLUE_MID = "#1d3f96";
const BLUE_DARK = "#0a173d";
const BLUE_HI = "#335cc4";
const MUZZLE_MAIN = "#d4a882";
const MUZZLE_DARK = "#a17350";
const BLOOD_BRIGHT = "#dc2626";
const BLOOD_DARK = "#6b080e";
const BLOOD_DEEP = "#3b0408";
const GLOVE_MAIN = "#dcd8d0";
const GLOVE_DIRT = "#7a736e";
const SHOE_RED = "#8f131b";
const SHOE_DARK = "#4a080d";

export const SonicExeRig: React.FC<SonicExeRigProps> = ({
  mode = "floating_classic",
  x = 0,
  y = 0,
  scale = 1,
  facing = "right",
  showIamGodText = false,
  bloodIntensity = 1,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const hoverY = Math.sin(frame * 0.085) * 9;
  const quillWave = Math.sin(frame * 0.11) * 3.5;
  const eyePulse = 0.82 + Math.sin(frame * 0.18) * 0.18;
  const fingerWag = Math.sin(frame * 0.22) * 14;
  const smokeDrift = Math.sin(frame * 0.07) * 12;
  const bloodDrip = (frame * 0.65) % 24;
  const flipX = facing === "left" ? -1 : 1;

  // =========================================================================
  // MODO 4: PRIMER PLANO EXTREMO "I AM GOD." (iamgod_closeup)
  // =========================================================================
  if (mode === "iamgod_closeup") {
    const jawOpen = interpolate(Math.sin(frame * 0.09), [-1, 1], [0, 6]);
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        <defs>
          <radialGradient id="exeGodEyeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff4d4d" stopOpacity="1" />
            <stop offset="35%" stopColor="#dc2626" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="exeGodFaceGrad" cx="50%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#1b3a82" />
            <stop offset="55%" stopColor="#0f214f" />
            <stop offset="100%" stopColor="#050a1a" />
          </radialGradient>
          <radialGradient id="exeGodVignette" cx="50%" cy="50%" r="58%">
            <stop offset="45%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.88" />
          </radialGradient>
        </defs>

        {/* Fondo sombrío con textura carmesí */}
        <path d="M -290 -290 L 290 -290 L 290 290 L -290 290 Z" fill="#04050a" />
        <path d="M -280 -220 C -220 -260, -140 -240, -190 -130 L -280 -80 Z" fill="#0b1533" opacity="0.7" />
        <path d="M 280 -220 C 220 -260, 140 -240, 190 -130 L 280 -80 Z" fill="#0b1533" opacity="0.7" />

        {/* Púas exteriores masivas encuadrando el rostro */}
        <path
          d={`M -210 -120 L -275 ${-175 + quillWave} L -190 -195 L -240 -255 L -120 -225 L 0 -245 L 120 -225 L 240 -255 L 190 -195 L 275 ${-175 - quillWave} L 210 -120
              L 265 -20 L 215 60 L 255 155 L 165 215 L 0 240 L -165 215 L -255 155 L -215 60 L -265 -20 Z`}
          fill="url(#exeGodFaceGrad)"
          stroke={OUTLINE}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {/* Sombras y vetas de pelaje azul oscuro en la frente y mejillas */}
        <path d="M -185 -140 Q -120 -195 -40 -180 L -60 -150 Q -125 -158 -170 -115 Z" fill={BLUE_HI} opacity="0.32" />
        <path d="M 185 -140 Q 120 -195 40 -180 L 60 -150 Q 125 -158 170 -115 Z" fill={BLUE_HI} opacity="0.32" />
        <path d="M -215 -35 L -165 -60 L -185 15 L -230 30 Z" fill={BLUE_DARK} opacity="0.82" />
        <path d="M 215 -35 L 165 -60 L 185 15 L 230 30 Z" fill={BLUE_DARK} opacity="0.82" />
        <path d="M -125 -205 L -95 -165 M -45 -215 L -28 -170 M 45 -215 L 28 -170 M 125 -205 L 95 -165" stroke="#070e24" strokeWidth="5" strokeLinecap="round" />
        <path d="M -200 -90 L -150 -95 M -195 75 L -145 55 M 200 -90 L 150 -95 M 195 75 L 145 55" stroke="#070e24" strokeWidth="4.5" strokeLinecap="round" />

        {/* Orejas triangulares angulosas */}
        <path d="M -195 -155 L -230 -270 L -105 -215 Z" fill={BLUE_MAIN} stroke={OUTLINE} strokeWidth="6" strokeLinejoin="round" />
        <path d="M -185 -175 L -208 -242 L -132 -208 Z" fill={MUZZLE_DARK} stroke={OUTLINE} strokeWidth="3.5" />
        <path d="M 195 -155 L 230 -270 L 105 -215 Z" fill={BLUE_MAIN} stroke={OUTLINE} strokeWidth="6" strokeLinejoin="round" />
        <path d="M 185 -175 L 208 -242 L 132 -208 Z" fill={MUZZLE_DARK} stroke={OUTLINE} strokeWidth="3.5" />

        {/* Cejas fruncidas diabólicas (puente en V profundo) */}
        <path
          d="M -175 -92 C -120 -138, -45 -118, 0 -58 C 45 -118, 120 -138, 175 -92 L 160 -68 C 110 -106, 48 -90, 0 -30 C -48 -90, -110 -106, -160 -68 Z"
          fill={BLUE_DARK}
          stroke={OUTLINE}
          strokeWidth="5"
        />

        {/* Cuencas oculares negras abisales (sin blanco) */}
        <path
          d="M -158 -72 C -140 -120, -45 -106, -12 -38 C -10 18, -50 42, -108 36 C -156 30, -172 -24, -158 -72 Z"
          fill="#020306"
          stroke={OUTLINE}
          strokeWidth="6"
        />
        <path
          d="M 158 -72 C 140 -120, 45 -106, 12 -38 C 10 18, 50 42, 108 36 C 156 30, 172 -24, 158 -72 Z"
          fill="#020306"
          stroke={OUTLINE}
          strokeWidth="6"
        />
        {/* Venas/grietas oscuras alrededor de cuencas */}
        <path d="M -155 -20 L -182 -14 M -144 18 L -175 34 M -108 38 L -116 64 M -54 34 L -48 56" stroke={BLOOD_DARK} strokeWidth="4" strokeLinecap="round" />
        <path d="M 155 -20 L 182 -14 M 144 18 L 175 34 M 108 38 L 116 64 M 54 34 L 48 56" stroke={BLOOD_DARK} strokeWidth="4" strokeLinecap="round" />

        {/* Halos rojos incandescentes + pupilas rojas diminutas fijas al espectador */}
        <circle cx="-78" cy="-28" r={44 * eyePulse} fill="url(#exeGodEyeGlow)" />
        <circle cx="78" cy="-28" r={44 * eyePulse} fill="url(#exeGodEyeGlow)" />
        <circle cx="-78" cy="-28" r="14" fill="#991b1b" />
        <circle cx="78" cy="-28" r="14" fill="#991b1b" />
        <circle cx="-78" cy="-28" r="7.5" fill="#ff2a2a" />
        <circle cx="78" cy="-28" r="7.5" fill="#ff2a2a" />
        <circle cx="-76" cy="-30" r="2.8" fill="#ffd6d6" />
        <circle cx="80" cy="-30" r="2.8" fill="#ffd6d6" />

        {/* Hocico deforme beige-sucio y arrugado */}
        <path
          d="M -182 54 C -192 14, -120 -6, 0 8 C 120 -6, 192 14, 182 54 C 175 135, 118 205, 0 212 C -118 205, -175 135, -182 54 Z"
          fill={MUZZLE_MAIN}
          stroke={OUTLINE}
          strokeWidth="6"
        />
        <path
          d="M -176 58 C -152 135, -96 190, 0 202 C 96 190, 152 135, 176 58 C 155 110, 95 158, 0 166 C -95 158, -155 110, -176 58 Z"
          fill={MUZZLE_DARK}
          opacity="0.72"
        />

        {/* Sangre escurriendo de ambas cuencas sobre las mejillas */}
        <path
          d={`M -126 30 C -132 76, -120 112, -130 ${145 + bloodDrip * 0.5} C -118 148, -110 115, -108 78 L -98 34 Z`}
          fill={BLOOD_DARK}
          opacity={0.95 * bloodIntensity}
        />
        <path
          d={`M -92 34 C -88 78, -96 118, -86 ${160 + bloodDrip * 0.7} C -74 156, -78 106, -74 68 L -68 32 Z`}
          fill={BLOOD_BRIGHT}
          opacity={0.9 * bloodIntensity}
        />
        <path
          d={`M 126 30 C 132 76, 120 112, 130 ${145 + bloodDrip * 0.5} C 118 148, 110 115, 108 78 L 98 34 Z`}
          fill={BLOOD_DARK}
          opacity={0.95 * bloodIntensity}
        />
        <path
          d={`M 92 34 C 88 78, 96 118, 86 ${160 + bloodDrip * 0.7} C 74 156, 78 106, 74 68 L 68 32 Z`}
          fill={BLOOD_BRIGHT}
          opacity={0.9 * bloodIntensity}
        />
        <path d="M -52 28 C -48 64, -56 88, -48 112 C -40 105, -42 62, -40 28 Z" fill={BLOOD_DEEP} opacity={0.85 * bloodIntensity} />
        <path d="M 52 28 C 48 64, 56 88, 48 112 C 40 105, 42 62, 40 28 Z" fill={BLOOD_DEEP} opacity={0.85 * bloodIntensity} />

        {/* Nariz negra afilada y brillante */}
        <path
          d="M -26 24 C -24 6, 24 6, 26 24 C 24 44, 10 50, 0 50 C -10 50, -24 44, -26 24 Z"
          fill="#07090e"
          stroke={OUTLINE}
          strokeWidth="4"
        />
        <path d="M -10 18 Q 2 14 14 20" stroke="#475569" strokeWidth="4" strokeLinecap="round" fill="none" />

        {/* SONRISA DEFORME GIGANTE con encías oscuras y 18 dientes puntiagudos manchados */}
        <path
          d={`M -166 56 C -100 ${110 - jawOpen}, 100 ${110 - jawOpen}, 166 56
              C 155 ${158 + jawOpen}, 92 ${198 + jawOpen}, 0 ${202 + jawOpen}
              C -92 ${198 + jawOpen}, -155 ${158 + jawOpen}, -166 56 Z`}
          fill="#1b0205"
          stroke={OUTLINE}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {/* Encías carmesí internas */}
        <path
          d={`M -154 68 C -92 ${118 - jawOpen}, 92 ${118 - jawOpen}, 154 68 L 146 86 C 85 ${132 - jawOpen}, -85 ${132 - jawOpen}, -146 86 Z`}
          fill={BLOOD_DARK}
        />
        {/* Hilera superior de dientes afilados irregulares */}
        <path d={`M -146 72 L -132 114 L -116 86 L -98 134 L -78 96 L -58 144 L -36 102 L -16 148 L 4 104 L 24 146 L 46 100 L 66 142 L 88 94 L 108 130 L 126 84 L 146 112 L 154 68 C 90 ${114 - jawOpen}, -90 ${114 - jawOpen}, -146 72 Z`} fill="#e8dfc8" stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
        {/* Hilera inferior de dientes afilados irregulares */}
        <path d={`M -134 146 L -116 118 L -98 164 L -76 124 L -56 176 L -34 130 L -12 182 L 10 132 L 32 180 L 54 126 L 76 172 L 96 120 L 116 160 L 136 128 L 144 142 C 95 ${192 + jawOpen}, -95 ${192 + jawOpen}, -134 146 Z`} fill="#ddd2b5" stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
        {/* Manchas de sangre entre dientes */}
        <path d="M -96 116 L -84 148 L -74 114 Z M -14 124 L 0 162 L 12 122 Z M 68 112 L 82 146 L 94 116 Z" fill={BLOOD_BRIGHT} opacity="0.78" />
        <path d="M -166 56 Q -180 46 -174 36 M 166 56 Q 180 46 174 36" stroke={OUTLINE} strokeWidth="5" strokeLinecap="round" fill="none" />

        {/* Viñeta oscura en los bordes */}
        <path d="M -290 -290 L 290 -290 L 290 290 L -290 290 Z" fill="url(#exeGodVignette)" />

        {showIamGodText && (
          <g>
            <text
              x="0"
              y="-220"
              textAnchor="middle"
              fontFamily="Impact, 'Arial Black', sans-serif"
              fontSize="74"
              fontWeight="900"
              letterSpacing="6"
              fill="#ff2a2a"
              stroke="#1f0204"
              strokeWidth="10"
              paintOrder="stroke"
              strokeLinejoin="round"
            >
              I AM GOD.
            </text>
          </g>
        )}
      </g>
    );
  }

  // =========================================================================
  // MODO 5: PELUCHE EN LA CAMA (plushie_bed)
  // =========================================================================
  if (mode === "plushie_bed") {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        <defs>
          <radialGradient id="plushEyeRed" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff3b3b" stopOpacity="1" />
            <stop offset="100%" stopColor="#991b1b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sombra pesada sobre el colchón/almohada */}
        <ellipse cx="0" cy="186" rx="124" ry="26" fill="#05070e" opacity="0.65" />

        {/* Púas de felpa detrás de la cabeza (ligeramente caídas) */}
        <path d="M -68 -95 C -126 -108, -145 -56, -110 -22 C -144 4, -124 44, -76 26 Z" fill={BLUE_DARK} stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M 68 -95 C 126 -108, 145 -56, 110 -22 C 144 4, 124 44, 76 26 Z" fill={BLUE_DARK} stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M -32 -106 L 14 -154 L 58 -108 Z" fill={BLUE_MAIN} stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />

        {/* Piernas de peluche sentadas hacia adelante */}
        <path d="M -36 118 C -58 142, -88 152, -98 164 L -56 176 C -38 164, -22 146, -14 128 Z" fill={BLUE_MAIN} stroke={OUTLINE} strokeWidth="4.5" />
        <path d="M 36 118 C 58 142, 88 152, 98 164 L 56 176 C 38 164, 22 146, 14 128 Z" fill={BLUE_MAIN} stroke={OUTLINE} strokeWidth="4.5" />
        {/* Zapatillas de peluche rojas con franja blanca y costura */}
        <path d="M -126 150 C -132 126, -86 122, -62 148 L -58 182 C -84 190, -126 184, -126 150 Z" fill={SHOE_RED} stroke={OUTLINE} strokeWidth="4.5" />
        <path d="M -112 142 L -68 162" stroke="#e2e8f0" strokeWidth="9" strokeLinecap="round" />
        <path d="M 126 150 C 132 126, 86 122, 62 148 L 58 182 C 84 190, 126 184, 126 150 Z" fill={SHOE_RED} stroke={OUTLINE} strokeWidth="4.5" />
        <path d="M 112 142 L 68 162" stroke="#e2e8f0" strokeWidth="9" strokeLinecap="round" />

        {/* Torso rechoncho de felpa */}
        <path d="M -62 28 C -72 86, -58 142, 0 144 C 58 142, 72 86, 62 28 Z" fill={BLUE_MAIN} stroke={OUTLINE} strokeWidth="5" />
        <ellipse cx="0" cy="88" rx="38" ry="44" fill={MUZZLE_MAIN} stroke={OUTLINE} strokeWidth="3.5" />
        {/* Costura central de peluche */}
        <path d="M 0 46 L 0 130" stroke="#7c563a" strokeWidth="2.5" strokeDasharray="6 6" />

        {/* Brazos flojos de peluche colgando a los costados */}
        <path d="M -58 46 C -94 64, -108 106, -92 134 C -74 136, -64 106, -48 76 Z" fill={MUZZLE_MAIN} stroke={OUTLINE} strokeWidth="4.5" />
        <path d="M 58 46 C 94 64, 108 106, 92 134 C 74 136, 64 106, 48 76 Z" fill={MUZZLE_MAIN} stroke={OUTLINE} strokeWidth="4.5" />
        {/* Manoplas blancas de felpa sucias */}
        <path d="M -112 126 C -118 148, -94 162, -74 150 C -66 134, -84 114, -112 126 Z" fill={GLOVE_MAIN} stroke={OUTLINE} strokeWidth="4" />
        <path d="M 112 126 C 118 148, 94 162, 74 150 C 66 134, 84 114, 112 126 Z" fill={GLOVE_MAIN} stroke={OUTLINE} strokeWidth="4" />

        {/* Cabeza grande de peluche */}
        <path d="M -92 -66 L -108 -134 L -48 -108 Z" fill={BLUE_MAIN} stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M -86 -82 L -96 -118 L -60 -102 Z" fill={MUZZLE_DARK} />
        <path d="M 92 -66 L 108 -134 L 48 -108 Z" fill={BLUE_MAIN} stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M 86 -82 L 96 -118 L 60 -102 Z" fill={MUZZLE_DARK} />

        <path d="M -98 -44 C -104 -126, 104 -126, 98 -44 C 102 22, 62 56, 0 56 C -62 56, -102 22, -98 -44 Z" fill={BLUE_MID} stroke={OUTLINE} strokeWidth="5.5" />
        <path d="M -92 -48 C -94 -116, -24 -122, -16 -96 C -66 -92, -78 -42, -76 22 C -94 4, -98 -22, -92 -48 Z" fill={BLUE_DARK} opacity="0.55" />

        {/* Hocico cosido */}
        <path d="M -84 4 C -88 -26, -38 -24, 0 -10 C 38 -24, 88 -26, 84 4 C 80 44, 48 62, 0 62 C -48 62, -80 44, -84 4 Z" fill={MUZZLE_MAIN} stroke={OUTLINE} strokeWidth="4.5" />
        {/* Ojos negros de botón/cuenca con puntitos rojos brillantes */}
        <path d="M -68 -54 C -62 -86, -18 -84, -8 -44 C -6 -10, -28 2, -52 -4 C -70 -10, -72 -32, -68 -54 Z" fill="#030408" stroke={OUTLINE} strokeWidth="4" />
        <path d="M 68 -54 C 62 -86, 18 -84, 8 -44 C 6 -10, 28 2, 52 -4 C 70 -10, 72 -32, 68 -54 Z" fill="#030408" stroke={OUTLINE} strokeWidth="4" />
        <circle cx="-36" cy="-34" r={16 * eyePulse} fill="url(#plushEyeRed)" />
        <circle cx="36" cy="-34" r={16 * eyePulse} fill="url(#plushEyeRed)" />
        <circle cx="-36" cy="-34" r="5" fill="#ff2e2e" />
        <circle cx="36" cy="-34" r="5" fill="#ff2e2e" />
        <circle cx="-35" cy="-35" r="1.8" fill="#ffe4e4" />
        <circle cx="37" cy="-35" r="1.8" fill="#ffe4e4" />

        {/* Sangre fresca escurriendo de los ojos del peluche hacia el pecho */}
        <path d={`M -52 -4 C -56 26, -48 48, -54 ${72 + bloodDrip * 0.4} C -44 74, -42 46, -42 24 L -38 -4 Z`} fill={BLOOD_BRIGHT} opacity="0.92" />
        <path d="M -32 -4 C -28 18, -36 38, -28 52 C -22 48, -24 22, -24 -4 Z" fill={BLOOD_DARK} opacity="0.9" />
        <path d={`M 52 -4 C 56 26, 48 48, 54 ${72 + bloodDrip * 0.4} C 44 74, 42 46, 42 24 L 38 -4 Z`} fill={BLOOD_BRIGHT} opacity="0.92" />
        <path d="M 32 -4 C 28 18, 36 38, 28 52 C 22 48, 24 22, 24 -4 Z" fill={BLOOD_DARK} opacity="0.9" />

        {/* Nariz de felpa y sonrisa cosida inquietante */}
        <ellipse cx="0" cy="-6" rx="14" ry="9" fill="#07090e" stroke={OUTLINE} strokeWidth="3" />
        <path d="M -52 18 Q 0 54 52 18" stroke="#180507" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        {/* Puntadas transversales en la sonrisa */}
        <path d="M -38 22 L -34 36 M -20 30 L -18 44 M 0 32 L 0 47 M 20 30 L 18 44 M 38 22 L 34 36" stroke="#180507" strokeWidth="3" strokeLinecap="round" />
      </g>
    );
  }

  // =========================================================================
  // MODO 2: BUSTO DEL TÍTULO CORRUPTO (title_corrupt)
  // =========================================================================
  if (mode === "title_corrupt") {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        <defs>
          <radialGradient id="titleExeEyeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff4040" stopOpacity="1" />
            <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Púas traseras afiladas saliendo detrás del busto */}
        <path
          d={`M -72 -82 L -162 ${-108 + quillWave} L -110 -34 L -174 ${-10 + quillWave * 0.7} L -116 32 L -144 74 L -68 58 Z`}
          fill={BLUE_DARK}
          stroke={OUTLINE}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d={`M 72 -82 L 156 ${-96 - quillWave} L 106 -28 L 164 ${2 - quillWave * 0.6} L 106 38 L 68 58 Z`}
          fill={BLUE_DARK}
          stroke={OUTLINE}
          strokeWidth="5"
          strokeLinejoin="round"
        />

        {/* Hombros y pecho del busto emergiendo del anillo */}
        <path d="M -86 108 C -88 52, -52 24, 0 24 C 52 24, 88 52, 86 108 Z" fill={BLUE_MAIN} stroke={OUTLINE} strokeWidth="5" />
        <path d="M -44 108 C -46 68, -24 44, 0 44 C 24 44, 46 68, 44 108 Z" fill={MUZZLE_MAIN} stroke={OUTLINE} strokeWidth="3.5" />
        <path d="M -32 76 Q 0 92 26 70" stroke={BLOOD_DARK} strokeWidth="5" opacity="0.45" fill="none" />

        {/* Brazo y mano izquierda enguantada agitando el dedo índice (pose icónica de título) */}
        <g transform={`translate(76, 34) rotate(${fingerWag})`}>
          <path d="M -12 36 C 14 26, 26 8, 22 -12" stroke={OUTLINE} strokeWidth="28" strokeLinecap="round" fill="none" />
          <path d="M -12 36 C 14 26, 26 8, 22 -12" stroke={MUZZLE_MAIN} strokeWidth="20" strokeLinecap="round" fill="none" />
          {/* Puño de guante sucio */}
          <path d="M 4 -8 L 36 -8 L 40 8 L 0 8 Z" fill={GLOVE_MAIN} stroke={OUTLINE} strokeWidth="4" />
          {/* Mano señalando claramente con el dedo índice (pulgar a la izquierda, 3 nudillos doblados a la derecha) */}
          <path
            d="M 4 8 L 2 -14 C -8 -18, -8 -30, 4 -30 L 10 -28 L 10 -72 C 10 -86, 26 -86, 26 -70 L 26 -24
               C 34 -28, 42 -22, 40 -12 C 48 -12, 50 -2, 42 4 L 38 10 L 4 10 Z"
            fill={GLOVE_MAIN}
            stroke={OUTLINE}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <path d="M 12 -78 L 24 -76 L 23 -56 L 11 -58 Z" fill={BLOOD_DARK} opacity="0.72" />
          <path d="M 28 -18 L 36 -16 M 28 -8 L 40 -6" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Orejas */}
        <path d="M -78 -72 L -102 -152 L -30 -114 Z" fill={BLUE_MAIN} stroke={OUTLINE} strokeWidth="5" strokeLinejoin="round" />
        <path d="M -70 -86 L -84 -130 L -42 -106 Z" fill={MUZZLE_DARK} />
        <path d="M 78 -72 L 102 -152 L 30 -114 Z" fill={BLUE_MAIN} stroke={OUTLINE} strokeWidth="5" strokeLinejoin="round" />
        <path d="M 70 -86 L 84 -130 L 42 -106 Z" fill={MUZZLE_DARK} />

        {/* Cabeza principal */}
        <path
          d="M -92 -42 C -96 -124, 96 -124, 92 -42 C 94 18, 56 48, 0 50 C -56 48, -94 18, -92 -42 Z"
          fill={BLUE_MID}
          stroke={OUTLINE}
          strokeWidth="5.5"
        />
        <path d="M -86 -46 C -84 -112, -18 -118, -10 -94 C -58 -86, -70 -38, -72 18 C -88 2, -92 -20, -86 -46 Z" fill={BLUE_DARK} opacity="0.6" />

        {/* Cejas en V diabólicas */}
        <path d="M -82 -56 C -48 -84, -14 -72, 0 -34 C 14 -72, 48 -84, 82 -56 L 74 -40 C 44 -64, 16 -54, 0 -18 C -16 -54, -44 -64, -74 -40 Z" fill={BLUE_DARK} stroke={OUTLINE} strokeWidth="4" />

        {/* Ojos negros con puntos rojos ardientes */}
        <path d="M -72 -42 C -62 -76, -16 -66, -6 -24 C -4 10, -28 22, -54 16 C -74 10, -78 -18, -72 -42 Z" fill="#020306" stroke={OUTLINE} strokeWidth="4.5" />
        <path d="M 72 -42 C 62 -76, 16 -66, 6 -24 C 4 10, 28 22, 54 16 C 74 10, 78 -18, 72 -42 Z" fill="#020306" stroke={OUTLINE} strokeWidth="4.5" />
        <circle cx="-36" cy="-22" r={22 * eyePulse} fill="url(#titleExeEyeGlow)" />
        <circle cx="36" cy="-22" r={22 * eyePulse} fill="url(#titleExeEyeGlow)" />
        <circle cx="-36" cy="-22" r="6" fill="#ff2626" />
        <circle cx="36" cy="-22" r="6" fill="#ff2626" />
        <circle cx="-35" cy="-23" r="2.2" fill="#ffe2e2" />
        <circle cx="37" cy="-23" r="2.2" fill="#ffe2e2" />

        {/* Hocico + sangre + sonrisa dentada */}
        <path d="M -84 14 C -88 -12, -38 -16, 0 -2 C 38 -16, 88 -12, 84 14 C 78 52, 46 70, 0 72 C -46 70, -78 52, -84 14 Z" fill={MUZZLE_MAIN} stroke={OUTLINE} strokeWidth="4.5" />
        <path d={`M -54 14 C -58 44, -48 64, -56 ${88 + bloodDrip * 0.45} L -42 84 C -40 58, -42 36, -40 14 Z`} fill={BLOOD_BRIGHT} opacity="0.92" />
        <path d={`M 54 14 C 58 44, 48 64, 56 ${88 + bloodDrip * 0.45} L 42 84 C 40 58, 42 36, 40 14 Z`} fill={BLOOD_BRIGHT} opacity="0.92" />
        <ellipse cx="0" cy="-2" rx="13" ry="8" fill="#06080f" stroke={OUTLINE} strokeWidth="3" />
        <path d="M -68 18 C -30 44, 30 44, 68 18 C 58 58, 30 68, 0 68 C -30 68, -58 58, -68 18 Z" fill="#1e0206" stroke={OUTLINE} strokeWidth="4" />
        <path d="M -60 22 L -48 44 L -36 28 L -22 50 L -8 30 L 6 52 L 20 30 L 34 48 L 48 26 L 60 40 L 64 20 C 30 42, -30 42, -60 22 Z" fill="#efe7d3" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M -46 56 L -34 40 L -22 60 L -8 42 L 6 62 L 20 42 L 34 58 L 46 42 L 54 50 C 28 66, -28 66, -46 56 Z" fill="#dfd4b8" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
      </g>
    );
  }

  // =========================================================================
  // MODOS 1 Y 3: CUERPO COMPLETO FLOTANTE ("floating_classic" y "chase_smoke")
  // =========================================================================
  const isChase = mode === "chase_smoke";
  const bodyTilt = isChase ? 18 : Math.sin(frame * 0.06) * 3.5;

  return (
    <g transform={`translate(${x}, ${y + hoverY}) scale(${scale * flipX}, ${scale})`}>
      <defs>
        <radialGradient id="exeClassicEyeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff3b3b" stopOpacity="1" />
          <stop offset="45%" stopColor="#dc2626" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="exeDarkAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#05060c" stopOpacity="0.92" />
          <stop offset="60%" stopColor="#1c0409" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#05060c" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Aura de humo negro y estática flotante (especialmente densa en chase_smoke) */}
      <ellipse cx={isChase ? -34 : 0} cy="20" rx={isChase ? 165 : 122} ry={isChase ? 185 : 155} fill="url(#exeDarkAura)" />
      <path
        d={`M -115 ${40 + smokeDrift * 0.4} C -165 ${10 - smokeDrift * 0.5}, -155 -85, -86 -105 C -126 -145, -45 -185, 22 -148
            C 92 -175, 148 -115, 118 -45 C 165 15, 136 105, 76 135 C 24 176, -66 168, -115 ${40 + smokeDrift * 0.4} Z`}
        fill="#07050c"
        opacity={isChase ? 0.84 : 0.44}
      />
      {isChase && (
        <g opacity="0.82">
          <path d={`M -175 ${-20 + smokeDrift} Q -120 -65 -72 -35 Q -135 -10 -195 25 Z`} fill="#05050a" />
          <path d={`M -165 ${68 - smokeDrift} Q -105 38 -52 55 Q -115 92 -185 112 Z`} fill="#05050a" />
          <path d="M -138 -74 L -94 -74 M -154 18 L -102 18 M -122 86 L -74 86" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
        </g>
      )}

      {/* Sombra flotante proyectada muy abajo (refuerza que levita) */}
      <ellipse cx="0" cy="236" rx="86" ry="18" fill="#03040a" opacity="0.6" />

      <g transform={`rotate(${bodyTilt})`}>
        {/* Púas de la espalda */}
        <path
          d={`M -34 12 L -102 ${2 + quillWave * 0.5} L -42 52 L -96 ${62 - quillWave * 0.4} L -30 84 Z`}
          fill={BLUE_DARK}
          stroke={OUTLINE}
          strokeWidth="4.8"
          strokeLinejoin="round"
        />

        {/* Piernas flotantes dobladas en el aire */}
        {/* Pierna trasera */}
        <path
          d={isChase ? "M -18 92 Q -46 134 -88 152" : "M -16 94 Q -36 138 -48 176"}
          stroke={OUTLINE}
          strokeWidth="26"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={isChase ? "M -18 92 Q -46 134 -88 152" : "M -16 94 Q -36 138 -48 176"}
          stroke={BLUE_DARK}
          strokeWidth="17"
          strokeLinecap="round"
          fill="none"
        />
        {/* Pierna delantera */}
        <path
          d={isChase ? "M 22 92 Q 36 136 8 168" : "M 20 94 Q 44 134 32 178"}
          stroke={OUTLINE}
          strokeWidth="26"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={isChase ? "M 22 92 Q 36 136 8 168" : "M 20 94 Q 44 134 32 178"}
          stroke={BLUE_MAIN}
          strokeWidth="17"
          strokeLinecap="round"
          fill="none"
        />

        {/* Zapatilla trasera (roja oscurecida con puño gris y hebilla dorada gastada) */}
        <g transform={isChase ? "translate(-88, 152) rotate(24)" : "translate(-48, 176) rotate(12)"}>
          <path d="M -18 -14 L 18 -14 L 22 2 L -20 2 Z" fill="#94a3b8" stroke={OUTLINE} strokeWidth="3.5" />
          <path d="M -24 0 L 28 -2 C 50 4, 58 24, 40 30 L -30 30 C -36 22, -32 6, -24 0 Z" fill={SHOE_DARK} stroke={OUTLINE} strokeWidth="4.2" strokeLinejoin="round" />
          <path d="M -14 4 L 24 14 L 18 24 L -20 14 Z" fill="#cbd5e1" opacity="0.82" />
          <rect x="10" y="10" width="12" height="10" rx="2" fill="#b45309" stroke={OUTLINE} strokeWidth="2.2" />
          <path d="M -28 28 L 42 28" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
        </g>

        {/* Zapatilla delantera */}
        <g transform={isChase ? "translate(8, 168) rotate(18)" : "translate(32, 178) rotate(-8)"}>
          <path d="M -18 -14 L 18 -14 L 22 2 L -20 2 Z" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="3.5" />
          <path d="M -24 0 L 28 -2 C 54 4, 62 24, 44 30 L -28 30 C -34 22, -32 6, -24 0 Z" fill={SHOE_RED} stroke={OUTLINE} strokeWidth="4.2" strokeLinejoin="round" />
          <path d="M -14 4 L 26 14 L 20 24 L -20 14 Z" fill="#e2e8f0" />
          <path d="M 14 2 L 42 18 L 28 28 Z" fill={BLOOD_DARK} opacity="0.65" />
          <rect x="12" y="10" width="12" height="10" rx="2" fill="#d97706" stroke={OUTLINE} strokeWidth="2.2" />
          <path d="M -26 28 L 46 28" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
        </g>

        {/* Brazo trasero (en floating_classic: mano abierta en garra; en chase_smoke: lanzándose adelante) */}
        {isChase ? (
          <g>
            <path d="M 28 16 Q 76 10 116 -12" stroke={OUTLINE} strokeWidth="24" strokeLinecap="round" fill="none" />
            <path d="M 28 16 Q 76 10 116 -12" stroke={MUZZLE_DARK} strokeWidth="16" strokeLinecap="round" fill="none" />
            <g transform="translate(118, -14) rotate(-18)">
              <path d="M -10 -14 L 12 -14 L 14 14 L -10 14 Z" fill={GLOVE_DIRT} stroke={OUTLINE} strokeWidth="3.5" />
              <path d="M 8 -14 L 38 -26 L 34 -12 L 46 -8 L 32 0 L 44 10 L 28 12 L 34 24 L 8 14 Z" fill={GLOVE_MAIN} stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M 32 -24 L 46 -8 L 44 10" stroke={BLOOD_BRIGHT} strokeWidth="3" fill="none" />
            </g>
          </g>
        ) : (
          <g>
            <path d="M -36 18 Q -78 46 -104 82" stroke={OUTLINE} strokeWidth="24" strokeLinecap="round" fill="none" />
            <path d="M -36 18 Q -78 46 -104 82" stroke={MUZZLE_DARK} strokeWidth="16" strokeLinecap="round" fill="none" />
            {/* Guante izquierdo sucio abierto en garra */}
            <g transform="translate(-108, 86) rotate(24)">
              <path d="M -12 -12 L 14 -12 L 16 4 L -14 4 Z" fill={GLOVE_MAIN} stroke={OUTLINE} strokeWidth="3.5" />
              <path d="M -14 2 L -28 24 L -14 18 L -18 38 L -4 22 L 2 40 L 10 22 L 22 34 L 16 4 Z" fill={GLOVE_MAIN} stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
              {/* Dedos ennegrecidos/manchados */}
              <path d="M -26 22 L -16 36 L 2 38 L 20 32" stroke="#1c1917" strokeWidth="4.5" strokeLinecap="round" fill="none" opacity="0.72" />
            </g>
          </g>
        )}

        {/* Torso delgado y musculoso 2.5D */}
        <path
          d="M -38 2 C -46 38, -42 84, -22 104 C -8 112, 16 112, 28 102 C 44 82, 46 36, 36 2 Z"
          fill={BLUE_MAIN}
          stroke={OUTLINE}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path d="M -36 6 L -12 8 L -18 100 L -34 86 Z" fill={BLUE_DARK} opacity="0.65" />
        {/* Pecho beige con manchas oscuras */}
        <path
          d="M -22 18 C -30 46, -24 84, 2 88 C 26 86, 34 48, 24 18 C 12 10, -10 10, -22 18 Z"
          fill={MUZZLE_MAIN}
          stroke={OUTLINE}
          strokeWidth="3.8"
        />
        <path d="M -14 42 Q 2 52 16 38 M -10 64 Q 4 72 18 60" stroke={BLOOD_DARK} strokeWidth="3.5" opacity="0.48" fill="none" />
        <ellipse cx="10" cy="54" rx="10" ry="7" fill="#5c3b28" opacity="0.35" />

        {/* Brazo delantero: en floating_classic señalando hacia arriba en pose burlona; en chase_smoke garra frontal */}
        {isChase ? (
          <g>
            <path d="M -22 22 Q 24 44 82 28" stroke={OUTLINE} strokeWidth="24" strokeLinecap="round" fill="none" />
            <path d="M -22 22 Q 24 44 82 28" stroke={MUZZLE_MAIN} strokeWidth="16" strokeLinecap="round" fill="none" />
            <g transform="translate(86, 28) rotate(8)">
              <path d="M -10 -14 L 12 -14 L 14 14 L -10 14 Z" fill={GLOVE_MAIN} stroke={OUTLINE} strokeWidth="3.5" />
              <path d="M 8 -14 L 40 -22 L 32 -6 L 48 0 L 32 8 L 42 20 L 24 16 L 8 14 Z" fill={GLOVE_MAIN} stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M 28 -18 L 46 0 L 40 18" stroke={BLOOD_DARK} strokeWidth="3.5" fill="none" />
            </g>
          </g>
        ) : (
          <g>
            <path d="M 34 16 Q 82 32 106 -14" stroke={OUTLINE} strokeWidth="24" strokeLinecap="round" fill="none" />
            <path d="M 34 16 Q 82 32 106 -14" stroke={MUZZLE_MAIN} strokeWidth="16" strokeLinecap="round" fill="none" />
            {/* Guante derecho señalando claramente con el dedo índice hacia arriba */}
            <g transform={`translate(108, -16) rotate(${fingerWag * 0.55})`}>
              <path d="M -16 4 L 18 4 L 22 18 L -18 18 Z" fill={GLOVE_MAIN} stroke={OUTLINE} strokeWidth="3.5" />
              <path
                d="M -14 4 L -18 -14 C -26 -18, -24 -28, -12 -28 L -6 -26 L -6 -62 C -6 -74, 10 -74, 10 -60 L 10 -22
                   C 18 -24, 24 -18, 22 -8 C 28 -6, 28 2, 20 6 Z"
                fill={GLOVE_MAIN}
                stroke={OUTLINE}
                strokeWidth="3.8"
                strokeLinejoin="round"
              />
              <path d="M -4 -66 L 8 -64 L 7 -48 L -5 -50 Z" fill="#1c1917" opacity="0.65" />
              <path d="M -2 -62 L 6 -50" stroke={BLOOD_BRIGHT} strokeWidth="3" strokeLinecap="round" />
              <path d="M 12 -14 L 18 -12 M 12 -6 L 20 -4" stroke={OUTLINE} strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </g>
        )}

        {/* ==================== CABEZA HIPERDETALLADA ==================== */}
        <g transform="translate(0, -78)">
          {/* Púas icónicas largas y afiladas hacia atrás/lados */}
          <path
            d={`M -48 -58 L -154 ${-82 + quillWave} L -98 -18 L -168 ${8 + quillWave * 0.8} L -102 36 L -144 ${78 - quillWave * 0.5} L -52 54 Z`}
            fill={BLUE_MAIN}
            stroke={OUTLINE}
            strokeWidth="5.2"
            strokeLinejoin="round"
          />
          <path d={`M -54 -48 L -138 ${-72 + quillWave} L -96 -26 Z`} fill={BLUE_HI} opacity="0.4" />
          <path d={`M -62 2 L -152 ${10 + quillWave * 0.8} L -98 28 Z`} fill={BLUE_DARK} opacity="0.72" />
          <path
            d={`M 48 -56 L 124 ${-68 - quillWave * 0.6} L 84 -12 L 130 ${16 - quillWave * 0.4} L 72 42 Z`}
            fill={BLUE_DARK}
            stroke={OUTLINE}
            strokeWidth="4.8"
            strokeLinejoin="round"
          />

          {/* Orejas puntiagudas */}
          <path d="M -54 -54 L -74 -126 L -12 -88 Z" fill={BLUE_MAIN} stroke={OUTLINE} strokeWidth="5" strokeLinejoin="round" />
          <path d="M -48 -68 L -60 -108 L -24 -82 Z" fill={MUZZLE_DARK} stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M 42 -60 L 66 -128 L 82 -48 Z" fill={BLUE_MAIN} stroke={OUTLINE} strokeWidth="5" strokeLinejoin="round" />
          <path d="M 48 -68 L 62 -108 L 72 -58 Z" fill={MUZZLE_DARK} stroke={OUTLINE} strokeWidth="2.5" />

          {/* Cráneo azul cobalto oscuro con sombreado 2.5D */}
          <path
            d="M -78 -26 C -84 -102, 82 -102, 84 -24 C 86 30, 52 62, 4 64 C -48 64, -82 32, -78 -26 Z"
            fill={BLUE_MID}
            stroke={OUTLINE}
            strokeWidth="5.5"
          />
          <path d="M -74 -28 C -76 -88, -16 -96, -8 -74 C -50 -68, -62 -24, -60 28 C -74 12, -78 -6, -74 -28 Z" fill={BLUE_DARK} opacity="0.65" />
          <path d="M 16 -84 C 52 -78, 76 -48, 76 -12 C 62 -46, 38 -68, 16 -84 Z" fill={BLUE_HI} opacity="0.45" />

          {/* Cejas fruncidas diabólicas */}
          <path
            d="M -68 -40 C -36 -66, -6 -54, 8 -18 C 22 -52, 54 -64, 78 -36 L 72 -22 C 48 -44, 24 -36, 8 -4 C -8 -36, -34 -46, -62 -24 Z"
            fill={BLUE_DARK}
            stroke={OUTLINE}
            strokeWidth="4"
          />

          {/* Escleróticas COMPLETAMENTE NEGRAS con pupilas rojas incandescentes */}
          <path
            d="M -58 -28 C -50 -62, -6 -52, 4 -14 C 4 18, -18 28, -42 22 C -62 16, -66 -6, -58 -28 Z"
            fill="#020306"
            stroke={OUTLINE}
            strokeWidth="4.2"
          />
          <path
            d="M 74 -26 C 68 -58, 24 -50, 14 -14 C 14 18, 36 28, 58 22 C 76 16, 80 -6, 74 -26 Z"
            fill="#020306"
            stroke={OUTLINE}
            strokeWidth="4.2"
          />

          {/* Halo carmesí y pupilas incandescentes */}
          <circle cx="-24" cy="-10" r={22 * eyePulse} fill="url(#exeClassicEyeGlow)" />
          <circle cx="44" cy="-10" r={22 * eyePulse} fill="url(#exeClassicEyeGlow)" />
          <circle cx="-24" cy="-10" r="6.5" fill="#dc2626" />
          <circle cx="44" cy="-10" r="6.5" fill="#dc2626" />
          <circle cx="-24" cy="-10" r="3.4" fill="#ff5c5c" />
          <circle cx="44" cy="-10" r="3.4" fill="#ff5c5c" />
          <circle cx="-23" cy="-11" r="1.4" fill="#ffffff" />
          <circle cx="45" cy="-11" r="1.4" fill="#ffffff" />

          {/* Hocico beige sombreado */}
          <path
            d="M -72 22 C -76 -4, -30 -8, 12 4 C 48 -8, 92 -2, 88 24 C 82 60, 48 76, 6 76 C -42 76, -68 58, -72 22 Z"
            fill={MUZZLE_MAIN}
            stroke={OUTLINE}
            strokeWidth="4.5"
          />
          <path d="M -68 28 C -52 60, -20 72, 10 72 C 44 72, 72 58, 82 28 C 66 52, 36 62, 8 62 C -26 62, -54 50, -68 28 Z" fill={MUZZLE_DARK} opacity="0.6" />

          {/* Lágrimas/grietas oscuras de sangre bajo ambos ojos */}
          <path d={`M -44 18 C -48 44, -40 62, -46 ${80 + bloodDrip * 0.4} C -38 80, -36 56, -34 36 L -32 18 Z`} fill={BLOOD_BRIGHT} opacity={0.95 * bloodIntensity} />
          <path d="M -26 20 C -24 38, -28 52, -22 64 C -16 58, -18 38, -18 20 Z" fill={BLOOD_DARK} opacity={0.9 * bloodIntensity} />
          <path d={`M 58 18 C 62 42, 54 60, 60 ${78 + bloodDrip * 0.4} C 52 78, 50 54, 48 34 L 46 18 Z`} fill={BLOOD_BRIGHT} opacity={0.95 * bloodIntensity} />
          <path d="M 38 20 C 36 38, 40 50, 34 62 C 28 56, 30 36, 30 20 Z" fill={BLOOD_DARK} opacity={0.9 * bloodIntensity} />

          {/* Nariz negra puntiaguda */}
          <path d="M 2 2 C 8 -8, 30 -6, 34 4 C 30 14, 10 16, 2 2 Z" fill="#06080f" stroke={OUTLINE} strokeWidth="3" />

          {/* Sonrisa ancha maníaca con dientes afilados irregulares */}
          <path
            d="M -62 24 C -24 48, 36 48, 76 22 C 66 64, 36 74, 6 74 C -28 74, -54 62, -62 24 Z"
            fill="#1e0206"
            stroke={OUTLINE}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Dientes superiores */}
          <path
            d="M -56 28 L -46 48 L -34 34 L -20 54 L -6 36 L 8 56 L 22 36 L 36 54 L 50 32 L 62 46 L 70 26 C 36 46, -22 46, -56 28 Z"
            fill="#efe6d0"
            stroke={OUTLINE}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Dientes inferiores */}
          <path
            d="M -44 60 L -34 46 L -22 64 L -8 48 L 6 66 L 20 48 L 34 64 L 48 46 L 58 56 C 32 72, -24 72, -44 60 Z"
            fill="#dfd3b6"
            stroke={OUTLINE}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Trazos de sangre sobre los colmillos */}
          <path d="M -22 44 L -16 56 M 8 46 L 14 58 M 38 42 L 44 54" stroke={BLOOD_BRIGHT} strokeWidth="2.8" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
};
