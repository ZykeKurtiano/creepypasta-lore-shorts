import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * RakeProps.tsx — Props Vectoriales 2.5D Reutilizables (Estándar v10 — The Rake).
 *
 * PROHIBIDO MODIFICAR POR OPENCODE: Propiedad exclusiva de Gemini.
 *
 * Incluye:
 *  - `BedBackLayer` & `BedFrontBlanket`: cama en perspectiva 2.5D en capas para
 *    sentar a `HumanBase` dentro de las sábanas y posar a `RakeRig` al pie del
 *    colchón con anclaje físico real.
 *  - `ArchiveLog1691`: bitácora naval envejecida `1691`.
 *  - `TypewriterLetter1964`: carta mecanografiada amarillenta `1964`.
 *  - `MediaBlackoutStamp`: sello rojo `MEDIA BLACKOUT`.
 *  - `AnalyticsMagnifier`: lupa analítica circular translúcida con reflejo.
 *  - `DigitalVoiceRecorder`: grabadora digital plateada con LED y espectrograma
 *    en vivo (`"SOY EL RASTRILLO"`).
 *  - `ClinicalDossier2010`: expediente / insignia clínica `ITALIA · 2010` + ECG.
 */

const OUTLINE = "#080B12";

/** Capa trasera de cama 2.5D (cabecero izquierdo, almohada, colchón y estructura). */
export const BedBackLayer: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg viewBox="0 0 920 420" style={{ overflow: "visible", ...style }}>
    <defs>
      <linearGradient id="bed-wood" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#261E2A" />
        <stop offset="100%" stopColor="#120E18" />
      </linearGradient>
      <linearGradient id="bed-mattress" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2A3852" />
        <stop offset="100%" stopColor="#131B2B" />
      </linearGradient>
    </defs>
    {/* Sombra de la cama sobre el piso */}
    <ellipse cx={455} cy={386} rx={420} ry={28} fill="#03050A" opacity={0.72} />
    {/* Cabecero izquierdo */}
    <rect x={44} y={34} width={34} height={338} rx={8} fill="url(#bed-wood)" stroke={OUTLINE} strokeWidth={3} />
    <rect x={54} y={56} width={160} height={154} rx={10} fill="#1C1622" stroke={OUTLINE} strokeWidth={3} />
    {/* Almohada mullida */}
    <path
      d="M 86 150 C 102 126, 206 124, 242 152 C 254 166, 248 192, 224 198 L 96 198 C 78 192, 76 164, 86 150 Z"
      fill="#4D6282"
      stroke={OUTLINE}
      strokeWidth={2.8}
    />
    <path d="M 108 144 Q 168 134, 226 152" fill="none" stroke="#9BB4D6" strokeWidth={2.5} opacity={0.45} />
    {/* Colchón principal en perspectiva */}
    <path
      d="M 76 196 L 788 196 C 818 196, 834 214, 834 240 L 834 294 L 76 294 Z"
      fill="url(#bed-mattress)"
      stroke={OUTLINE}
      strokeWidth={3}
    />
    {/* Luz lunar sobre el colchón */}
    <polygon points="340,198 790,198 720,278 270,278" fill="#7E96B8" opacity={0.14} />
    {/* Marco inferior de madera y patas */}
    <rect x={68} y={288} width={776} height={44} rx={8} fill="url(#bed-wood)" stroke={OUTLINE} strokeWidth={3} />
    <rect x={78} y={330} width={28} height={54} rx={4} fill="#14101A" stroke={OUTLINE} strokeWidth={2.6} />
    <rect x={802} y={330} width={28} height={54} rx={4} fill="#14101A" stroke={OUTLINE} strokeWidth={2.6} />
    {/* Piecero bajo a la derecha */}
    <rect x={822} y={226} width={24} height={158} rx={7} fill="url(#bed-wood)" stroke={OUTLINE} strokeWidth={3} />
  </svg>
);

