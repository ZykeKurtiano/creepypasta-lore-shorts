import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

/**
 * FloydTombWorldRigs.tsx — Entornos Cavernosos 3 Capas + Whip Terrier (Estándar v12)
 *
 * 1) FistHoleWallBg: Pared de caliza en 3 capas, agujero ensanchándose (0->1),
 *    pila de escombros creciente, viento helado y barricada de piedras apilables.
 * 2) WhipTerrierRig: Jack Russell Terrier 2.5D tensa, pelaje erizado y cola baja.
 * 3) SecretChamberBg: Gran cámara subterránea con cristales, jeroglíficos antiguos,
 *    enorme roca redonda móvil (boulderMoved: 0->1 -> pasaje liso a 45° + cable aplastado)
 *    y cambio de lente ("headlamp" | "pitch_black" | "glowstick_green").
 * 4) CliffTreeRopeBg: Acantilado nocturno con tronco grueso y cuerda tensándose/cortándose.
 */

export interface FistHoleWallBgProps {
  /** 0 = agujero tamaño puño, 1 = grieta excavada de 20 cm */
  holeProgress?: number;
  /** Muestra corrientes animadas de viento helado saliendo del agujero */
  windActive?: boolean;
  /** 0 = abierto, 1 = bloqueado con barricada de piedras */
  barricadeProgress?: number;
  /** Pulso de ondas sonoras rojas del grito saliendo del túnel (0..1) */
  screamWaveIntensity?: number;
  frameOverride?: number;
}

