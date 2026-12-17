import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

/**
 * RedMistProps v12 — Props Físicos Studio Grade, Forense sin Gore y CTA YouTube.
 *
 * 1. EditingSuite2005Bg: Sala de edición 2005 densa en 3 capas (consola VU en vivo,
 *    timecode SMPTE, cinta Betacam "EP. SIN ESTRENAR · 2005" y monitor CRT mutando a RED MIST).
 * 2. ForensicTimelineScrubber: Línea de tiempo cuadro por cuadro (FRAME 0412 -> 0417),
 *    lupa forense y evidencia 100% censurada con barra negra + larga sombra del fotógrafo.
 * 3. TapeXrayScanner: Escáner Rayos X / Blueprint con clip-path revelando bloque rojo inyectado.
 * 4. TrueCrimeArchiveOverlay: Mesa de luz documental policial (ARCHIVO RAROY · IMPUNE).
 * 5. CreepyRevivalGrid: Cuadrícula Chaos -> Snap (SONIC.EXE, SUICIDEMOUSE.AVI, RED MIST).
 * 6. ChannelCtaCard: Tarjeta limpia final ANECDO-PASTAS · SUSCRÍBETE EN YOUTUBE.
 */

export interface EditingSuite2005BgProps {
  /** 0 = cinta sobre el deck; 1 = insertada en la bandeja Betacam */
  tapeInsertProgress?: number;
  /** 0 = tarjeta marina alegre en CRT; 1 = fracturada a RED MIST */
  titleCorruptProgress?: number;
  frameOverride?: number;
}