/** Capa delantera de colcha/sábana para cubrir las piernas de HumanBase sentada en la cama. */
export const BedFrontBlanket: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg viewBox="0 0 920 420" style={{ overflow: "visible", ...style }}>
    <defs>
      <linearGradient id="blanket-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#354B6B" />
        <stop offset="65%" stopColor="#1E2C42" />
        <stop offset="100%" stopColor="#121A2B" />
      </linearGradient>
    </defs>
    {/* Borde doblado de sábana clara */}
    <path
      d="M 192 214 Q 360 198, 524 214 L 542 238 Q 360 224, 180 238 Z"
      fill="#7E96B8"
      stroke={OUTLINE}
      strokeWidth={2.5}
      opacity={0.85}
    />
    {/* Colcha cubriendo suavemente hasta el pie del colchón */}
    <path
      d="M 176 232 Q 370 218, 548 232 L 806 236 C 824 238, 834 252, 834 270 L 834 304 L 154 304 C 154 274, 160 248, 176 232 Z"
      fill="url(#blanket-grad)"
      stroke={OUTLINE}
      strokeWidth={2.8}
    />
    {/* Pliegues sutiles */}
    <path d="M 240 258 Q 420 250, 620 260" fill="none" stroke="#0B101B" strokeWidth={2.4} opacity={0.45} />
    <path d="M 290 282 Q 490 274, 720 282" fill="none" stroke="#7E96B8" strokeWidth={1.8} opacity={0.28} />
  </svg>
);

/** Bitácora naval envejecida 1691 en paleta sepia de archivo antiguo. */
export const ArchiveLog1691: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg viewBox="0 0 460 560" style={{ overflow: "visible", ...style }}>
    <defs>
      <linearGradient id="log-paper" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E6D2B2" />
        <stop offset="100%" stopColor="#C19762" />
      </linearGradient>
    </defs>
    <rect x={14} y={14} width={432} height={532} rx={8} fill="#05070C" opacity={0.5} />
    <rect x={4} y={4} width={432} height={532} rx={6} fill="url(#log-paper)" stroke="#3B2916" strokeWidth={3} />
    <rect x={18} y={18} width={404} height={504} rx={4} fill="none" stroke="#6E4E2E" strokeWidth={1.4} opacity={0.5} />
    <text
      x={220}
      y={68}
      textAnchor="middle"
      fill="#2C1D0E"
      fontFamily="Georgia, serif"
      fontSize={28}
      fontWeight={700}
      letterSpacing={3}
    >
      BITÁCORA · 1691
    </text>
    <line x1={60} y1={86} x2={380} y2={86} stroke="#5B3F22" strokeWidth={2} />
    {[
      { y: 145, text: "El mar yacía en silencio absoluto.", red: false },
      { y: 198, text: "Nadie en cubierta pudo conciliar sueño.", red: false },
      { y: 258, text: "Vimos al pie de las literas una figura", red: false },
      { y: 312, text: "pálida, sin rostro, de cuencas negras...", red: true },
      { y: 372, text: "Nos observaba sin parpadear.", red: false },
      { y: 432, text: "Rogamos no volver a verla jamás.", red: false },
    ].map((row, idx) => (
      <text
        key={idx}
        x={44}
        y={row.y}
        fill={row.red ? "#8C1624" : "#3A2613"}
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontSize={20}
        fontWeight={row.red ? 700 : 400}
      >
        {row.text}
      </text>
    ))}
    <line x1={44} y1={321} x2={386} y2={321} stroke="#A11C2C" strokeWidth={2.5} opacity={0.75} />
  </svg>
);

/** Carta mecanografiada amarillenta 1964. */
export const TypewriterLetter1964: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg viewBox="0 0 460 560" style={{ overflow: "visible", ...style }}>
    <defs>
      <linearGradient id="letter-paper" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#EDE4CF" />
        <stop offset="100%" stopColor="#CBB894" />
      </linearGradient>
    </defs>
    <rect x={14} y={14} width={432} height={532} rx={6} fill="#05070C" opacity={0.5} />
    <rect x={4} y={4} width={432} height={532} rx={4} fill="url(#letter-paper)" stroke="#3A3124" strokeWidth={3} />
    <text
      x={42}
      y={64}
      fill="#262018"
      fontFamily="Consolas, monospace"
      fontSize={22}
      fontWeight={700}
      letterSpacing={2}
    >
      EXPEDIENTE · 1964
    </text>
    <line x1={42} y1={80} x2={400} y2={80} stroke="#4B4031" strokeWidth={1.8} />
    {[
      { y: 140, text: "Si encuentran esta carta, no es", red: false },
      { y: 186, text: "un delirio. Volvió a sentarse", red: false },
      { y: 232, text: "a los pies de mi colchón.", red: false },
      { y: 296, text: "Lo llaman EL RASTRILLO.", red: true },
      { y: 356, text: "Sus manos son demasiado largas.", red: false },
      { y: 404, text: "No puedo dormir otra noche más.", red: false },
    ].map((row, idx) => (
      <text
        key={idx}
        x={42}
        y={row.y}
        fill={row.red ? "#A11C2C" : "#241E17"}
        fontFamily="Consolas, monospace"
        fontSize={19}
        fontWeight={row.red ? 800 : 500}
      >
        {row.text}
      </text>
    ))}
    <line x1={154} y1={305} x2={316} y2={305} stroke="#A11C2C" strokeWidth={2.8} />
  </svg>
);

