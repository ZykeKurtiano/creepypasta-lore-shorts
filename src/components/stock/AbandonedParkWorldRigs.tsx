import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * AbandonedParkWorldRigs — Escenarios Densos de 3 Capas (100% Vectorial 2.5D Studio Grade)
 *
 * ViewBox maestro vertical: 0 0 1080 1920 (9:16).
 * Incluye:
 *   1. MowglisPalaceBg          — Fachada selvática decadente de Mowgli's Palace con soporte
 *                                 para la pintada "ABANDONED BY DISNEY" -> "ABANDONED BY GOD".
 *   2. CharacterPrepRoomBg      — Cuarto de vestuario subterráneo "CHARACTER PREP 1", puerta
 *                                 metálica animada, percheros con siluetas y cambio de lente
 *                                 Foto-Negativo (negativeInvert: 0 -> 1).
 *   3. FnatiMonitorWall         — Cuadrícula Chaos -> Snap de 4 monitores CRT de seguridad
 *                                 ("FIVE NIGHTS AT TREASURE ISLAND", CAM 01-04).
 *   4. TreasureIslandBasementBg — Sótano húmedo de Florida (REC 2007), tocadiscos girando solo
 *                                 con ondas de audio visibles, candado roto y puerta del fondo.
 */

const OUTLINE = "#07090e";

// =============================================================================
// 1. MOWGLI'S PALACE BG (Entrada selvática decadente de 3 capas)
// =============================================================================
export interface MowglisPalaceBgProps {
  /** Qué mensaje pintado aparece sobre la fachada/cartel de entrada */
  wallSignMode?: "disney" | "god" | "none";
  /** Avance de neblina y viento (usa frame actual si se omite) */
  frameOverride?: number;
  /** Haz de linterna barriendo la fachada (0..1) */
  beamSweep?: number;
}