export const EditingSuite2005Bg: React.FC<EditingSuite2005BgProps> = ({
  tapeInsertProgress = 1,
  titleCorruptProgress = 0,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const insertT = Math.max(0, Math.min(1, tapeInsertProgress));
  const corruptT = Math.max(0, Math.min(1, titleCorruptProgress));

  // Timecode SMPTE corriendo en vivo
  const totalSec = Math.floor(frame / 30);
  const fMod = frame % 30;
  const tc = `00:0${Math.floor(totalSec / 60)}:${String(totalSec % 60).padStart(2, "0")}:${String(fMod).padStart(2, "0")}`;

  // Barras VU deterministas vivas
  const vuBars = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
    const h = 14 + Math.abs(Math.sin(frame * 0.24 + i * 0.9)) * 44;
    return h;
  });

  // Posición física de la cinta Betacam cayendo e ingresando a la ranura
  const tapeY = interpolate(insertT, [0, 0.55, 1], [-125, -18, 22]);
  const tapeScale = interpolate(insertT, [0, 0.55, 1], [1.14, 1.0, 0.88]);
  const tapeOpacity = interpolate(insertT, [0.82, 1], [1, 0.28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="edit-wall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0b111b" />
          <stop offset="60%" stopColor="#141e2e" />
          <stop offset="100%" stopColor="#090d14" />
        </linearGradient>
        <radialGradient id="crt-glow" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor={corruptT > 0.5 ? "#dc2626" : "#38bdf8"} stopOpacity="0.34" />
          <stop offset="100%" stopColor="#090d14" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="crt-screen-ok" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
        <linearGradient id="crt-screen-bad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2a070c" />
          <stop offset="100%" stopColor="#0b0204" />
        </linearGradient>
      </defs>

      {/* CAPA 1: SALA DE EDICIÓN NICKELODEON 2005 (PANELES ACÚSTICOS Y ESTANTES) */}
      <rect width="1080" height="1920" fill="url(#edit-wall)" />
      {/* Espuma acústica */}
      {[120, 260, 400, 540, 680, 820].map((px) => (
        <rect key={px} x={px} y="250" width="115" height="180" rx="6" fill="#0f172a" stroke="#1e293b" strokeWidth="3" />
      ))}

      {/* Letrero luminoso EDIT BAY 04 · 2005 */}
      <g transform="translate(540, 295)">
        <rect x="-185" y="-26" width="370" height="52" rx="8" fill="#180a0d" stroke="#ef4444" strokeWidth="3" />
        <circle cx="-154" cy="0" r="8" fill="#ef4444" opacity={0.45 + 0.55 * Math.abs(Math.sin(frame * 0.14))} />
        <text x="12" y="8" textAnchor="middle" fill="#fecaca" fontFamily="monospace" fontWeight="900" fontSize="22" letterSpacing="3">
          EDIT BAY 04 · 2005
        </text>
      </g>

      {/* Estante superior con cintas Betacam archivadas */}
      <rect x="85" y="458" width="910" height="18" fill="#1f2937" stroke="#090c12" strokeWidth="3" />
      {[110, 152, 194, 240, 282, 742, 784, 826, 872, 914].map((tx, i) => (
        <g key={tx}>
          <rect x={tx} y="376" width="34" height="82" rx="3" fill={i % 3 === 0 ? "#1e3a5f" : "#27272a"} stroke="#090c12" strokeWidth="2.5" />
          <rect x={tx + 6} y="388" width="22" height="36" fill={i === 3 ? "#f97316" : "#cbd5e1"} opacity="0.82" />
        </g>
      ))}

      {/* Resplandor ambiental del monitor CRT */}
      <circle cx="540" cy="700" r="420" fill="url(#crt-glow)" />

      {/* CAPA 2: MONITOR CRT BROADCAST PRINCIPAL + CONSOLA DE EDICIÓN */}
      <g transform="translate(540, 685)">
        {/* Carcasa Sony PVM / Broadcast CRT */}
        <rect x="-276" y="-208" width="552" height="398" rx="22" fill="#272d38" stroke="#090c12" strokeWidth="7" />
        <rect x="-252" y="-184" width="504" height="316" rx="14" fill="#0b0e14" stroke="#111827" strokeWidth="5" />

        {/* Pantalla CRT activa */}
        <rect
          x="-238"
          y="-170"
          width="476"
          height="288"
          rx="10"
          fill={corruptT > 0.5 ? "url(#crt-screen-bad)" : "url(#crt-screen-ok)"}
        />

        {/* Tarjeta alegre submarina (fade out limpio antes de 0.45) */}
        <g opacity={interpolate(corruptT, [0, 0.42], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <circle cx="-155" cy="-95" r="24" fill="#38bdf8" opacity="0.35" />
          <circle cx="168" cy="-70" r="32" fill="#38bdf8" opacity="0.3" />
          <circle cx="-132" cy="52" r="18" fill="#7dd3fc" opacity="0.35" />
          <text x="0" y="-44" textAnchor="middle" fill="#fef08a" fontFamily="Impact, sans-serif" fontSize="50" letterSpacing="2" stroke="#0c4a6e" strokeWidth="3">
            EPISODIO SIN
          </text>
          <text x="0" y="18" textAnchor="middle" fill="#fef08a" fontFamily="Impact, sans-serif" fontSize="58" letterSpacing="2" stroke="#0c4a6e" strokeWidth="3">
            ESTRENAR
          </text>
          <text x="0" y="74" textAnchor="middle" fill="#e0f2fe" fontFamily="monospace" fontWeight="700" fontSize="22">
            REEL MASTER · 2005
          </text>
        </g>

        {/* Tarjeta corrupta fracturada: RED MIST */}
        <g opacity={interpolate(corruptT, [0.46, 0.82], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <line x1="-220" y1="-120" x2="210" y2="90" stroke="#dc2626" strokeWidth="3" opacity="0.45" />
          <line x1="185" y1="-150" x2="-160" y2="105" stroke="#991b1b" strokeWidth="2.5" opacity="0.45" />
          <text x="0" y="-12" textAnchor="middle" fill="#ef4444" fontFamily="Impact, sans-serif" fontSize="86" letterSpacing="6" stroke="#180305" strokeWidth="4">
            RED MIST
          </text>
          <text x="0" y="54" textAnchor="middle" fill="#fecaca" fontFamily="monospace" fontWeight="700" fontSize="22" letterSpacing="3">
            [TITLE CARD CORRUPTA · 2005]
          </text>
        </g>

        {/* Scanlines sutiles sobre el vidrio CRT */}
        {[-150, -110, -70, -30, 10, 50, 90].map((sy) => (
          <line key={sy} x1="-236" y1={sy} x2="236" y2={sy} stroke="#ffffff" strokeWidth="1.5" opacity="0.08" />
        ))}

        {/* Botones inferiores del monitor CRT + LED */}
        <circle cx="-210" cy="158" r="7" fill={corruptT > 0.5 ? "#ef4444" : "#22c55e"} />
        <rect x="-180" y="150" width="28" height="16" rx="3" fill="#475569" />
        <rect x="-142" y="150" width="28" height="16" rx="3" fill="#475569" />
        <text x="155" y="164" textAnchor="middle" fill="#94a3b8" fontFamily="monospace" fontSize="18" fontWeight="700">
          PVM-2005
        </text>
      </g>

      {/* Consola de edición broadcast y Deck Betacam */}
      <g transform="translate(0, 900)">
        <path d="M 40 35 L 1040 35 L 1080 315 L 0 315 Z" fill="#1a212e" stroke="#080b10" strokeWidth="6" />
        <rect x="70" y="65" width="940" height="190" rx="12" fill="#111620" stroke="#2c374b" strokeWidth="3.5" />

        {/* Medidores VU en vivo a la izquierda */}
        <g transform="translate(105, 92)">
          <rect x="0" y="0" width="210" height="128" rx="8" fill="#070a10" stroke="#334155" strokeWidth="2.5" />
          <text x="14" y="24" fill="#94a3b8" fontFamily="monospace" fontSize="15" fontWeight="700">AUDIO VU · CH1/2</text>
          {vuBars.map((h, i) => (
            <g key={i}>
              <rect x={16 + i * 23} y={110 - h} width="16" height={h} rx="2" fill={h > 44 ? "#ef4444" : h > 30 ? "#f59e0b" : "#22c55e"} />
            </g>
          ))}
        </g>

        {/* Ranura Betacam + Cinta física cayendo/entrando */}
        <g transform="translate(360, 92)">
          <rect x="0" y="0" width="350" height="128" rx="8" fill="#0d121a" stroke="#475569" strokeWidth="3" />
          <rect x="24" y="42" width="302" height="36" rx="5" fill="#040609" stroke="#64748b" strokeWidth="2.5" />
          <text x="175" y="28" textAnchor="middle" fill="#94a3b8" fontFamily="monospace" fontSize="14" fontWeight="700" letterSpacing="2">
            BETACAM SP DECK
          </text>
          {/* Cinta Betacam etiquetada EP. SIN ESTRENAR · 2005 */}
          <g transform={`translate(175, ${52 + tapeY}) scale(${tapeScale})`} opacity={tapeOpacity}>
            <rect x="-126" y="-26" width="252" height="58" rx="6" fill="#1e2430" stroke="#06080c" strokeWidth="4" />
            <rect x="-112" y="-16" width="224" height="36" rx="3" fill="#f1f5f9" stroke="#334155" strokeWidth="2" />
            <rect x="-112" y="-16" width="224" height="11" fill="#ea580c" />
            <text x="0" y="10" textAnchor="middle" fill="#0f172a" fontFamily="monospace" fontWeight="900" fontSize="15">
              EP. SIN ESTRENAR · 2005
            </text>
          </g>
          {/* Botones iluminados debajo de la ranura */}
          <rect x="28" y="92" width="44" height="22" rx="4" fill="#16a34a" stroke="#05080d" strokeWidth="2" />
          <rect x="82" y="92" width="44" height="22" rx="4" fill="#dc2626" stroke="#05080d" strokeWidth="2" />
          <rect x="136" y="92" width="44" height="22" rx="4" fill="#2563eb" stroke="#05080d" strokeWidth="2" />
          <rect x="190" y="92" width="44" height="22" rx="4" fill="#eab308" stroke="#05080d" strokeWidth="2" />
        </g>

        {/* Timecode SMPTE LCD a la derecha */}
        <g transform="translate(745, 92)">
          <rect x="0" y="0" width="235" height="128" rx="8" fill="#070a10" stroke="#334155" strokeWidth="2.5" />
          <text x="16" y="28" fill="#64748b" fontFamily="monospace" fontSize="14" fontWeight="700">SMPTE TIMECODE</text>
          <rect x="14" y="42" width="206" height="44" rx="5" fill="#140608" stroke="#7f1d1d" strokeWidth="2" />
          <text x="117" y="72" textAnchor="middle" fill="#ef4444" fontFamily="monospace" fontWeight="900" fontSize="26" letterSpacing="2">
            {tc}
          </text>
          <text x="16" y="112" fill="#94a3b8" fontFamily="monospace" fontSize="13">NICK-POST · 30FPS</text>
        </g>
      </g>

      {/* CAPA 3: MOTAS DE POLVO EN EL HAZ DEL MONITOR */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const dx = 180 + i * 145 + Math.sin(frame * 0.04 + i) * 18;
        const dy = 380 + ((i * 110 + frame * 0.8) % 520);
        return <circle key={i} cx={dx} cy={dy} r="2.8" fill="#e2e8f0" opacity="0.28" />;
      })}
    </svg>
  );
};

export interface ForensicTimelineScrubberProps {
  /** 0..5 mapea a FRAME 0412 .. FRAME 0417 */
  frameStep?: number;
  /** 0..1 progreso de barrido de la lupa forense */
  loupeProgress?: number;
  frameOverride?: number;
}

export const ForensicTimelineScrubber: React.FC<ForensicTimelineScrubberProps> = ({
  frameStep = 2,
  loupeProgress = 0.5,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const clampedStep = Math.max(0, Math.min(5, Math.round(frameStep)));
  const frameNumber = 412 + clampedStep;
  const playheadX = 148 + clampedStep * 136;

  const loupeX = interpolate(Math.max(0, Math.min(1, loupeProgress)), [0, 1], [310, 670]);
  const loupeY = 675 + Math.sin(frame * 0.12) * 10;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="for-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#090c12" />
          <stop offset="100%" stopColor="#141923" />
        </linearGradient>
        <radialGradient id="for-asphalt" cx="52%" cy="46%" r="62%">
          <stop offset="0%" stopColor="#4b5563" />
          <stop offset="68%" stopColor="#1f2937" />
          <stop offset="100%" stopColor="#090b10" />
        </radialGradient>
      </defs>

      {/* Fondo de consola forense */}
      <rect width="1080" height="1920" fill="url(#for-bg)" />

      {/* Encabezado forense seguro (y=305) */}
      <g transform="translate(540, 324)">
        <rect x="-340" y="-26" width="680" height="52" rx="8" fill="#18080b" stroke="#dc2626" strokeWidth="3" />
        <text x="-316" y="8" fill="#ef4444" fontFamily="monospace" fontWeight="900" fontSize="22">
          ● SCRUB FORENSE
        </text>
        <text x="316" y="8" textAnchor="end" fill="#f8fafc" fontFamily="monospace" fontWeight="900" fontSize="24" letterSpacing="2">
          FRAME 0{frameNumber} / 0417
        </text>
      </g>

      {/* Visor de Evidencia Censurada 100% seguro para YouTube (y=375..885) */}
      <g transform="translate(115, 382)">
        <rect x="0" y="0" width="850" height="495" rx="14" fill="#0d1118" stroke="#475569" strokeWidth="5" />
        {/* Fotografía granulada en blanco y negro de pavimento */}
        <rect x="20" y="20" width="810" height="455" rx="6" fill="url(#for-asphalt)" />
        {/* Grietas de pavimento / líneas de banqueta en perspectiva */}
        <g stroke="#111827" strokeWidth="3.5" opacity="0.65">
          <line x1="20" y1="160" x2="830" y2="140" />
          <line x1="20" y1="315" x2="830" y2="295" />
          <line x1="280" y1="20" x2="170" y2="475" />
          <line x1="640" y1="20" x2="720" y2="475" />
        </g>

        {/* LARGA SOMBRA DEL FOTÓGRAFO proyectada sobre el pavimento (única silueta visible) */}
        <g opacity="0.88">
          <path
            d="M 520 475 L 556 320 L 534 252 L 570 218 L 602 222 L 614 198 C 618 168, 654 166, 662 196 L 656 226 L 684 258 L 650 342 L 668 475 Z"
            fill="#040609"
          />
          {/* Silueta de cámara sostenida por la sombra */}
          <rect x="546" y="192" width="44" height="28" rx="4" fill="#040609" />
          <circle cx="542" cy="206" r="10" fill="#040609" />
          {/* Contorno de análisis forense sobre la sombra */}
          <path
            d="M 538 170 L 692 170 L 692 465 L 512 465 Z"
            fill="none"
            stroke="#ef4444"
            strokeWidth="2.5"
            strokeDasharray="10 6"
            opacity="0.72"
          />
          <text x="684" y="160" textAnchor="end" fill="#fca5a5" fontFamily="monospace" fontWeight="700" fontSize="16">
            SOMBRA DEL OPERADOR
          </text>
        </g>

        {/* BARRA NEGRA DE CENSURA SÓLIDA (Cero gore explícito) */}
        <g transform="translate(55, 195)">
          <rect x="0" y="0" width="420" height="170" rx="4" fill="#030406" stroke="#dc2626" strokeWidth="4" />
          <line x1="16" y1="22" x2="404" y2="22" stroke="#dc2626" strokeWidth="2" opacity="0.75" />
          <line x1="16" y1="148" x2="404" y2="148" stroke="#dc2626" strokeWidth="2" opacity="0.75" />
          <text x="210" y="82" textAnchor="middle" fill="#f8fafc" fontFamily="monospace" fontWeight="900" fontSize="28" letterSpacing="3">
            [EVIDENCIA
          </text>
          <text x="210" y="118" textAnchor="middle" fill="#ef4444" fontFamily="monospace" fontWeight="900" fontSize="28" letterSpacing="3">
            CENSURADA]
          </text>
        </g>

        {/* Metadatos de cuadro oculto */}
        <text x="38" y="54" fill="#e2e8f0" fontFamily="monospace" fontWeight="700" fontSize="18">
          INSERT_CLIP_RAW · B&amp;W 35MM
        </text>
        <text x="812" y="54" textAnchor="end" fill="#ef4444" fontFamily="monospace" fontWeight="900" fontSize="18">
          +00:0{clampedStep}f ANOMALÍA
        </text>
      </g>

      {/* Lupa Forense animada recorriendo la evidencia */}
      <g transform={`translate(${loupeX}, ${loupeY})`}>
        <circle cx="0" cy="0" r="88" fill="#ef4444" fillOpacity="0.12" stroke="#e2e8f0" strokeWidth="8" />
        <circle cx="0" cy="0" r="76" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="8 6" />
        <line x1="-24" y1="0" x2="24" y2="0" stroke="#ef4444" strokeWidth="2.5" />
        <line x1="0" y1="-24" x2="0" y2="24" stroke="#ef4444" strokeWidth="2.5" />
        {/* Mango de la lupa */}
        <line x1="64" y1="64" x2="132" y2="132" stroke="#1e293b" strokeWidth="18" strokeLinecap="round" />
        <line x1="64" y1="64" x2="132" y2="132" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* Línea de tiempo NLE inferior con 6 mini-fotogramas (FRAME 0412..0417) en y=920..1150 */}
      <g transform="translate(80, 920)">
        <rect x="0" y="0" width="920" height="225" rx="12" fill="#0d121c" stroke="#334155" strokeWidth="4" />
        <text x="24" y="34" fill="#94a3b8" fontFamily="monospace" fontWeight="700" fontSize="18">
          TIMELINE NLE · RETROCESO CUADRO POR CUADRO
        </text>

        {[0, 1, 2, 3, 4, 5].map((idx) => {
          const fx = 28 + idx * 144;
          const active = idx === clampedStep;
          const isInjected = idx >= 2 && idx <= 4;
          return (
            <g key={idx}>
              <rect
                x={fx}
                y="54"
                width="132"
                height="92"
                rx="6"
                fill={isInjected ? "#2b090e" : "#1e293b"}
                stroke={active ? "#ef4444" : "#475569"}
                strokeWidth={active ? "4.5" : "2.5"}
              />
              {isInjected ? (
                <rect x={fx + 18} y="88" width="96" height="24" fill="#020305" stroke="#dc2626" strokeWidth="2" />
              ) : (
                <circle cx={fx + 66} cy="100" r="18" fill="#4f736e" opacity="0.65" />
              )}
              <text x={fx + 66} y="168" textAnchor="middle" fill={active ? "#fecaca" : "#94a3b8"} fontFamily="monospace" fontWeight="900" fontSize="16">
                0{412 + idx}
              </text>
            </g>
          );
        })}

        {/* Forma de onda de audio abajo */}
        <path
          d="M 28 198 L 96 198 L 122 184 L 154 206 L 260 198 L 310 176 L 340 212 L 410 172 L 455 214 L 540 178 L 620 202 L 760 196 L 885 198"
          stroke="#ef4444"
          strokeWidth="3"
          fill="none"
          opacity="0.82"
        />

        {/* Cursor / Playhead rojo vertical */}
        <g transform={`translate(${playheadX - 80}, 0)`}>
          <polygon points="-14,40 14,40 0,58" fill="#ef4444" />
          <line x1="0" y1="54" x2="0" y2="218" stroke="#ef4444" strokeWidth="4" />
        </g>
      </g>
    </svg>
  );
};

export interface TapeXrayScannerProps {
  /** 0..1 posición horizontal del haz escáner de rayos X sobre la cinta Betacam */
  scanProgress?: number;
  frameOverride?: number;
}

export const TapeXrayScanner: React.FC<TapeXrayScannerProps> = ({
  scanProgress = 0.65,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const scan = Math.max(0, Math.min(1, scanProgress));
  const scanX = interpolate(scan, [0, 1], [115, 965]);
  const reelRot = (frame * 3.5) % 360;
  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.25);

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <clipPath id="xray-reveal-clip">
          <rect x="90" y="340" width={Math.max(0, scanX - 90)} height="760" />
        </clipPath>
        <linearGradient id="xray-beam" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
          <stop offset="85%" stopColor="#38bdf8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Fondo Blueprint oscuro forense */}
      <rect width="1080" height="1920" fill="#050b14" />
      <g stroke="#0f2942" strokeWidth="1.5" opacity="0.55">
        {[120, 240, 360, 480, 600, 720, 840, 960].map((gx) => (
          <line key={gx} x1={gx} y1="260" x2={gx} y2="1240" />
        ))}
        {[340, 460, 580, 700, 820, 940, 1060, 1180].map((gy) => (
          <line key={gy} x1="60" y1={gy} x2="1020" y2={gy} />
        ))}
      </g>

      {/* Cabecera Rayos X */}
      <g transform="translate(540, 344)">
        <rect x="-350" y="-26" width="700" height="52" rx="8" fill="#071829" stroke="#38bdf8" strokeWidth="3" />
        <text x="0" y="8" textAnchor="middle" fill="#bae6fd" fontFamily="monospace" fontWeight="900" fontSize="22" letterSpacing="3">
          ESCÁNER RAYOS X · CINTA BETACAM 2005
        </text>
      </g>

      {/* Vista EXTERIOR normal de la cinta Betacam (antes del escáner) */}
      <g transform="translate(130, 455)">
        <rect x="0" y="0" width="820" height="510" rx="26" fill="#181c24" stroke="#475569" strokeWidth="6" />
        <rect x="44" y="38" width="732" height="125" rx="10" fill="#e2e8f0" stroke="#0f172a" strokeWidth="4" />
        <rect x="44" y="38" width="732" height="32" rx="6" fill="#ea580c" />
        <text x="410" y="114" textAnchor="middle" fill="#0f172a" fontFamily="monospace" fontWeight="900" fontSize="34" letterSpacing="3">
          NICKELODEON MASTER · 2005
        </text>
        <text x="410" y="148" textAnchor="middle" fill="#475569" fontFamily="monospace" fontWeight="700" fontSize="20">
          EPISODIO SIN ESTRENAR — NO EMITIR
        </text>
        {/* Ventanillas opacas de la cinta */}
        <rect x="96" y="216" width="628" height="218" rx="18" fill="#0d1117" stroke="#334155" strokeWidth="4" />
        <circle cx="245" cy="325" r="78" fill="#1e293b" stroke="#334155" strokeWidth="4" />
        <circle cx="575" cy="325" r="78" fill="#1e293b" stroke="#334155" strokeWidth="4" />
      </g>

      {/* Vista RAYOS X REVELADA mediante clip-path */}
      <g clipPath="url(#xray-reveal-clip)">
        <g transform="translate(130, 455)">
          <rect x="0" y="0" width="820" height="510" rx="26" fill="#041526" stroke="#38bdf8" strokeWidth="5" />
          {/* Circuito interno y carcasa wireframe */}
          <rect x="26" y="26" width="768" height="458" rx="18" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="12 6" />
          {/* Carretes magnéticos internos girando */}
          <g transform={`translate(245, 315) rotate(${reelRot})`}>
            <circle cx="0" cy="0" r="118" fill="#082f49" fillOpacity="0.6" stroke="#38bdf8" strokeWidth="3.5" />
            <circle cx="0" cy="0" r="44" fill="none" stroke="#7dd3fc" strokeWidth="3" />
            {[0, 60, 120, 180, 240, 300].map((a) => {
              const r = (a * Math.PI) / 180;
              return <line key={a} x1={Math.cos(r) * 44} y1={Math.sin(r) * 44} x2={Math.cos(r) * 112} y2={Math.sin(r) * 112} stroke="#38bdf8" strokeWidth="3" />;
            })}
          </g>
          <g transform={`translate(575, 315) rotate(${reelRot})`}>
            <circle cx="0" cy="0" r="118" fill="#082f49" fillOpacity="0.6" stroke="#38bdf8" strokeWidth="3.5" />
            <circle cx="0" cy="0" r="44" fill="none" stroke="#7dd3fc" strokeWidth="3" />
            {[0, 60, 120, 180, 240, 300].map((a) => {
              const r = (a * Math.PI) / 180;
              return <line key={a} x1={Math.cos(r) * 44} y1={Math.sin(r) * 44} x2={Math.cos(r) * 112} y2={Math.sin(r) * 112} stroke="#38bdf8" strokeWidth="3" />;
            })}
          </g>
          {/* Cinta magnética cruzando entre carretes */}
          <path d="M 127 315 L 127 440 L 693 440 L 693 315" fill="none" stroke="#7dd3fc" strokeWidth="5" />

          {/* BLOQUE CORRUPTO ROJO INYECTADO DESDE ADENTRO */}
          <g opacity={pulse}>
            <rect x="278" y="88" width="264" height="128" rx="10" fill="#450a0a" fillOpacity="0.88" stroke="#ef4444" strokeWidth="4.5" />
            <line x1="296" y1="122" x2="524" y2="122" stroke="#ef4444" strokeWidth="3" strokeDasharray="14 6" />
            <line x1="296" y1="150" x2="480" y2="150" stroke="#fca5a5" strokeWidth="3" />
            <line x1="296" y1="178" x2="510" y2="178" stroke="#ef4444" strokeWidth="3" strokeDasharray="8 4" />
            {/* Segmento rojo en la cinta magnética */}
            <rect x="335" y="428" width="150" height="24" rx="4" fill="#dc2626" stroke="#fecaca" strokeWidth="2.5" />
          </g>

          {/* Etiqueta forense roja */}
          <rect x="116" y="16" width="588" height="44" rx="6" fill="#2b070c" stroke="#ef4444" strokeWidth="3" />
          <text x="410" y="45" textAnchor="middle" fill="#fecaca" fontFamily="monospace" fontWeight="900" fontSize="20" letterSpacing="1.5">
            [METRAJE INYECTADO · ORIGEN DESCONOCIDO]
          </text>
        </g>
      </g>

      {/* Haz láser escáner vertical */}
      <rect x={scanX - 48} y="395" width="48" height="630" fill="url(#xray-beam)" />
      <line x1={scanX} y1="395" x2={scanX} y2="1025" stroke="#e0f2fe" strokeWidth="5" />
    </svg>
  );
};

