import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

/**
 * CaveCrossSectionRig.tsx — Estándar v12 (Ted the Caver / El Espeleólogo)
 *
 * 1) MysteryCaveBlueprint: Corte transversal subterráneo estilo Rayos X / Blueprint
 *    de espeleología en 2.5D desde el árbol de superficie hasta el pasaje de 45°.
 * 2) FloydTombTightCrawl: Primer plano claustrofóbico lateral con Ted atrapado
 *    entre losas de caliza, cotas animadas cerrándose a 20 cm, respiración/exhalación
 *    visible y polvo cayendo a centímetros del rostro.
 */

export interface MysteryCaveBlueprintProps {
  /** Progreso del marcador luminoso recorriendo la ruta subterránea (0..1) */
  routeProgress?: number;
  /** Progreso del haz escáner horizontal de Rayos X (0..1) */
  scannerProgress?: number;
  /** Resalta la roca redonda movida y el pasaje de 45° en verde glowstick */
  highlightBoulderMoved?: boolean;
  /** Opacidad de etiquetas de cota/profundidad */
  showLabels?: boolean;
  frameOverride?: number;
}

export const MysteryCaveBlueprint: React.FC<MysteryCaveBlueprintProps> = ({
  routeProgress = 0.65,
  scannerProgress = 0.4,
  highlightBoulderMoved = false,
  showLabels = true,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const pRoute = Math.max(0, Math.min(1, routeProgress));
  const pScan = Math.max(0, Math.min(1, scannerProgress));
  const scanY = 260 + pScan * 1160;
  const pulse = 0.72 + 0.28 * Math.sin(frame * 0.16);

  // Puntos clave de la ruta espeleológica (en espacio 1080x1920, centrado en zona segura)
  const routePts: Array<[number, number]> = [
    [220, 395], // Árbol anclaje en superficie
    [262, 435], // Boca del pozo
    [262, 745], // Fondo del pozo 15m
    [405, 810], // Pasaje inicial
    [535, 855], // Agujero tamaño puño / La Tumba de Floyd
    [665, 868], // Estrechamiento 20 cm
    [775, 955], // Sala Grande (Jeroglíficos + Roca Redonda)
    [825, 1135], // Túnel liso oculto 45°
  ];

  // Interpolar posición actual del marcador luminoso sobre los segmentos
  const totalSegs = routePts.length - 1;
  const scaled = pRoute * totalSegs;
  const segIdx = Math.min(totalSegs - 1, Math.floor(scaled));
  const segT = scaled - segIdx;
  const markerX =
    routePts[segIdx][0] + (routePts[segIdx + 1][0] - routePts[segIdx][0]) * segT;
  const markerY =
    routePts[segIdx][1] + (routePts[segIdx + 1][1] - routePts[segIdx][1]) * segT;

  const routePathD = routePts
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt[0]} ${pt[1]}`)
    .join(" ");

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="1080"
      height="1920"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="bpBgGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#071019" />
          <stop offset="35%" stopColor="#0b1724" />
          <stop offset="100%" stopColor="#050a10" />
        </linearGradient>
        <linearGradient id="strataTopGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b2a38" />
          <stop offset="100%" stopColor="#101a24" />
        </linearGradient>
        <linearGradient id="strataDeepGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#161f2b" />
          <stop offset="60%" stopColor="#0e141d" />
          <stop offset="100%" stopColor="#070a0f" />
        </linearGradient>
        <linearGradient id="xrayBeamGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
          <stop offset="48%" stopColor="#38bdf8" stopOpacity="0.28" />
          <stop offset="50%" stopColor="#e0f2fe" stopOpacity="0.92" />
          <stop offset="52%" stopColor="#38bdf8" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="chamberGlowGrad" cx="50%" cy="50%" r="55%">
          <stop
            offset="0%"
            stopColor={highlightBoulderMoved ? "#3dff7a" : "#f59e0b"}
            stopOpacity="0.34"
          />
          <stop offset="100%" stopColor="#050a10" stopOpacity="0" />
        </radialGradient>
        <filter id="bpGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Fondo técnico Blueprint subterráneo */}
      <rect width="1080" height="1920" fill="url(#bpBgGrad)" />

      {/* Cuadrícula geológica de fondo (Blueprint grid) */}
      <g stroke="#1e3a5f" strokeWidth="1" opacity="0.32">
        {Array.from({ length: 18 }).map((_, i) => (
          <line key={`v-${i}`} x1={60 * (i + 1)} y1="240" x2={60 * (i + 1)} y2="1480" />
        ))}
        {Array.from({ length: 21 }).map((_, i) => (
          <line key={`h-${i}`} x1="50" y1={260 + 60 * i} x2="940" y2={260 + 60 * i} />
        ))}
      </g>

      {/* Encabezado técnico en Zona Segura (y ~ 305) */}
      <g opacity="0.9">
        <rect x="84" y="294" width="380" height="34" rx="4" fill="#0c1c2c" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="98" y="317" fill="#7dd3fc" fontFamily="monospace" fontSize="16" fontWeight="700" letterSpacing="1.5">
          SEC. GEOLÓGICA · CUEVA MISTERIOSA
        </text>
        <text x="895" y="317" textAnchor="end" fill="#94a3b8" fontFamily="monospace" fontSize="15">
          ESC 1:150 · RAYOS X
        </text>
      </g>

      {/* Terreno superficial y cielo nocturno */}
      <path
        d="M 64 432 Q 150 408 232 424 L 246 432 L 284 432 L 325 418 Q 520 398 720 422 L 908 416 L 908 1420 L 64 1420 Z"
        fill="url(#strataDeepGrad)"
        stroke="#38bdf8"
        strokeWidth="2"
        strokeOpacity="0.45"
      />

      {/* Estratos rocosos internos (capas sedimentarias detalladas) */}
      <g fill="none" stroke="#334155" strokeWidth="1.6" opacity="0.55">
        <path d="M 64 510 Q 170 495 245 516 M 286 512 Q 490 486 680 512 L 908 502" />
        <path d="M 64 600 Q 160 618 244 598 M 288 606 Q 480 584 710 616 L 908 604" />
        <path d="M 64 705 Q 155 690 242 712 M 292 708 Q 515 685 735 720 L 908 708" />
        <path d="M 64 820 Q 190 835 315 820 M 700 818 Q 805 804 908 824" />
        <path d="M 64 955 Q 245 934 455 968 M 840 960 L 908 952" />
        <path d="M 64 1090 Q 320 1118 590 1086 M 855 1096 L 908 1090" />
        <path d="M 64 1230 Q 350 1205 640 1245 L 908 1228" />
      </g>

      {/* Estrato superior más claro (suelo/caliza superficial) */}
      <path
        d="M 64 432 Q 150 408 232 424 L 246 432 L 246 496 L 64 496 Z"
        fill="url(#strataTopGrad)"
        opacity="0.7"
      />
      <path
        d="M 284 432 L 325 418 Q 520 398 720 422 L 908 416 L 908 494 L 284 494 Z"
        fill="url(#strataTopGrad)"
        opacity="0.7"
      />

      {/* Fracturas tectónicas en la roca (detalles geológicos Blueprint) */}
      <g stroke="#475569" strokeWidth="1.3" opacity="0.55" fill="none">
        <path d="M 118 530 L 146 565 L 138 612 L 165 654" />
        <path d="M 365 462 L 392 522 L 378 564 L 408 618" />
        <path d="M 555 445 L 542 508 L 570 558 L 552 630" />
        <path d="M 758 468 L 784 534 L 764 585 L 792 645" />
        <path d="M 162 885 L 198 945 L 185 1018 L 222 1066" />
        <path d="M 412 975 L 444 1045 L 428 1112 L 465 1170" />
        <path d="M 612 1020 L 638 1088 L 622 1152" />
      </g>

      {/* Árbol de anclaje en la superficie */}
      <g>
        <path
          d="M 206 420 L 208 352 Q 204 332 184 316 M 224 422 L 222 350 Q 226 328 248 314"
          stroke="#94a3b8"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 215 358 L 215 304 M 215 338 L 188 320 M 215 334 L 242 318 M 196 312 L 176 306 M 234 314 L 254 304"
          stroke="#64748b"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Raíces subterráneas en Rayos X */}
        <path
          d="M 210 422 Q 186 452 152 468 M 216 422 Q 214 460 198 486 M 222 422 Q 242 448 250 470"
          stroke="#475569"
          strokeWidth="2.2"
          strokeDasharray="4 3"
          fill="none"
        />
        {/* Nudo de cuerda alrededor del tronco bajando por el pozo 15m */}
        <ellipse cx="215" cy="396" rx="14" ry="5" fill="none" stroke="#f59e0b" strokeWidth="3.5" />
        <path
          d="M 225 398 Q 258 408 262 436 L 262 745"
          stroke="#f59e0b"
          strokeWidth="3"
          strokeDasharray="6 3"
          fill="none"
        />
      </g>

      {/* CAVIDAD SUBTERRÁNEA RECORTADA (Pozo 15m -> Pasaje -> La Tumba de Floyd 20cm -> Sala Grande -> Túnel 45°) */}
      <path
        d="
          M 244 430
          L 240 530 L 234 645 L 228 742
          Q 226 782 268 796
          L 360 822 L 458 846 L 516 856
          L 578 864 L 682 868
          L 704 888
          Q 708 935 718 982
          Q 734 1032 778 1036
          L 818 1138 L 866 1192 L 888 1170
          L 836 1110 L 804 1020
          Q 854 996 862 945
          Q 866 888 815 860
          Q 766 840 712 852
          L 682 856 L 578 852 L 520 840
          L 462 812 L 380 778 L 296 742
          L 288 640 L 284 532 L 284 430 Z
        "
        fill="#04070d"
        stroke="#38bdf8"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Sombra interior 2.5D de las paredes de la caverna */}
      <path
        d="M 248 435 L 244 745 L 368 810 L 525 848 L 690 862 L 732 985 L 824 1136"
        stroke="#0f2942"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
        opacity="0.55"
      />

      {/* Brillo ambiental en la Sala Grande */}
      <circle cx="786" cy="942" r="110" fill="url(#chamberGlowGrad)" />

      {/* Mini jeroglíficos en la pared izquierda de la Sala Grande */}
      <g stroke="#f59e0b" strokeWidth="1.8" opacity="0.82" fill="none">
        <circle cx="738" cy="918" r="4.5" />
        <path d="M 738 923 L 738 937 M 731 928 L 745 928 M 738 937 L 732 946 M 738 937 L 744 946" />
        <path d="M 752 912 L 762 922 L 752 932 M 756 912 L 766 922" />
      </g>

      {/* Enorme roca redonda en la Sala Grande (se mueve si highlightBoulderMoved) */}
      <g transform={`translate(${highlightBoulderMoved ? -26 : 0}, ${highlightBoulderMoved ? -10 : 0})`}>
        <ellipse
          cx="812"
          cy="996"
          rx="24"
          ry="20"
          fill="#2d3748"
          stroke={highlightBoulderMoved ? "#3dff7a" : "#94a3b8"}
          strokeWidth="2.4"
        />
        <path d="M 796 992 Q 810 982 826 994" stroke="#64748b" strokeWidth="1.6" fill="none" />
      </g>

      {/* Resplandor verde en el pasaje oculto a 45° */}
      <path
        d="M 800 1020 L 872 1178"
        stroke={highlightBoulderMoved ? "#3dff7a" : "#ef4444"}
        strokeWidth={highlightBoulderMoved ? "6" : "3"}
        strokeDasharray={highlightBoulderMoved ? "none" : "6 5"}
        opacity={highlightBoulderMoved ? 0.85 * pulse : 0.65}
        filter="url(#bpGlow)"
      />

      {/* Línea de ruta espeleológica animada */}
      <path
        d={routePathD}
        fill="none"
        stroke="#38bdf8"
        strokeWidth="2.2"
        strokeDasharray="8 6"
        opacity="0.55"
      />

      {/* Escala vertical del Pozo 15m */}
      <g stroke="#7dd3fc" strokeWidth="1.6" opacity="0.88">
        <line x1="176" y1="435" x2="176" y2="755" />
        <line x1="166" y1="435" x2="186" y2="435" />
        <line x1="166" y1="755" x2="186" y2="755" />
        <line x1="171" y1="542" x2="181" y2="542" />
        <line x1="171" y1="648" x2="181" y2="648" />
      </g>

      {/* Marcadores técnicos y cotas (LA TUMBA DE FLOYD, 20 CM, SALA GRANDE, 45°) */}
      {showLabels && (
        <g fontFamily="monospace" fontWeight="700">
          {/* Pozo 15m */}
          <rect x="82" y="576" width="84" height="28" rx="3" fill="#091524" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="124" y="595" textAnchor="middle" fill="#bae6fd" fontSize="14">
            POZO 15M
          </text>

          {/* LA TUMBA DE FLOYD (marca roja de peligro) */}
          <circle cx="535" cy="856" r={10 + 4 * pulse} fill="none" stroke="#ef4444" strokeWidth="2.2" opacity="0.85" />
          <circle cx="535" cy="856" r="4.5" fill="#ef4444" />
          <path d="M 535 842 L 535 768 L 560 768" stroke="#ef4444" strokeWidth="1.8" fill="none" />
          <rect x="440" y="730" width="236" height="34" rx="4" fill="#2a090d" stroke="#ef4444" strokeWidth="1.8" />
          <text x="558" y="752" textAnchor="middle" fill="#fca5a5" fontSize="15" letterSpacing="1">
            LA TUMBA DE FLOYD
          </text>

          {/* Cota técnica 20 CM */}
          <g stroke="#f59e0b" strokeWidth="2">
            <line x1="634" y1="816" x2="634" y2="852" />
            <line x1="634" y1="870" x2="634" y2="914" />
            <polygon points="634,852 629,843 639,843" fill="#f59e0b" />
            <polygon points="634,870 629,879 639,879" fill="#f59e0b" />
          </g>
          <rect x="572" y="918" width="114" height="32" rx="4" fill="#271907" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="629" y="939" textAnchor="middle" fill="#fde68a" fontSize="17">
            20 CM
          </text>

          {/* SALA GRANDE */}
          <rect x="692" y="782" width="174" height="30" rx="4" fill="#0d1b2a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="779" y="802" textAnchor="middle" fill="#e0f2fe" fontSize="14">
            SALA GRANDE
          </text>

          {/* PASAJE OCULTO 45° */}
          <rect
            x="604"
            y="1126"
            width="196"
            height="34"
            rx="4"
            fill={highlightBoulderMoved ? "#052e16" : "#220a0d"}
            stroke={highlightBoulderMoved ? "#3dff7a" : "#ef4444"}
            strokeWidth="1.8"
          />
          <text
            x="702"
            y="1148"
            textAnchor="middle"
            fill={highlightBoulderMoved ? "#86efac" : "#fca5a5"}
            fontSize="14"
          >
            TÚNEL OCULTO · 45°
          </text>
          <line
            x1="800"
            y1="1143"
            x2="835"
            y2="1143"
            stroke={highlightBoulderMoved ? "#3dff7a" : "#ef4444"}
            strokeWidth="1.8"
          />
        </g>
      )}

      {/* Marcador luminoso animado recorriendo el túnel */}
      <g filter="url(#bpGlow)">
        <circle cx={markerX} cy={markerY} r={14 + 5 * pulse} fill="#38bdf8" opacity="0.26" />
        <circle cx={markerX} cy={markerY} r="7" fill="#fef08a" stroke="#090c12" strokeWidth="2" />
      </g>

      {/* Haz horizontal de escáner forense Rayos X */}
      <g opacity={pScan > 0.01 && pScan < 0.99 ? 0.9 : 0}>
        <rect x="64" y={scanY - 38} width="844" height="76" fill="url(#xrayBeamGrad)" />
        <line x1="64" y1={scanY} x2="908" y2={scanY} stroke="#e0f2fe" strokeWidth="2" opacity="0.88" />
        <rect x="82" y={scanY - 30} width="166" height="22" rx="3" fill="#071320" fillOpacity="0.86" stroke="#38bdf8" strokeWidth="1" />
        <text
          x="165"
          y={scanY - 14}
          textAnchor="middle"
          fill="#bae6fd"
          fontFamily="monospace"
          fontSize="13"
          fontWeight="700"
        >
          PROFUNDIDAD -{Math.round(interpolate(pScan, [0, 1], [0, 42]))}M
        </text>
      </g>
    </svg>
  );
};

export interface FloydTombTightCrawlProps {
  /** Progreso del avance arrastrándose dentro de los 20 cm (0..1) */
  crawlProgress?: number;
  /** Progreso del cierre de cotas técnicas 20 cm (0..1) */
  squeezeCaliper?: number;
  /** Muestra vaho/exhalación visible de aire al vaciar los pulmones */
  exhaleIntensity?: number;
  frameOverride?: number;
}

export const FloydTombTightCrawl: React.FC<FloydTombTightCrawlProps> = ({
  crawlProgress = 0.5,
  squeezeCaliper = 1,
  exhaleIntensity = 1,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const pCrawl = Math.max(0, Math.min(1, crawlProgress));
  const pCaliper = Math.max(0, Math.min(1, squeezeCaliper));

  // Desplazamiento horizontal de Ted + compresión rítmica del pecho al exhalar
  const tedX = interpolate(pCrawl, [0, 1], [-120, 110]);
  const exhaleWave = Math.sin(frame * 0.14); // -1 = exhalado plano, +1 = pecho apretado contra la losa
  const chestDrop = exhaleWave * 8 * exhaleIntensity;
  const rockPress = interpolate(pCaliper, [0, 1], [68, 0]);
  const topSlabY = 824 - rockPress;
  const botSlabY = 1022 + rockPress;

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="1080"
      height="1920"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="crawlVoidGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#070608" />
          <stop offset="55%" stopColor="#120f12" />
          <stop offset="100%" stopColor="#1b1512" />
        </linearGradient>
        <linearGradient id="slabTopGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0c0a0d" />
          <stop offset="70%" stopColor="#26201f" />
          <stop offset="100%" stopColor="#4c403a" />
        </linearGradient>
        <linearGradient id="slabBotGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a3e38" />
          <stop offset="28%" stopColor="#26201f" />
          <stop offset="100%" stopColor="#0b090c" />
        </linearGradient>
        <radialGradient id="crawlLampCone" cx="10%" cy="50%" r="85%">
          <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.65" />
          <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#09070a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Vacío de la grieta interior */}
      <rect width="1080" height="1920" fill="url(#crawlVoidGrad)" />

      {/* Pared rocosa del fondo del pasaje (capa 3) */}
      <g opacity="0.65">
        <path
          d="M 0 740 L 140 760 L 290 748 L 460 774 L 640 755 L 820 778 L 1080 752 L 1080 1070 L 820 1052 L 620 1068 L 410 1044 L 180 1065 L 0 1048 Z"
          fill="#1b1718"
        />
        <path
          d="M 90 830 Q 260 812 430 842 T 780 828 T 1040 844"
          stroke="#352d2a"
          strokeWidth="4"
          fill="none"
        />
        <path
          d="M 60 950 Q 250 970 460 944 T 850 962 T 1060 945"
          stroke="#2d2624"
          strokeWidth="5"
          fill="none"
        />
      </g>

      {/* Haz de linterna empujada delante de Ted iluminando el túnel estrecho */}
      <ellipse cx={690 + tedX * 0.6} cy="905" rx="340" ry="130" fill="url(#crawlLampCone)" />

      {/* TED ARRASTRÁNDOSE COMPRIMIDO EN PRIMER PLANO LATERAL (SIN CASCO) */}
      <g transform={`translate(${tedX}, 0)`}>
        {/* Sombra de contacto sobre la losa inferior */}
        <ellipse cx="470" cy={botSlabY - 6} rx="270" ry="16" fill="#050406" opacity="0.72" />

        {/* Piernas traseras flexionadas empujando con botas contra la roca */}
        <path
          d={`M 128 ${botSlabY - 34} L 228 ${botSlabY - 48} L 320 ${botSlabY - 38}`}
          stroke="#090c12"
          strokeWidth="44"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d={`M 128 ${botSlabY - 34} L 228 ${botSlabY - 48} L 320 ${botSlabY - 38}`}
          stroke="#2b302a"
          strokeWidth="35"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Rodillera táctica rozando la piedra */}
        <rect x="212" y={botSlabY - 48} width="28" height="22" rx="7" fill="#18181b" stroke="#090c12" strokeWidth="3.2" />
        {/* Bota apoyada haciendo palanca */}
        <path
          d={`M 96 ${botSlabY - 56} L 138 ${botSlabY - 52} L 142 ${botSlabY - 14} L 102 ${botSlabY - 14} Z`}
          fill="#2c221b"
          stroke="#090c12"
          strokeWidth="4"
        />

        {/* Torso / Caja torácica aplastada comprimiéndose al exhalar aire */}
        <path
          d={`
            M 304 ${904 + chestDrop * 0.4}
            Q 432 ${876 + chestDrop} 556 ${896 + chestDrop * 0.5}
            L 560 ${botSlabY - 22}
            Q 432 ${botSlabY - 12} 302 ${botSlabY - 22} Z
          `}
          fill="#5e574c"
          stroke="#090c12"
          strokeWidth="4.8"
          strokeLinejoin="round"
        />
        {/* Sombra inferior y manchas de polvo calizo en la espalda */}
        <path
          d={`M 310 ${botSlabY - 52} L 554 ${botSlabY - 48} L 558 ${botSlabY - 22} L 304 ${botSlabY - 22} Z`}
          fill="#3d3830"
          opacity="0.82"
        />
        <ellipse cx="425" cy={906 + chestDrop * 0.6} rx="42" ry="11" fill="#d6ccc0" opacity="0.34" />
        {/* Correas del arnés aplastadas */}
        <path d={`M 392 ${890 + chestDrop * 0.7} L 396 ${botSlabY - 20}`} stroke="#18181b" strokeWidth="9" />
        <path d={`M 484 ${892 + chestDrop * 0.6} L 488 ${botSlabY - 20}`} stroke="#18181b" strokeWidth="9" />

        {/* Brazo delantero estirado hacia delante agarrando un saliente de roca */}
        <path
          d={`M 538 914 Q 638 892 ${734 + Math.sin(frame * 0.16) * 8} 916`}
          stroke="#090c12"
          strokeWidth="34"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M 538 914 Q 638 892 ${734 + Math.sin(frame * 0.16) * 8} 916`}
          stroke="#534d43"
          strokeWidth="25"
          strokeLinecap="round"
          fill="none"
        />
        {/* Mano enguantada aferrada */}
        <ellipse
          cx={742 + Math.sin(frame * 0.16) * 8}
          cy="918"
          rx="18"
          ry="13"
          fill="#262320"
          stroke="#090c12"
          strokeWidth="3.5"
        />
        {/* Linterna de mano empujada frente a su cara */}
        <g transform={`translate(${760 + Math.sin(frame * 0.16) * 6}, 920) rotate(3)`}>
          <rect x="0" y="-10" width="44" height="20" rx="4" fill="#ca8a04" stroke="#090c12" strokeWidth="3" />
          <rect x="38" y="-13" width="12" height="26" rx="3" fill="#27272a" stroke="#090c12" strokeWidth="2.6" />
          <ellipse cx="50" cy="0" rx="4" ry="10" fill="#fef9c3" />
        </g>

        {/* Cuello y cabeza tensa de Ted de costado (rostro sudoroso, sin casco) */}
        <rect x="550" y="924" width="36" height="32" rx="8" fill="#ba8e6b" stroke="#090c12" strokeWidth="4" />
        <ellipse cx="614" cy="942" rx="50" ry="42" fill="#e3be9e" stroke="#090c12" strokeWidth="4.5" />
        {/* Cabello revuelto polvoriento pegado al techo */}
        <path
          d="M 566 926 C 574 890, 646 892, 660 924 L 640 920 L 620 906 L 600 920 L 580 912 Z"
          fill="#3b281c"
          stroke="#090c12"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Ojo abierto por el pánico y la claustrofobia */}
        <ellipse cx="638" cy="938" rx="9.5" ry="10.5" fill="#f8fafc" stroke="#090c12" strokeWidth="3" />
        <circle cx="641" cy="938" r="3.8" fill="#090c12" />
        <circle cx="639" cy="935" r="1.5" fill="#ffffff" />
        <path d="M 624 922 L 650 927" stroke="#3b281c" strokeWidth="4" strokeLinecap="round" />
        {/* Rasguños y sudor en mejilla */}
        <line x1="608" y1="956" x2="626" y2="964" stroke="#991b1b" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 602 926 Q 598 938 602 942 Q 606 938 602 926 Z" fill="#cbd5e1" stroke="#090c12" strokeWidth="1.5" />
        {/* Boca abierta exhalando todo el aire */}
        <ellipse cx="642" cy="966" rx="8.5" ry="6.5" fill="#450a0a" stroke="#090c12" strokeWidth="2.8" />

        {/* Nube de vaho frío al exhalar */}
        {exhaleIntensity > 0.1 && (
          <g opacity={(0.2 + 0.35 * Math.max(0, -exhaleWave)) * exhaleIntensity}>
            <ellipse cx="676" cy="968" rx="26" ry="11" fill="#e2e8f0" />
            <ellipse cx="704" cy="964" rx="34" ry="14" fill="#cbd5e1" opacity="0.6" />
          </g>
        )}
      </g>

      {/* LOSA SUPERIOR DENTADA DE CALIZA (comprime a Ted desde arriba) */}
      <path
        d={`
          M 0 0 L 1080 0
          L 1080 ${topSlabY - 12}
          L 965 ${topSlabY + 14}
          L 835 ${topSlabY - 6}
          L 710 ${topSlabY + 28}
          L 585 ${topSlabY + 16}
          L 460 ${topSlabY + 42}
          L 340 ${topSlabY + 24}
          L 215 ${topSlabY + 38}
          L 110 ${topSlabY + 10}
          L 0 ${topSlabY + 26} Z
        `}
        fill="url(#slabTopGrad)"
        stroke="#09070a"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* Grietas y relieves en la losa superior */}
      <g stroke="#0e0c10" strokeWidth="3" fill="none" opacity="0.72">
        <path d="M 180 510 L 220 620 L 205 710 L 236 780" />
        <path d="M 480 460 L 452 595 L 485 695 L 462 795" />
        <path d="M 740 500 L 712 640 L 745 730" />
      </g>
      <path
        d={`M 40 ${topSlabY + 20} L 215 ${topSlabY + 34} L 460 ${topSlabY + 38} L 710 ${topSlabY + 24} L 965 ${topSlabY + 10}`}
        stroke="#8c7a6b"
        strokeWidth="3"
        opacity="0.52"
        fill="none"
      />

      {/* LOSA INFERIOR DENTADA DE CALIZA (piso opresivo) */}
      <path
        d={`
          M 0 ${botSlabY - 18}
          L 135 ${botSlabY - 6}
          L 275 ${botSlabY - 22}
          L 425 ${botSlabY - 10}
          L 575 ${botSlabY - 24}
          L 745 ${botSlabY - 8}
          L 915 ${botSlabY - 22}
          L 1080 ${botSlabY - 10}
          L 1080 1920 L 0 1920 Z
        `}
        fill="url(#slabBotGrad)"
        stroke="#09070a"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d={`M 20 ${botSlabY - 14} L 275 ${botSlabY - 18} L 575 ${botSlabY - 20} L 915 ${botSlabY - 18}`}
        stroke="#9b897a"
        strokeWidth="3"
        opacity="0.48"
        fill="none"
      />

      {/* Partículas de polvo cayendo a centímetros de su rostro */}
      <g fill="#d6ccc0">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const px = 220 + i * 95 + Math.sin(frame * 0.05 + i) * 14;
          const py = topSlabY + 30 + ((frame * (2.4 + (i % 3) * 0.8) + i * 37) % 210);
          return <circle key={i} cx={px} cy={py} r={2 + (i % 3)} opacity={0.45 + (i % 2) * 0.25} />;
        })}
      </g>

      {/* COTAS TÉCNICAS ANIMADAS ("20 CM") comprimiendo verticalmente */}
      <g opacity={interpolate(pCaliper, [0, 0.25], [0, 1], { extrapolateRight: "clamp" })}>
        {/* Línea de cota izquierda */}
        <line x1="126" y1={topSlabY + 34} x2="126" y2={botSlabY - 16} stroke="#f59e0b" strokeWidth="3.5" strokeDasharray="8 6" />
        <line x1="94" y1={topSlabY + 34} x2="164" y2={topSlabY + 34} stroke="#f59e0b" strokeWidth="4" />
        <line x1="94" y1={botSlabY - 16} x2="164" y2={botSlabY - 16} stroke="#f59e0b" strokeWidth="4" />
        <polygon points={`126,${topSlabY + 36} 118,${topSlabY + 54} 134,${topSlabY + 54}`} fill="#f59e0b" />
        <polygon points={`126,${botSlabY - 18} 118,${botSlabY - 36} 134,${botSlabY - 36}`} fill="#f59e0b" />

        {/* Etiqueta técnica 20 CM con 4 nodos de evidencia */}
        <g transform="translate(82, 560)">
          <rect x="0" y="0" width="248" height="72" rx="4" fill="#1a1106" fillOpacity="0.92" stroke="#f59e0b" strokeWidth="2.5" />
          <rect x="-5" y="-5" width="10" height="10" fill="#f59e0b" />
          <rect x="243" y="-5" width="10" height="10" fill="#f59e0b" />
          <rect x="-5" y="67" width="10" height="10" fill="#f59e0b" />
          <rect x="243" y="67" width="10" height="10" fill="#f59e0b" />
          <text x="124" y="34" textAnchor="middle" fill="#fde68a" fontFamily="monospace" fontSize="28" fontWeight="900">
            {Math.round(interpolate(pCaliper, [0, 1], [34, 20]))} CM
          </text>
          <text x="124" y="57" textAnchor="middle" fill="#fbbf24" fontFamily="monospace" fontSize="13" letterSpacing="1.4">
            LA TUMBA DE FLOYD
          </text>
        </g>
      </g>
    </svg>
  );
};