export const FistHoleWallBg: React.FC<FistHoleWallBgProps> = ({
  holeProgress = 0.25,
  windActive = true,
  barricadeProgress = 0,
  screamWaveIntensity = 0,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const pHole = Math.max(0, Math.min(1, holeProgress));
  const pBarricade = Math.max(0, Math.min(1, barricadeProgress));
  const holeRx = interpolate(pHole, [0, 1], [38, 128]);
  const holeRy = interpolate(pHole, [0, 1], [32, 84]);
  const holeCx = 665;
  const holeCy = 915;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="caveWarmSpot" cx="58%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#5a4d45" />
          <stop offset="48%" stopColor="#2c2624" />
          <stop offset="100%" stopColor="#121014" />
        </radialGradient>
        <radialGradient id="holeAbyssGrad" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#020204" />
          <stop offset="72%" stopColor="#07060a" />
          <stop offset="100%" stopColor="#1b1619" />
        </radialGradient>
        <linearGradient id="floorStoneGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#352e2a" />
          <stop offset="40%" stopColor="#1d191a" />
          <stop offset="100%" stopColor="#0b090d" />
        </linearGradient>
      </defs>

      {/* CAPA 1: Roca caliza de fondo densa */}
      <rect width="1080" height="1920" fill="url(#caveWarmSpot)" />

      {/* Estratos y grietas de la pared rocosa */}
      <g fill="#211c1c" opacity="0.72">
        <path d="M 0 0 L 1080 0 L 1080 420 L 890 485 L 640 435 L 380 495 L 145 450 L 0 490 Z" />
        <path d="M 0 540 L 220 510 L 420 580 L 340 760 L 110 810 L 0 770 Z" />
        <path d="M 855 460 L 1080 430 L 1080 1180 L 905 1120 L 840 845 Z" />
      </g>
      <g stroke="#120f12" strokeWidth="4" fill="none" opacity="0.65">
        <path d="M 160 440 L 210 610 L 185 770 L 240 940" />
        <path d="M 420 470 L 470 640 L 445 810 L 495 1010" />
        <path d="M 820 490 L 790 675 L 835 840 L 805 1045" />
        <path d="M 90 660 Q 340 620 595 665 T 1020 635" />
        <path d="M 110 1055 Q 390 1025 660 1062 T 1040 1030" />
      </g>
      {/* Brillos minerales en aristas de caliza */}
      <g stroke="#78685c" strokeWidth="2.5" fill="none" opacity="0.38">
        <path d="M 220 512 L 420 582 M 855 462 L 840 845 M 446 812 L 496 1010" />
      </g>

      {/* Estalactitas superiores (Capa 2) */}
      <g fill="#191518" stroke="#0c0a0d" strokeWidth="4">
        <polygon points="90,0 165,0 132,330" />
        <polygon points="240,0 335,0 296,265" />
        <polygon points="520,0 605,0 562,290" />
        <polygon points="780,0 890,0 826,345" />
        <polygon points="940,0 1065,0 995,280" />
      </g>

      {/* Piso cavernoso inclinado */}
      <path
        d="M 0 1135 Q 290 1102 580 1126 Q 845 1148 1080 1110 L 1080 1920 L 0 1920 Z"
        fill="url(#floorStoneGrad)"
        stroke="#0a080c"
        strokeWidth="5"
      />

      {/* EL AGUJERO EN LA ROCA (tamaño puño -> grieta excavada) */}
      <g>
        {/* Borde astillado exterior por el taladro */}
        <ellipse
          cx={holeCx}
          cy={holeCy}
          rx={holeRx + 24}
          ry={holeRy + 20}
          fill="#3f3631"
          stroke="#141114"
          strokeWidth="5"
        />
        {/* Marcas radiales de cincel/broca alrededor */}
        {pHole > 0.12 && (
          <g stroke="#8a7a6c" strokeWidth="2.8" opacity={0.35 + pHole * 0.45}>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const ang = (i * Math.PI) / 4 + 0.25;
              const x1 = holeCx + Math.cos(ang) * (holeRx + 6);
              const y1 = holeCy + Math.sin(ang) * (holeRy + 6);
              const x2 = holeCx + Math.cos(ang) * (holeRx + 26);
              const y2 = holeCy + Math.sin(ang) * (holeRy + 22);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeLinecap="round" />;
            })}
          </g>
        )}
        {/* Interior negro abismal */}
        <ellipse
          cx={holeCx}
          cy={holeCy}
          rx={holeRx}
          ry={holeRy}
          fill="url(#holeAbyssGrad)"
          stroke="#050407"
          strokeWidth="6"
        />
      </g>

      {/* Pila creciente de escombros de roca bajo el agujero */}
      {pHole > 0.05 && (
        <g transform={`translate(0, ${interpolate(pHole, [0, 1], [65, 0])})`} opacity={interpolate(pHole, [0, 0.2], [0, 1], { extrapolateRight: "clamp" })}>
          <path
            d="M 490 1146 L 560 1078 L 650 1054 L 748 1072 L 835 1142 Z"
            fill="#342d29"
            stroke="#100d10"
            strokeWidth="4"
          />
          <polygon points="565,1122 612,1084 654,1116 602,1134" fill="#4f443d" stroke="#100d10" strokeWidth="3" />
          <polygon points="658,1112 710,1076 756,1112 708,1132" fill="#443a34" stroke="#100d10" strokeWidth="3" />
          <polygon points="614,1082 652,1060 688,1086 648,1100" fill="#5e5149" stroke="#100d10" strokeWidth="2.8" />
        </g>
      )}

      {/* Corrientes animadas de aire frío brotando del agujero */}
      {windActive && pBarricade < 0.7 && (
        <g fill="none" stroke="#bae6fd" strokeLinecap="round" opacity={0.42 * (1 - pBarricade)}>
          {[0, 1, 2, 3].map((i) => {
            const phase = ((frame * 6 + i * 75) % 280) / 280;
            const sx = holeCx - phase * 340;
            const sy = holeCy - 24 + i * 18 + Math.sin(phase * 6 + i) * 14;
            const len = 55 + (i % 2) * 35;
            return (
              <path
                key={i}
                d={`M ${sx} ${sy} Q ${sx - len * 0.5} ${sy - 12} ${sx - len} ${sy + 4}`}
                strokeWidth={3 - i * 0.4}
                opacity={Math.sin(phase * Math.PI)}
              />
            );
          })}
        </g>
      )}

      {/* Ondas sonoras rojas del grito desgarrador saliendo del túnel */}
      {screamWaveIntensity > 0.02 && (
        <g fill="none" stroke="#ef4444" opacity={screamWaveIntensity}>
          {[0, 1, 2, 3].map((i) => {
            const r = 45 + ((frame * 11 + i * 70) % 280);
            const alpha = Math.max(0, 1 - r / 320);
            return (
              <ellipse
                key={i}
                cx={holeCx}
                cy={holeCy}
                rx={r * 1.15}
                ry={r * 0.85}
                strokeWidth={6 - i}
                opacity={alpha * screamWaveIntensity}
              />
            );
          })}
        </g>
      )}

      {/* Barricada de piedras apilables tapando el agujero (Escena 2) */}
      {pBarricade > 0.02 && (
        <g>
          {[
            { cx: holeCx - 48, cy: holeCy + 34, rx: 52, ry: 38, t0: 0.0 },
            { cx: holeCx + 42, cy: holeCy + 36, rx: 56, ry: 40, t0: 0.18 },
            { cx: holeCx - 2, cy: holeCy + 2, rx: 64, ry: 46, t0: 0.36 },
            { cx: holeCx - 38, cy: holeCy - 30, rx: 48, ry: 34, t0: 0.56 },
            { cx: holeCx + 36, cy: holeCy - 26, rx: 50, ry: 36, t0: 0.74 },
          ].map((b, idx) => {
            const loc = Math.max(0, Math.min(1, (pBarricade - b.t0) / 0.25));
            if (loc <= 0) return null;
            const dropY = (1 - loc) * -220;
            return (
              <g key={idx} transform={`translate(0, ${dropY})`} opacity={Math.min(1, loc * 2)}>
                <ellipse
                  cx={b.cx}
                  cy={b.cy}
                  rx={b.rx}
                  ry={b.ry}
                  fill={idx % 2 === 0 ? "#4a403a" : "#3a312d"}
                  stroke="#0d0a0e"
                  strokeWidth="4.5"
                />
                <path
                  d={`M ${b.cx - b.rx * 0.55} ${b.cy - b.ry * 0.3} Q ${b.cx} ${b.cy - b.ry * 0.65} ${b.cx + b.rx * 0.5} ${b.cy - b.ry * 0.2}`}
                  stroke="#78695e"
                  strokeWidth="3"
                  fill="none"
                  opacity="0.55"
                />
              </g>
            );
          })}
        </g>
      )}

      {/* CAPA 3: Marco rocoso en primer plano (viñeta física cavernosa) */}
      <path d="M 0 0 L 115 0 L 65 560 L 105 1120 L 0 1320 Z" fill="#0d0b0f" opacity="0.88" />
      <path d="M 1080 0 L 965 0 L 1020 590 L 975 1140 L 1080 1360 Z" fill="#0d0b0f" opacity="0.88" />

      {/* Gotas de agua cayendo lentamente (micro-vida constante) */}
      <g fill="#94a3b8" opacity="0.55">
        {[132, 562, 826].map((dx, i) => {
          const dy = 335 + ((frame * (4.5 + i * 0.8) + i * 240) % 790);
          return <ellipse key={i} cx={dx} cy={dy} rx="2.8" ry="6.5" />;
        })}
      </g>
    </svg>
  );
};