export interface TrueCrimeArchiveOverlayProps {
  /** 0..1 deslizamiento físico de acetatos robados sobre mesa de luz */
  celSlideProgress?: number;
  /** 0..1 golpe seco del sello rojo IMPUNE */
  stampProgress?: number;
  frameOverride?: number;
}

export const TrueCrimeArchiveOverlay: React.FC<TrueCrimeArchiveOverlayProps> = ({
  celSlideProgress = 1,
  stampProgress = 1,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const slideX = interpolate(Math.max(0, Math.min(1, celSlideProgress)), [0, 1], [-420, 0]);
  const stampScale = interpolate(Math.max(0, Math.min(1, stampProgress)), [0, 0.7, 1], [2.4, 0.94, 1]);
  const stampOpacity = interpolate(Math.max(0, Math.min(1, stampProgress)), [0, 0.25], [0, 1], {
    extrapolateRight: "clamp",
  });
  const reelAngle = (frame * 2.4) % 360;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="tc-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#080d14" />
          <stop offset="55%" stopColor="#121b26" />
          <stop offset="100%" stopColor="#070b10" />
        </linearGradient>
        <radialGradient id="tc-lighttable" cx="50%" cy="50%" r="58%">
          <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.28" />
          <stop offset="65%" stopColor="#64748b" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#090d14" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* CAPA 1: FONDO DE ARCHIVO POLICIAL / DOCUMENTAL */}
      <rect width="1080" height="1920" fill="url(#tc-bg)" />

      {/* Grabadora de cinta abierta girando en el fondo superior */}
      <g transform="translate(540, 420)" opacity="0.32">
        <rect x="-250" y="-85" width="500" height="170" rx="14" fill="#0f172a" stroke="#334155" strokeWidth="4" />
        <g transform={`translate(-125, 0) rotate(${reelAngle})`}>
          <circle cx="0" cy="0" r="64" fill="none" stroke="#94a3b8" strokeWidth="4" />
          <line x1="-58" y1="0" x2="58" y2="0" stroke="#94a3b8" strokeWidth="4" />
          <line x1="0" y1="-58" x2="0" y2="58" stroke="#94a3b8" strokeWidth="4" />
        </g>
        <g transform={`translate(125, 0) rotate(${reelAngle})`}>
          <circle cx="0" cy="0" r="64" fill="none" stroke="#94a3b8" strokeWidth="4" />
          <line x1="-58" y1="0" x2="58" y2="0" stroke="#94a3b8" strokeWidth="4" />
          <line x1="0" y1="-58" x2="0" y2="58" stroke="#94a3b8" strokeWidth="4" />
        </g>
      </g>

      {/* Cabecera documental segura */}
      <g transform="translate(540, 326)">
        <rect x="-385" y="-26" width="770" height="52" rx="6" fill="#0c1522" stroke="#64748b" strokeWidth="2.8" />
        <text x="0" y="7" textAnchor="middle" fill="#e2e8f0" fontFamily="monospace" fontWeight="900" fontSize="20" letterSpacing="2.5">
          CASO 2001–2005 · EVIDENCIA #01 · ARCHIVO RAROY
        </text>
      </g>

      {/* CAPA 2: MESA DE LUZ DE ANIMACIÓN CON ACETATOS ROBADOS DESLIZÁNDOSE */}
      <g transform={`translate(${120 + slideX}, 470)`}>
        <rect x="0" y="0" width="840" height="635" rx="16" fill="#182230" stroke="#334155" strokeWidth="5" />
        <rect x="36" y="34" width="768" height="565" rx="10" fill="url(#tc-lighttable)" stroke="#94a3b8" strokeWidth="2.5" />
        {/* Regla de registro de animación (Peg bar) */}
        <rect x="190" y="50" width="460" height="22" rx="4" fill="#475569" stroke="#0f172a" strokeWidth="2.5" />
        <circle cx="240" cy="61" r="6" fill="#e2e8f0" />
        <rect x="395" y="55" width="50" height="12" rx="6" fill="#e2e8f0" />
        <circle cx="600" cy="61" r="6" fill="#e2e8f0" />

        {/* Hojas de acetato ligeramente desfasadas */}
        <rect x="82" y="96" width="676" height="462" rx="4" fill="#cbd5e1" fillOpacity="0.08" stroke="#94a3b8" strokeWidth="2" transform="rotate(-1.8 420 327)" />
        <rect x="92" y="106" width="656" height="444" rx="4" fill="#f1f5f9" fillOpacity="0.06" stroke="#e2e8f0" strokeWidth="2.4" />

        {/* Notas de expediente documental abajo izquierda */}
        <g transform="translate(64, 496)">
          <rect x="0" y="0" width="410" height="72" rx="6" fill="#090e16" fillOpacity="0.88" stroke="#475569" strokeWidth="2" />
          <text x="16" y="28" fill="#cbd5e1" fontFamily="monospace" fontWeight="700" fontSize="16">
            ORIGEN: CINTA ROBADA DEL ESTUDIO
          </text>
          <text x="16" y="54" fill="#94a3b8" fontFamily="monospace" fontSize="15">
            ESTADO: SIN PARANORMAL · AUTOR DESCONOCIDO
          </text>
        </g>
      </g>

      {/* Sello rojo de tinta documental IMPUNE con golpe seco */}
      <g
        transform={`translate(715, 972) rotate(-12) scale(${stampScale})`}
        opacity={stampOpacity}
      >
        <rect x="-152" y="-44" width="304" height="88" rx="10" fill="#450a0a" fillOpacity="0.34" stroke="#ef4444" strokeWidth="7" />
        <rect x="-140" y="-34" width="280" height="68" rx="6" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="10 4" />
        <text x="0" y="18" textAnchor="middle" fill="#ef4444" fontFamily="Impact, sans-serif" fontSize="58" letterSpacing="8">
          IMPUNE
        </text>
      </g>
    </svg>
  );
};