/** Sello rojo desgastado MEDIA BLACKOUT. */
export const MediaBlackoutStamp: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg viewBox="0 0 460 120" style={{ overflow: "visible", ...style }}>
    <rect
      x={8}
      y={10}
      width={444}
      height={100}
      rx={8}
      fill="rgba(161, 28, 44, 0.14)"
      stroke="#DC2626"
      strokeWidth={5}
      strokeDasharray="16 4 38 3"
    />
    <rect
      x={18}
      y={20}
      width={424}
      height={80}
      rx={4}
      fill="none"
      stroke="#DC2626"
      strokeWidth={2}
      opacity={0.75}
    />
    <text
      x={230}
      y={74}
      textAnchor="middle"
      fill="#EF4444"
      fontFamily="Consolas, monospace"
      fontSize={42}
      fontWeight={900}
      letterSpacing={5}
    >
      MEDIA BLACKOUT
    </text>
  </svg>
);

/** Lupa analítica circular translúcida con reflejo de vidrio y texto opcional. */
export const AnalyticsMagnifier: React.FC<{
  label?: string;
  accentColor?: string;
  size?: number;
  style?: React.CSSProperties;
}> = ({ label, accentColor = "#7E96B8", size = 240, style }) => (
  <svg
    viewBox="0 0 260 260"
    width={size}
    height={size}
    style={{ overflow: "visible", ...style }}
  >
    <circle cx={130} cy={130} r={108} fill="rgba(10, 14, 22, 0.28)" />
    <circle
      cx={130}
      cy={130}
      r={108}
      fill="none"
      stroke={accentColor}
      strokeWidth={5.5}
    />
    <circle
      cx={130}
      cy={130}
      r={96}
      fill="none"
      stroke={accentColor}
      strokeWidth={1.6}
      strokeDasharray="6 6"
      opacity={0.7}
    />
    {/* Cruz fina de retícula */}
    <line x1={130} y1={14} x2={130} y2={38} stroke={accentColor} strokeWidth={2.2} />
    <line x1={130} y1={222} x2={130} y2={246} stroke={accentColor} strokeWidth={2.2} />
    <line x1={14} y1={130} x2={38} y2={130} stroke={accentColor} strokeWidth={2.2} />
    <line x1={222} y1={130} x2={246} y2={130} stroke={accentColor} strokeWidth={2.2} />
    {/* Reflejo curvo de cristal */}
    <path
      d="M 66 78 A 82 82 0 0 1 168 54"
      fill="none"
      stroke="#F2EFE9"
      strokeWidth={4}
      strokeLinecap="round"
      opacity={0.32}
    />
    {label && (
      <g>
        <rect x={28} y={108} width={204} height={44} rx={8} fill="rgba(5, 7, 12, 0.84)" stroke={accentColor} strokeWidth={1.6} />
        <text
          x={130}
          y={137}
          textAnchor="middle"
          fill="#F2EFE9"
          fontFamily="Consolas, monospace"
          fontSize={20}
          fontWeight={800}
          letterSpacing={1.5}
        >
          {label}
        </text>
      </g>
    )}
  </svg>
);