export interface WhipTerrierRigProps {
  x?: number;
  y?: number;
  scale?: number;
  facing?: "left" | "right";
  /** Nivel de tensión/temblor sutil al mirar el agujero (0..1) */
  fearLevel?: number;
  frameOverride?: number;
}

export const WhipTerrierRig: React.FC<WhipTerrierRigProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  facing = "right",
  fearLevel = 0.85,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const flip = facing === "left" ? -1 : 1;
  // Micro-respiración tensa (NO screen shake)
  const chestPant = Math.sin(frame * 0.35) * 2.2 * fearLevel;
  const earTwitch = Math.sin(frame * 0.22) * 3 * fearLevel;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g transform={`translate(140, 0) scale(${flip}, 1) translate(-140, 0)`}>
        {/* Sombra de contacto firme en suelo */}
        <ellipse cx="140" cy="216" rx="76" ry="13" fill="#050407" opacity="0.62" />

        {/* Cola baja metida entre patas (postura de pánico animal) */}
        <path
          d="M 68 128 Q 40 144 46 174"
          stroke="#090c12"
          strokeWidth="15"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 68 128 Q 40 144 46 174"
          stroke="#ece7dc"
          strokeWidth="9.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Patas traseras tensas rígidas */}
        <path d="M 82 146 L 68 182 L 74 210" stroke="#090c12" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 82 146 L 68 182 L 74 210" stroke="#d9d2c5" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 96 148 L 86 184 L 94 212" stroke="#090c12" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 96 148 L 86 184 L 94 212" stroke="#f5f1e8" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Patas delanteras rígidas clavadas hacia delante */}
        <path d="M 170 146 L 176 182 L 182 210" stroke="#090c12" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 170 146 L 176 182 L 182 210" stroke="#d9d2c5" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 184 146 L 194 184 L 200 212" stroke="#090c12" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 184 146 L 194 184 L 200 212" stroke="#f5f1e8" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Cuerpo Jack Russell blanco con mancha marrón/negra y lomo erizado */}
        <path
          d={`
            M 68 128
            L 84 114 L 96 120 L 112 110 L 126 118 L 144 108 L 160 116 L 182 118
            C 202 120, 208 144, 192 158
            Q 138 ${168 + chestPant} 80 156
            C 62 152, 58 136, 68 128 Z
          `}
          fill="#f5f1e8"
          stroke="#090c12"
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        {/* Mancha marrón/negra característica en lomo */}
        <path
          d="M 98 117 Q 128 110 146 128 Q 134 146 106 142 Q 90 136 98 117 Z"
          fill="#6b4226"
          stroke="#1c1917"
          strokeWidth="2.2"
        />
        <ellipse cx="82" cy="134" rx="12" ry="9" fill="#1e1b18" />

        {/* Collar rojo oscuro */}
        <path d="M 176 114 Q 194 128 188 148" stroke="#991b1b" strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="195" cy="144" r="4.5" fill="#eab308" stroke="#090c12" strokeWidth="2" />

        {/* Cabeza Jack Russell mirando fijamente el agujero */}
        <g transform={`translate(0, ${chestPant * 0.4})`}>
          <path
            d="M 182 114 C 182 86, 218 82, 232 100 L 256 108 Q 262 116 254 126 L 226 132 Q 204 138 186 128 Z"
            fill="#f5f1e8"
            stroke="#090c12"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Mancha café alrededor del ojo */}
          <path d="M 194 92 Q 222 88 228 114 Q 208 122 194 112 Z" fill="#7c4a28" />
          {/* Oreja doblada hacia atrás en alerta */}
          <path
            d={`M 198 92 L ${174 - earTwitch * 0.4} ${76 + earTwitch * 0.3} L 182 108 Z`}
            fill="#5c361d"
            stroke="#090c12"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Ojo muy abierto paralizado de miedo */}
          <circle cx="222" cy="105" r="7.5" fill="#ffffff" stroke="#090c12" strokeWidth="2.4" />
          <circle cx="225" cy="105" r="3.4" fill="#090c12" />
          <circle cx="223.5" cy="103" r="1.3" fill="#ffffff" />
          {/* Trufa negra */}
          <ellipse cx="256" cy="113" rx="6" ry="4.5" fill="#111827" />
        </g>
      </g>
    </g>
  );
};

