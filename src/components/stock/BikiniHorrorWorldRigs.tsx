import React from "react";
import { interpolate, interpolateColors, spring, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * BikiniHorrorWorldRigs v12 — Escenarios 2.5D Densos de 3 Capas (65–105 <path>).
 *
 * 1. AudienceStageBg: Teatro marino con telón, piso de madera y público con figura amarilla
 *    cuadrada central. Soporta `lensShift` (0 -> 1) de paleta alegre a Red Mist con ojos rojos.
 * 2. MoaiBedroomBg: Dormitorio nocturno de casa de piedra, cama, ojo de buey, reloj acelerado y niebla roja.
 * 3. MistfulFnfStage: Escenario Mistful Crimson Morning con flechas rítmicas spring y barra de vida.
 */

export interface AudienceStageBgProps {
  /** 0 = paleta marina alegre; 1 = tinte enfermizo Red Mist + ojos rojos hiperdetallados */
  lensShift?: number;
  /** 0..1 intensidad de abucheos tipográficos rodeando el escenario */
  booIntensity?: number;
  frameOverride?: number;
}

export const AudienceStageBg: React.FC<AudienceStageBgProps> = ({
  lensShift = 0,
  booIntensity = 0,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const shift = Math.max(0, Math.min(1, lensShift));

  const skyTop = interpolateColors(shift, [0, 1], ["#196c8c", "#0c070a"]);
  const skyBot = interpolateColors(shift, [0, 1], ["#2994b2", "#260b11"]);
  const curtainMain = interpolateColors(shift, [0, 1], ["#8f1d2c", "#26070c"]);
  const curtainDark = interpolateColors(shift, [0, 1], ["#520e17", "#110305"]);
  const woodLight = interpolateColors(shift, [0, 1], ["#8b5a2b", "#2a1b17"]);
  const woodDark = interpolateColors(shift, [0, 1], ["#4c2d13", "#120a09"]);
  const spotColor = interpolateColors(shift, [0, 1], ["#fef3c7", "#dc2626"]);
  const crowdFill = interpolateColors(shift, [0, 1], ["#133b4d", "#0b080b"]);
  const spongeFill = interpolateColors(shift, [0, 1], ["#e6c835", "#695d22"]);

  const eyeOpacity = interpolate(shift, [0.22, 0.72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Público marino en 3 filas densas (centro: figura amarilla cuadrada)
  const audienceMembers = [
    // Fila trasera
    { x: 145, y: 1215, r: 42, isSponge: false },
    { x: 265, y: 1205, r: 44, isSponge: false },
    { x: 390, y: 1212, r: 43, isSponge: false },
    { x: 540, y: 1200, r: 46, isSponge: false },
    { x: 690, y: 1212, r: 43, isSponge: false },
    { x: 815, y: 1205, r: 44, isSponge: false },
    { x: 935, y: 1215, r: 42, isSponge: false },
    // Fila media (figura amarilla cuadrada al centro!)
    { x: 180, y: 1325, r: 52, isSponge: false },
    { x: 335, y: 1318, r: 50, isSponge: false },
    { x: 540, y: 1310, r: 56, isSponge: true },
    { x: 745, y: 1318, r: 50, isSponge: false },
    { x: 900, y: 1325, r: 52, isSponge: false },
    // Fila frontal
    { x: 120, y: 1475, r: 64, isSponge: false },
    { x: 290, y: 1465, r: 62, isSponge: false },
    { x: 465, y: 1480, r: 60, isSponge: false },
    { x: 625, y: 1480, r: 60, isSponge: false },
    { x: 790, y: 1465, r: 62, isSponge: false },
    { x: 960, y: 1475, r: 64, isSponge: false },
  ];

  const bubbles = [
    { x: 140, y: 420, r: 10, sp: 1.4 },
    { x: 240, y: 690, r: 7, sp: 1.1 },
    { x: 810, y: 520, r: 12, sp: 1.6 },
    { x: 890, y: 780, r: 8, sp: 1.2 },
    { x: 470, y: 380, r: 6, sp: 0.9 },
    { x: 640, y: 610, r: 9, sp: 1.3 },
  ];

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="aud-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
        <linearGradient id="aud-wood" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={woodLight} />
          <stop offset="100%" stopColor={woodDark} />
        </linearGradient>
        <linearGradient id="aud-spot" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor={spotColor} stopOpacity={0.34 - shift * 0.1} />
          <stop offset="100%" stopColor={spotColor} stopOpacity="0" />
        </linearGradient>
        <radialGradient id="aud-vignette" cx="50%" cy="48%" r="65%">
          <stop offset="48%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#050204" stopOpacity={0.55 + shift * 0.35} />
        </radialGradient>
      </defs>

      {/* CAPA 1: FONDO MARINO DEL TEATRO */}
      <rect width="1080" height="1920" fill="url(#aud-sky)" />

      {/* Flores marinas clásicas pintadas en el telón trasero (se apagan con lensShift) */}
      <g opacity={0.28 * (1 - shift * 0.72)}>
        <path d="M 280 420 C 260 375, 315 360, 310 405 C 345 380, 365 430, 325 438 C 350 472, 300 490, 290 452 C 258 478, 238 430, 280 420 Z" fill="#84cc16" />
        <path d="M 755 510 C 735 465, 790 450, 785 495 C 820 470, 840 520, 800 528 C 825 562, 775 580, 765 542 C 733 568, 713 520, 755 510 Z" fill="#a855f7" />
        <path d="M 520 350 C 505 318, 545 308, 542 338 C 568 322, 582 356, 554 362 C 570 388, 535 398, 528 372 C 504 390, 490 358, 520 350 Z" fill="#facc15" />
      </g>

      {/* Haz de reflector vertical desde el techo */}
      <polygon points="430,0 650,0 870,1160 210,1160" fill="url(#aud-spot)" />

      {/* Telones laterales de terciopelo con pliegues densos */}
      <g>
        <path d="M 0 0 L 235 0 C 215 340, 175 740, 195 1120 L 0 1120 Z" fill={curtainMain} stroke="#090406" strokeWidth="5" />
        <path d="M 55 0 C 40 340, 24 720, 44 1120" stroke={curtainDark} strokeWidth="26" fill="none" opacity="0.72" />
        <path d="M 125 0 C 108 340, 92 720, 110 1120" stroke={curtainDark} strokeWidth="22" fill="none" opacity="0.65" />
        <path d="M 185 0 C 170 340, 146 720, 162 1120" stroke="#090406" strokeWidth="10" fill="none" opacity="0.48" />
        {/* Cordón dorado izq */}
        <path d="M 0 640 Q 98 690 184 646" stroke={shift > 0.5 ? "#57432a" : "#eab308"} strokeWidth="11" fill="none" />

        <path d="M 1080 0 L 845 0 C 865 340, 905 740, 885 1120 L 1080 1120 Z" fill={curtainMain} stroke="#090406" strokeWidth="5" />
        <path d="M 1025 0 C 1040 340, 1056 720, 1036 1120" stroke={curtainDark} strokeWidth="26" fill="none" opacity="0.72" />
        <path d="M 955 0 C 972 340, 988 720, 970 1120" stroke={curtainDark} strokeWidth="22" fill="none" opacity="0.65" />
        <path d="M 895 0 C 910 340, 934 720, 918 1120" stroke="#090406" strokeWidth="10" fill="none" opacity="0.48" />
        <path d="M 1080 640 Q 982 690 896 646" stroke={shift > 0.5 ? "#57432a" : "#eab308"} strokeWidth="11" fill="none" />

        {/* Cenefa superior del telón */}
        <path d="M 0 0 L 1080 0 L 1080 190 Q 900 250 720 190 Q 540 265 360 190 Q 180 250 0 190 Z" fill={curtainDark} stroke="#090406" strokeWidth="5" />
      </g>

      {/* CAPA 2: PISO DE MADERA DEL ESCENARIO + LUCES DE PROSCENIO */}
      <path d="M 0 980 L 1080 980 L 1080 1190 L 0 1190 Z" fill="url(#aud-wood)" stroke="#090504" strokeWidth="5" />
      {/* Tablas de madera en perspectiva */}
      <g stroke="#0d0705" strokeWidth="3" opacity="0.58">
        <line x1="180" y1="980" x2="40" y2="1190" />
        <line x1="320" y1="980" x2="230" y2="1190" />
        <line x1="460" y1="980" x2="420" y2="1190" />
        <line x1="620" y1="980" x2="660" y2="1190" />
        <line x1="760" y1="980" x2="850" y2="1190" />
        <line x1="900" y1="980" x2="1040" y2="1190" />
        <line x1="0" y1="1048" x2="1080" y2="1048" />
        <line x1="0" y1="1115" x2="1080" y2="1115" />
      </g>
      {/* Luces de proscenio */}
      {[160, 310, 460, 620, 770, 920].map((lx, idx) => (
        <g key={idx}>
          <path d={`M ${lx - 24} 1188 Q ${lx} 1152 ${lx + 24} 1188 Z`} fill="#1c1917" stroke="#09090b" strokeWidth="3" />
          <ellipse cx={lx} cy="1178" rx="12" ry="5" fill={shift > 0.5 ? "#991b1b" : "#fde047"} opacity={0.85} />
        </g>
      ))}

      {/* Foso oscuro y filas de siluetas del público marino */}
      <rect x="0" y="1188" width="1080" height="732" fill="#080a0f" />
      {audienceMembers.map((m, idx) => {
        const sway = Math.sin(frame * 0.09 + idx * 1.1) * (shift > 0.35 ? 2 : 4);
        const cx = m.x + sway;
        const cy = m.y;
        return (
          <g key={idx}>
            {/* Hombros / respaldo */}
            <path
              d={`M ${cx - m.r * 1.15} ${cy + m.r * 2.2} C ${cx - m.r * 1.15} ${cy + m.r * 0.65}, ${cx + m.r * 1.15} ${cy + m.r * 0.65}, ${cx + m.r * 1.15} ${cy + m.r * 2.2} Z`}
              fill={crowdFill}
              stroke="#040507"
              strokeWidth="4"
            />
            {m.isSponge ? (
              <g>
                {/* Figura amarilla cuadrada reconocible al centro del público */}
                <path
                  d={`M ${cx - 50} ${cy - 54} Q ${cx - 26} ${cy - 62} ${cx} ${cy - 54} Q ${cx + 26} ${cy - 62} ${cx + 50} ${cy - 54} Q ${cx + 56} ${cy - 18} ${cx + 50} ${cy + 16} Q ${cx + 56} ${cy + 46} ${cx + 48} ${cy + 58} L ${cx - 48} ${cy + 58} Q ${cx - 56} ${cy + 46} ${cx - 50} ${cy + 16} Q ${cx - 56} ${cy - 18} ${cx - 50} ${cy - 54} Z`}
                  fill={spongeFill}
                  stroke="#090705"
                  strokeWidth="4.8"
                />
                {/* Poros sutiles */}
                <circle cx={cx - 32} cy={cy - 34} r="6" fill="#4d4414" opacity="0.45" />
                <circle cx={cx + 34} cy={cy - 28} r="5.5" fill="#4d4414" opacity="0.45" />
                <circle cx={cx - 36} cy={cy + 34} r="5" fill="#4d4414" opacity="0.45" />
                <circle cx={cx + 32} cy={cy + 36} r="6.5" fill="#4d4414" opacity="0.45" />
                {/* Camisa blanca y corbata roja */}
                <rect x={cx - 46} y={cy + 44} width="92" height="16" fill={shift > 0.5 ? "#52525b" : "#f1f5f9"} stroke="#090705" strokeWidth="3" />
                <polygon points={`${cx - 6},${cy + 44} ${cx + 6},${cy + 44} ${cx + 9},${cy + 64} ${cx},${cy + 72} ${cx - 9},${cy + 64}`} fill="#b91c1c" stroke="#090705" strokeWidth="2.4" />
              </g>
            ) : (
              <g>
                {/* Cabeza de silueta marina + aleta dorsal sutil */}
                <path d={`M ${cx - 8} ${cy - m.r * 0.92} Q ${cx} ${cy - m.r * 1.25} ${cx + 12} ${cy - m.r * 0.9}`} fill={crowdFill} stroke="#040507" strokeWidth="3.5" />
                <ellipse cx={cx} cy={cy} rx={m.r * 0.85} ry={m.r * 0.92} fill={crowdFill} stroke="#040507" strokeWidth="4" />
              </g>
            )}

            {/* Ojos rojos hiperdetallados del público activándose con lensShift */}
            {eyeOpacity > 0.02 && (
              <g opacity={eyeOpacity}>
                <ellipse cx={cx - m.r * 0.32} cy={cy - 4} rx={m.isSponge ? 14 : 10} ry={m.isSponge ? 15 : 10} fill="#fef2f2" stroke="#050203" strokeWidth="2.8" />
                <ellipse cx={cx + m.r * 0.32} cy={cy - 4} rx={m.isSponge ? 14 : 10} ry={m.isSponge ? 15 : 10} fill="#fef2f2" stroke="#050203" strokeWidth="2.8" />
                <circle cx={cx - m.r * 0.32} cy={cy - 4} r={m.isSponge ? 8.5 : 6.2} fill="#dc2626" />
                <circle cx={cx + m.r * 0.32} cy={cy - 4} r={m.isSponge ? 8.5 : 6.2} fill="#dc2626" />
                <circle cx={cx - m.r * 0.32} cy={cy - 4} r={3.2} fill="#050203" />
                <circle cx={cx + m.r * 0.32} cy={cy - 4} r={3.2} fill="#050203" />
                <circle cx={cx - m.r * 0.32 - 2} cy={cy - 6} r={1.4} fill="#ffffff" />
                <circle cx={cx + m.r * 0.32 - 2} cy={cy - 6} r={1.4} fill="#ffffff" />
                {/* Cejas fruncidas de odio */}
                <path d={`M ${cx - m.r * 0.56} ${cy - 18} L ${cx - m.r * 0.12} ${cy - 12}`} stroke="#050203" strokeWidth="4" strokeLinecap="round" />
                <path d={`M ${cx + m.r * 0.56} ${cy - 18} L ${cx + m.r * 0.12} ${cy - 12}`} stroke="#050203" strokeWidth="4" strokeLinecap="round" />
                {/* Boca abucheando */}
                <ellipse cx={cx} cy={cy + 20} rx={m.isSponge ? 16 : 11} ry={m.isSponge ? 10 : 7} fill="#2a070b" stroke="#050203" strokeWidth="2.6" />
              </g>
            )}
          </g>
        );
      })}

      {/* Ondas tipográficas de abucheo (cuando booIntensity > 0) */}
      {booIntensity > 0.05 && (
        <g opacity={booIntensity}>
          <text x="190" y="510" fill="#fca5a5" fontFamily="Impact, sans-serif" fontSize="54" transform="rotate(-14 190 510)" opacity="0.82">¡BUUU!</text>
          <text x="720" y="470" fill="#ef4444" fontFamily="Impact, sans-serif" fontSize="62" transform="rotate(12 720 470)" opacity="0.86">¡FUERA!</text>
          <text x="155" y="760" fill="#ef4444" fontFamily="Impact, sans-serif" fontSize="48" transform="rotate(-8 155 760)" opacity="0.78">¡HORRIBLE!</text>
          <text x="710" y="790" fill="#fca5a5" fontFamily="Impact, sans-serif" fontSize="52" transform="rotate(10 710 790)" opacity="0.82">¡BUUU!</text>
        </g>
      )}

      {/* CAPA 3: BURBUJAS MARINAS LENTAS + TINTE CARMESÍ + VIÑETA */}
      {bubbles.map((b, i) => {
        const by = ((b.y - frame * b.sp) % 1050 + 1050) % 1050 + 150;
        const bx = b.x + Math.sin(frame * 0.05 + i) * 12;
        return (
          <circle
            key={i}
            cx={bx}
            cy={by}
            r={b.r}
            fill="none"
            stroke={shift > 0.5 ? "#fca5a5" : "#e0f2fe"}
            strokeWidth="2"
            opacity={0.34}
          />
        );
      })}

      <rect width="1080" height="1920" fill="#7f1d1d" opacity={shift * 0.22} />
      <rect width="1080" height="1920" fill="url(#aud-vignette)" />
    </svg>
  );
};

export interface MoaiBedroomBgProps {
  /** Velocidad de giro del reloj de pared (default 1) */
  clockSpeed?: number;
  /** 0..1 nivel de niebla roja colándose por el piso */
  mistLevel?: number;
  frameOverride?: number;
}

export const MoaiBedroomBg: React.FC<MoaiBedroomBgProps> = ({
  clockSpeed = 1,
  mistLevel = 0.72,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const minAngle = (frame * 5.2 * clockSpeed) % 360;
  const hourAngle = (frame * 0.85 * clockSpeed) % 360;
  const mistDrift = Math.sin(frame * 0.04) * 32;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="moai-wall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#121821" />
          <stop offset="65%" stopColor="#1b2430" />
          <stop offset="100%" stopColor="#0c1017" />
        </linearGradient>
        <radialGradient id="moai-sea" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#1e3a52" />
          <stop offset="70%" stopColor="#0c1a28" />
          <stop offset="100%" stopColor="#040910" />
        </radialGradient>
        <linearGradient id="moai-moonbeam" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="moai-mist" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#991b1b" stopOpacity={0.72 * mistLevel} />
          <stop offset="48%" stopColor="#7f1d1d" stopOpacity={0.32 * mistLevel} />
          <stop offset="100%" stopColor="#450a0a" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* CAPA 1: PAREDES CURVAS DE PIEDRA DE LA CASA MOAI */}
      <rect width="1080" height="1920" fill="url(#moai-wall)" />
      {/* Relieves tallados y vetas de piedra */}
      <path d="M 0 0 L 140 0 C 90 620, 80 1200, 120 1920 L 0 1920 Z" fill="#0b0f15" opacity="0.72" />
      <path d="M 1080 0 L 940 0 C 990 620, 1000 1200, 960 1920 L 1080 1920 Z" fill="#0b0f15" opacity="0.72" />
      <path d="M 180 240 L 210 560 M 890 310 L 860 690 M 140 820 L 940 820" stroke="#0a0e14" strokeWidth="4" opacity="0.45" />
      <path d="M 190 920 Q 540 895 890 920" stroke="#283546" strokeWidth="3" fill="none" opacity="0.4" />

      {/* Ventana redonda ojo de buey con mar nocturno oscuro y lluvia marina */}
      <g>
        <circle cx="310" cy="545" r="144" fill="#2c3747" stroke="#070a0f" strokeWidth="8" />
        <circle cx="310" cy="545" r="120" fill="url(#moai-sea)" stroke="#0d131c" strokeWidth="5" />
        {/* Algas oscuras y silueta abisal fuera de la ventana */}
        <path d="M 225 642 Q 245 580 232 525 Q 254 570 258 650 Z" fill="#07121b" />
        <path d="M 360 652 Q 374 590 358 538 Q 388 585 388 648 Z" fill="#07121b" />
        {/* Partículas de lluvia marina cayendo dentro del ojo de buey */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const rx = 215 + i * 30;
          const ry = 445 + ((frame * 5.5 + i * 39) % 190);
          return <line key={i} x1={rx} y1={ry} x2={rx - 6} y2={ry + 16} stroke="#93c5fd" strokeWidth="2" opacity="0.34" />;
        })}
        {/* Cruz metálica y remaches del ojo de buey */}
        <line x1="190" y1="545" x2="430" y2="545" stroke="#1e293b" strokeWidth="9" />
        <line x1="310" y1="425" x2="310" y2="665" stroke="#1e293b" strokeWidth="9" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return <circle key={deg} cx={310 + Math.cos(rad) * 132} cy={545 + Math.sin(rad) * 132} r="5.5" fill="#475569" stroke="#070a0f" strokeWidth="2" />;
        })}
      </g>

      {/* Haz de luz fría de luna desde el ojo de buey */}
      <polygon points="220,645 415,465 920,1240 480,1360" fill="url(#moai-moonbeam)" />

      {/* Reloj de pared náutico girando acelerado */}
      <g transform="translate(760, 510)">
        <circle cx="0" cy="0" r="78" fill="#2c241d" stroke="#080706" strokeWidth="7" />
        <circle cx="0" cy="0" r="64" fill="#d8d2c3" stroke="#1c1917" strokeWidth="4" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={deg}
              x1={Math.cos(rad) * 48}
              y1={Math.sin(rad) * 48}
              x2={Math.cos(rad) * 57}
              y2={Math.sin(rad) * 57}
              stroke="#18181b"
              strokeWidth={deg % 90 === 0 ? "4" : "2"}
            />
          );
        })}
        <g transform={`rotate(${hourAngle})`}>
          <line x1="0" y1="6" x2="0" y2="-32" stroke="#18181b" strokeWidth="6" strokeLinecap="round" />
        </g>
        <g transform={`rotate(${minAngle})`}>
          <line x1="0" y1="8" x2="0" y2="-48" stroke="#991b1b" strokeWidth="4" strokeLinecap="round" />
        </g>
        <circle cx="0" cy="0" r="6" fill="#09090b" />
      </g>

      {/* Cuadro torcido en la pared */}
      <g transform="translate(555, 455) rotate(-7)">
        <rect x="-56" y="-72" width="112" height="144" rx="4" fill="#3a2c22" stroke="#090706" strokeWidth="5" />
        <rect x="-44" y="-60" width="88" height="120" fill="#18222e" stroke="#090706" strokeWidth="2.5" />
        <ellipse cx="0" cy="-8" rx="22" ry="30" fill="#334d4d" opacity="0.65" />
        <path d="M -8 6 Q 0 28 8 6" stroke="#0b0f14" strokeWidth="4" fill="none" />
      </g>

      {/* CAPA 2: PISO DE PIEDRA, CAMA CON SÁBANAS ARRUGADAS Y MESITA DE NOCHE */}
      <rect x="0" y="1095" width="1080" height="825" fill="#11151d" stroke="#06080c" strokeWidth="5" />
      <g stroke="#080b10" strokeWidth="3" opacity="0.55">
        <line x1="0" y1="1220" x2="1080" y2="1220" />
        <line x1="0" y1="1380" x2="1080" y2="1380" />
        <line x1="240" y1="1095" x2="140" y2="1920" />
        <line x1="540" y1="1095" x2="540" y2="1920" />
        <line x1="840" y1="1095" x2="940" y2="1920" />
      </g>

      {/* Mesita de noche y lámpara apagada/tenue a la derecha */}
      <g transform="translate(800, 965)">
        <rect x="0" y="56" width="142" height="148" rx="6" fill="#2c211b" stroke="#090706" strokeWidth="5" />
        <rect x="14" y="76" width="114" height="44" rx="3" fill="#201813" stroke="#090706" strokeWidth="3" />
        <circle cx="71" cy="98" r="5" fill="#9ca3af" />
        <rect x="14" y="132" width="114" height="52" rx="3" fill="#201813" stroke="#090706" strokeWidth="3" />
        <circle cx="71" cy="158" r="5" fill="#9ca3af" />
        {/* Lámpara tenue */}
        <rect x="64" y="18" width="14" height="40" fill="#475569" stroke="#090706" strokeWidth="3" />
        <polygon points="36,24 106,24 92,-24 50,-24" fill="#4c3d2d" stroke="#090706" strokeWidth="4" />
        <ellipse cx="71" cy="24" rx="34" ry="8" fill="#b45309" opacity="0.32" />
      </g>

      {/* Cama de madera centrada con cabecera y sábanas arrugadas */}
      <g>
        {/* Cabecera */}
        <rect x="195" y="830" width="560" height="240" rx="18" fill="#2f221b" stroke="#090706" strokeWidth="6" />
        <rect x="225" y="858" width="500" height="160" rx="10" fill="#231914" stroke="#090706" strokeWidth="3.5" />
        {/* Almohada arrugada */}
        <path d="M 275 968 Q 375 930 475 968 Q 485 1018 465 1030 L 285 1030 Q 265 1016 275 968 Z" fill="#64748b" stroke="#090c10" strokeWidth="4" />
        <path d="M 505 972 Q 600 940 685 972 Q 695 1018 675 1030 L 515 1030 Z" fill="#475569" stroke="#090c10" strokeWidth="4" />
        {/* Colchón y colcha sombría */}
        <path d="M 168 1020 L 782 1020 L 820 1245 L 130 1245 Z" fill="#334155" stroke="#090c10" strokeWidth="6" strokeLinejoin="round" />
        <path d="M 152 1095 Q 340 1065 520 1104 Q 680 1135 802 1095 L 820 1245 L 130 1245 Z" fill="#1e293b" stroke="#090c10" strokeWidth="5" />
        {/* Arrugas de sábanas */}
        <path d="M 220 1140 Q 340 1175 460 1138 M 510 1164 Q 630 1192 750 1152" stroke="#0f172a" strokeWidth="4.5" fill="none" />
        {/* Base y patas de la cama */}
        <rect x="130" y="1245" width="690" height="44" rx="6" fill="#251a14" stroke="#090706" strokeWidth="5" />
        <rect x="148" y="1289" width="32" height="58" fill="#1a120e" stroke="#090706" strokeWidth="4" />
        <rect x="770" y="1289" width="32" height="58" fill="#1a120e" stroke="#090706" strokeWidth="4" />
      </g>

      {/* CAPA 3: NIEBLA ROJA COLÁNDOSE LENTAMENTE POR EL SUELO */}
      <rect x="0" y="1140" width="1080" height="780" fill="url(#moai-mist)" />
      <g opacity={0.48 * mistLevel}>
        <ellipse cx={260 + mistDrift} cy="1390" rx="340" ry="64" fill="#991b1b" />
        <ellipse cx={760 - mistDrift} cy="1445" rx="380" ry="72" fill="#7f1d1d" />
        <ellipse cx={520 + mistDrift * 0.6} cy="1540" rx="460" ry="90" fill="#450a0a" />
      </g>
    </svg>
  );
};