export const MowglisPalaceBg: React.FC<MowglisPalaceBgProps> = ({
  wallSignMode = "none",
  frameOverride,
  beamSweep = 0.5,
}) => {
  const ctxFrame = useCurrentFrame();
  const frame = frameOverride ?? ctxFrame;
  const vineSway = Math.sin(frame * 0.045) * 14;
  const vineSway2 = Math.cos(frame * 0.038) * 11;
  const mistDrift = (frame * 0.65) % 260;

  return (
    <g>
      <defs>
        <linearGradient id="mpSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#080f12" />
          <stop offset="42%" stopColor="#132222" />
          <stop offset="78%" stopColor="#1c2b22" />
          <stop offset="100%" stopColor="#0a110e" />
        </linearGradient>
        <radialGradient id="mpMoonGlow" cx="50%" cy="22%" r="48%">
          <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.24" />
          <stop offset="55%" stopColor="#1e3a38" stopOpacity="0.13" />
          <stop offset="100%" stopColor="#080f12" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mpStoneWall" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3a3d35" />
          <stop offset="55%" stopColor="#272b24" />
          <stop offset="100%" stopColor="#161a15" />
        </linearGradient>
        <linearGradient id="mpArchStone" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#524a3e" />
          <stop offset="60%" stopColor="#353129" />
          <stop offset="100%" stopColor="#1d1c18" />
        </linearGradient>
        <linearGradient id="mpGround" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#172019" />
          <stop offset="40%" stopColor="#111713" />
          <stop offset="100%" stopColor="#070a08" />
        </linearGradient>
        <radialGradient id="mpMist" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#86efac" stopOpacity="0.13" />
          <stop offset="100%" stopColor="#0a110e" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* CAPA 1 (FONDO): Cielo húmedo nocturno, cúpulas selváticas lejanas y palmeras torcidas */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#mpSky)" />
      <rect x="0" y="0" width="1080" height="1200" fill="url(#mpMoonGlow)" />

      {/* Siluetas de cúpulas del palacio selvático abandonado al fondo */}
      <g fill="#0c1716" opacity="0.92">
        <path d="M 80 1120 L 80 650 Q 170 500 260 650 L 260 1120 Z" />
        <path d="M 164 500 L 176 500 L 170 435 Z" />
        <path d="M 350 1120 L 350 560 C 440 390, 640 390, 730 560 L 730 1120 Z" />
        <path d="M 532 420 L 548 420 L 540 340 Z" />
        <path d="M 810 1120 L 810 660 Q 910 510 1010 660 L 1010 1120 Z" />
        <path d="M 904 510 L 916 510 L 910 450 Z" />
      </g>

      {/* Palmeras torcidas lejanas */}
      <g fill="#091210" stroke="#091210" strokeLinecap="round">
        <path d="M 95 1260 Q 140 940 70 610" strokeWidth="26" fill="none" />
        <path d="M 70 610 Q -20 560 -50 640 Q 20 605 70 610 Z" />
        <path d="M 70 610 Q 150 520 245 585 Q 155 575 70 610 Z" />
        <path d="M 70 610 Q 140 620 220 710 Q 130 655 70 610 Z" />
        <path d="M 985 1280 Q 920 960 995 620" strokeWidth="24" fill="none" />
        <path d="M 995 620 Q 900 545 815 610 Q 910 595 995 620 Z" />
        <path d="M 995 620 Q 1085 550 1140 625 Q 1060 600 995 620 Z" />
        <path d="M 995 620 Q 920 650 845 735 Q 925 675 995 620 Z" />
      </g>

      {/* Neblina pantanosa moviéndose lentamente */}
      <ellipse cx={260 + mistDrift * 0.5} cy="1160" rx="520" ry="130" fill="url(#mpMist)" />
      <ellipse cx={820 - mistDrift * 0.4} cy="1230" rx="540" ry="145" fill="url(#mpMist)" />

      {/* CAPA 2 (MEDIO): Arco monumental agrietado de entrada a Mowgli's Palace */}
      <g>
        {/* Pilares laterales agrietados */}
        <path d="M 70 1520 L 95 640 L 255 640 L 270 1520 Z" fill="url(#mpStoneWall)" stroke={OUTLINE} strokeWidth="5" />
        <path d="M 810 1520 L 825 640 L 985 640 L 1010 1520 Z" fill="url(#mpStoneWall)" stroke={OUTLINE} strokeWidth="5" />
        {/* Dintel y arco ornamentado estilo templo selvático */}
        <path
          d="M 55 670 L 110 535 Q 540 435 970 535 L 1025 670 L 835 670 Q 540 580 245 670 Z"
          fill="url(#mpArchStone)"
          stroke={OUTLINE}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {/* Interior sombrío del pasillo del parque */}
        <path
          d="M 245 1510 L 245 670 Q 540 580 835 670 L 835 1510 Z"
          fill="#070c0b"
          stroke={OUTLINE}
          strokeWidth="5"
        />
        {/* Torniquetes rotos y taquilla clausurada en el fondo del arco */}
        <rect x="285" y="980" width="510" height="440" fill="#111816" stroke={OUTLINE} strokeWidth="4" />
        {/* Muro descascarado interior donde va la pintada */}
        <rect x="305" y="998" width="470" height="270" fill="#2d2b26" stroke={OUTLINE} strokeWidth="4" />
        {/* Grietas en piedra */}
        <path d="M 145 720 L 172 795 L 154 870 L 188 945" stroke="#0d110e" strokeWidth="4" fill="none" />
        <path d="M 915 700 L 885 785 L 908 860 L 872 960" stroke="#0d110e" strokeWidth="4" fill="none" />
        <path d="M 410 500 L 430 570 L 408 610" stroke="#141310" strokeWidth="3.5" fill="none" />

        {/* Letrero metálico oxidado colgando torcido: MOWGLI'S PALACE */}
        <g transform="translate(540, 565) rotate(-3.5)">
          <line x1="-220" y1="-90" x2="-220" y2="-48" stroke="#52525b" strokeWidth="6" strokeDasharray="7 5" />
          <line x1="220" y1="-82" x2="220" y2="-40" stroke="#52525b" strokeWidth="6" strokeDasharray="7 5" />
          <rect x="-270" y="-52" width="540" height="106" rx="14" fill="#2a221c" stroke="#090807" strokeWidth="5.5" />
          <rect x="-256" y="-38" width="512" height="78" rx="8" fill="#3b2f24" stroke="#78350f" strokeWidth="3" />
          {/* Manchas de óxido y musgo */}
          <ellipse cx="-180" cy="24" rx="44" ry="16" fill="#7c2d12" opacity="0.45" />
          <ellipse cx="195" cy="-22" rx="52" ry="15" fill="#14532d" opacity="0.52" />
          <text
            x="0"
            y="14"
            textAnchor="middle"
            fill="#e7d7b8"
            fontFamily="Georgia, serif"
            fontWeight="900"
            fontSize="44"
            letterSpacing="3"
          >
            MOWGLI&apos;S PALACE
          </text>
        </g>

        {/* Pintada en el muro de entrada (ABANDONED BY DISNEY / ABANDONED BY GOD) */}
        {wallSignMode !== "none" && (
          <g transform="translate(540, 1110)">
            {/* Mancha oscura detrás de la pintada */}
            <rect x="-220" y="-92" width="440" height="184" rx="6" fill="#24221d" opacity="0.9" />
            {/* Grietas y humedad en el muro */}
            <path d="M -180 -85 L -145 -22 L -165 40" stroke="#141310" strokeWidth="3" fill="none" />
            <path d="M 160 -78 L 135 -10 L 155 68" stroke="#141310" strokeWidth="3" fill="none" />
            <text
              x="0"
              y="-18"
              textAnchor="middle"
              fill={wallSignMode === "god" ? "#ef4444" : "#111317"}
              stroke={wallSignMode === "god" ? "#450a0a" : "#000000"}
              strokeWidth="2"
              fontFamily="Impact, 'Arial Black', sans-serif"
              fontSize="46"
              letterSpacing="2"
            >
              ABANDONED BY
            </text>
            <text
              x="0"
              y="52"
              textAnchor="middle"
              fill={wallSignMode === "god" ? "#dc2626" : "#0b0d11"}
              stroke={wallSignMode === "god" ? "#7f1d1d" : "#000000"}
              strokeWidth="2.5"
              fontFamily="Impact, 'Arial Black', sans-serif"
              fontSize={wallSignMode === "god" ? "76" : "66"}
              letterSpacing="5"
            >
              {wallSignMode === "god" ? "GOD" : "DISNEY"}
            </text>
            {/* Goteos de pintura cayendo desde las letras */}
            <g stroke={wallSignMode === "god" ? "#991b1b" : "#0b0d11"} strokeWidth="4.5" strokeLinecap="round" opacity="0.88">
              <line x1="-110" y1="56" x2="-110" y2="96" />
              <line x1="-24" y1="58" x2="-24" y2="112" />
              <line x1="62" y1="54" x2="62" y2="92" />
              <line x1="120" y1="56" x2="120" y2="84" />
            </g>
          </g>
        )}

        {/* Suelo húmedo con maleza rota y charcos */}
        <path d="M 0 1460 L 1080 1460 L 1080 1920 L 0 1920 Z" fill="url(#mpGround)" stroke={OUTLINE} strokeWidth="4" />
        <ellipse cx="540" cy="1585" rx="280" ry="38" fill="#1e2f2e" opacity="0.45" />
      </g>

      {/* CAPA 3 (PRIMER PLANO): Enredaderas balanceándose, helechos selváticos y haz de linterna */}
      <g>
        {/* Enredaderas colgando desde la parte superior */}
        <path
          d={`M 145 -20 Q ${125 + vineSway} 340 ${160 + vineSway * 1.3} 740`}
          stroke="#143321"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={`M 235 -10 Q ${265 + vineSway2} 280 ${210 + vineSway2 * 1.2} 620`}
          stroke="#1d442b"
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={`M 865 -20 Q ${895 - vineSway} 360 ${830 - vineSway * 1.2} 790`}
          stroke="#143321"
          strokeWidth="13"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={`M 950 -10 Q ${910 - vineSway2} 260 ${940 - vineSway2} 580`}
          stroke="#1d442b"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
        />
        {/* Hojas en enredaderas */}
        {[180, 320, 470, 610].map((ly, i) => (
          <g key={`vl-${i}`} fill="#1a4028" stroke="#08170e" strokeWidth="2">
            <ellipse cx={145 + vineSway * (ly / 600) + (i % 2 === 0 ? 18 : -18)} cy={ly} rx="22" ry="10" transform={`rotate(${i % 2 === 0 ? 28 : -28} ${145 + vineSway * (ly / 600)} ${ly})`} />
            <ellipse cx={865 - vineSway * (ly / 600) + (i % 2 === 0 ? -20 : 20)} cy={ly + 45} rx="24" ry="11" transform={`rotate(${i % 2 === 0 ? -25 : 25} ${865 - vineSway * (ly / 600)} ${ly + 45})`} />
          </g>
        ))}

        {/* Helechos oscuros en bordes inferiores */}
        <path d="M -20 1920 Q 120 1650 280 1760 Q 150 1830 190 1920 Z" fill="#0b1d13" stroke="#040c08" strokeWidth="4" />
        <path d="M 1100 1920 Q 940 1630 790 1765 Q 920 1840 880 1920 Z" fill="#0b1d13" stroke="#040c08" strokeWidth="4" />

        {/* Cono de luz sutil barriendo la entrada */}
        <polygon
          points={`${160 + beamSweep * 240},1520 ${360 + beamSweep * 320},820 ${740 + beamSweep * 200},820`}
          fill="#fef3c7"
          opacity="0.06"
        />

        {/* Motas de polvo / luciérnagas pálidas deterministas */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const px = ((i * 157 + frame * (0.4 + (i % 3) * 0.2)) % 960) + 60;
          const py = 460 + ((i * 191 + Math.sin(frame * 0.04 + i) * 35) % 950);
          return <circle key={`mpd-${i}`} cx={px} cy={py} r={2.5 + (i % 3)} fill="#d9f99d" opacity={0.22 + 0.16 * Math.sin(frame * 0.1 + i)} />;
        })}
      </g>
    </g>
  );
};

