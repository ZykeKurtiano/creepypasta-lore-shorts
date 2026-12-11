import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * HerobrineProps v11 — Interfaces 2010 y Atrezzo Denso (100% Vectorial 2.5D)
 *
 * - Desk2010Bg          : Cuarto nocturno de 2010 con ventana, estante con cajas de juegos,
 *                         póster pixelado, escritorio, monitor 2010, teclado, mouse, torre PC
 *                         con LED azul y taza.
 * - AlphaHudOverlay     : HUD Minecraft Alpha v1.0.16_02 + corazones rojos + hotbar 9 ranuras
 *                         respetando Zona Segura (sin invadir subtítulos y: 1185–1440).
 * - Forum2010Panel      : Hilo de foro retro 2010 con sellos [POST DELETED], mensaje privado
 *                         FROM: Herobrine -> STOP y tarjeta 404 · USER NOT FOUND.
 * - MojangChangelogPanel: Lista oficial de notas de parche acumulándose con "- Removed Herobrine"
 *                         y tarjeta opcional de aclaración de Notch.
 * - SeedCard2021        : Tarjeta técnica SEED: 478868574082066804 · 2021.
 */

const OUTLINE = "#080b12";

/* ============================================================================
 * 1. Desk2010Bg — Cuarto Nocturno PC 2010 Denso (Fondo + Plano Medio)
 * ============================================================================ */

export interface Desk2010BgProps {
  /** Contenido visual dentro de la pantalla del monitor 2010 */
  monitorMode?: "alpha_fog" | "forum_stop" | "livestream" | "static_dark";
  /** Color de luz ambiental que emana del monitor */
  screenGlowColor?: string;
  frameOverride?: number;
}

