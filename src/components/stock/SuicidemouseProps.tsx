import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * SuicidemouseProps — Atrezzo y Escenarios Densos de 3 Capas (Estándar v11)
 *
 * Módulos incluidos:
 *  1. ArchiveProjectionRoomBg (Bóveda 35mm, estantes de latas, proyector, monitor 02:30 -> 09:04)
 *  2. Youtube2009PlayerCard (Reproductor minimalista retro YouTube 2009 con contador de millones)
 *  3. Studio1928DeskBg (Mesa de dibujo 1928, lámpara verde, tintero derramado, "BASURA", firma robada)
 *  4. FestivalCinemaBg (Sala de cine 1928 con butacas, público y pantalla "EL MAL DÍA DE LARRY")
 *  5. ChannelCtaCard (Tarjeta oscura vintage de cierre "ANECDO-PASTAS · SUSCRÍBETE EN YOUTUBE")
 */

// ============================================================================
// 1. ArchiveProjectionRoomBg — Sala de Bóveda y Proyección 35mm (2009)
// ============================================================================
export interface ArchiveProjectionRoomBgProps {
  /** Texto visible en el monitor de digitalización (ej. "02:30", "06:00", "07:00", "09:04") */
  timecode?: string;
  /** Progreso 0..1 de la barra de reproducción del monitor */
  timelineProgress?: number;
  /** Enciende el haz del proyector 35mm y hace girar los carretes */
  projectorActive?: boolean;
  frameOverride?: number;
}