// =============================================================================
// 2. CHARACTER PREP ROOM BG (Cuarto de vestuario + Puerta + Lente Foto-Negativo)
// =============================================================================
export interface CharacterPrepRoomBgProps {
  /** 0 = puerta metálica cerrada, 1 = abierta revelando el vestuario */
  doorOpenProgress?: number;
  /** 0 = iluminación normal oscura de linterna, 1 = barrido completo Foto-Negativo cian/azul/amarillo ácido */
  negativeInvert?: number;
  /** Muestra la pintada ABANDONED BY DISNEY en la pared interior */
  showWallGraffiti?: boolean;
  frameOverride?: number;
}

export const CharacterPrepRoomBg: React.FC<CharacterPrepRoomBgProps> = ({
  doorOpenProgress = 1,
  negativeInvert = 0,
  showWallGraffiti = true,
  frameOverride,
}) => {
  const ctxFrame = useCurrentFrame();
  const frame = frameOverride ?? ctxFrame;
  const open = Math.max(0, Math.min(1, doorOpenProgress));
  const inv = Math.max(0, Math.min(1, negativeInvert));
  const flicker = Math.sin(frame * 0.7) > 0.86 ? 0.45 : 1;

  // Ancho de barrido del lente Foto-Negativo (clip-path de izquierda a derecha)
  const sweepX = inv * 1080;

  const renderRoomContent = (isNeg: boolean) => {
    const wallTop = isNeg ? "#072038" : "#252421";
    const wallBot = isNeg ? "#0c3457" : "#18181a";
    const floorCol = isNeg ? "#05192e" : "#0e0e11";
    const pipeCol = isNeg ? "#38bdf8" : "#44434b";
    const rackCol = isNeg ? "#7dd3fc" : "#64646e";
    const suitSilhouette = isNeg ? "#e0f2fe" : "#0a0b0e";
    const tileStroke = isNeg ? "#1e4d7a" : "#2f2e36";
    const graffitiCol = isNeg ? "#fde047" : "#070709";
    const doorFace = isNeg ? "#0f4270" : "#373f47";
    const doorSignBg = isNeg ? "#facc15" : "#e5e7eb";
    const doorSignText = isNeg ? "#061529" : "#111827";

    return (
      <g>
        {/* Pared trasera de concreto subterráneo */}
        <rect x="0" y="0" width="1080" height="1450" fill={wallTop} />
        <rect x="0" y="960" width="1080" height="490" fill={wallBot} />

        {/* Baldosas agrietadas de vestuario */}
        <g stroke={tileStroke} strokeWidth="2.5" opacity="0.55">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
            <line key={`vt-${c}`} x1={c * 155} y1="960" x2={c * 155} y2="1450" />
          ))}
          {[0, 1, 2, 3].map((r) => (
            <line key={`ht-${r}`} x1="0" y1={960 + r * 120} x2="1080" y2={960 + r * 120} />
          ))}
        </g>

        {/* Piso en perspectiva */}
        <path d="M 0 1450 L 1080 1450 L 1080 1920 L 0 1920 Z" fill={floorCol} stroke={OUTLINE} strokeWidth="4" />
        <g stroke={tileStroke} strokeWidth="2.5" opacity="0.45">
          <line x1="180" y1="1450" x2="-120" y2="1920" />
          <line x1="380" y1="1450" x2="210" y2="1920" />
          <line x1="540" y1="1450" x2="540" y2="1920" />
          <line x1="700" y1="1450" x2="870" y2="1920" />
          <line x1="900" y1="1450" x2="1200" y2="1920" />
          <line x1="0" y1="1580" x2="1080" y2="1580" />
          <line x1="0" y1="1730" x2="1080" y2="1730" />
        </g>

        {/* Tuberías expuestas en techo y lámpara fluorescente muerta/parpadeante */}
        <rect x="0" y="210" width="1080" height="22" fill={pipeCol} stroke={OUTLINE} strokeWidth="3.5" />
        <rect x="0" y="255" width="1080" height="14" fill={pipeCol} stroke={OUTLINE} strokeWidth="3" />
        <g transform="translate(540, 340)">
          <line x1="-180" y1="-130" x2="-180" y2="0" stroke={rackCol} strokeWidth="5" />
          <line x1="180" y1="-130" x2="180" y2="0" stroke={rackCol} strokeWidth="5" />
          <rect x="-210" y="0" width="420" height="26" rx="4" fill={isNeg ? "#1d4ed8" : "#27272a"} stroke={OUTLINE} strokeWidth="3.5" />
          <rect
            x="-190"
            y="18"
            width="380"
            height="12"
            rx="4"
            fill={isNeg ? "#7dd3fc" : "#d4d4d8"}
            opacity={(isNeg ? 0.92 : 0.25) * flicker}
          />
          {isNeg && (
            <polygon points="-200,30 200,30 420,1200 -420,1200" fill="#38bdf8" opacity={0.14 * flicker} />
          )}
        </g>

        {/* Percheros metálicos con siluetas lúgubres de botargas colgadas (izquierda y derecha) */}
        <g>
          {/* Perchero izquierdo */}
          <line x1="40" y1="780" x2="290" y2="780" stroke={rackCol} strokeWidth="9" strokeLinecap="round" />
          <line x1="65" y1="780" x2="65" y2="1450" stroke={rackCol} strokeWidth="8" />
          <line x1="270" y1="780" x2="270" y2="1450" stroke={rackCol} strokeWidth="8" />
          {/* Botarga colgada vacía 1 */}
          <path d="M 105 800 Q 145 785 185 805 L 195 1130 Q 145 1150 95 1125 Z" fill={suitSilhouette} stroke={OUTLINE} strokeWidth="4" opacity="0.86" />
          <circle cx="122" cy="792" r="22" fill={suitSilhouette} stroke={OUTLINE} strokeWidth="3" opacity="0.86" />
          {/* Botarga colgada vacía 2 */}
          <path d="M 185 810 Q 225 795 258 815 L 262 1170 Q 218 1190 175 1165 Z" fill={suitSilhouette} stroke={OUTLINE} strokeWidth="4" opacity="0.72" />

          {/* Perchero derecho + espejo agrietado */}
          <rect x="800" y="690" width="210" height="390" rx="8" fill={isNeg ? "#0b2e52" : "#181d24"} stroke={rackCol} strokeWidth="6" />
          <path d="M 800 760 L 910 855 L 1010 810 M 910 855 L 860 1010 M 910 855 L 975 990" stroke={isNeg ? "#bae6fd" : "#64748b"} strokeWidth="2.8" fill="none" opacity="0.7" />
          {/* Guante de botarga tirado en el suelo */}
          <ellipse cx="865" cy="1495" rx="34" ry="18" fill={isNeg ? "#1e293b" : "#cbd5e1"} stroke={OUTLINE} strokeWidth="3.5" opacity="0.75" />
        </g>

        {/* Grafiti enorme en la pared central: ABANDONED BY DISNEY */}
        {showWallGraffiti && (
          <g transform="translate(540, 620)">
            {/* Halo sutil de linterna sobre el muro para máxima legibilidad antes del negativo */}
            {!isNeg && (
              <ellipse cx="0" cy="20" rx="340" ry="185" fill="#fef3c7" opacity="0.16" />
            )}
            <text
              x="0"
              y="-15"
              textAnchor="middle"
              fill={graffitiCol}
              fontFamily="Impact, 'Arial Black', sans-serif"
              fontSize="58"
              letterSpacing="4"
              opacity={isNeg ? 0.95 : 0.85}
            >
              ABANDONED BY
            </text>
            <text
              x="0"
              y="62"
              textAnchor="middle"
              fill={graffitiCol}
              fontFamily="Impact, 'Arial Black', sans-serif"
              fontSize="82"
              letterSpacing="7"
              opacity={isNeg ? 0.98 : 0.88}
            >
              DISNEY
            </text>
            <g stroke={graffitiCol} strokeWidth="5" strokeLinecap="round" opacity="0.78">
              <line x1="-175" y1="68" x2="-175" y2="132" />
              <line x1="-45" y1="70" x2="-45" y2="148" />
              <line x1="95" y1="68" x2="95" y2="122" />
            </g>
          </g>
        )}

        {/* Puerta metálica pesada de entrada "CHARACTER PREP 1" abriéndose en perspectiva */}
        {open < 0.98 && (
          <g>
            {/* Marco de acero pesado */}
            <rect x="210" y="370" width="660" height="1095" fill="none" stroke={isNeg ? "#38bdf8" : "#1f242c"} strokeWidth="26" />
            {/* Hoja de puerta girando hacia la izquierda según open (0..1) */}
            <g transform={`translate(222, 382) scale(${Math.max(0.06, 1 - open * 0.94)}, 1)`}>
              <rect x="0" y="0" width="636" height="1070" fill={doorFace} stroke={OUTLINE} strokeWidth="6" />
              {/* Remaches y paneles metálicos */}
              <rect x="44" y="48" width="548" height="440" rx="6" fill="none" stroke={OUTLINE} strokeWidth="4" opacity="0.6" />
              <rect x="44" y="540" width="548" height="470" rx="6" fill="none" stroke={OUTLINE} strokeWidth="4" opacity="0.6" />
              {/* Manija metálica oxidada */}
              <rect x="556" y="520" width="38" height="120" rx="6" fill="#71717a" stroke={OUTLINE} strokeWidth="3.5" />
              <rect x="520" y="562" width="56" height="22" rx="5" fill="#94a3b8" stroke={OUTLINE} strokeWidth="3" />
              {/* Placa oficial CHARACTER PREP 1 */}
              <g transform="translate(318, 260)">
                <rect x="-230" y="-70" width="460" height="140" rx="10" fill={doorSignBg} stroke={OUTLINE} strokeWidth="5" />
                <rect x="-214" y="-56" width="428" height="112" rx="6" fill="none" stroke={doorSignText} strokeWidth="3" />
                <text x="0" y="-8" textAnchor="middle" fill={doorSignText} fontFamily="Arial Black, sans-serif" fontSize="34" fontWeight="900" letterSpacing="2">
                  CHARACTER PREP 1
                </text>
                <text x="0" y="34" textAnchor="middle" fill={isNeg ? "#1e3a8a" : "#991b1b"} fontFamily="Consolas, monospace" fontSize="22" fontWeight="700" letterSpacing="3">
                  AUTHORIZED PERSONNEL ONLY
                </text>
              </g>
            </g>
          </g>
        )}

        {/* Motas de polvo flotando en el aire del vestuario */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
          const px = ((i * 139 + frame * 0.7) % 980) + 50;
          const py = 380 + ((i * 173 + Math.sin(frame * 0.05 + i) * 32) % 980);
          return (
            <circle
              key={`cpd-${i}`}
              cx={px}
              cy={py}
              r={2.5 + (i % 3)}
              fill={isNeg ? "#7dd3fc" : "#fef3c7"}
              opacity={0.28 + 0.2 * Math.sin(frame * 0.12 + i)}
            />
          );
        })}
      </g>
    );
  };

  return (
    <g>
      <defs>
        <clipPath id="negSweepClip">
          <rect x="0" y="0" width={sweepX} height="1920" />
        </clipPath>
      </defs>
      {/* Capa base normal en penumbra */}
      {renderRoomContent(false)}
      {/* Capa invertida Foto-Negativa revelada con barrido clip-path */}
      {inv > 0.005 && (
        <g clipPath="url(#negSweepClip)">
          {renderRoomContent(true)}
        </g>
      )}
      {/* Línea brillante del frente de onda del cambio de lente Foto-Negativo */}
      {inv > 0.01 && inv < 0.99 && (
        <g>
          <rect x={sweepX - 18} y="0" width="36" height="1920" fill="#38bdf8" opacity="0.35" />
          <line x1={sweepX} y1="0" x2={sweepX} y2="1920" stroke="#fef08a" strokeWidth="5" />
        </g>
      )}
    </g>
  );
};