export interface SecretChamberBgProps {
  /** Modo de iluminación / cambio de lente dramático */
  lightMode?: "headlamp" | "pitch_black" | "glowstick_green";
  /** 0 = roca redonda tapando la pared, 1 = roca movida revelando pasaje liso a 45° + cable aplastado */
  boulderMoved?: number;
  /** Muestra el cable telefónico amarillo/negro tendido por el piso */
  showPhoneCable?: boolean;
  /** Posición opcional de la barra luminosa verde brillando en el suelo/túnel */
  glowStickPos?: { x: number; y: number; visible?: boolean };
  /** Progreso del barrido del haz del casco (0 = jeroglíficos izquierda, 1 = roca redonda derecha) */
  headlampAim?: number;
  frameOverride?: number;
}

export const SecretChamberBg: React.FC<SecretChamberBgProps> = ({
  lightMode = "headlamp",
  boulderMoved = 0,
  showPhoneCable = false,
  glowStickPos,
  headlampAim = 0.5,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const pMoved = Math.max(0, Math.min(1, boulderMoved));
  const pulse = 0.86 + 0.14 * Math.sin(frame * 0.18);

  const isBlack = lightMode === "pitch_black";
  const isGreen = lightMode === "glowstick_green";

  // Paleta reactiva al cambio de lente (cálido headlamp vs verde químico glowstick)
  const wallBase = isGreen ? "#0b1f14" : "#241e1c";
  const wallMid = isGreen ? "#133521" : "#3a302b";
  const wallHi = isGreen ? "#296943" : "#645348";
  const crystalCol = isGreen ? "#4ade80" : "#cbd5e1";

  const boulderShiftX = interpolate(pMoved, [0, 1], [0, -172]);
  const boulderShiftY = interpolate(pMoved, [0, 1], [0, 26]);
  const boulderRot = interpolate(pMoved, [0, 1], [0, -28]);

  const spotX = isGreen
    ? (glowStickPos?.x ?? 720)
    : interpolate(headlampAim, [0, 1], [290, 760]);
  const spotY = isGreen ? (glowStickPos?.y ?? 1020) : 870;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="chamberLightGrad" cx={`${(spotX / 1080) * 100}%`} cy={`${(spotY / 1920) * 100}%`} r="54%">
          <stop
            offset="0%"
            stopColor={isGreen ? "#3dff7a" : "#fde68a"}
            stopOpacity={isBlack ? 0 : isGreen ? 0.34 * pulse : 0.28}
          />
          <stop
            offset="48%"
            stopColor={isGreen ? "#15803d" : "#92400e"}
            stopOpacity={isBlack ? 0 : isGreen ? 0.16 : 0.12}
          />
          <stop offset="100%" stopColor="#040507" stopOpacity="0.94" />
        </radialGradient>
        <linearGradient id="chamberWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090a0d" />
          <stop offset="35%" stopColor={wallBase} />
          <stop offset="72%" stopColor={wallMid} />
          <stop offset="100%" stopColor="#09080c" />
        </linearGradient>
        <radialGradient id="boulder3dGrad" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor={isGreen ? "#3e7052" : "#78695e"} />
          <stop offset="55%" stopColor={isGreen ? "#1d3b29" : "#443a34"} />
          <stop offset="100%" stopColor="#121013" />
        </radialGradient>
        <linearGradient id="tunnel45Grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#020304" />
          <stop offset="68%" stopColor="#070a0d" />
          <stop offset="100%" stopColor={isGreen ? "#0f2e1b" : "#1a1414"} />
        </linearGradient>
      </defs>

      {/* Fondo absoluto */}
      <rect width="1080" height="1920" fill="#030406" />

      {/* Contenido de la Sala Virgen (invisible en apagón total pitch_black) */}
      <g opacity={isBlack ? 0.04 : 1}>
        {/* CAPA 1: Gran bóveda subterránea */}
        <rect width="1080" height="1920" fill="url(#chamberWallGrad)" />

        {/* Arcos rocosos y relieves profundos */}
        <path
          d="M 0 380 Q 260 270 540 310 Q 820 270 1080 390 L 1080 0 L 0 0 Z"
          fill="#0a0a0e"
        />
        <g stroke="#0c0b0f" strokeWidth="4" fill="none" opacity="0.65">
          <path d="M 140 380 L 175 680 L 135 1040" />
          <path d="M 430 330 L 460 660 L 420 1020" />
          <path d="M 730 340 L 700 690 L 745 990" />
        </g>

        {/* Formaciones cristalinas y estalactitas minerales (Capa 2) */}
        <g fill={crystalCol} fillOpacity={isGreen ? 0.28 : 0.2} stroke={wallHi} strokeWidth="2.2">
          <polygon points="155,340 184,340 168,495" />
          <polygon points="196,332 222,332 212,445" />
          <polygon points="485,310 520,310 502,480" />
          <polygon points="535,314 556,314 548,425" />
          <polygon points="825,335 866,335 844,515" />
          <polygon points="878,348 908,348 892,455" />
          {/* Cúmulo cristalino en repisa izquierda */}
          <polygon points="96,1070 124,992 146,1072" />
          <polygon points="134,1074 166,1012 188,1076" />
          <polygon points="172,1078 198,1034 218,1078" />
        </g>

        {/* MURAL DE JEROGLÍFICOS ANTIGUOS (Pared izquierda) */}
        <g transform="translate(110, 610)">
          {/* Losa tallada */}
          <path
            d="M 12 16 L 310 4 L 336 278 L 28 302 L 4 156 Z"
            fill={isGreen ? "#142e1f" : "#302723"}
            stroke="#0d0b0e"
            strokeWidth="4.5"
          />
          <path d="M 24 30 L 302 22" stroke={wallHi} strokeWidth="2.5" opacity="0.55" />
          {/* Símbolo críptico superior (ojo/estrella angular arcaica) */}
          <g
            stroke={isGreen ? "#86efac" : "#f3d5a5"}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            opacity="0.96"
          >
            <path d="M 92 78 Q 168 34 244 78 Q 168 118 92 78 Z" />
            <circle cx="168" cy="76" r="14" />
            <path d="M 168 38 L 168 54 M 118 46 L 130 60 M 218 46 L 206 60" />
            {/* 3 figuras humanas burdas adorando/huyendo bajo el símbolo */}
            <circle cx="96" cy="158" r="11" />
            <path d="M 96 170 L 96 226 M 68 178 L 96 194 L 124 176 M 96 226 L 76 266 M 96 226 L 116 266" />
            <circle cx="172" cy="152" r="12" />
            <path d="M 172 165 L 172 224 M 142 162 L 172 192 L 202 162 M 172 224 L 154 268 M 172 224 L 192 268" />
            <circle cx="248" cy="164" r="11" />
            <path d="M 248 176 L 248 228 M 224 184 L 248 198 L 274 182 M 248 228 L 232 266 M 248 228 L 266 266" />
            {/* Glifos lineales de base */}
            <path d="M 56 282 L 92 282 M 114 278 L 136 286 L 158 278 M 182 282 L 222 282 M 244 276 L 274 286" strokeWidth="3.2" />
          </g>
        </g>

        {/* Piso rocoso de la cámara */}
        <path
          d="M 0 1072 Q 280 1054 560 1076 Q 820 1094 1080 1068 L 1080 1920 L 0 1920 Z"
          fill={isGreen ? "#0b1a12" : "#1c1717"}
          stroke="#09080c"
          strokeWidth="5"
        />

        {/* PASAJE LISO DESCENDIENDO A 45° (revelado al moverse la roca redonda) */}
        <g opacity={interpolate(pMoved, [0.1, 0.45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          {/* Abertura ovalada oscura y paredes anormalmente lisas a 45° */}
          <path
            d="M 672 868 Q 765 828 864 878 L 995 1095 L 860 1215 L 675 1040 Z"
            fill="url(#tunnel45Grad)"
            stroke={isGreen ? "#3dff7a" : "#78695e"}
            strokeWidth="4.5"
          />
          {/* Líneas lisas paralelas indicando ángulo exacto 45° */}
          <path d="M 712 908 L 892 1088" stroke={isGreen ? "#4ade80" : "#52525b"} strokeWidth="2.5" opacity="0.45" />
          <path d="M 772 882 L 952 1062" stroke={isGreen ? "#4ade80" : "#52525b"} strokeWidth="2.5" opacity="0.45" />
          {/* Cota técnica sutil de 45° */}
          {pMoved > 0.7 && (
            <g opacity={interpolate(pMoved, [0.7, 1], [0, 0.96])}>
              <path d="M 754 965 L 870 965 M 754 965 L 840 1050" stroke="#3dff7a" strokeWidth="2.5" strokeDasharray="6 4" />
              <rect x="814" y="974" width="84" height="34" rx="4" fill="#052e16" stroke="#3dff7a" strokeWidth="2.2" />
              <text x="856" y="998" textAnchor="middle" fill="#86efac" fontFamily="monospace" fontSize="20" fontWeight="900">
                45°
              </text>
            </g>
          )}
        </g>

        {/* Cable del teléfono de campo por el suelo (aplastado/cortado si boulderMoved > 0.5) */}
        {showPhoneCable && (
          <g>
            <path
              d="M 40 1152 Q 210 1126 390 1144 Q 520 1155 628 1122"
              stroke="#090c12"
              strokeWidth="10"
              fill="none"
            />
            <path
              d="M 40 1152 Q 210 1126 390 1144 Q 520 1155 628 1122"
              stroke="#eab308"
              strokeWidth="5"
              strokeDasharray="16 6"
              fill="none"
            />
            {pMoved > 0.5 ? (
              /* Extremo aplastado/roto bajo la roca movida con chispas mínimas */
              <g>
                <path d="M 628 1122 L 648 1114 M 628 1122 L 644 1134" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="634" cy="1120" r="6" fill="#facc15" opacity={0.45 + 0.55 * Math.abs(Math.sin(frame * 0.6))} />
              </g>
            ) : (
              <path d="M 628 1122 Q 735 1098 855 1112" stroke="#eab308" strokeWidth="4.5" strokeDasharray="16 6" fill="none" />
            )}
          </g>
        )}

        {/* LA ENORME ROCA REDONDA (boulderMoved: 0 -> apoyada en la pared | 1 -> desplazada aplastando el cable) */}
        <g transform={`translate(${756 + boulderShiftX}, ${966 + boulderShiftY}) rotate(${boulderRot})`}>
          {/* Sombra masiva */}
          <ellipse cx="0" cy="128" rx="135" ry="26" fill="#040507" opacity="0.78" />
          {/* Cuerpo esférico irregular 2.5D */}
          <path
            d="M -132 -14 C -136 -96, -68 -142, 10 -138 C 92 -134, 140 -74, 134 14 C 128 96, 66 134, -12 132 C -88 130, -128 68, -132 -14 Z"
            fill="url(#boulder3dGrad)"
            stroke="#0b090d"
            strokeWidth="6"
          />
          {/* Facetas y grietas minerales */}
          <path d="M -82 -68 Q -18 -96 58 -58 M -94 26 Q -10 54 78 18" stroke="#141216" strokeWidth="3.5" fill="none" opacity="0.6" />
          <path d="M -72 -58 Q -12 -82 44 -48" stroke={wallHi} strokeWidth="3.2" fill="none" opacity="0.55" />
          {/* Surco de arrastre en el suelo cuando se movió */}
        </g>

        {/* Barra luminosa verde opcional tirada en el suelo o al fondo del pasaje 45° */}
        {glowStickPos?.visible && (
          <g transform={`translate(${glowStickPos.x}, ${glowStickPos.y}) rotate(-32)`}>
            <circle cx="0" cy="0" r={66 * pulse} fill="#3dff7a" opacity="0.22" />
            <circle cx="0" cy="0" r={28 * pulse} fill="#3dff7a" opacity="0.48" />
            <rect x="-24" y="-5" width="48" height="10" rx="5" fill="#3dff7a" stroke="#dcfce7" strokeWidth="2" />
            <rect x="-18" y="-2" width="32" height="4" rx="2" fill="#ffffff" opacity="0.85" />
          </g>
        )}

        {/* CAPA 3: Contorno cavernoso en primer plano */}
        <path d="M 0 0 L 92 0 L 54 620 L 96 1220 L 0 1440 Z" fill="#06070a" opacity="0.9" />
        <path d="M 1080 0 L 986 0 L 1030 640 L 984 1210 L 1080 1440 Z" fill="#06070a" opacity="0.9" />
      </g>

      {/* Capa de iluminación / Cambio de Lente */}
      <rect width="1080" height="1920" fill="url(#chamberLightGrad)" />

      {/* Partículas flotando en el haz de luz (polvo cálido o esporas verdosas del glow stick) */}
      {!isBlack && (
        <g fill={isGreen ? "#86efac" : "#fef3c7"}>
          {Array.from({ length: 14 }).map((_, i) => {
            const mx = 120 + ((i * 79 + frame * (0.7 + (i % 3) * 0.4)) % 840);
            const my = 420 + ((i * 97 + Math.sin(frame * 0.04 + i) * 40) % 720);
            return <circle key={i} cx={mx} cy={my} r={1.8 + (i % 3)} opacity={0.28 + (i % 3) * 0.14} />;
          })}
        </g>
      )}
    </svg>
  );
};

export interface CliffTreeRopeBgProps {
  /** Tensión de la cuerda jalada hacia el abismo (0..1) */
  ropeTension?: number;
  /** Progreso del corte de cuerda con navaja (0 = intacta, 1 = cortada volando al vacío) */
  ropeCut?: number;
  frameOverride?: number;
}

export const CliffTreeRopeBg: React.FC<CliffTreeRopeBgProps> = ({
  ropeTension = 0.8,
  ropeCut = 0,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const pCut = Math.max(0, Math.min(1, ropeCut));
  const strainPull = Math.sin(frame * 0.55) * 4 * ropeTension * (1 - pCut);

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="cliffNightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070a14" />
          <stop offset="48%" stopColor="#171929" />
          <stop offset="78%" stopColor="#2c1d27" />
          <stop offset="100%" stopColor="#0d0b10" />
        </linearGradient>
        <linearGradient id="treeBarkGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1b1514" />
          <stop offset="45%" stopColor="#3b2d26" />
          <stop offset="100%" stopColor="#161110" />
        </linearGradient>
      </defs>

      {/* Cielo nocturno/crepúsculo del acantilado */}
      <rect width="1080" height="1920" fill="url(#cliffNightSky)" />

      {/* Luna fría y nubes tenues */}
      <circle cx="815" cy="410" r="54" fill="#cbd5e1" opacity="0.22" />
      <circle cx="815" cy="410" r="34" fill="#e2e8f0" opacity="0.78" />
      <g fill="#0f1322" opacity="0.58">
        <ellipse cx="320" cy="445" rx="220" ry="34" />
        <ellipse cx="760" cy="470" rx="250" ry="30" />
      </g>

      {/* Cordillera lejana */}
      <path d="M 0 860 L 180 760 L 390 830 L 620 740 L 860 820 L 1080 755 L 1080 1120 L 0 1120 Z" fill="#10131e" />

      {/* Borde del acantilado rocoso y caída hacia el abismo de la cueva */}
      <path
        d="M 0 985 L 485 965 L 610 1008 L 655 1135 L 705 1420 L 735 1920 L 0 1920 Z"
        fill="#1e191b"
        stroke="#09070b"
        strokeWidth="6"
      />
      <path
        d="M 485 965 L 610 1008 L 655 1135 L 615 1290 L 545 1120 Z"
        fill="#332a29"
        opacity="0.7"
      />
      {/* Boca oscura del abismo a la derecha */}
      <path d="M 610 1008 L 1080 995 L 1080 1920 L 725 1920 L 655 1135 Z" fill="#050508" />

      {/* TRONCO GRUESO DE ÁRBOL DE ANCLAJE (Izquierda) */}
      <g>
        <path
          d="M 96 1020 Q 124 840 132 580 L 116 320 L 246 310 L 236 600 Q 246 840 282 1015 Z"
          fill="url(#treeBarkGrad)"
          stroke="#0a080a"
          strokeWidth="6"
        />
        {/* Corteza 2.5D */}
        <g stroke="#120d0c" strokeWidth="3.5" fill="none" opacity="0.65">
          <path d="M 154 360 Q 168 620 148 960" />
          <path d="M 196 340 Q 210 610 194 970" />
          <path d="M 224 420 Q 232 690 244 950" />
        </g>
        {/* Ramas oscuras en silueta superior */}
        <path d="M 150 420 L 40 310 M 225 410 L 380 285 M 235 495 L 415 415" stroke="#161110" strokeWidth="18" strokeLinecap="round" />
      </g>

      {/* NUDO DE CUERDA RODEANDO EL TRONCO + TENSIÓN HACIA EL ABISMO */}
      <g>
        {/* Vueltas de la cuerda en el tronco */}
        <path d="M 116 832 Q 190 858 262 830" stroke="#090c12" strokeWidth="18" fill="none" />
        <path d="M 116 832 Q 190 858 262 830" stroke="#d6c5a3" strokeWidth="11" fill="none" />
        <path d="M 118 852 Q 192 878 264 850" stroke="#090c12" strokeWidth="18" fill="none" />
        <path d="M 118 852 Q 192 878 264 850" stroke="#c4b08b" strokeWidth="11" fill="none" />

        {pCut < 0.08 ? (
          /* Cuerda intacta tensada violentamente hacia el pozo */
          <g>
            <path
              d={`M 258 848 Q 520 ${896 + strainPull} 775 1020 L 860 1440`}
              stroke="#090c12"
              strokeWidth="16"
              fill="none"
            />
            <path
              d={`M 258 848 Q 520 ${896 + strainPull} 775 1020 L 860 1440`}
              stroke="#e5d5b3"
              strokeWidth="9.5"
              fill="none"
            />
            <path
              d={`M 258 848 Q 520 ${896 + strainPull} 775 1020 L 860 1440`}
              stroke="#8c7855"
              strokeWidth="3.5"
              strokeDasharray="8 8"
              fill="none"
            />
          </g>
        ) : (
          /* CUERDA CORTADA: extremo izquierdo cae flojo, extremo derecho vuela al abismo con fibras */
          <g>
            {/* Extremo izquierdo atado al árbol */}
            <path
              d={`M 258 848 Q 340 ${895 + pCut * 120} 395 ${930 + pCut * 170}`}
              stroke="#090c12"
              strokeWidth="15"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M 258 848 Q 340 ${895 + pCut * 120} 395 ${930 + pCut * 170}`}
              stroke="#e5d5b3"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
            />
            {/* Extremo derecho disparado hacia el abismo */}
            <path
              d={`M ${510 + pCut * 260} ${910 + pCut * 170} Q ${680 + pCut * 160} ${985 + pCut * 220} ${860 + pCut * 40} ${1440 + pCut * 280}`}
              stroke="#090c12"
              strokeWidth="15"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M ${510 + pCut * 260} ${910 + pCut * 170} Q ${680 + pCut * 160} ${985 + pCut * 220} ${860 + pCut * 40} ${1440 + pCut * 280}`}
              stroke="#e5d5b3"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
            />
            {/* Chispas de fibras rotas al instante del corte */}
            <g opacity={Math.max(0, 1 - pCut * 1.4)} stroke="#fef08a" strokeWidth="3.2" strokeLinecap="round">
              <line x1="470" y1="895" x2={470 - pCut * 70} y2={895 - pCut * 60} />
              <line x1="470" y1="895" x2={470 + pCut * 65} y2={895 - pCut * 75} />
              <line x1="470" y1="895" x2={470 + pCut * 45} y2={895 + pCut * 55} />
              <line x1="470" y1="895" x2={470 - pCut * 50} y2={895 + pCut * 45} />
            </g>
          </g>
        )}
      </g>
    </svg>
  );
};