export interface CreepyRevivalGridProps {
  /** 0 = explosión caótica dispersa; 1 = encaje limpio Chaos -> Snap en cuadrícula */
  snapProgress?: number;
}

export const CreepyRevivalGrid: React.FC<CreepyRevivalGridProps> = ({ snapProgress = 1 }) => {
  const s = Math.max(0, Math.min(1, snapProgress));
  const cards = [
    {
      title: "SONIC.EXE",
      tag: "MOD FNF · 2021",
      accent: "#2563eb",
      chaosX: -360,
      chaosY: -220,
      chaosRot: -26,
      finalX: 540,
      finalY: 455,
      icon: "sonic",
    },
    {
      title: "SUICIDEMOUSE.AVI",
      tag: "WEDNESDAY'S INFIDELITY",
      accent: "#a1a1aa",
      chaosX: 380,
      chaosY: 60,
      chaosRot: 22,
      finalX: 540,
      finalY: 695,
      icon: "mouse",
    },
    {
      title: "RED MIST",
      tag: "MISTFUL CRIMSON MORNING",
      accent: "#dc2626",
      chaosX: -280,
      chaosY: 310,
      chaosRot: -18,
      finalX: 540,
      finalY: 935,
      icon: "squid",
    },
  ] as const;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      {cards.map((c, idx) => {
        const cx = interpolate(s, [0, 1], [c.finalX + c.chaosX, c.finalX]);
        const cy = interpolate(s, [0, 1], [c.finalY + c.chaosY, c.finalY]);
        const rot = interpolate(s, [0, 1], [c.chaosRot, 0]);
        const isRedMist = c.icon === "squid";
        return (
          <g key={idx} transform={`translate(${cx}, ${cy}) rotate(${rot})`}>
            <rect
              x="-345"
              y="-92"
              width="690"
              height="184"
              rx="18"
              fill={isRedMist ? "#1f070b" : "#0e141f"}
              stroke={c.accent}
              strokeWidth={isRedMist ? "5.5" : "4"}
            />
            {/* Emblema vectorial izquierdo */}
            <rect x="-315" y="-66" width="132" height="132" rx="14" fill="#070a10" stroke={c.accent} strokeWidth="3" />
            {c.icon === "sonic" && (
              <g transform="translate(-249, 0)">
                <path d="M -38 22 L -46 -12 L -18 -26 L 0 -42 L 22 -24 L 44 -12 L 36 22 Q 0 38 -38 22 Z" fill="#1d4ed8" stroke="#05080f" strokeWidth="3.5" />
                <circle cx="-14" cy="-2" r="9" fill="#050203" />
                <circle cx="14" cy="-2" r="9" fill="#050203" />
                <circle cx="-14" cy="-2" r="4" fill="#ef4444" />
                <circle cx="14" cy="-2" r="4" fill="#ef4444" />
              </g>
            )}
            {c.icon === "mouse" && (
              <g transform="translate(-249, 4)">
                <circle cx="-26" cy="-34" r="18" fill="#18181b" stroke="#71717a" strokeWidth="2.5" />
                <circle cx="26" cy="-34" r="18" fill="#18181b" stroke="#71717a" strokeWidth="2.5" />
                <circle cx="0" cy="4" r="30" fill="#27272a" stroke="#a1a1aa" strokeWidth="2.5" />
                <ellipse cx="-10" cy="-2" rx="6" ry="10" fill="#e4e4e7" />
                <ellipse cx="10" cy="-2" rx="6" ry="10" fill="#e4e4e7" />
                <path d="M -18 18 Q 0 30 18 18" stroke="#e4e4e7" strokeWidth="3" fill="none" />
              </g>
            )}
            {c.icon === "squid" && (
              <g transform="translate(-249, 4)">
                <path d="M -28 -8 C -34 -36, 34 -36, 28 -8 L 22 30 Q 0 38 -22 30 Z" fill="#4f736e" stroke="#090d10" strokeWidth="3.5" />
                <circle cx="-11" cy="-2" r="8" fill="#180507" />
                <circle cx="11" cy="-2" r="8" fill="#180507" />
                <circle cx="-11" cy="-2" r="4.5" fill="#ef4444" />
                <circle cx="11" cy="-2" r="4.5" fill="#ef4444" />
                <path d="M -6 6 L -8 24 Q 0 30 8 24 L 6 6 Z" fill="#3a5955" />
              </g>
            )}

            {/* Texto de tarjeta */}
            <text x="-152" y="-12" fill="#f8fafc" fontFamily="Impact, sans-serif" fontSize="48" letterSpacing="2">
              {c.title}
            </text>
            <text x="-152" y="34" fill={isRedMist ? "#fca5a5" : "#94a3b8"} fontFamily="monospace" fontWeight="900" fontSize="22" letterSpacing="2">
              {c.tag}
            </text>
            {/* 4 nodos técnicos de esquina en la tarjeta Red Mist */}
            {isRedMist && (
              <g fill="#ef4444">
                <rect x="-351" y="-98" width="12" height="12" />
                <rect x="339" y="-98" width="12" height="12" />
                <rect x="-351" y="86" width="12" height="12" />
                <rect x="339" y="86" width="12" height="12" />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export interface ChannelCtaCardProps {
  /** 0..1 progreso de entrada con spring seco */
  entryProgress?: number;
  /** Centro vertical dentro de Zona Segura superior-media (default 580, lejos de subtítulos en 1235) */
  y?: number;
  frameOverride?: number;
}

export const ChannelCtaCard: React.FC<ChannelCtaCardProps> = ({
  entryProgress = 1,
  y = 580,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const p = Math.max(0, Math.min(1, entryProgress));
  const scale = interpolate(p, [0, 1], [0.84, 1]);
  const translateY = interpolate(p, [0, 1], [48, 0]);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.16);

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <defs>
        <linearGradient id="cta-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#14080c" />
          <stop offset="100%" stopColor="#090c14" />
        </linearGradient>
        <linearGradient id="cta-btn" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
      </defs>

      <g transform={`translate(540, ${y + translateY}) scale(${scale})`} opacity={p}>
        {/* Halo de contraluz carmesí suave */}
        <ellipse cx="0" cy="0" rx="400" ry="215" fill="#dc2626" opacity={0.18 + pulse * 0.08} />

        {/* Tarjeta principal con marco técnico de evidencia */}
        <rect x="-365" y="-175" width="730" height="350" rx="24" fill="url(#cta-bg)" stroke="#dc2626" strokeWidth="4.5" />
        {/* 4 nodos cuadrados de esquina */}
        <rect x="-373" y="-183" width="16" height="16" fill="#ef4444" />
        <rect x="357" y="-183" width="16" height="16" fill="#ef4444" />
        <rect x="-373" y="167" width="16" height="16" fill="#ef4444" />
        <rect x="357" y="167" width="16" height="16" fill="#ef4444" />

        {/* Ícono de YouTube vectorial limpio */}
        <g transform="translate(0, -104)">
          <rect x="-48" y="-32" width="96" height="64" rx="16" fill="#dc2626" stroke="#fecaca" strokeWidth="2.5" />
          <polygon points="-14,-16 22,0 -14,16" fill="#ffffff" />
        </g>

        {/* Nombre del canal */}
        <text x="0" y="-12" textAnchor="middle" fill="#f8fafc" fontFamily="Impact, sans-serif" fontSize="64" letterSpacing="4">
          ANECDO-PASTAS
        </text>

        {/* Botón SUSCRÍBETE EN YOUTUBE */}
        <g transform="translate(0, 56)">
          <rect x="-252" y="-34" width="504" height="68" rx="34" fill="url(#cta-btn)" stroke="#fca5a5" strokeWidth="2.5" />
          <text x="0" y="11" textAnchor="middle" fill="#ffffff" fontFamily="monospace" fontWeight="900" fontSize="27" letterSpacing="2.5">
            SUSCRÍBETE EN YOUTUBE
          </text>
        </g>

        {/* Sub-etiqueta */}
        <text x="0" y="136" textAnchor="middle" fill="#cbd5e1" fontFamily="monospace" fontWeight="700" fontSize="20" letterSpacing="2">
          MÁS CREEPYPASTAS Y TERROR EN EL CANAL
        </text>
      </g>
    </svg>
  );
};