export interface MistfulFnfStageProps {
  /** Frame local para las flechas rítmicas spring */
  beatFrame?: number;
  /** Porcentaje de vida 0..1 (bajo = presión del enemigo) */
  healthRatio?: number;
  frameOverride?: number;
}

export const MistfulFnfStage: React.FC<MistfulFnfStageProps> = ({
  beatFrame,
  healthRatio = 0.34,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = frameOverride ?? beatFrame ?? currentFrame;

  const beatPulse = Math.pow(0.5 + 0.5 * Math.sin((frame / 15) * Math.PI * 2), 3);

  // 4 columnas de flechas rítmicas (izquierda, abajo, arriba, derecha) dentro de Zona Segura
  const lanes = [
    { x: 255, rot: 180, color: "#c026d3", label: "L", period: 24, phase: 0 },
    { x: 445, rot: 90, color: "#06b6d4", label: "D", period: 24, phase: 6 },
    { x: 635, rot: -90, color: "#22c55e", label: "U", period: 24, phase: 12 },
    { x: 825, rot: 0, color: "#ef4444", label: "R", period: 24, phase: 18 },
  ];

  const receptorY = 425;

  const renderArrowShape = (cx: number, cy: number, rot: number, fill: string, stroke: string, s = 1) => (
    <g transform={`translate(${cx}, ${cy}) rotate(${rot}) scale(${s})`}>
      <path
        d="M -32 -14 L 4 -14 L 4 -34 L 42 0 L 4 34 L 4 14 L -32 14 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </g>
  );

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="fnf-bg" cx="50%" cy="46%" r="68%">
          <stop offset="0%" stopColor="#450a0a" />
          <stop offset="55%" stopColor="#1b0509" />
          <stop offset="100%" stopColor="#070204" />
        </radialGradient>
        <linearGradient id="fnf-beam" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#ef4444" stopOpacity={0.28 + beatPulse * 0.16} />
          <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* CAPA 1: ESCENARIO DISTORSIONADO EN NIEBLA CARMESÍ */}
      <rect width="1080" height="1920" fill="url(#fnf-bg)" />

      {/* Focos carmesí palpitantes al compás */}
      <polygon points="180,0 320,0 520,1260 60,1260" fill="url(#fnf-beam)" />
      <polygon points="760,0 900,0 1020,1260 560,1260" fill="url(#fnf-beam)" />

      {/* Silueta distorsionada de la habitación Moai y ventana sangrante atrás */}
      <g opacity="0.48">
        <path d="M 80 560 L 140 1220 M 1000 560 L 940 1220" stroke="#7f1d1d" strokeWidth="6" />
        <circle cx="540" cy="700" r="175" fill="#1c060a" stroke="#991b1b" strokeWidth="7" />
        <line x1="365" y1="700" x2="715" y2="700" stroke="#7f1d1d" strokeWidth="6" />
        <line x1="540" y1="525" x2="540" y2="875" stroke="#7f1d1d" strokeWidth="6" />
      </g>

      {/* Piso en cuadrícula de perspectiva carmesí */}
      <rect x="0" y="1140" width="1080" height="780" fill="#120407" />
      <g stroke="#7f1d1d" strokeWidth="2.5" opacity="0.45">
        <line x1="0" y1="1180" x2="1080" y2="1180" />
        <line x1="0" y1="1265" x2="1080" y2="1265" />
        <line x1="0" y1="1390" x2="1080" y2="1390" />
        <line x1="0" y1="1560" x2="1080" y2="1560" />
        <line x1="220" y1="1140" x2="-60" y2="1920" />
        <line x1="420" y1="1140" x2="290" y2="1920" />
        <line x1="660" y1="1140" x2="790" y2="1920" />
        <line x1="860" y1="1140" x2="1140" y2="1920" />
      </g>

      {/* CAPA 2: ETIQUETAS LIMPIAS FNF + FLECHAS RÍTMICAS CON SPRING SECO */}
      <g transform="translate(540, 326)">
        <rect x="-250" y="-32" width="500" height="36" rx="6" fill="#090305" fillOpacity="0.82" stroke="#dc2626" strokeWidth="2.5" />
        <text x="0" y="-8" textAnchor="middle" fill="#fecaca" fontFamily="monospace" fontWeight="900" fontSize="22" letterSpacing="4">
          FRIDAY NIGHT FUNKIN&apos;
        </text>
        <text x="0" y="34" textAnchor="middle" fill="#ef4444" fontFamily="Impact, sans-serif" fontSize="34" letterSpacing="3">
          MISTFUL CRIMSON MORNING
        </text>
      </g>

      {/* Receptores de flechas y notas subiendo con spring seco */}
      {lanes.map((lane, idx) => {
        const localCycle = (frame + lane.phase) % lane.period;
        const hitSpring = spring({
          frame: localCycle,
          fps,
          config: { stiffness: 320, damping: 18, mass: 0.7 },
        });
        const isHit = localCycle < 6;
        const receptorScale = isHit ? 1 + (1 - hitSpring) * 0.22 : 1;

        // Nota entrante viajando desde y=640 hacia receptorY=425
        const noteProgress = (localCycle / lane.period);
        const noteY = interpolate(noteProgress, [0, 1], [660, receptorY]);
        const noteOpacity = interpolate(noteProgress, [0, 0.15, 0.92, 1], [0, 0.95, 0.95, 0.15]);

        return (
          <g key={idx}>
            {/* Carril guía vertical sutil */}
            <line x1={lane.x} y1={receptorY + 42} x2={lane.x} y2="670" stroke={lane.color} strokeWidth="3" strokeDasharray="8 10" opacity="0.22" />
            {/* Receptor fijo arriba */}
            {renderArrowShape(
              lane.x,
              receptorY,
              lane.rot,
              isHit ? lane.color : "#18181b",
              isHit ? "#ffffff" : "#64748b",
              receptorScale * 0.92
            )}
            {/* Nota subiendo */}
            <g opacity={noteOpacity}>
              {renderArrowShape(lane.x, noteY, lane.rot, lane.color, "#090406", 0.86)}
            </g>
          </g>
        );
      })}

      {/* Barra de vida FNF inferior (en y=1118, bien arriba de subtítulos en y=1235!) */}
      <g transform="translate(540, 1118)">
        <rect x="-310" y="-14" width="620" height="28" rx="6" fill="#090406" stroke="#ffffff" strokeWidth="4" />
        {/* Lado enemigo rojo */}
        <rect x="-306" y="-10" width={612 * (1 - healthRatio)} height="20" rx="3" fill="#dc2626" />
        {/* Lado jugador cian */}
        <rect x={-306 + 612 * (1 - healthRatio)} y="-10" width={612 * healthRatio} height="20" rx="3" fill="#22d3ee" />
        {/* Icono marcador sobre el punto de división */}
        {(() => {
          const splitX = -306 + 612 * (1 - healthRatio);
          return (
            <g transform={`translate(${splitX}, 0) scale(${1 + beatPulse * 0.1})`}>
              <circle cx="-20" cy="0" r="24" fill="#4f736e" stroke="#090406" strokeWidth="4" />
              <circle cx="-26" cy="-4" r="5" fill="#dc2626" />
              <circle cx="-14" cy="-4" r="5" fill="#dc2626" />
              <circle cx="22" cy="0" r="22" fill="#38bdf8" stroke="#090406" strokeWidth="4" />
              <path d="M 10 -6 L 34 -6 L 28 -18 L 14 -18 Z" fill="#ef4444" stroke="#090406" strokeWidth="2.5" />
            </g>
          );
        })()}
      </g>

      {/* CAPA 3: CENIZAS CARMESÍ FLOTANDO EN PRIMER PLANO */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const px = 110 + i * 124 + Math.sin(frame * 0.05 + i) * 20;
        const py = ((1650 - frame * (2.2 + (i % 3) * 0.7) - i * 140) % 1400 + 1400) % 1400 + 220;
        return <circle key={i} cx={px} cy={py} r={3 + (i % 3)} fill="#ef4444" opacity="0.52" />;
      })}
    </svg>
  );
};