// =============================================================================
// 3. FNATI MONITOR WALL (Cuadrícula Chaos -> Snap de 4 cámaras CRT)
// =============================================================================
export interface FnatiMonitorWallProps {
  /** 0 = caos disperso/rotado, 1 = cuadrícula CRT bloqueada (Chaos -> Snap) */
  snapProgress?: number;
  /** En qué cámara aparece la silueta de Photo-Negative Mickey */
  activeCam?: 1 | 2 | 3 | 4;
  frameOverride?: number;
}

export const FnatiMonitorWall: React.FC<FnatiMonitorWallProps> = ({
  snapProgress = 1,
  activeCam = 4,
  frameOverride,
}) => {
  const ctxFrame = useCurrentFrame();
  const frame = frameOverride ?? ctxFrame;
  const s = Math.max(0, Math.min(1, snapProgress));
  const recOn = Math.floor(frame / 15) % 2 === 0;
  const scanOffset = (frame * 5) % 240;

  const cams = [
    {
      id: 1,
      label: "CAM 01 · ENTRANCE",
      tx: 115,
      ty: 530,
      chaosX: -140,
      chaosY: -180,
      chaosRot: -22,
    },
    {
      id: 2,
      label: "CAM 02 · STAFF AREA",
      tx: 555,
      ty: 530,
      chaosX: 165,
      chaosY: -135,
      chaosRot: 19,
    },
    {
      id: 3,
      label: "CAM 03 · FREEZER",
      tx: 115,
      ty: 870,
      chaosX: -155,
      chaosY: 160,
      chaosRot: 16,
    },
    {
      id: 4,
      label: "CAM 04 · CHAR PREP 1",
      tx: 555,
      ty: 870,
      chaosX: 150,
      chaosY: 190,
      chaosRot: -18,
    },
  ];

  return (
    <g>
      <defs>
        <linearGradient id="fnatiBg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#050b10" />
          <stop offset="50%" stopColor="#091520" />
          <stop offset="100%" stopColor="#04080c" />
        </linearGradient>
        <radialGradient id="fnatiScreenGlow" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#164e63" />
          <stop offset="70%" stopColor="#082433" />
          <stop offset="100%" stopColor="#04111a" />
        </radialGradient>
      </defs>

      {/* Fondo de oficina de seguridad nocturna */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#fnatiBg)" />
      {/* Paneles metálicos traseros y cables colgantes */}
      <g stroke="#112233" strokeWidth="3">
        <line x1="0" y1="470" x2="1080" y2="470" />
        <line x1="0" y1="1260" x2="1080" y2="1260" />
        <path d="M 140 240 Q 220 430 180 540" stroke="#0f172a" strokeWidth="10" fill="none" />
        <path d="M 930 220 Q 860 410 900 540" stroke="#0f172a" strokeWidth="10" fill="none" />
      </g>

      {/* Rótulo superior limpio: FIVE NIGHTS AT TREASURE ISLAND (Zona Segura y=340..465) */}
      <g transform={`translate(540, 415) scale(${0.86 + s * 0.14})`} opacity={0.35 + s * 0.65}>
        <rect x="-355" y="-58" width="710" height="114" rx="12" fill="#071522" stroke="#38bdf8" strokeWidth="3.5" />
        <rect x="-343" y="-46" width="686" height="90" rx="7" fill="none" stroke="#0e7490" strokeWidth="1.8" strokeDasharray="8 6" />
        <text x="0" y="-8" textAnchor="middle" fill="#7dd3fc" fontFamily="Consolas, monospace" fontSize="20" fontWeight="700" letterSpacing="5">
          SECURITY FEED · FANGAME CLASSIC
        </text>
        <text x="0" y="31" textAnchor="middle" fill="#f8fafc" fontFamily="Impact, 'Arial Black', sans-serif" fontSize="36" letterSpacing="2.5">
          FIVE NIGHTS AT TREASURE ISLAND
        </text>
      </g>

      {/* 4 Monitores CRT en cuadrícula Chaos -> Snap */}
      {cams.map((cam) => {
        const curX = cam.tx + cam.chaosX * (1 - s);
        const curY = cam.ty + cam.chaosY * (1 - s);
        const curRot = cam.chaosRot * (1 - s);
        const hasMickey = cam.id === activeCam;

        return (
          <g
            key={cam.id}
            transform={`translate(${curX + 205}, ${curY + 150}) rotate(${curRot}) translate(-205, -150)`}
          >
            {/* Carcasa pesada CRT */}
            <rect x="0" y="0" width="410" height="300" rx="18" fill="#18222d" stroke={OUTLINE} strokeWidth="5.5" />
            <rect x="14" y="14" width="382" height="234" rx="10" fill="#08131c" stroke="#334155" strokeWidth="3" />
            {/* Pantalla fosforescente cian-verde */}
            <rect x="22" y="22" width="366" height="218" rx="7" fill="url(#fnatiScreenGlow)" />

            {/* Arquitectura simple de cada habitación dentro del CRT */}
            <g stroke="#22d3ee" strokeWidth="2" opacity="0.28" fill="none">
              <line x1="22" y1="185" x2="388" y2="185" />
              <line x1="120" y1="22" x2="120" y2="185" />
              <line x1="295" y1="22" x2="295" y2="185" />
              <rect x="150" y="68" width="110" height="117" />
            </g>

            {/* Silueta inquietante de Photo-Negative Mickey en la cámara activa */}
            {hasMickey && (
              <g transform="translate(205, 138)">
                <ellipse cx="0" cy="0" rx="86" ry="74" fill="#38bdf8" opacity="0.18" />
                <circle cx="-38" cy="-42" r="22" fill="#dbeafe" stroke={OUTLINE} strokeWidth="2.5" />
                <circle cx="38" cy="-42" r="22" fill="#dbeafe" stroke={OUTLINE} strokeWidth="2.5" />
                <ellipse cx="0" cy="-6" rx="38" ry="36" fill="#dbeafe" stroke={OUTLINE} strokeWidth="2.5" />
                <ellipse cx="0" cy="0" rx="28" ry="26" fill="#6ec6ff" />
                {/* Ojos vacíos con puntos brillantes */}
                <ellipse cx="-10" cy="-10" rx="6.5" ry="11" fill="#040812" />
                <ellipse cx="10" cy="-10" rx="6.5" ry="11" fill="#040812" />
                <circle cx="-9" cy="-8" r="2.2" fill="#e0f7ff" />
                <circle cx="11" cy="-8" r="2.2" fill="#e0f7ff" />
                {/* Sonrisa oscura */}
                <path d="M -20 6 Q 0 18 20 6 Q 12 24 0 24 Q -12 24 -20 6 Z" fill="#040812" />
                {/* Hombros asomando */}
                <path d="M -52 74 C -48 34, 48 34, 52 74 Z" fill="#dbeafe" stroke={OUTLINE} strokeWidth="2.5" />
              </g>
            )}

            {/* Barra de escaneo CRT + estática sutil */}
            <rect x="22" y={22 + ((scanOffset + cam.id * 55) % 190)} width="366" height="18" fill="#38bdf8" opacity="0.14" />
            {hasMickey && (
              <rect x="22" y="22" width="366" height="218" rx="7" fill="none" stroke="#facc15" strokeWidth="3.5" opacity={recOn ? 0.9 : 0.35} />
            )}

            {/* Etiqueta CAM y punto REC */}
            <rect x="30" y="30" width="218" height="26" rx="4" fill="#040a10" opacity="0.78" />
            <text x="40" y="48" fill={hasMickey ? "#fde047" : "#7dd3fc"} fontFamily="Consolas, monospace" fontSize="15" fontWeight="700">
              {cam.label}
            </text>
            <circle cx="364" cy="43" r="6" fill={hasMickey && recOn ? "#ef4444" : "#15803d"} />

            {/* Botones y LEDs en el bisel inferior del monitor */}
            <rect x="26" y="262" width="110" height="18" rx="4" fill="#0f172a" />
            <circle cx="332" cy="271" r="6" fill={hasMickey ? "#ef4444" : "#22c55e"} />
            <circle cx="356" cy="271" r="6" fill="#38bdf8" opacity="0.6" />
            <circle cx="378" cy="271" r="6" fill="#475569" />
          </g>
        );
      })}

      {/* Consola de seguridad en la parte baja (bajo zona de subtítulos) */}
      <g transform="translate(0, 1460)">
        <path d="M 40 0 L 1040 0 L 1080 460 L 0 460 Z" fill="#101822" stroke={OUTLINE} strokeWidth="5" />
        <rect x="90" y="32" width="900" height="80" rx="8" fill="#091018" stroke="#1e293b" strokeWidth="3" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect
            key={`btn-${i}`}
            x={120 + i * 106}
            y="50"
            width="76"
            height="42"
            rx="6"
            fill={i === activeCam - 1 ? "#0284c7" : "#1e293b"}
            stroke={OUTLINE}
            strokeWidth="2.5"
          />
        ))}
      </g>
    </g>
  );
};