export const Desk2010Bg: React.FC<Desk2010BgProps> = ({
  monitorMode = "alpha_fog",
  screenGlowColor = "#60a5fa",
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const glowPulse = 0.85 + 0.15 * Math.sin(frame * 0.12);
  const ledBlink = frame % 44 < 34 ? 1 : 0.25;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="room2010_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b101b" />
          <stop offset="55%" stopColor="#141c2c" />
          <stop offset="100%" stopColor="#0a0e16" />
        </linearGradient>
        <radialGradient id="monitor_spill" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor={screenGlowColor} stopOpacity={0.34 * glowPulse} />
          <stop offset="60%" stopColor={screenGlowColor} stopOpacity={0.09 * glowPulse} />
          <stop offset="100%" stopColor="#05080f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="desk_wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a3425" />
          <stop offset="100%" stopColor="#261910" />
        </linearGradient>
      </defs>

      {/* PARED NOCTURNA DEL CUARTO 2010 */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#room2010_wall)" />
      {/* Zócalo y pared lateral izquierda en perspectiva 2.5D */}
      <polygon points="0,0 130,120 130,1480 0,1620" fill="#0d1320" stroke={OUTLINE} strokeWidth="3" />
      <rect x="0" y="1380" width="1080" height="540" fill="#0c1018" />

      {/* VENTANA NOCTURNA A LA IZQUIERDA CON PERSIANAS Y LUNA */}
      <g transform="translate(80, 310)">
        <rect x="0" y="0" width="240" height="350" rx="6" fill="#0d1829" stroke="#293548" strokeWidth="10" />
        {/* Cielo nocturno + luna fría */}
        <rect x="8" y="8" width="224" height="334" fill="#0f1e36" />
        <circle cx="176" cy="76" r="24" fill="#dbeafe" opacity="0.82" />
        {/* Silueta de pinos fuera de la ventana */}
        <polygon points="10,340 58,210 106,340" fill="#070d17" />
        <polygon points="90,340 150,190 210,340" fill="#060b14" />
        {/* Persianas horizontales semiabiertas */}
        {[28, 56, 84, 112, 140].map((by) => (
          <rect key={by} x="8" y={by} width="224" height="11" fill="#1e293b" opacity="0.72" />
        ))}
        {/* Cruz del marco */}
        <line x1="120" y1="0" x2="120" y2="350" stroke="#293548" strokeWidth="8" />
        <line x1="0" y1="185" x2="240" y2="185" stroke="#293548" strokeWidth="8" />
      </g>

      {/* PÓSTER PIXELADO RETRO EN LA PARED */}
      <g transform="translate(380, 320)">
        <rect x="0" y="0" width="230" height="300" fill="#1c2738" stroke="#080b12" strokeWidth="5" />
        <rect x="14" y="14" width="202" height="272" fill="#183324" />
        {/* Bloque de césped/árbol voxel en póster */}
        <rect x="34" y="42" width="162" height="92" fill="#3a7d2c" />
        <rect x="34" y="134" width="162" height="62" fill="#5e4028" />
        <rect x="86" y="76" width="58" height="58" fill="#14532d" />
        <rect x="96" y="88" width="14" height="14" fill="#05080f" />
        <rect x="120" y="88" width="14" height="14" fill="#05080f" />
        <rect x="108" y="102" width="14" height="18" fill="#05080f" />
        <text x="115" y="246" textAnchor="middle" fill="#cbd5e1" fontSize="22" fontWeight="900" fontFamily="monospace" letterSpacing="2">
          ALPHA 2010
        </text>
      </g>

      {/* ESTANTE DE MADERA CON CAJAS DE JUEGOS PC Y FIGURA CÚBICA */}
      <g transform="translate(660, 360)">
        {/* Tabla del estante 2.5D */}
        <polygon points="0,120 260,120 284,104 24,104" fill="#5c402c" stroke={OUTLINE} strokeWidth="3" />
        <rect x="0" y="120" width="260" height="20" fill="#3b271a" stroke={OUTLINE} strokeWidth="3" />
        {/* Cajas de juegos de PC apiladas */}
        <rect x="24" y="34" width="26" height="86" fill="#1d4ed8" stroke={OUTLINE} strokeWidth="2.5" />
        <rect x="52" y="42" width="24" height="78" fill="#991b1b" stroke={OUTLINE} strokeWidth="2.5" />
        <rect x="78" y="30" width="28" height="90" fill="#15803d" stroke={OUTLINE} strokeWidth="2.5" />
        <rect x="108" y="46" width="22" height="74" fill="#b45309" stroke={OUTLINE} strokeWidth="2.5" />
        {/* Pequeña figura verde pixelada */}
        <rect x="176" y="62" width="38" height="58" fill="#4ade80" stroke={OUTLINE} strokeWidth="2.5" />
        <rect x="184" y="72" width="8" height="8" fill="#05080f" />
        <rect x="198" y="72" width="8" height="8" fill="#05080f" />
        <rect x="191" y="80" width="8" height="14" fill="#05080f" />
      </g>

      {/* RESPLANDOR DEL MONITOR SOBRE LA PARED */}
      <rect x="0" y="380" width="1080" height="900" fill="url(#monitor_spill)" />

      {/* ESCRITORIO DE MADERA 2.5D */}
      <g>
        <polygon points="20,1040 1060,1040 1080,1150 0,1150" fill="url(#desk_wood)" stroke={OUTLINE} strokeWidth="4" />
        <rect x="0" y="1150" width="1080" height="36" fill="#1f140d" stroke={OUTLINE} strokeWidth="4" />
        {/* Patas / cajonera del escritorio */}
        <rect x="64" y="1186" width="180" height="360" fill="#18100b" stroke={OUTLINE} strokeWidth="4" />
        <rect x="836" y="1186" width="180" height="360" fill="#18100b" stroke={OUTLINE} strokeWidth="4" />
      </g>

      {/* TORRE PC DE 2010 CON LED AZUL A LA DERECHA */}
      <g transform="translate(800, 740)">
        <polygon points="0,0 164,0 194,-24 30,-24" fill="#27303f" stroke={OUTLINE} strokeWidth="3.5" />
        <polygon points="164,0 194,-24 194,284 164,308" fill="#121722" stroke={OUTLINE} strokeWidth="3.5" />
        <rect x="0" y="0" width="164" height="308" rx="4" fill="#1b2230" stroke={OUTLINE} strokeWidth="3.5" />
        {/* Lectores DVD 2010 */}
        <rect x="16" y="24" width="132" height="30" fill="#0f141e" stroke="#334155" strokeWidth="2" />
        <rect x="16" y="64" width="132" height="30" fill="#0f141e" stroke="#334155" strokeWidth="2" />
        {/* Botón de encendido con LED azul brillante */}
        <circle cx="82" cy="146" r="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
        <circle cx="82" cy="146" r="6" fill="#38bdf8" opacity={ledBlink} />
        {/* Rejilla de ventilación frontal */}
        {[200, 218, 236, 254, 272].map((vy) => (
          <line key={vy} x1="22" y1={vy} x2="142" y2={vy} stroke="#0b0f17" strokeWidth="6" />
        ))}
      </g>

      {/* MONITOR PANORÁMICO RETRO DE 2010 AL CENTRO-DERECHA */}
      <g transform="translate(340, 680)">
        {/* Soporte y base */}
        <rect x="176" y="310" width="76" height="58" fill="#1e2430" stroke={OUTLINE} strokeWidth="3.5" />
        <ellipse cx="214" cy="368" rx="106" ry="18" fill="#27303f" stroke={OUTLINE} strokeWidth="3.5" />
        {/* Carcasa del monitor 2010 */}
        <rect x="0" y="0" width="428" height="316" rx="12" fill="#1c222d" stroke={OUTLINE} strokeWidth="5" />
        {/* Pantalla interior */}
        <rect x="20" y="20" width="388" height="256" rx="4" fill="#090e16" stroke="#0f172a" strokeWidth="3" />

        {monitorMode === "alpha_fog" && (
          <g>
            <rect x="20" y="20" width="388" height="145" fill="#9fb0c0" />
            <rect x="20" y="165" width="388" height="111" fill="#46962a" />
            {/* Niebla dentro del monitor + silueta lejana de Herobrine */}
            <rect x="20" y="110" width="388" height="75" fill="#cbd5e1" opacity="0.65" />
            <rect x="246" y="116" width="22" height="54" fill="#17898f" opacity="0.78" />
            <rect x="247" y="100" width="20" height="18" fill="#ae8265" opacity="0.82" />
            <rect x="250" y="106" width="5" height="3" fill="#ffffff" />
            <rect x="259" y="106" width="5" height="3" fill="#ffffff" />
            <text x="32" y="42" fill="#f8fafc" fontSize="13" fontFamily="monospace" fontWeight="700">
              Minecraft Alpha v1.0.16_02
            </text>
          </g>
        )}

        {monitorMode === "forum_stop" && (
          <g>
            <rect x="20" y="20" width="388" height="256" fill="#0f172a" />
            <rect x="20" y="20" width="388" height="32" fill="#1e3a5f" />
            <text x="34" y="41" fill="#e2e8f0" fontSize="14" fontFamily="monospace" fontWeight="700">
              MC FORUMS · PM FROM: HEROBRINE
            </text>
            <rect x="86" y="96" width="256" height="112" rx="6" fill="#180a0c" stroke="#dc2626" strokeWidth="3" />
            <text x="214" y="168" textAnchor="middle" fill="#ef4444" fontSize="54" fontFamily="monospace" fontWeight="900">
              STOP
            </text>
          </g>
        )}

        {monitorMode === "livestream" && (
          <g>
            <rect x="20" y="20" width="388" height="256" fill="#120908" />
            <rect x="20" y="196" width="388" height="80" fill="#ea580c" opacity="0.75" />
            <rect x="190" y="112" width="44" height="92" fill="#0f172a" />
            <rect x="200" y="128" width="9" height="4" fill="#ffffff" />
            <rect x="215" y="128" width="9" height="4" fill="#ffffff" />
            <rect x="34" y="34" width="66" height="22" rx="4" fill="#dc2626" />
            <text x="67" y="50" textAnchor="middle" fill="#ffffff" fontSize="13" fontFamily="monospace" fontWeight="900">
              LIVE
            </text>
          </g>
        )}

        {/* LED verde inferior del monitor */}
        <circle cx="388" cy="296" r="5" fill="#22c55e" />
      </g>

      {/* TECLADO, MOUSE Y TAZA DE CAFÉ SOBRE EL ESCRITORIO */}
      <g>
        {/* Teclado 2010 */}
        <polygon points="360,1076 660,1076 686,1124 334,1124" fill="#1e2430" stroke={OUTLINE} strokeWidth="3.5" />
        <line x1="364" y1="1092" x2="656" y2="1092" stroke="#475569" strokeWidth="5" strokeDasharray="16 8" />
        <line x1="354" y1="1108" x2="666" y2="1108" stroke="#475569" strokeWidth="5" strokeDasharray="18 8" />
        {/* Mousepad y mouse */}
        <polygon points="706,1074 824,1074 842,1128 696,1128" fill="#0f172a" stroke="#334155" strokeWidth="2.5" />
        <ellipse cx="766" cy="1098" rx="26" ry="16" fill="#27303f" stroke={OUTLINE} strokeWidth="3" />
        <line x1="766" y1="1083" x2="766" y2="1098" stroke="#38bdf8" strokeWidth="2.5" />
        {/* Taza nocturna a la izquierda del monitor */}
        <g transform="translate(220, 1022)">
          <rect x="0" y="0" width="54" height="62" rx="6" fill="#e2e8f0" stroke={OUTLINE} strokeWidth="3.5" />
          <path d="M 54 14 C 74 14, 74 48, 54 48" fill="none" stroke="#cbd5e1" strokeWidth="7" />
          <path d="M 16 -12 Q 24 -28 16 -42 M 36 -8 Q 44 -24 36 -38" fill="none" stroke="#94a3b8" strokeWidth="3" opacity="0.45" />
        </g>
      </g>
    </svg>
  );
};

/* ============================================================================
 * 2. AlphaHudOverlay — HUD de Minecraft Alpha v1.0.16_02 (Zona Segura)
 * ============================================================================ */

export interface AlphaHudOverlayProps {
  /** Posición Y de la barra hotbar (por defecto 1088, sobre la zona de subtítulos 1185-1440) */
  hotbarY?: number;
  /** Cantidad de corazones llenos (0..10) */
  hearts?: number;
  /** Ranura seleccionada (0..8) */
  selectedSlot?: number;
  /** Mostrar texto Render Distance: Tiny */
  showRenderDistance?: boolean;
  /** Mostrar versión en esquina superior izquierda dentro de Zona Segura */
  versionLabel?: string;
}

export const AlphaHudOverlay: React.FC<AlphaHudOverlayProps> = ({
  hotbarY = 1076,
  hearts = 10,
  selectedSlot = 1,
  showRenderDistance = true,
  versionLabel = "Minecraft Alpha v1.0.16_02",
}) => {
  const slotW = 68;
  const totalW = slotW * 9;
  const startX = (1080 - totalW) / 2 - 24; // Centrado seguro dentro de [64, 918]

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="1080"
      height="1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      {/* Etiqueta clásica en esquina superior izquierda (y >= 295 para respetar margen superior 15%) */}
      <g transform="translate(76, 304)">
        <rect x="-10" y="-28" width="448" height={showRenderDistance ? 72 : 42} rx="4" fill="#05080f" opacity="0.58" />
        <text x="4" y="4" fill="#f8fafc" fontSize="26" fontFamily="monospace" fontWeight="800" style={{ letterSpacing: 0.5 }}>
          {versionLabel}
        </text>
        {showRenderDistance && (
          <text x="4" y="34" fill="#cbd5e1" fontSize="20" fontFamily="monospace" fontWeight="700">
            Render Distance: TINY · Singleplayer
          </text>
        )}
      </g>

      {/* Fila de 10 corazones rojos clásicos sobre la hotbar */}
      <g transform={`translate(${startX}, ${hotbarY - 38})`}>
        {Array.from({ length: 10 }).map((_, idx) => {
          const hx = idx * 32;
          const filled = idx < hearts;
          return (
            <g key={idx} transform={`translate(${hx}, 0)`}>
              <path
                d="M 4 4 L 10 4 L 10 8 L 16 8 L 16 4 L 22 4 L 26 8 L 26 16 L 13 28 L 0 16 L 0 8 Z"
                fill={filled ? "#dc2626" : "#1f2937"}
                stroke="#05070b"
                strokeWidth="2.4"
              />
              {filled && <rect x="4" y="8" width="6" height="5" fill="#fca5a5" />}
            </g>
          );
        })}
      </g>

      {/* Barra Hotbar de 9 ranuras estilo Minecraft Alpha */}
      <g transform={`translate(${startX}, ${hotbarY})`}>
        <rect x="-4" y="-4" width={totalW + 8} height={slotW + 8} fill="#1f242c" stroke="#090c12" strokeWidth="5" />
        {Array.from({ length: 9 }).map((_, idx) => {
          const sx = idx * slotW;
          const isSel = idx === selectedSlot;
          return (
            <g key={idx} transform={`translate(${sx}, 0)`}>
              <rect
                x="2"
                y="2"
                width={slotW - 4}
                height={slotW - 4}
                fill="#525866"
                fillOpacity="0.72"
                stroke={isSel ? "#f8fafc" : "#2b303a"}
                strokeWidth={isSel ? 5 : 2.5}
              />
              {/* Slot 0: Pico de hierro */}
              {idx === 0 && (
                <g transform="translate(14, 14)">
                  <line x1="8" y1="42" x2="36" y2="14" stroke="#7c4f2b" strokeWidth="7" strokeLinecap="square" />
                  <path d="M 14 6 L 42 6 L 42 34 L 34 34 L 34 14 L 14 14 Z" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="2" />
                </g>
              )}
              {/* Slot 1: Antorcha encendida */}
              {idx === 1 && (
                <g transform="translate(30, 12)">
                  <rect x="2" y="14" width="12" height="38" fill="#7c4f2b" stroke={OUTLINE} strokeWidth="2" />
                  <rect x="0" y="4" width="16" height="14" fill="#f59e0b" stroke="#dc2626" strokeWidth="2" />
                  <rect x="4" y="6" width="8" height="8" fill="#fef08a" />
                </g>
              )}
              {/* Slot 2: Bloque de césped/tierra */}
              {idx === 2 && (
                <g transform="translate(16, 16)">
                  <rect x="2" y="14" width="40" height="30" fill="#785338" stroke={OUTLINE} strokeWidth="2" />
                  <rect x="2" y="6" width="40" height="12" fill="#59b834" stroke={OUTLINE} strokeWidth="2" />
                </g>
              )}
              {/* Slot 3: Cobblestone */}
              {idx === 3 && (
                <g transform="translate(16, 16)">
                  <rect x="2" y="6" width="40" height="38" fill="#64748b" stroke={OUTLINE} strokeWidth="2" />
                  <rect x="8" y="12" width="14" height="10" fill="#94a3b8" />
                  <rect x="24" y="24" width="14" height="12" fill="#475569" />
                </g>
              )}
              {/* Slot 4: Antorcha de redstone */}
              {idx === 4 && (
                <g transform="translate(30, 12)">
                  <rect x="2" y="14" width="12" height="38" fill="#6b4223" stroke={OUTLINE} strokeWidth="2" />
                  <rect x="0" y="4" width="16" height="14" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2" />
                  <rect x="4" y="6" width="8" height="8" fill="#fecaca" />
                </g>
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/* ============================================================================
 * 3. Forum2010Panel — Foro 2010 con [POST DELETED], PM "STOP" y Error 404
 * ============================================================================ */

export interface Forum2010PanelProps {
  /** Número de publicaciones ya marcadas como [POST DELETED] (0..3) */
  deletedCount?: number;
  /** Muestra el popup de mensaje privado FROM: Herobrine -> STOP */
  showStopPopup?: boolean;
  /** Muestra el sello/tarjeta roja 404 · USER NOT FOUND */
  show404Card?: boolean;
  frameOverride?: number;
}

export const Forum2010Panel: React.FC<Forum2010PanelProps> = ({
  deletedCount = 3,
  showStopPopup = false,
  show404Card = false,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const cursorBlink = frame % 28 < 16 ? 1 : 0;

  const posts = [
    { user: "AlphaPlayer_10", time: "Aug 2010 · 02:14 AM", text: "Alguien mas vio a otro jugador sin nombre en Singleplayer?" },
    { user: "AlphaPlayer_10", time: "Aug 2010 · 02:21 AM", text: "Resubo mi tema: tuneles 2x2 y arboles sin hojas..." },
    { user: "AlphaPlayer_10", time: "Aug 2010 · 02:29 AM", text: "Por que estan borrando todos mis posts?!" },
  ];

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      {/* Ventana de navegador web 2010 centrada en Zona Segura (y: 310..1150) */}
      <g transform="translate(82, 316)">
        <rect x="0" y="0" width="816" height="824" rx="10" fill="#131822" stroke="#334155" strokeWidth="5" />
        {/* Barra superior clásica navegador 2010 */}
        <rect x="0" y="0" width="816" height="58" rx="10" fill="#1e293b" />
        <rect x="0" y="34" width="816" height="24" fill="#1e293b" />
        <circle cx="28" cy="28" r="9" fill="#ef4444" />
        <circle cx="56" cy="28" r="9" fill="#eab308" />
        <circle cx="84" cy="28" r="9" fill="#22c55e" />
        {/* Barra URL */}
        <rect x="116" y="14" width="676" height="30" rx="5" fill="#0b1019" stroke="#334155" strokeWidth="2" />
        <text x="132" y="35" fill="#94a3b8" fontSize="18" fontFamily="monospace">
          http://minecraftforum.net/viewtopic.php?f=3&amp;t=201008
        </text>

        {/* Encabezado del foro retro */}
        <rect x="16" y="72" width="784" height="62" fill="#1e3a5f" stroke="#0f172a" strokeWidth="2" />
        <text x="34" y="112" fill="#f8fafc" fontSize="28" fontFamily="monospace" fontWeight="900">
          MINECRAFT FORUMS · ALPHA GENERAL
        </text>

        {/* Lista de 3 publicaciones */}
        {posts.map((p, idx) => {
          const isDeleted = idx < deletedCount;
          const py = 152 + idx * 196;
          return (
            <g key={idx} transform={`translate(24, ${py})`}>
              <rect
                x="0"
                y="0"
                width="768"
                height="176"
                rx="6"
                fill={isDeleted ? "#171216" : "#1a2232"}
                stroke={isDeleted ? "#7f1d1d" : "#334155"}
                strokeWidth="3"
              />
              <text x="20" y="34" fill="#60a5fa" fontSize="20" fontFamily="monospace" fontWeight="800">
                {p.user}
              </text>
              <text x="748" y="34" textAnchor="end" fill="#64748b" fontSize="17" fontFamily="monospace">
                {p.time}
              </text>
              <line x1="16" y1="48" x2="752" y2="48" stroke="#2d3748" strokeWidth="2" />
              <text
                x="20"
                y="96"
                fill={isDeleted ? "#64748b" : "#e2e8f0"}
                fontSize="21"
                fontFamily="monospace"
                opacity={isDeleted ? 0.35 : 0.95}
              >
                {p.text}
              </text>
              {/* Sello rojo [POST DELETED] */}
              {isDeleted && (
                <g transform="translate(216, 62) rotate(-4)">
                  <rect x="0" y="0" width="346" height="64" rx="6" fill="#450a0a" fillOpacity="0.92" stroke="#ef4444" strokeWidth="4" />
                  <text x="173" y="43" textAnchor="middle" fill="#fecaca" fontSize="30" fontFamily="monospace" fontWeight="900" letterSpacing="2">
                    [POST DELETED]
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* VENTANA EMERGENTE DE MENSAJE PRIVADO: FROM: Herobrine -> STOP */}
        {showStopPopup && (
          <g transform="translate(96, 224)">
            <rect x="0" y="0" width="624" height="352" rx="10" fill="#090c14" stroke="#dc2626" strokeWidth="6" />
            <rect x="0" y="0" width="624" height="64" rx="8" fill="#7f1d1d" />
            <text x="24" y="42" fill="#ffffff" fontSize="25" fontFamily="monospace" fontWeight="900">
              NEW PRIVATE MESSAGE · 1 UNREAD
            </text>
            <text x="32" y="114" fill="#94a3b8" fontSize="22" fontFamily="monospace" fontWeight="700">
              FROM:
            </text>
            <text x="118" y="114" fill="#f8fafc" fontSize="28" fontFamily="monospace" fontWeight="900">
              Herobrine
            </text>
            <line x1="28" y1="134" x2="596" y2="134" stroke="#334155" strokeWidth="2.5" />
            {/* Texto STOP enorme y seco */}
            <text x="312" y="264" textAnchor="middle" fill="#ef4444" fontSize="118" fontFamily="monospace" fontWeight="900" letterSpacing="12">
              STOP
            </text>
            <rect x="492" y="216" width="14" height="54" fill="#ef4444" opacity={cursorBlink} />
          </g>
        )}

        {/* TARJETA DE ERROR 404 · USER NOT FOUND */}
        {show404Card && (
          <g transform="translate(116, 598)">
            <rect x="0" y="0" width="584" height="148" rx="8" fill="#1a090d" stroke="#ef4444" strokeWidth="5" />
            <text x="292" y="64" textAnchor="middle" fill="#ef4444" fontSize="34" fontFamily="monospace" fontWeight="900" letterSpacing="1.5">
              404 · USER NOT FOUND
            </text>
            <text x="292" y="110" textAnchor="middle" fill="#fca5a5" fontSize="21" fontFamily="monospace" fontWeight="700">
              PROFILE &quot;Herobrine&quot; DOES NOT EXIST
            </text>
          </g>
        )}
      </g>
    </svg>
  );
};

/* ============================================================================
 * 4. MojangChangelogPanel & SeedCard2021 — Archivos Históricos
 * ============================================================================ */

export interface MojangChangelogPanelProps {
  /** Cuántas versiones mostrar acumulándose (1..6) */
  visibleCount?: number;
  /** Mostrar tarjeta limpia con cita oficial de Notch */
  showNotchQuote?: boolean;
  frameOverride?: number;
}

export const MojangChangelogPanel: React.FC<MojangChangelogPanelProps> = ({
  visibleCount = 6,
  showNotchQuote = false,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const glow = 0.78 + 0.22 * Math.sin(frame * 0.16);

  const versions = [
    { ver: "Beta 1.6.6", year: "2011", note: "Fixed performance issues" },
    { ver: "Release 1.0", year: "2011", note: "Added The End & Brewing" },
    { ver: "Release 1.2.5", year: "2012", note: "Improved world generation" },
    { ver: "Release 1.8", year: "2014", note: "The Bountiful Update" },
    { ver: "Release 1.16", year: "2020", note: "Nether Update" },
    { ver: "Release 1.20", year: "2023", note: "Trails & Tales" },
  ];

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(86, 316)">
        <rect x="0" y="0" width="808" height="824" rx="12" fill="#0d1119" stroke="#334155" strokeWidth="5" />
        {/* Cabecera Mojang Changelog */}
        <rect x="0" y="0" width="808" height="74" rx="10" fill="#182234" />
        <rect x="24" y="18" width="38" height="38" rx="4" fill="#dc2626" />
        <text x="80" y="48" fill="#f8fafc" fontSize="28" fontFamily="monospace" fontWeight="900" letterSpacing="1.5">
          MOJANG · OFFICIAL CHANGELOGS
        </text>

        {/* Versiones acumulándose (cap a 4 cuando showNotchQuote está activo para cero solapes) */}
        {versions.slice(0, showNotchQuote ? Math.min(visibleCount, 4) : visibleCount).map((v, i) => {
          const vy = 98 + i * 116;
          return (
            <g key={v.ver} transform={`translate(24, ${vy})`}>
              <rect x="0" y="0" width="760" height="100" rx="8" fill="#131b29" stroke="#28354a" strokeWidth="2.5" />
              <text x="20" y="36" fill="#94a3b8" fontSize="22" fontFamily="monospace" fontWeight="800">
                {v.ver} ({v.year})
              </text>
              <text x="740" y="36" textAnchor="end" fill="#64748b" fontSize="18" fontFamily="monospace">
                {v.note}
              </text>
              {/* Línea icónica resaltada en blanco brillante */}
              <rect x="16" y="48" width="440" height="38" rx="5" fill="#1e293b" stroke="#e2e8f0" strokeWidth="2" opacity={0.92} />
              <text x="30" y="75" fill="#ffffff" fontSize="26" fontFamily="monospace" fontWeight="900" opacity={glow}>
                - Removed Herobrine
              </text>
            </g>
          );
        })}

        {/* Cita limpia de Notch opcional */}
        {showNotchQuote && (
          <g transform="translate(36, 616)">
            <rect x="0" y="0" width="736" height="174" rx="10" fill="#111827" stroke="#f59e0b" strokeWidth="4" />
            <text x="368" y="64" textAnchor="middle" fill="#fef3c7" fontSize="28" fontFamily="monospace" fontWeight="900">
              &quot;No tengo ningún hermano fallecido.&quot;
            </text>
            <text x="368" y="122" textAnchor="middle" fill="#fbbf24" fontSize="22" fontFamily="monospace" fontWeight="700">
              — Markus &quot;Notch&quot; Persson · Mojang
            </text>
          </g>
        )}
      </g>
    </svg>
  );
};

export interface SeedCard2021Props {
  /** Y superior de la tarjeta dentro de Zona Segura (default 318) */
  y?: number;
  frameOverride?: number;
}

export const SeedCard2021: React.FC<SeedCard2021Props> = ({ y = 318, frameOverride }) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const scanX = (frame * 8) % 760;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <g transform={`translate(86, ${y})`}>
        <rect x="0" y="0" width="808" height="224" rx="12" fill="#09101a" fillOpacity="0.92" stroke="#38bdf8" strokeWidth="4.5" />
        {/* Línea de escaneo sutil */}
        <rect x={24 + scanX * 0.92} y="10" width="4" height="204" fill="#38bdf8" opacity="0.28" />
        {/* Badge superior */}
        <rect x="24" y="20" width="332" height="34" rx="5" fill="#0c4a6e" />
        <text x="38" y="44" fill="#bae6fd" fontSize="20" fontFamily="monospace" fontWeight="800" letterSpacing="1.5">
          WORLD SEED FOUND · 2021
        </text>
        {/* Número de semilla real histórica */}
        <text x="24" y="114" fill="#ffffff" fontSize="42" fontFamily="monospace" fontWeight="900" letterSpacing="1">
          SEED: 478868574082066804
        </text>
        <line x1="24" y1="138" x2="784" y2="138" stroke="#1e3a5f" strokeWidth="2.5" />
        <text x="24" y="182" fill="#93c5fd" fontSize="22" fontFamily="monospace" fontWeight="700">
          ALPHA 1.0.16_02 · X: 5.06 · Y: 71 · Z: -298.54
        </text>
      </g>
    </svg>
  );
};