export const ArchiveProjectionRoomBg: React.FC<ArchiveProjectionRoomBgProps> = ({
  timecode = "02:30 / 09:04",
  timelineProgress = 0.28,
  projectorActive = true,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const reelAngle = projectorActive ? (frame * 5) % 360 : 0;
  const clampedProg = Math.max(0.04, Math.min(1, timelineProgress));
  const isAnomaly = clampedProg >= 0.65 || timecode.includes("09:04");

  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="vaultWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090a0e" />
          <stop offset="60%" stopColor="#161820" />
          <stop offset="100%" stopColor="#0d0e13" />
        </linearGradient>
        <linearGradient id="projBeam" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stopColor="#f0efe6" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#f0efe6" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {/* Capa 1 (Fondo): Paredes de bóveda y estantes metálicos llenos de latas 35mm */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#vaultWallGrad)" />

      {/* Estanterías de archivo a izquierda y derecha */}
      {[46, 650].map((sx, sIdx) => (
        <g key={`shelf-${sIdx}`}>
          <rect x={sx} y="230" width="384" height="1060" fill="#111319" stroke="#2d313d" strokeWidth="5" />
          {[330, 500, 670, 840, 1010, 1180].map((sy, rIdx) => (
            <g key={`row-${sIdx}-${rIdx}`}>
              <rect x={sx} y={sy} width="384" height="14" fill="#2b2f3b" stroke="#08090d" strokeWidth="2.5" />
              {/* Pilas de latas metálicas de película 35mm */}
              {[0, 1, 2, 3].map((cIdx) => {
                const cx = sx + 22 + cIdx * 90;
                const stackH = 2 + ((rIdx + cIdx + sIdx) % 3);
                return (
                  <g key={`can-${cIdx}`}>
                    {Array.from({ length: stackH }).map((_, k) => {
                      const cy = sy - 22 - k * 24;
                      const isLabeled = sIdx === 0 && rIdx === 2 && cIdx === 2 && k === 1;
                      return (
                        <g key={`st-${k}`}>
                          <rect
                            x={cx}
                            y={cy}
                            width="74"
                            height="20"
                            rx="4"
                            fill={isLabeled ? "#6e2328" : "#3a3f4d"}
                            stroke="#0a0b0f"
                            strokeWidth="2.4"
                          />
                          <rect x={cx + 12} y={cy + 6} width="38" height="7" rx="1" fill={isLabeled ? "#ece6d8" : "#9ca3af"} opacity="0.72" />
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </g>
          ))}
        </g>
      ))}

      {/* Piso industrial de la bóveda */}
      <path d="M 0 1280 L 1080 1280 L 1080 1920 L 0 1920 Z" fill="#121318" stroke="#060709" strokeWidth="5" />
      <line x1="0" y1="1420" x2="1080" y2="1420" stroke="#232630" strokeWidth="3" />
      <line x1="0" y1="1580" x2="1080" y2="1580" stroke="#1e2029" strokeWidth="3" />

      {/* Capa 2 (Plano Medio): Mesa de digitalización + Monitor con barra 02:30 -> 09:04 */}
      <g>
        {/* Mesa robusta de metal y madera oscura */}
        <rect x="70" y="1090" width="940" height="44" rx="6" fill="#292420" stroke="#090808" strokeWidth="5" />
        <rect x="115" y="1134" width="38" height="390" fill="#181920" stroke="#070709" strokeWidth="4" />
        <rect x="927" y="1134" width="38" height="390" fill="#181920" stroke="#070709" strokeWidth="4" />

        {/* Proyector de película 35mm a la izquierda de la mesa */}
        <g transform="translate(230, 960)">
          {/* Pedestal y cuerpo del proyector */}
          <rect x="-56" y="16" width="112" height="114" rx="8" fill="#282b33" stroke="#08090c" strokeWidth="4.5" />
          <rect x="-36" y="34" width="72" height="54" rx="4" fill="#181a20" stroke="#474d5c" strokeWidth="2.5" />
          {/* Lente frontal */}
          <path d="M 56 40 L 104 30 L 104 80 L 56 70 Z" fill="#1e2028" stroke="#08090c" strokeWidth="4" />
          <ellipse cx="104" cy="55" rx="7" ry="22" fill={projectorActive ? "#f5f4eb" : "#525866"} stroke="#08090c" strokeWidth="3" />
          {/* Carrete superior girando */}
          <g transform={`translate(-34, -36) rotate(${reelAngle})`}>
            <circle cx="0" cy="0" r="52" fill="#252830" stroke="#08090c" strokeWidth="4" />
            <circle cx="0" cy="0" r="44" fill="#14161c" stroke="#717787" strokeWidth="2.5" />
            <circle cx="0" cy="-24" r="10" fill="#08090c" />
            <circle cx="21" cy="12" r="10" fill="#08090c" />
            <circle cx="-21" cy="12" r="10" fill="#08090c" />
            <circle cx="0" cy="0" r="10" fill="#9ca3af" />
          </g>
          {/* Carrete trasero girando */}
          <g transform={`translate(42, -26) rotate(${-reelAngle * 1.15})`}>
            <circle cx="0" cy="0" r="44" fill="#252830" stroke="#08090c" strokeWidth="4" />
            <circle cx="0" cy="0" r="36" fill="#14161c" stroke="#717787" strokeWidth="2.2" />
            <circle cx="0" cy="-19" r="8" fill="#08090c" />
            <circle cx="17" cy="10" r="8" fill="#08090c" />
            <circle cx="-17" cy="10" r="8" fill="#08090c" />
            <circle cx="0" cy="0" r="8" fill="#9ca3af" />
          </g>
          {/* Haz de luz polvoriento del proyector */}
          {projectorActive && (
            <g>
              <path d="M 106 38 L 760 -190 L 760 210 L 106 72 Z" fill="url(#projBeam)" />
              {/* Motas de polvo flotando determinísticamente en el haz */}
              {[0, 1, 2, 3, 4, 5, 6].map((p) => {
                const px = 180 + ((p * 88 + frame * 1.6) % 520);
                const py = -50 + ((p * 47) % 160) + Math.sin(frame * 0.08 + p) * 12;
                return <circle key={`dust-${p}`} cx={px} cy={py} r={2.5 + (p % 3)} fill="#f3f3eb" opacity="0.45" />;
              })}
            </g>
          )}
        </g>

        {/* Monitor CRT/Digital de Transferencia a la derecha con barra 02:30 -> 09:04 */}
        <g transform="translate(555, 760)">
          <rect x="0" y="0" width="380" height="310" rx="14" fill="#262830" stroke="#08090c" strokeWidth="5" />
          <rect x="20" y="20" width="340" height="214" rx="8" fill="#0b0c10" stroke="#474d5c" strokeWidth="3" />
          {/* Etiqueta de archivo digitalizado */}
          <text x="36" y="54" fill="#a1a1aa" fontSize="20" fontWeight="700" fontFamily="Consolas, monospace">
            TRANSFER_35MM // ARCHIVE
          </text>
          <text x="36" y="88" fill="#f4f4ee" fontSize="26" fontWeight="800" fontFamily="Consolas, monospace">
            suicidemouse.avi
          </text>
          {/* Indicador de duración anómala */}
          <rect x="36" y="108" width="308" height="44" rx="6" fill={isAnomaly ? "rgba(153,27,27,0.34)" : "#161820"} stroke={isAnomaly ? "#dc2626" : "#3f4452"} strokeWidth="2.4" />
          <text
            x="190"
            y="139"
            textAnchor="middle"
            fill={isAnomaly ? "#f87171" : "#e4e4e7"}
            fontSize="28"
            fontWeight="900"
            fontFamily="Consolas, monospace"
          >
            {timecode}
          </text>
          {/* Barra de progreso */}
          <rect x="36" y="176" width="308" height="16" rx="4" fill="#232630" />
          <rect x="36" y="176" width={308 * clampedProg} height="16" rx="4" fill={isAnomaly ? "#dc2626" : "#d4d4dc"} />
          {/* Marca de corte aparente en 02:30 */}
          <line x1={36 + 308 * 0.28} y1="168" x2={36 + 308 * 0.28} y2="198" stroke="#facc15" strokeWidth="3" />
          <text x={36 + 308 * 0.28} y="216" textAnchor="middle" fill="#facc15" fontSize="14" fontWeight="700" fontFamily="Consolas, monospace">
            02:30
          </text>
          <text x="344" y="216" textAnchor="end" fill="#f87171" fontSize="14" fontWeight="800" fontFamily="Consolas, monospace">
            09:04
          </text>
          {/* Botones inferiores del monitor */}
          <circle cx="52" cy="272" r="9" fill={projectorActive ? "#22c55e" : "#71717a"} />
          <rect x="86" y="264" width="36" height="16" rx="3" fill="#3f4452" />
          <rect x="136" y="264" width="36" height="16" rx="3" fill="#3f4452" />
          <rect x="186" y="264" width="36" height="16" rx="3" fill="#3f4452" />
        </g>
      </g>
    </svg>
  );
};

// ============================================================================
// 2. Youtube2009PlayerCard — Reproductor Minimalista Retro YouTube 2009
// ============================================================================
export interface Youtube2009PlayerCardProps {
  /** Número de visitas animado (ej. 1_240_000 -> 8_420_000) */
  views?: number;
  /** Progreso 0..1 de la barra roja del reproductor */
  playProgress?: number;
  /** Código de tiempo mostrado en el reproductor */
  currentTimeLabel?: string;
  frameOverride?: number;
}

export const Youtube2009PlayerCard: React.FC<Youtube2009PlayerCardProps> = ({
  views = 4820410,
  playProgress = 0.68,
  currentTimeLabel = "06:12 / 09:04",
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const formattedViews = Math.round(views).toLocaleString("en-US");
  const p = Math.max(0.05, Math.min(1, playProgress));

  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      {/* Fondo oscuro de escritorio 2009 */}
      <rect x="0" y="0" width="1080" height="1920" fill="#0d0e12" />

      {/* Ventana del reproductor centrada dentro de Zona Segura (y: 330..1130) */}
      <g transform="translate(88, 342)">
        {/* Sombra de ventana */}
        <rect x="10" y="14" width="904" height="756" rx="14" fill="#000000" opacity="0.58" />
        {/* Cuerpo principal clásico gris claro de YouTube 2009 */}
        <rect x="0" y="0" width="904" height="756" rx="12" fill="#e5e5e8" stroke="#3f3f46" strokeWidth="4" />

        {/* Barra superior de navegador 2009 */}
        <path d="M 0 12 Q 0 0 12 0 L 892 0 Q 904 0 904 12 L 904 54 L 0 54 Z" fill="#2c2d34" />
        <circle cx="28" cy="27" r="8" fill="#ef4444" />
        <circle cx="54" cy="27" r="8" fill="#eab308" />
        <circle cx="80" cy="27" r="8" fill="#22c55e" />
        <rect x="116" y="13" width="748" height="28" rx="6" fill="#18191f" stroke="#4b4d5a" strokeWidth="1.5" />
        <text x="134" y="32" fill="#cbd5e1" fontSize="17" fontFamily="Consolas, monospace">
          http://www.youtube.com/watch?v=suicidemouse_1930_avi
        </text>

        {/* Cabecera YouTube 2009 + Título */}
        <rect x="24" y="72" width="112" height="40" rx="8" fill="#cc181e" />
        <text x="80" y="100" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="900" fontFamily="Arial, sans-serif">
          Tube
        </text>
        <text x="152" y="100" fill="#18181b" fontSize="30" fontWeight="800" fontFamily="Arial, sans-serif">
          suicidemouse.avi · 9:04
        </text>
        <text x="876" y="98" textAnchor="end" fill="#52525b" fontSize="20" fontWeight="700" fontFamily="Arial, sans-serif">
          2009 ARCHIVE
        </text>

        {/* Pantalla de video interna 4:3 vintage */}
        <rect x="24" y="128" width="856" height="466" fill="#09090b" stroke="#18181b" strokeWidth="4" />
        {/* Edificios silueteados en miniatura dentro del video */}
        <g opacity="0.72">
          <rect x="44" y="210" width="120" height="340" fill="#1e1e24" />
          <rect x="180" y="250" width="130" height="300" fill="#26262e" />
          <rect x="330" y="190" width="150" height="360" fill="#1b1b22" />
          <rect x="500" y="230" width="135" height="320" fill="#25252d" />
          <rect x="655" y="200" width="180" height="350" fill="#1f1f27" />
          <rect x="24" y="510" width="856" height="84" fill="#3a3a42" />
          {/* Silueta del ratón caminando dentro del reproductor */}
          <g transform={`translate(${450 + Math.sin(frame * 0.14) * 10}, 456)`}>
            <circle cx="-20" cy="-64" r="18" fill="#0b0b0e" />
            <circle cx="20" cy="-64" r="18" fill="#0b0b0e" />
            <circle cx="0" cy="-36" r="28" fill="#0b0b0e" />
            <ellipse cx="0" cy="-32" rx="18" ry="18" fill="#d8d8d0" />
            <ellipse cx="0" cy="18" rx="22" ry="32" fill="#0b0b0e" />
            <line x1="-10" y1="46" x2="-14" y2="76" stroke="#0b0b0e" strokeWidth="8" />
            <line x1="10" y1="46" x2="14" y2="76" stroke="#0b0b0e" strokeWidth="8" />
          </g>
        </g>

        {/* Controles clásicos grises de YouTube 2009 */}
        <rect x="24" y="594" width="856" height="46" fill="#d4d4d8" stroke="#71717a" strokeWidth="2" />
        {/* Botón Play/Pause */}
        <rect x="40" y="606" width="8" height="22" fill="#27272a" />
        <rect x="54" y="606" width="8" height="22" fill="#27272a" />
        {/* Scrubber gris + rojo */}
        <rect x="86" y="611" width="584" height="12" rx="3" fill="#a1a1aa" />
        <rect x="86" y="611" width={584 * p} height="12" rx="3" fill="#cc181e" />
        <circle cx={86 + 584 * p} cy="617" r="9" fill="#f4f4f5" stroke="#52525b" strokeWidth="2.5" />
        <text x="864" y="623" textAnchor="end" fill="#18181b" fontSize="19" fontWeight="700" fontFamily="Consolas, monospace">
          {currentTimeLabel}
        </text>

        {/* Fila inferior: Estrellas clásicas + Contador de millones de visitas */}
        <text x="30" y="688" fill="#b91c1c" fontSize="30" fontWeight="900">
          ★★★★★
        </text>
        <text x="206" y="686" fill="#3f3f46" fontSize="22" fontWeight="700" fontFamily="Arial, sans-serif">
          RECREACIONES VIRALES · CREEPYPASTA
        </text>
        <rect x="560" y="654" width="320" height="76" rx="8" fill="#18181b" />
        <text x="720" y="686" textAnchor="middle" fill="#a1a1aa" fontSize="16" fontWeight="700" letterSpacing="2" fontFamily="Consolas, monospace">
          VIEWS / VISITAS
        </text>
        <text x="720" y="718" textAnchor="middle" fill="#f4f4ee" fontSize="30" fontWeight="900" fontFamily="Consolas, monospace">
          {formattedViews}
        </text>
      </g>
    </svg>
  );
};

// ============================================================================
// 3. Studio1928DeskBg — Estudio de Animación de 1928 (Sepia & Carbón)
// ============================================================================
export interface Studio1928DeskBgProps {
  /** Estado de la firma en la hoja de boceto ("william" -> "forged" tachando William y poniendo Joseph) */
  signatureState?: "william" | "forged";
  /** Muestra la palabra "BASURA" rayada en la madera y tinta derramada */
  showSabotageDesk?: boolean;
  /** Muestra carta de despido sobre el escritorio */
  showFiredNotice?: boolean;
  frameOverride?: number;
}

export const Studio1928DeskBg: React.FC<Studio1928DeskBgProps> = ({
  signatureState = "william",
  showSabotageDesk = false,
  showFiredNotice = false,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const lampFlicker = 0.94 + Math.sin(frame * 0.14) * 0.04;

  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="sepiaWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b140d" />
          <stop offset="55%" stopColor="#2e2217" />
          <stop offset="100%" stopColor="#1a130c" />
        </linearGradient>
        <radialGradient id="bankerLampGlow" cx="76%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#e5c88c" stopOpacity={0.34 * lampFlicker} />
          <stop offset="60%" stopColor="#b08b51" stopOpacity={0.12 * lampFlicker} />
          <stop offset="100%" stopColor="#1a130c" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Capa 1 (Fondo): Pared de estudio de 1928 con tablero de acetatos y bocetos */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#sepiaWall)" />
      {/* Tablero de corcho lleno de bocetos vintage */}
      <rect x="74" y="296" width="932" height="510" rx="8" fill="#3f2f20" stroke="#18110b" strokeWidth="6" />
      {[
        { x: 112, y: 334, rot: -4, w: 165, h: 196 },
        { x: 318, y: 326, rot: 3, w: 175, h: 204 },
        { x: 536, y: 342, rot: -2, w: 170, h: 192 },
        { x: 754, y: 330, rot: 5, w: 185, h: 200 },
        { x: 196, y: 562, rot: 2, w: 180, h: 190 },
        { x: 642, y: 556, rot: -3, w: 190, h: 196 },
      ].map((sk, idx) => (
        <g key={`pin-${idx}`} transform={`translate(${sk.x}, ${sk.y}) rotate(${sk.rot})`}>
          <rect x="0" y="0" width={sk.w} height={sk.h} fill="#e6d6bc" stroke="#261b12" strokeWidth="3" />
          {/* Mini boceto a carbón de Larry el Ratón */}
          <circle cx={sk.w * 0.42} cy={sk.h * 0.34} r="14" fill="#231911" opacity="0.82" />
          <circle cx={sk.w * 0.62} cy={sk.h * 0.34} r="14" fill="#231911" opacity="0.82" />
          <circle cx={sk.w * 0.52} cy={sk.h * 0.48} r="22" fill="#231911" opacity="0.82" />
          <ellipse cx={sk.w * 0.52} cy={sk.h * 0.52} rx="14" ry="13" fill="#e6d6bc" />
          <line x1="18" y1={sk.h - 28} x2={sk.w - 22} y2={sk.h - 28} stroke="#5a4532" strokeWidth="2.5" />
          <circle cx={sk.w / 2} cy="12" r="5" fill="#8f2924" stroke="#18110b" strokeWidth="1.5" />
        </g>
      ))}

      {/* Luz cálida de la lámpara de escritorio verde */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#bankerLampGlow)" />

      {/* Capa 2 (Plano Medio): Mesa de dibujo inclinada de madera 1928 */}
      <path
        d="M -20 970 L 1100 970 L 1100 1920 L -20 1920 Z"
        fill="#4f3925"
        stroke="#18100a"
        strokeWidth="6"
      />
      {/* Vetas de madera */}
      <path d="M 0 1050 Q 540 1034 1080 1054" stroke="#362516" strokeWidth="3.5" fill="none" opacity="0.6" />
      <path d="M 0 1220 Q 540 1244 1080 1216" stroke="#362516" strokeWidth="3.5" fill="none" opacity="0.55" />
      <path d="M 0 1440 Q 540 1418 1080 1448" stroke="#362516" strokeWidth="3.5" fill="none" opacity="0.55" />

      {/* Lámpara clásica verde de banquero/animador a la derecha */}
      <g transform="translate(866, 868)">
        <ellipse cx="0" cy="118" rx="52" ry="14" fill="#2c2216" stroke="#140e09" strokeWidth="4" />
        <path d="M -8 114 L -4 10 L 8 10 L 12 114 Z" fill="#b48f50" stroke="#18110b" strokeWidth="3.5" />
        <path d="M -68 18 C -60 -26, 48 -26, 56 18 Z" fill="#1d5439" stroke="#11241a" strokeWidth="4.5" />
        <path d="M -54 12 L 42 12" stroke="#9be2b8" strokeWidth="4" opacity="0.65" />
      </g>

      {/* Hoja principal de boceto con firma William -> Joseph */}
      <g transform="translate(278, 932) rotate(-2.5)">
        <rect x="0" y="0" width="468" height="270" rx="3" fill="#efe2c9" stroke="#1f160e" strokeWidth="4" />
        <text x="26" y="42" fill="#4f3c29" fontSize="20" fontWeight="700" fontFamily="Georgia, serif">
          STUDIO SHEET · 1928 — &ldquo;LARRY EL RATÓN&rdquo;
        </text>
        <line x1="24" y1="54" x2="444" y2="54" stroke="#8c7558" strokeWidth="2" />

        {/* Palabra "BASURA" rayada en la madera a la izquierda si showSabotageDesk */}
        {showSabotageDesk && (
          <g transform="translate(-180, 128) rotate(-14)">
            <text
              x="0"
              y="0"
              fill="#1a120b"
              fontSize="44"
              fontWeight="900"
              letterSpacing="4"
              fontFamily="Impact, sans-serif"
              opacity="0.82"
            >
              BASURA
            </text>
            <line x1="-8" y1="-12" x2="178" y2="-16" stroke="#1a120b" strokeWidth="4.5" />
          </g>
        )}

        {/* Área de firma original / falsificada */}
        <text x="28" y="218" fill="#5e4934" fontSize="22" fontStyle="italic" fontFamily="Georgia, serif">
          Creador / Firma:
        </text>
        <text
          x="212"
          y="218"
          fill="#261b12"
          fontSize="34"
          fontStyle="italic"
          fontWeight="700"
          fontFamily="Georgia, serif"
        >
          William
        </text>
        {signatureState === "forged" && (
          <g>
            {/* Tachón agresivo sobre William + firma falsa "Joseph" */}
            <path d="M 198 206 L 348 202 M 202 218 L 344 214" stroke="#8f1d1d" strokeWidth="5.5" strokeLinecap="round" />
            <text
              x="266"
              y="256"
              fill="#8f1d1d"
              fontSize="38"
              fontWeight="900"
              fontStyle="italic"
              fontFamily="Georgia, serif"
            >
              Joseph Elliot
            </text>
          </g>
        )}
      </g>

      {/* Frasco de tinta volcado y mancha negra escurriendo */}
      <g transform="translate(178, 998)">
        {showSabotageDesk && (
          <path
            d="M 40 16 C 98 2, 168 24, 152 64 C 136 96, 62 92, 34 62 C 12 42, 18 22, 40 16 Z"
            fill="#0b0908"
            opacity="0.88"
          />
        )}
        <g transform={showSabotageDesk ? "rotate(78)" : "rotate(0)"}>
          <rect x="-22" y="-14" width="44" height="54" rx="6" fill="#181514" stroke="#080706" strokeWidth="3.5" />
          <rect x="-12" y="-28" width="24" height="16" rx="3" fill="#2c2623" stroke="#080706" strokeWidth="3" />
          <rect x="-16" y="4" width="32" height="20" fill="#e5d5b7" opacity="0.85" />
          <text x="0" y="18" textAnchor="middle" fill="#181514" fontSize="11" fontWeight="900">
            INK
          </text>
        </g>
      </g>

      {/* Aviso de despido (si showFiredNotice) */}
      {showFiredNotice && (
        <g transform="translate(658, 956) rotate(7)">
          <rect x="0" y="0" width="268" height="174" rx="4" fill="#ead9bc" stroke="#1f160e" strokeWidth="4" />
          <rect x="20" y="22" width="228" height="44" fill="none" stroke="#991b1b" strokeWidth="4" />
          <text x="134" y="53" textAnchor="middle" fill="#991b1b" fontSize="28" fontWeight="900" letterSpacing="2" fontFamily="Impact, sans-serif">
            DESPEDIDO
          </text>
          <line x1="24" y1="92" x2="244" y2="92" stroke="#5e4934" strokeWidth="2.5" />
          <line x1="24" y1="116" x2="216" y2="116" stroke="#5e4934" strokeWidth="2.5" />
          <line x1="24" y1="140" x2="188" y2="140" stroke="#5e4934" strokeWidth="2.5" />
        </g>
      )}
    </svg>
  );
};

// ============================================================================
// 4. FestivalCinemaBg — Sala de Cine del Festival de 1928
// ============================================================================
export interface FestivalCinemaBgProps {
  /** Qué proyecta la pantalla del cine */
  screenMode?: "title_card" | "distorted_film" | "dedication";
  /** Estado de pánico del público (levanta siluetas) */
  audienceChaos?: number;
  frameOverride?: number;
}

export const FestivalCinemaBg: React.FC<FestivalCinemaBgProps> = ({
  screenMode = "title_card",
  audienceChaos = 0,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const flicker = 0.92 + Math.sin(frame * 0.42) * 0.05;
  const chaos = Math.max(0, Math.min(1, audienceChaos));

  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="cinemaCurtain" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2b1214" />
          <stop offset="50%" stopColor="#4f1c20" />
          <stop offset="100%" stopColor="#260f11" />
        </linearGradient>
        <radialGradient id="screenGlow" cx="50%" cy="38%" r="48%">
          <stop offset="0%" stopColor="#efe4cf" stopOpacity={0.28 * flicker} />
          <stop offset="100%" stopColor="#0a0807" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Fondo de sala de cine 1928 */}
      <rect x="0" y="0" width="1080" height="1920" fill="#100b09" />
      <rect x="0" y="0" width="1080" height="1920" fill="url(#screenGlow)" />

      {/* Cortinas de terciopelo laterales art-deco */}
      <path d="M 0 0 L 148 0 C 122 360, 134 780, 102 1260 L 0 1260 Z" fill="url(#cinemaCurtain)" stroke="#120708" strokeWidth="5" />
      <path d="M 1080 0 L 932 0 C 958 360, 946 780, 978 1260 L 1080 1260 Z" fill="url(#cinemaCurtain)" stroke="#120708" strokeWidth="5" />
      {/* Cenefa superior art-deco */}
      <path d="M 0 0 L 1080 0 L 1080 286 Q 540 342 0 286 Z" fill="#2b1114" stroke="#85653d" strokeWidth="4" />

      {/* Pantalla de cine iluminada centrada en Zona Segura (y: 344..948) */}
      <g>
        <rect x="128" y="344" width="824" height="588" rx="10" fill="#1c1814" stroke="#8c6d42" strokeWidth="7" />
        <rect
          x="146"
          y="362"
          width="788"
          height="552"
          fill={screenMode === "dedication" ? "#0d0b09" : "#dfd3bc"}
          opacity={flicker}
        />

        {screenMode === "title_card" && (
          <g>
            {/* Marco art-deco de tarjeta de título muda 1928 */}
            <rect x="176" y="392" width="728" height="492" fill="none" stroke="#291f16" strokeWidth="5" />
            <rect x="190" y="406" width="700" height="464" fill="none" stroke="#291f16" strokeWidth="2" />
            <text
              x="540"
              y="508"
              textAnchor="middle"
              fill="#3d2f22"
              fontSize="26"
              fontWeight="700"
              letterSpacing="6"
              fontFamily="Georgia, serif"
            >
              FESTIVAL · 1928
            </text>
            <text
              x="540"
              y="626"
              textAnchor="middle"
              fill="#140e0a"
              fontSize="66"
              fontWeight="900"
              letterSpacing="3"
              fontFamily="Georgia, serif"
            >
              EL MAL DÍA
            </text>
            <text
              x="540"
              y="704"
              textAnchor="middle"
              fill="#140e0a"
              fontSize="66"
              fontWeight="900"
              letterSpacing="3"
              fontFamily="Georgia, serif"
            >
              DE LARRY
            </text>
            <line x1="330" y1="748" x2="750" y2="748" stroke="#291f16" strokeWidth="3" />
            <text
              x="540"
              y="804"
              textAnchor="middle"
              fill="#5c4734"
              fontSize="24"
              fontStyle="italic"
              fontFamily="Georgia, serif"
            >
              UN CORTO DE ANIMACIÓN INÉDITO
            </text>
          </g>
        )}

        {screenMode === "distorted_film" && (
          <g>
            {/* Proyección deformándose con edificios inclinados y silueta perturbada */}
            <rect x="146" y="362" width="788" height="552" fill="#211b15" />
            <path d="M 180 860 L 220 460 L 360 490 L 340 860 Z" fill="#120e0b" />
            <path d="M 410 860 L 390 420 L 660 440 L 620 860 Z" fill="#18130f" />
            <path d="M 690 860 L 730 470 L 890 450 L 860 860 Z" fill="#120e0b" />
            <g transform="translate(540, 680)">
              <circle cx="-48" cy="-82" r="34" fill="#090706" />
              <circle cx="48" cy="-82" r="34" fill="#090706" />
              <circle cx="0" cy="-32" r="58" fill="#090706" />
              <ellipse cx="0" cy="-24" rx="42" ry="44" fill="#d9cab0" />
              <ellipse cx="-16" cy="-22" rx="8" ry="14" fill="#090706" />
              <ellipse cx="16" cy="-22" rx="8" ry="14" fill="#090706" />
              <path d="M -32 0 C -18 28, 18 28, 32 0 C 14 10, -14 10, -32 0 Z" fill="#090706" />
            </g>
          </g>
        )}

        {screenMode === "dedication" && (
          <g>
            {/* Cuadro final en negro con rostro melancólico de Larry y firma inculpatoria */}
            <circle cx="540" cy="542" r="112" fill="#191410" stroke="#756046" strokeWidth="3" />
            <circle cx="488" cy="482" r="32" fill="#0d0a08" />
            <circle cx="592" cy="482" r="32" fill="#0d0a08" />
            <circle cx="540" cy="546" r="62" fill="#0d0a08" />
            <ellipse cx="540" cy="554" rx="44" ry="46" fill="#dfd0b5" />
            <ellipse cx="524" cy="546" rx="7" ry="11" fill="#0d0a08" />
            <ellipse cx="556" cy="546" rx="7" ry="11" fill="#0d0a08" />
            <path d="M 514 538 L 534 544 M 566 538 L 546 544" stroke="#dfd0b5" strokeWidth="5" />
            <path d="M 522 578 Q 540 568 558 578" stroke="#0d0a08" strokeWidth="4" fill="none" />

            <text
              x="540"
              y="742"
              textAnchor="middle"
              fill="#e6d6bc"
              fontSize="36"
              fontStyle="italic"
              fontWeight="700"
              letterSpacing="2"
              fontFamily="Georgia, serif"
            >
              &ldquo;CON AMOR,
            </text>
            <text
              x="540"
              y="798"
              textAnchor="middle"
              fill="#dc2626"
              fontSize="44"
              fontWeight="900"
              letterSpacing="3"
              fontFamily="Georgia, serif"
            >
              JOSEPH ELLIOT&rdquo;
            </text>
          </g>
        )}
      </g>

      {/* Escenario / proscenio bajo la pantalla */}
      <rect x="64" y="950" width="952" height="58" rx="4" fill="#2c1d15" stroke="#0c0806" strokeWidth="5" />

      {/* Filas de butacas y siluetas del público (reaccionan cuando audienceChaos > 0) */}
      {[1130, 1270, 1430].map((rowY, rIdx) => (
        <g key={`row-${rIdx}`}>
          {Array.from({ length: 7 }).map((_, seatIdx) => {
            const sx = 115 + seatIdx * 142 + (rIdx % 2) * 32;
            const standOffset = chaos * (12 + ((seatIdx + rIdx) % 3) * 16) * Math.abs(Math.sin(frame * 0.12 + seatIdx));
            return (
              <g key={`seat-${rIdx}-${seatIdx}`}>
                {/* Respaldo de butaca */}
                <rect x={sx - 44} y={rowY} width="88" height="110" rx="18" fill="#3a1619" stroke="#110708" strokeWidth="4" />
                {/* Silueta de espectador */}
                <g transform={`translate(${sx}, ${rowY - 20 - standOffset})`}>
                  <circle cx="0" cy="-16" r="28" fill="#0d0a09" />
                  <path d="M -42 54 C -44 10, 44 10, 42 54 Z" fill="#0d0a09" />
                  {chaos > 0.35 && seatIdx % 2 === 0 && (
                    <path d="M -32 20 L -50 -24 M 32 20 L 50 -24" stroke="#0d0a09" strokeWidth="14" strokeLinecap="round" />
                  )}
                </g>
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
};

// ============================================================================
// 5. ChannelCtaCard — Tarjeta Elegante de Cierre YouTube (Zona Superior-Media)
// ============================================================================
export interface ChannelCtaCardProps {
  /** Progreso de aparición (0..1) */
  progress?: number;
  frameOverride?: number;
}

export const ChannelCtaCard: React.FC<ChannelCtaCardProps> = ({
  progress = 1,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const p = Math.max(0, Math.min(1, progress));
  const slideY = (1 - p) * 34;
  const playPulse = 1 + Math.sin(frame * 0.14) * 0.04;

  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    >
      {/* Posicionada estrictamente en Zona Segura superior-media (y: 375..855), jamás choca con subtítulos en y=1235 */}
      <g transform={`translate(540, ${610 + slideY})`} opacity={p}>
        {/* Sombra difusa oscura */}
        <rect x="-366" y="-212" width="732" height="428" rx="22" fill="#000000" opacity="0.62" />

        {/* Tarjeta principal oscura estética vintage */}
        <rect
          x="-358"
          y="-220"
          width="716"
          height="420"
          rx="20"
          fill="rgba(12, 12, 16, 0.94)"
          stroke="#9c9282"
          strokeWidth="3.2"
        />
        {/* Marco interior fino art-deco */}
        <rect
          x="-340"
          y="-202"
          width="680"
          height="384"
          rx="14"
          fill="none"
          stroke="rgba(214, 202, 180, 0.28)"
          strokeWidth="1.8"
        />
        {/* Esquinas ornamentales vintage */}
        <path
          d="M -322 -184 L -290 -184 M -322 -184 L -322 -152 M 322 -184 L 290 -184 M 322 -184 L 322 -152 M -322 164 L -290 164 M -322 164 L -322 132 M 322 164 L 290 164 M 322 164 L 322 132"
          stroke="#c2b49a"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Botón Play rojo carmesí discreto */}
        <g transform={`translate(0, -102) scale(${playPulse})`}>
          <rect
            x="-66"
            y="-44"
            width="132"
            height="88"
            rx="22"
            fill="#9e1b24"
            stroke="#f2ebe0"
            strokeWidth="3"
          />
          <polygon points="-18,-22 28,0 -18,22" fill="#f7f4ee" />
        </g>

        {/* Nombre del canal */}
        <text
          x="0"
          y="22"
          textAnchor="middle"
          fill="#f4f0e8"
          fontSize="58"
          fontWeight="900"
          letterSpacing="4.5"
          fontFamily="Georgia, Times New Roman, serif"
        >
          ANECDO-PASTAS
        </text>

        {/* Separador sutil */}
        <line x1="-220" y1="54" x2="220" y2="54" stroke="#9e1b24" strokeWidth="3" opacity="0.88" />

        {/* Etiqueta limpia SUSCRÍBETE EN YOUTUBE */}
        <rect
          x="-248"
          y="82"
          width="496"
          height="64"
          rx="32"
          fill="rgba(158, 27, 36, 0.22)"
          stroke="#d4c6ae"
          strokeWidth="2.4"
        />
        <text
          x="0"
          y="124"
          textAnchor="middle"
          fill="#f2ebe0"
          fontSize="28"
          fontWeight="800"
          letterSpacing="3"
          fontFamily="Arial, sans-serif"
        >
          SUSCRÍBETE EN YOUTUBE
        </text>
      </g>
    </svg>
  );
};