/** Grabadora digital plateada con pantalla LED de onda sonora en vivo ("SOY EL RASTRILLO"). */
export const DigitalVoiceRecorder: React.FC<{
  /** 0..1 intensidad de la onda de voz chirriante. */
  waveIntensity?: number;
  showQuote?: boolean;
  localFrame?: number;
  style?: React.CSSProperties;
}> = ({ waveIntensity = 0.7, showQuote = false, localFrame, style }) => {
  const ctxFrame = useCurrentFrame();
  const f = localFrame ?? ctxFrame;
  const amp = Math.max(0.08, Math.min(1, waveIntensity));
  const bars = Array.from({ length: 18 }, (_, i) => {
    const h =
      8 +
      amp *
        40 *
        Math.abs(Math.sin(f * 0.32 + i * 0.65) * Math.cos(f * 0.14 - i * 0.4));
    return Math.min(46, Math.max(6, h));
  });
  const ledPulse = 0.55 + 0.45 * Math.sin(f * 0.25);

  return (
    <svg viewBox="0 0 220 340" style={{ overflow: "visible", ...style }}>
      <defs>
        <linearGradient id="rec-metal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="50%" stopColor="#64748B" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>
      {/* Micrófono superior */}
      <rect x={76} y={8} width={68} height={22} rx={6} fill="#1E293B" stroke={OUTLINE} strokeWidth={2.6} />
      {/* Cuerpo metálico */}
      <rect x={22} y={26} width={176} height={302} rx={22} fill="url(#rec-metal)" stroke={OUTLINE} strokeWidth={3.2} />
      <rect x={34} y={40} width={152} height={274} rx={14} fill="#1E2533" opacity={0.35} />
      {/* Pantalla LED oscura */}
      <rect x={40} y={54} width={140} height={116} rx={10} fill="#070B12" stroke="#0F172A" strokeWidth={2.4} />
      {/* Indicador REC */}
      <circle cx={58} cy={72} r={5} fill="#DC2626" opacity={ledPulse} />
      <text x={70} y={76} fill="#CBD5E1" fontFamily="Consolas, monospace" fontSize={12} fontWeight={700}>
        REC 03:41
      </text>
      {/* Onda sonora reactiva */}
      {bars.map((bh, i) => (
        <rect
          key={i}
          x={50 + i * 6.8}
          y={116 - bh / 2}
          width={4.2}
          height={bh}
          rx={2}
          fill={amp > 0.65 ? "#DC2626" : "#38BDF8"}
        />
      ))}
      {showQuote && (
        <text
          x={110}
          y={158}
          textAnchor="middle"
          fill="#F87171"
          fontFamily="Consolas, monospace"
          fontSize={12}
          fontWeight={800}
          letterSpacing={0.5}
        >
          «SOY EL RASTRILLO»
        </text>
      )}
      {/* Botones físicos */}
      <circle cx={110} cy={222} r={26} fill="#1E293B" stroke={OUTLINE} strokeWidth={2.6} />
      <circle cx={110} cy={222} r={10} fill="#A11C2C" />
      {/* Rejilla de altavoz */}
      {[0, 1, 2, 3].map((r) => (
        <line
          key={r}
          x1={56}
          y1={270 + r * 11}
          x2={164}
          y2={270 + r * 11}
          stroke="#0F172A"
          strokeWidth={4}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
};

/** Expediente clínico minimalista ITALIA · 2010 con trazo ECG vivo. */
export const ClinicalDossier2010: React.FC<{
  bpm?: number;
  localFrame?: number;
  style?: React.CSSProperties;
}> = ({ bpm = 92, localFrame, style }) => {
  const ctxFrame = useCurrentFrame();
  const f = localFrame ?? ctxFrame;
  const shift = (f * 3.2) % 240;

  return (
    <svg viewBox="0 0 420 130" style={{ overflow: "visible", ...style }}>
      <rect
        x={4}
        y={4}
        width={412}
        height={122}
        rx={12}
        fill="rgba(12, 26, 29, 0.86)"
        stroke="#2DD4BF"
        strokeWidth={2.2}
      />
      <text
        x={24}
        y={38}
        fill="#5EEAD4"
        fontFamily="Consolas, monospace"
        fontSize={22}
        fontWeight={800}
        letterSpacing={2.5}
      >
        ITALIA · 2010
      </text>
      <text
        x={396}
        y={38}
        textAnchor="end"
        fill="#F87171"
        fontFamily="Consolas, monospace"
        fontSize={18}
        fontWeight={700}
      >
        {Math.round(bpm)} BPM
      </text>
      <text
        x={24}
        y={60}
        fill="#94A3B8"
        fontFamily="Consolas, monospace"
        fontSize={13}
        letterSpacing={1.5}
      >
        AISLAMIENTO CLÍNICO // PARÁSITO BIOLÓGICO
      </text>
      {/* Trazo ECG */}
      <clipPath id="ecg-clip-10">
        <rect x={22} y={70} width={376} height={44} />
      </clipPath>
      <g clipPath="url(#ecg-clip-10)">
        <path
          d={`M ${22 - shift} 96 L ${100 - shift} 96 L ${112 - shift} 88 L ${122 - shift} 106 L ${134 - shift} 74 L ${146 - shift} 110 L ${158 - shift} 96 L ${262 - shift} 96 L ${340 - shift} 96 L ${352 - shift} 88 L ${362 - shift} 106 L ${374 - shift} 74 L ${386 - shift} 110 L ${398 - shift} 96 L ${640 - shift} 96`}
          fill="none"
          stroke="#2DD4BF"
          strokeWidth={2.8}
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};