// =============================================================================
// 4. TREASURE ISLAND BASEMENT BG (Sótano Florida 2007 + Tocadiscos + Candado)
// =============================================================================
export interface TreasureIslandBasementBgProps {
  /** El disco de vinilo gira y emite ondas sonoras visibles */
  vinylSpin?: boolean;
  /** 0 = candado oxidado intacto, 1 = candado roto cayendo por gravedad */
  padlockBroken?: number;
  /** 0 = puerta trasera cerrada, 1 = entreabierta revelando oscuridad */
  backDoorOpen?: number;
  /** Mostrar cinta forense policial alrededor del hallazgo sombreado (sin gore) */
  showForensicTape?: boolean;
  /** Mostrar visor de cámara de mano REC 2007 */
  showCamcorderHud?: boolean;
  frameOverride?: number;
}

export const TreasureIslandBasementBg: React.FC<TreasureIslandBasementBgProps> = ({
  vinylSpin = true,
  padlockBroken = 0,
  backDoorOpen = 0.5,
  showForensicTape = false,
  showCamcorderHud = true,
  frameOverride,
}) => {
  const ctxFrame = useCurrentFrame();
  const frame = frameOverride ?? ctxFrame;
  const brk = Math.max(0, Math.min(1, padlockBroken));
  const recDot = Math.floor(frame / 14) % 2 === 0;
  const spinAngle = vinylSpin ? (frame * 6) % 360 : 0;

  return (
    <g>
      <defs>
        <linearGradient id="tiWall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#121417" />
          <stop offset="55%" stopColor="#1c1f21" />
          <stop offset="100%" stopColor="#101214" />
        </linearGradient>
        <linearGradient id="tiFloor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#141617" />
          <stop offset="100%" stopColor="#08090b" />
        </linearGradient>
        <radialGradient id="tiTorch" cx="50%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.16" />
          <stop offset="65%" stopColor="#78716c" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#07080a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* CAPA 1 (FONDO): Muros húmedos de concreto en Florida, moho y escalera */}
      <rect x="0" y="0" width="1080" height="1420" fill="url(#tiWall)" />
      <rect x="0" y="1420" width="1080" height="500" fill="url(#tiFloor)" stroke={OUTLINE} strokeWidth="4" />

      {/* Manchas de humedad y filtraciones de agua de Florida */}
      <g fill="#0c1210" opacity="0.52">
        <path d="M 90 220 Q 150 420 110 640 Q 80 420 90 220 Z" />
        <path d="M 920 180 Q 860 390 910 680 Q 960 440 920 180 Z" />
        <ellipse cx="320" cy="480" rx="135" ry="75" opacity="0.45" />
      </g>

      {/* Escalera de concreto bajando al sótano a la izquierda */}
      <g fill="#222629" stroke={OUTLINE} strokeWidth="3.5" opacity="0.85">
        <polygon points="0,380 210,380 210,450 0,450" />
        <polygon points="0,450 180,450 180,530 0,530" />
        <polygon points="0,530 150,530 150,620 0,620" />
        <polygon points="0,620 120,620 120,720 0,720" />
        <line x1="210" y1="300" x2="115" y2="660" stroke="#475569" strokeWidth="8" />
      </g>

      {/* Puerta metálica del fondo entreabierta de donde emerge retake_pale_suit */}
      <g transform="translate(560, 520)">
        {/* Vano negro profundo */}
        <rect x="0" y="0" width="320" height="890" fill="#030406" stroke="#27272a" strokeWidth="14" />
        {/* Hoja metálica abriéndose hacia dentro */}
        <g transform={`scale(${Math.max(0.18, 1 - backDoorOpen * 0.72)}, 1)`}>
          <rect x="0" y="0" width="320" height="890" fill="#2c3034" stroke={OUTLINE} strokeWidth="5" />
          <rect x="30" y="42" width="260" height="360" fill="none" stroke="#181a1d" strokeWidth="4" />
          <rect x="30" y="450" width="260" height="390" fill="none" stroke="#181a1d" strokeWidth="4" />
        </g>

        {/* Candado oxidado + cadena (se rompe y cae con gravedad según padlockBroken) */}
        <g
          transform={`translate(${295 + brk * 52}, ${465 + brk * brk * 430}) rotate(${brk * 135})`}
          opacity={1 - Math.max(0, brk - 0.85) * 3}
        >
          {/* Arco del candado (partido cuando brk > 0.1) */}
          <path
            d={brk > 0.1 ? "M -16 -24 C -16 -52, 8 -54, 14 -36" : "M -16 -20 C -16 -52, 16 -52, 16 -20"}
            stroke="#94a3b8"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
          />
          <rect x="-22" y="-20" width="44" height="46" rx="6" fill="#78350f" stroke={OUTLINE} strokeWidth="3.5" />
          <circle cx="0" cy="2" r="6" fill="#090c12" />
          <rect x="-2.5" y="4" width="5" height="12" fill="#090c12" />
        </g>
        {/* Chispas secas al romperse el candado */}
        {brk > 0.05 && brk < 0.45 && (
          <g stroke="#fde047" strokeWidth="3.5" strokeLinecap="round">
            <line x1="295" y1="455" x2="345" y2="410" />
            <line x1="295" y1="465" x2="360" y2="475" />
            <line x1="285" y1="448" x2="245" y2="405" />
          </g>
        )}
      </g>

      {/* CAPA 2 (MEDIO): Caja de madera con TOCADISCOS ANTIGUO girando solo + ondas sonoras */}
      <g transform="translate(155, 1020)">
        {/* Caja de madera vieja de almacén */}
        <rect x="0" y="130" width="275" height="270" rx="6" fill="#3b2b1e" stroke={OUTLINE} strokeWidth="5" />
        <line x1="0" y1="215" x2="275" y2="215" stroke="#241911" strokeWidth="5" />
        <line x1="0" y1="310" x2="275" y2="310" stroke="#241911" strokeWidth="5" />
        <line x1="25" y1="130" x2="25" y2="400" stroke="#241911" strokeWidth="4" />
        <line x1="250" y1="130" x2="250" y2="400" stroke="#241911" strokeWidth="4" />

        {/* Maletín tocadiscos vintage abierto */}
        <path d="M 18 130 L 38 18 L 242 18 L 258 130 Z" fill="#4a2824" stroke={OUTLINE} strokeWidth="4.5" />
        <rect x="26" y="88" width="224" height="44" rx="5" fill="#2e211f" stroke={OUTLINE} strokeWidth="4" />
        {/* Disco de vinilo girando en perspectiva */}
        <g transform="translate(132, 92)">
          <ellipse cx="0" cy="0" rx="84" ry="24" fill="#0d0f14" stroke="#334155" strokeWidth="3" />
          <ellipse cx="0" cy="0" rx="62" ry="17" fill="none" stroke="#1f2937" strokeWidth="2" />
          <ellipse cx="0" cy="0" rx="34" ry="10" fill="#b45309" stroke={OUTLINE} strokeWidth="2" />
          {/* Marca de giro en el vinilo */}
          <line
            x1="0"
            y1="0"
            x2={Math.cos((spinAngle * Math.PI) / 180) * 68}
            y2={Math.sin((spinAngle * Math.PI) / 180) * 18}
            stroke="#64748b"
            strokeWidth="2.5"
            opacity="0.7"
          />
          <circle cx="0" cy="0" r="4" fill="#e2e8f0" />
        </g>
        {/* Brazo y aguja apoyados sobre el disco */}
        <path d="M 228 92 L 222 68 L 166 94" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" fill="none" />
        <circle cx="228" cy="92" r="8" fill="#64748b" stroke={OUTLINE} strokeWidth="2.5" />

        {/* Ondas sonoras visibles saliendo del tocadiscos solo en la ruina */}
        {vinylSpin &&
          [0, 1, 2].map((w) => {
            const p = ((frame * 0.028 + w * 0.33) % 1);
            const r = 42 + p * 170;
            return (
              <path
                key={`wv-${w}`}
                d={`M ${135 - r * 0.65} ${50 - r * 0.55} Q 135 ${20 - r * 0.95} ${135 + r * 0.65} ${50 - r * 0.55}`}
                stroke="#fbbf24"
                strokeWidth="3.5"
                fill="none"
                opacity={(1 - p) * 0.72}
                strokeLinecap="round"
              />
            );
          })}
      </g>

      {/* Botargas arruinadas en el rincón derecho + opción de hallazgo forense limpio (SIN GORE) */}
      <g transform="translate(880, 1295)">
        {/* Silueta de botarga caída en sombra */}
        <path d="M -85 130 C -75 20, 45 10, 85 130 Z" fill="#181b1e" stroke={OUTLINE} strokeWidth="4" />
        <circle cx="-38" cy="40" r="24" fill="#23272b" stroke={OUTLINE} strokeWidth="3.5" />
        <circle cx="32" cy="36" r="24" fill="#23272b" stroke={OUTLINE} strokeWidth="3.5" />
        <ellipse cx="-2" cy="72" rx="40" ry="36" fill="#2b2f33" stroke={OUTLINE} strokeWidth="3.8" />
        {/* Nota colgada en el cuello si es el hallazgo forense */}
        {showForensicTape && (
          <g>
            <rect x="-18" y="96" width="38" height="28" rx="3" fill="#fef3c7" stroke={OUTLINE} strokeWidth="2.2" transform="rotate(-8)" />
            <line x1="-10" y1="106" x2="12" y2="104" stroke="#44403c" strokeWidth="2" />
            <line x1="-10" y1="114" x2="8" y2="112" stroke="#44403c" strokeWidth="2" />
          </g>
        )}
      </g>

      {/* Cinta policial forense diagonal amarilla (si showForensicTape está activo — CERO GORE) */}
      {showForensicTape && (
        <g transform="translate(540, 1140) rotate(-6)">
          <rect x="-600" y="-24" width="1200" height="48" fill="#eab308" stroke={OUTLINE} strokeWidth="3.5" opacity="0.92" />
          <text x="0" y="9" textAnchor="middle" fill="#090c12" fontFamily="Arial Black, sans-serif" fontSize="24" fontWeight="900" letterSpacing="4">
            EVIDENCIA POLICIAL · ESCENA CENSURADA · NO PASAR · EVIDENCIA POLICIAL
          </text>
        </g>
      )}

      {/* Luz tenue de linterna/cámara en el sótano */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#tiTorch)" />

      {/* CAPA 3 (PRIMER PLANO): Visor de cámara de mano miniDV (REC · 28 AGO 2007) */}
      {showCamcorderHud && (
        <g>
          {/* Esquinas de encuadre en Zona Segura */}
          <g stroke="#e2e8f0" strokeWidth="4" fill="none" opacity="0.65">
            <path d="M 88 345 L 88 308 L 132 308" />
            <path d="M 888 345 L 888 308 L 844 308" />
            <path d="M 88 1380 L 88 1418 L 132 1418" />
            <path d="M 888 1380 L 888 1418 L 844 1418" />
          </g>
          {/* Etiqueta REC 2007 */}
          <g transform="translate(108, 324)">
            <circle cx="14" cy="14" r="9" fill={recDot ? "#ef4444" : "#7f1d1d"} />
            <text x="34" y="21" fill="#f8fafc" fontFamily="Consolas, monospace" fontSize="24" fontWeight="700" letterSpacing="2">
              REC · 28 AGO 2007
            </text>
          </g>
          {/* Indicador de batería 2007 */}
          <g transform="translate(760, 326)">
            <rect x="0" y="0" width="66" height="28" rx="4" fill="none" stroke="#e2e8f0" strokeWidth="3" />
            <rect x="66" y="8" width="6" height="12" fill="#e2e8f0" />
            <rect x="5" y="5" width="18" height="18" fill="#ef4444" />
            <rect x="27" y="5" width="16" height="18" fill="#eab308" opacity="0.65" />
          </g>
        </g>
      )}
    </g>
  );
};
