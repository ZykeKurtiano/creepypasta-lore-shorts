import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * PrincessHorrorProps v11 — Atrezzo Denso de 3 Capas, Hardware Retro, Interfaces y Entornos 2.5D.
 *
 * Incluye:
 *  - Hardware retro: N64ConsoleProp, GameCubeProp, CrtTvProp, CartridgeStackProp.
 *  - Interfaces y documentos: N64DialogBox, PrincessSocietyForum, FacelessSketchWall, Livestream2000sFrame.
 *  - Entornos de juego 2.5D: HyruleFieldBackdrop, KokiriForestBackdrop, FairyFountainBackdrop.
 */

const OUTLINE = "#090c12";

/* ============================================================================
   1. N64ConsoleProp — Nintendo 64 gris carbón con interruptor POWER animado
   ============================================================================ */
export interface N64ConsolePropProps {
  powerOn?: boolean;
  /** 0 = ON, 1 = OFF (desliza el interruptor rojo) */
  switchSlide?: number;
  cartridgeLabel?: string;
  x?: number;
  y?: number;
  scale?: number;
}

export const N64ConsoleProp: React.FC<N64ConsolePropProps> = ({
  powerOn = true,
  switchSlide = 0,
  cartridgeLabel = "OCARINA",
  x = 0,
  y = 0,
  scale = 1,
}) => {
  const slideOffset = Math.max(0, Math.min(1, switchSlide)) * 16;
  const ledActive = powerOn && switchSlide < 0.65;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Sombra */}
      <ellipse cx="160" cy="146" rx="146" ry="18" fill="#02040a" opacity="0.65" />
      {/* Cartucho insertado en la ranura superior */}
      <g transform="translate(96, 2)">
        <path d="M 8 10 Q 64 -4 120 10 L 126 62 L 2 62 Z" fill="#94a3b8" stroke={OUTLINE} strokeWidth="3.2" />
        <rect x="26" y="16" width="76" height="34" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1.8" />
        <text x="64" y="38" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="900" fontFamily="monospace">
          {cartridgeLabel}
        </text>
      </g>
      {/* Chasis curvo gris carbón característico de Nintendo 64 */}
      <path
        d="M 24 62 Q 66 44 160 44 Q 254 44 296 62 L 314 118 Q 314 140 288 142 L 32 142 Q 6 140 6 118 Z"
        fill="#272c38"
        stroke={OUTLINE}
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      {/* Curva superior 2.5D */}
      <path d="M 38 66 Q 160 52 282 66 L 296 106 Q 160 98 24 106 Z" fill="#373e4f" stroke={OUTLINE} strokeWidth="2.4" />
      {/* Ranura expansión y tapa */}
      <rect x="112" y="64" width="96" height="16" rx="3" fill="#1c202a" stroke={OUTLINE} strokeWidth="2" />
      {/* Botón RESET derecho */}
      <rect x="242" y="74" width="32" height="18" rx="4" fill="#475569" stroke={OUTLINE} strokeWidth="2.2" />
      <text x="258" y="69" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="800" fontFamily="monospace">RESET</text>
      {/* Interruptor deslizante POWER izquierdo (destacado en rojo/gris) */}
      <rect x="44" y="68" width="36" height="32" rx="4" fill="#11141c" stroke={OUTLINE} strokeWidth="2.2" />
      <rect
        x="48"
        y={70 + slideOffset * 0.7}
        width="28"
        height="16"
        rx="3"
        fill={ledActive ? "#dc2626" : "#64748b"}
        stroke={OUTLINE}
        strokeWidth="2"
      />
      <text x="62" y="63" textAnchor="middle" fill="#f8fafc" fontSize="9" fontWeight="900" fontFamily="monospace">POWER</text>
      {/* LED rojo frontal de encendido */}
      <circle cx="160" cy="112" r="6" fill={ledActive ? "#ef4444" : "#3f1d1d"} stroke={OUTLINE} strokeWidth="1.8" />
      {ledActive && <circle cx="160" cy="112" r="14" fill="#ef4444" opacity="0.28" />}
      {/* Logo frontal N64 simplificado */}
      <rect x="148" y="88" width="24" height="14" rx="2" fill="#0f172a" stroke="#64748b" strokeWidth="1.2" />
      <text x="160" y="99" textAnchor="middle" fill="#facc15" fontSize="10" fontWeight="900" fontFamily="monospace">64</text>
      {/* 4 puertos de control frontales */}
      {[72, 120, 200, 248].map((px, i) => (
        <rect key={i} x={px - 14} y="122" width="28" height="14" rx="3" fill="#11141c" stroke="#475569" strokeWidth="1.5" />
      ))}
    </g>
  );
};

/* ============================================================================
   2. GameCubeProp — GameCube morada/negra vibrando con LED naranja encendido
   ============================================================================ */
export interface GameCubePropProps {
  powerOn?: boolean;
  overheating?: boolean;
  x?: number;
  y?: number;
  scale?: number;
  frameOverride?: number;
}

export const GameCubeProp: React.FC<GameCubePropProps> = ({
  powerOn = true,
  overheating = false,
  x = 0,
  y = 0,
  scale = 1,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const ledPulse = 0.72 + 0.28 * Math.sin(frame * 0.25);

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Sombra */}
      <ellipse cx="120" cy="196" rx="108" ry="16" fill="#02040a" opacity="0.68" />
      {/* Halo de zumbido/sobrecarga (sin vibrar toda la cámara) */}
      {overheating && (
        <g opacity={0.45 + 0.25 * Math.sin(frame * 0.3)}>
          <path d="M 10 92 Q -8 118 10 144 M 230 92 Q 248 118 230 144" stroke="#f97316" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <path d="M -2 78 Q -24 118 -2 158 M 242 78 Q 264 118 242 158" stroke="#ef4444" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </g>
      )}
      {/* Cara superior en perspectiva 2.5D */}
      <path d="M 42 30 L 198 30 L 222 68 L 18 68 Z" fill="#4c3d8f" stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
      {/* Tapa circular de mini-DVD */}
      <ellipse cx="120" cy="49" rx="48" ry="15" fill="#1e1b2e" stroke="#6d5ec4" strokeWidth="2.5" />
      {/* LED naranja característico */}
      <rect x="112" y="54" width="16" height="6" rx="2" fill={powerOn ? "#fb923c" : "#431407"} opacity={powerOn ? ledPulse : 1} />
      {powerOn && <circle cx="120" cy="57" r="18" fill="#f97316" opacity={0.32 * ledPulse} />}
      {/* Botones POWER / RESET / OPEN superiores */}
      <circle cx="52" cy="54" r="9" fill="#64748b" stroke={OUTLINE} strokeWidth="2" />
      <circle cx="188" cy="54" r="9" fill="#64748b" stroke={OUTLINE} strokeWidth="2" />
      {/* Cara frontal morada-índigo del cubo */}
      <rect x="18" y="68" width="204" height="122" rx="6" fill="#3a2d73" stroke={OUTLINE} strokeWidth="3.8" />
      {/* Franja gris frontal de puertos */}
      <rect x="28" y="82" width="184" height="96" rx="4" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="2.8" />
      {/* Ranuras Memory Card A / B */}
      <rect x="44" y="94" width="66" height="16" rx="2" fill="#475569" stroke={OUTLINE} strokeWidth="2" />
      <rect x="130" y="94" width="66" height="16" rx="2" fill="#475569" stroke={OUTLINE} strokeWidth="2" />
      {/* 4 puertos circulares de control */}
      {[56, 98, 142, 184].map((cx, i) => (
        <circle key={i} cx={cx} cy="146" r="13" fill="#1e293b" stroke={OUTLINE} strokeWidth="2.4" />
      ))}
    </g>
  );
};

/* ============================================================================
   3. CrtTvProp — Televisor CRT 1990s-2000s con pantalla personalizable
   ============================================================================ */
export interface CrtTvPropProps {
  width?: number;
  height?: number;
  powerOn?: boolean;
  screenGlowColor?: string;
  x?: number;
  y?: number;
  children?: React.ReactNode;
}

export const CrtTvProp: React.FC<CrtTvPropProps> = ({
  width = 560,
  height = 440,
  powerOn = true,
  screenGlowColor = "#38bdf8",
  x = 0,
  y = 0,
  children,
}) => {
  const padX = 34;
  const padTop = 30;
  const screenW = width - padX * 2;
  const screenH = height - 96;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Resplandor trasero ambiental del CRT */}
      {powerOn && (
        <rect
          x={-16}
          y={-16}
          width={width + 32}
          height={height + 32}
          rx="28"
          fill={screenGlowColor}
          opacity="0.16"
        />
      )}
      {/* Carcasa exterior CRT gris oscuro */}
      <rect x="0" y="0" width={width} height={height} rx="22" fill="#1f242d" stroke={OUTLINE} strokeWidth="5" />
      {/* Bisel interno biselado */}
      <rect x="14" y="14" width={width - 28} height={height - 28} rx="14" fill="#141820" stroke="#334155" strokeWidth="2" />
      {/* Hueco pantalla */}
      <rect x={padX} y={padTop} width={screenW} height={screenH} rx="18" fill="#05070c" stroke={OUTLINE} strokeWidth="4" />
      {/* Contenido dentro de la pantalla CRT */}
      <svg x={padX} y={padTop} width={screenW} height={screenH} viewBox={`0 0 ${screenW} ${screenH}`}>
        <rect x="0" y="0" width={screenW} height={screenH} fill="#05070c" />
        {children}
        {/* Reflejo curvo de cristal CRT */}
        <path
          d={`M 18 18 Q ${screenW * 0.45} 6 ${screenW - 22} 22 L ${screenW - 38} ${screenH * 0.24} Q ${screenW * 0.4} ${screenH * 0.14} 18 ${screenH * 0.34} Z`}
          fill="#ffffff"
          opacity="0.07"
        />
      </svg>
      {/* Rejillas de altavoces y panel frontal inferior */}
      <g transform={`translate(${padX}, ${height - 50})`}>
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={i * 12} y1="6" x2={i * 12} y2="26" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
        ))}
        <text x={screenW / 2} y="22" textAnchor="middle" fill="#64748b" fontSize="14" fontWeight="900" fontFamily="monospace">
          TRINITRON-98
        </text>
        <circle cx={screenW - 18} cy="16" r="6" fill={powerOn ? "#22c55e" : "#450a0a"} stroke={OUTLINE} strokeWidth="1.8" />
        <rect x={screenW - 56} y="10" width="22" height="12" rx="2" fill="#334155" stroke={OUTLINE} strokeWidth="1.5" />
      </g>
    </g>
  );
};

/* ============================================================================
   4. CartridgeStackProp — Pila de cartuchos N64
   ============================================================================ */
export const CartridgeStackProp: React.FC<{ x?: number; y?: number; scale?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
}) => {
  const carts = [
    { dy: 0, dx: 0, fill: "#64748b", label: "#1e3a8a" },
    { dy: -22, dx: 6, fill: "#475569", label: "#7f1d1d" },
    { dy: -44, dx: -4, fill: "#ca8a04", label: "#14532d" }, // Cartucho dorado OOT
    { dy: -66, dx: 3, fill: "#94a3b8", label: "#0f172a" },
  ];
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="70" cy="24" rx="74" ry="10" fill="#02040a" opacity="0.55" />
      {carts.map((c, idx) => (
        <g key={idx} transform={`translate(${c.dx}, ${c.dy})`}>
          <rect x="0" y="0" width="136" height="24" rx="5" fill={c.fill} stroke={OUTLINE} strokeWidth="3" />
          <rect x="26" y="4" width="84" height="14" rx="2" fill={c.label} stroke={OUTLINE} strokeWidth="1.5" />
        </g>
      ))}
    </g>
  );
};

/* ============================================================================
   5. N64DialogBox — Cuadro de diálogo azul translúcido clásico de N64
   ============================================================================ */
export interface N64DialogBoxProps {
  lines: string[];
  highlightColor?: string;
  showYesNo?: boolean;
  selectedOption?: "SI" | "NO";
  x?: number;
  y?: number;
  width?: number;
  frameOverride?: number;
}

export const N64DialogBox: React.FC<N64DialogBoxProps> = ({
  lines,
  highlightColor = "#f87171",
  showYesNo = false,
  selectedOption = "SI",
  x = 0,
  y = 0,
  width = 760,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const cursorBounce = Math.sin(frame * 0.25) * 4;
  const boxH = showYesNo ? 210 : 158;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Marco azul translúcido estilo Ocarina of Time */}
      <rect
        x="0"
        y="0"
        width={width}
        height={boxH}
        rx="18"
        fill="rgba(10, 22, 58, 0.90)"
        stroke="#60a5fa"
        strokeWidth="4"
      />
      <rect
        x="8"
        y="8"
        width={width - 16}
        height={boxH - 16}
        rx="12"
        fill="none"
        stroke="rgba(147, 197, 253, 0.35)"
        strokeWidth="2"
      />
      {/* Líneas de texto */}
      {lines.map((line, i) => (
        <text
          key={i}
          x={width / 2}
          y={58 + i * 44}
          textAnchor="middle"
          fill={i === lines.length - 1 ? highlightColor : "#f8fafc"}
          fontSize="32"
          fontWeight="800"
          fontFamily="'Segoe UI', Arial, sans-serif"
          letterSpacing="1"
        >
          {line}
        </text>
      ))}
      {/* Opciones SÍ / NO */}
      {showYesNo && (
        <g transform={`translate(${width / 2 - 110}, 158)`}>
          <polygon
            points={
              selectedOption === "SI"
                ? `${-22 + cursorBounce},0 ${-8 + cursorBounce},8 ${-22 + cursorBounce},16`
                : `${128 + cursorBounce},0 ${142 + cursorBounce},8 ${128 + cursorBounce},16`
            }
            fill="#facc15"
          />
          <text x="0" y="14" fill="#fde047" fontSize="26" fontWeight="900" fontFamily="monospace">SÍ</text>
          <text x="150" y="14" fill="#e2e8f0" fontSize="26" fontWeight="900" fontFamily="monospace">NO</text>
        </g>
      )}
      {/* Triángulo azul inferior indicador de continuar */}
      <polygon
        points={`${width / 2 - 12},${boxH - 8 + cursorBounce * 0.4} ${width / 2 + 12},${boxH - 8 + cursorBounce * 0.4} ${width / 2},${boxH + 8 + cursorBounce * 0.4}`}
        fill="#60a5fa"
      />
    </g>
  );
};

/* ============================================================================
   6. PrincessSocietyForum — Foro web dosmilero "THE PRINCESS SOCIETY"
   ============================================================================ */
export interface PrincessSocietyForumProps {
  mode?: "rules" | "adam_dead" | "hijacked";
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}

export const PrincessSocietyForum: React.FC<PrincessSocietyForumProps> = ({
  mode = "rules",
  x = 0,
  y = 0,
  width = 820,
  height = 680,
}) => {
  const isHijacked = mode === "hijacked";
  const isAdam = mode === "adam_dead";

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Ventana navegador retro 2000s */}
      <rect x="0" y="0" width={width} height={height} rx="10" fill="#0d1321" stroke={isHijacked ? "#dc2626" : "#475569"} strokeWidth="4" />
      {/* Barra superior navegador */}
      <rect x="0" y="0" width={width} height="42" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="2" />
      <circle cx="24" cy="21" r="7" fill="#ef4444" />
      <circle cx="48" cy="21" r="7" fill="#eab308" />
      <circle cx="72" cy="21" r="7" fill="#22c55e" />
      <rect x="102" y="9" width={width - 130} height="24" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
      <text x="116" y="25" fill="#94a3b8" fontSize="14" fontFamily="monospace">
        http://www.theprincesssociety.net/forum/index.php
      </text>

      {/* Banner del foro con silueta de La Princesa en pose T */}
      <rect x="18" y="54" width={width - 36} height="116" rx="4" fill={isHijacked ? "#2b0709" : "#111c33"} stroke={isHijacked ? "#ef4444" : "#3b82f6"} strokeWidth="2.5" />
      {/* Silueta pose T en banner */}
      <g transform="translate(82, 114) scale(0.95)">
        <line x1="-26" y1="-8" x2="26" y2="-8" stroke="#f8fafc" strokeWidth="5" />
        <polygon points="0,-20 -16,38 16,38" fill="#f1f5f9" />
        <circle cx="0" cy="-32" r="10" fill="#f8fafc" />
        <path d="M -12 -39 L 12 -39 L 15 -18 L 9 -18 L 7 -32 L -7 -32 L -9 -18 L -15 -18 Z" fill="#dc2626" />
      </g>
      <text x="148" y="106" fill={isHijacked ? "#fca5a5" : "#f8fafc"} fontSize="34" fontWeight="900" fontFamily="Georgia, serif" letterSpacing="2">
        THE PRINCESS SOCIETY
      </text>
      <text x="148" y="138" fill={isHijacked ? "#ef4444" : "#93c5fd"} fontSize="16" fontWeight="700" fontFamily="monospace">
        {isHijacked
          ? "ERROR // SESIÓN INVADIDA POR USUARIO: [SIN_NOMBRE]"
          : "ARCHIVO PRIVADO DE AVISTAMIENTOS · MIEMBROS ACTIVOS: 47"}
      </text>

      {/* Caja fija REGLA #1 */}
      <rect x="18" y="186" width={width - 36} height="68" rx="4" fill="rgba(127, 29, 29, 0.48)" stroke="#ef4444" strokeWidth="2.5" />
      <text x={width / 2} y="228" textAnchor="middle" fill="#fef2f2" fontSize="24" fontWeight="900" fontFamily="monospace">
        REGLA 1: SI LA VES, APAGA EL JUEGO
      </text>

      {/* Contenido dinámico según modo */}
      {mode === "rules" && (
        <g transform="translate(18, 274)">
          {[
            { tag: "[OOT]", title: "Avistamiento en Llanura de Hyrule (Pose T)", user: "Alex_L", hot: false },
            { tag: "[MM_L]", title: "Apareció en las ruinas de Mega Man Legends", user: "Kaito99", hot: false },
            { tag: "[PKMN]", title: "Combate corrupto contra sprite 000 sin rostro", user: "Red_89", hot: true },
            { tag: "[PRTL]", title: "Torreta de Portal me dijo 'TE VEO' en audífonos", user: "Chell_X", hot: true },
          ].map((row, idx) => (
            <g key={idx} transform={`translate(0, ${idx * 88})`}>
              <rect x="0" y="0" width={width - 36} height="74" rx="4" fill="#141e33" stroke={row.hot ? "#dc2626" : "#334155"} strokeWidth="2" />
              <rect x="14" y="14" width="84" height="28" rx="3" fill={row.hot ? "#991b1b" : "#1e3a8a"} />
              <text x="56" y="33" textAnchor="middle" fill="#f8fafc" fontSize="14" fontWeight="900" fontFamily="monospace">{row.tag}</text>
              <text x="112" y="34" fill="#f1f5f9" fontSize="20" fontWeight="700" fontFamily="'Segoe UI', Arial, sans-serif">{row.title}</text>
              <text x="112" y="58" fill="#94a3b8" fontSize="14" fontFamily="monospace">Publicado por {row.user} · Hilo verificado</text>
            </g>
          ))}
        </g>
      )}

      {isAdam && (
        <g transform="translate(18, 274)">
          <rect x="0" y="0" width={width - 36} height="370" rx="6" fill="#180a0d" stroke="#dc2626" strokeWidth="3" />
          <text x="28" y="46" fill="#f87171" fontSize="20" fontWeight="900" fontFamily="monospace">
            [URGENTE · HILO FIJADO] Usuario: Brian_K · 03:14 AM
          </text>
          <line x1="24" y1="64" x2={width - 60} y2="64" stroke="#7f1d1d" strokeWidth="2" />
          <text x={width / 2 - 18} y="148" textAnchor="middle" fill="#fef2f2" fontSize="42" fontWeight="900" fontFamily="monospace">
            ADAM ESTÁ MUERTO.
          </text>
          <text x={width / 2 - 18} y="218" textAnchor="middle" fill="#fca5a5" fontSize="28" fontWeight="800" fontFamily="'Segoe UI', Arial, sans-serif">
            Intentamos enfrentarla en la Fuente de las Hadas.
          </text>
          <text x={width / 2 - 18} y="264" textAnchor="middle" fill="#fca5a5" fontSize="28" fontWeight="800" fontFamily="'Segoe UI', Arial, sans-serif">
            Borró las texturas de Link... y no me dejó apagarla.
          </text>
          <text x={width / 2 - 18} y="328" textAnchor="middle" fill="#fde047" fontSize="30" fontWeight="900" fontFamily="monospace">
            SI LA VES, APAGA EL JUEGO.
          </text>
        </g>
      )}

      {isHijacked && (
        <g transform="translate(18, 274)">
          <rect x="0" y="0" width={width - 36} height="370" rx="6" fill="#090408" stroke="#ef4444" strokeWidth="3.5" />
          {[
            { y: 74, txt: "NUNCA QUISE MATAR A NADIE", size: 36, col: "#f8fafc" },
            { y: 146, txt: "SOLO QUIERO QUE ME RECUERDEN", size: 30, col: "#fca5a5" },
            { y: 224, txt: "¿QUÉ SOY?", size: 52, col: "#ef4444" },
            { y: 306, txt: "NO ME DEJEN OTRA VEZ...", size: 34, col: "#f8fafc" },
          ].map((m, idx) => (
            <text
              key={idx}
              x={width / 2 - 18}
              y={m.y}
              textAnchor="middle"
              fill={m.col}
              fontSize={m.size}
              fontWeight="900"
              fontFamily="monospace"
            >
              {m.txt}
            </text>
          ))}
        </g>
      )}
    </g>
  );
};

/* ============================================================================
   7. FacelessSketchWall — Bocetos a lápiz/crayón de la chica sin rostro
   ============================================================================ */
export const FacelessSketchWall: React.FC<{
  styleMode?: "crayon" | "pencil_90s";
  x?: number;
  y?: number;
  scale?: number;
}> = ({ styleMode = "crayon", x = 0, y = 0, scale = 1 }) => {
  const isCrayon = styleMode === "crayon";
  const paper = isCrayon ? "#fefce8" : "#e5e7eb";
  const strokeMain = isCrayon ? "#1e293b" : "#111827";
  const hairCol = isCrayon ? "#dc2626" : "#7f1d1d";

  const sheets = [
    { px: 0, py: 0, rot: -6, caption: isCrayon ? "LA PRINCESA" : "AI_MODEL_01" },
    { px: 190, py: 24, rot: 4, caption: isCrayon ? "SIN CARA" : "NO_FACE_MESH" },
    { px: 380, py: -8, rot: -3, caption: isCrayon ? "NO ESTÁ SOLA" : "CANCELLED" },
  ];

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {sheets.map((s, i) => (
        <g key={i} transform={`translate(${s.px}, ${s.py}) rotate(${s.rot})`}>
          {/* Hoja de papel con sombra y cinta adhesiva */}
          <rect x="4" y="6" width="164" height="216" fill="#02040a" opacity="0.38" />
          <rect x="0" y="0" width="164" height="216" fill={paper} stroke="#475569" strokeWidth="2.2" />
          <rect x="54" y="-10" width="56" height="18" fill="#cbd5e1" opacity="0.72" />
          {/* Dibujo a mano de la Princesa en pose T completamente sin rostro */}
          <g transform="translate(82, 102)">
            {/* Cabello rojo trazado */}
            <path d="M -22 -48 L 22 -48 L 28 -12 L 16 -14 L 14 -38 L -14 -38 L -16 -14 L -28 -12 Z" fill={hairCol} opacity="0.88" />
            {/* Cabeza ovalada completamente en blanco */}
            <ellipse cx="0" cy="-34" rx="15" ry="19" fill="#ffffff" stroke={strokeMain} strokeWidth="2.5" />
            {/* Brazos pose T */}
            <line x1="-54" y1="-8" x2="54" y2="-8" stroke={strokeMain} strokeWidth="4" strokeLinecap="round" />
            {/* Vestido blanco triangular */}
            <polygon points="0,-14 -30,64 30,64" fill="#ffffff" stroke={strokeMain} strokeWidth="2.8" />
            {/* Rayones de angustia en modo lápiz 90s */}
            {!isCrayon && (
              <path d="M -46 -56 L 46 68 M 46 -56 L -46 68" stroke="#991b1b" strokeWidth="1.4" opacity="0.45" />
            )}
          </g>
          <text x="82" y="198" textAnchor="middle" fill="#991b1b" fontSize="14" fontWeight="900" fontFamily="monospace">
            {s.caption}
          </text>
        </g>
      ))}
    </g>
  );
};

/* ============================================================================
   8. Livestream2000sFrame — Marco de transmisión en vivo con chat en pánico
   ============================================================================ */
export interface Livestream2000sFrameProps {
  takeoverMeDejaron?: boolean;
  viewerCount?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  children?: React.ReactNode;
}

export const Livestream2000sFrame: React.FC<Livestream2000sFrameProps> = ({
  takeoverMeDejaron = false,
  viewerCount = 142,
  x = 0,
  y = 0,
  width = 860,
  height = 760,
  children,
}) => {
  const videoW = width - 250;
  const chatMsgs = takeoverMeDejaron
    ? [
        { u: "Kaito99", t: "¿DANIEL?! ¿SIGUES AHÍ?", err: true },
        { u: "Alex_L", t: "APAGA LA GAMECUBE YA", err: true },
        { u: "Mina08", t: "SE ESCUCHA UN GRITO", err: true },
        { u: "SYSTEM", t: "ME DEJARON", err: true },
        { u: "SYSTEM", t: "ME DEJARON", err: true },
        { u: "Red_89", t: "LA CÁMARA SE CAYÓ!!", err: true },
      ]
    : [
        { u: "Alex_L", t: "Dan, enciende la TV despacio", err: false },
        { u: "Mina08", t: "Esa GameCube suena horrible...", err: false },
        { u: "Kaito99", t: "¿Qué es esa cosa en la cueva?!", err: false },
        { u: "Red_89", t: "NO LE GRITES, APÁGALA", err: true },
        { u: "Brian_K", t: "POR FAVOR DETENTE DAN", err: true },
      ];

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Carcasa reproductor stream dosmilero */}
      <rect x="0" y="0" width={width} height={height} rx="12" fill="#0b0f18" stroke="#334155" strokeWidth="4" />
      {/* Barra superior LIVE */}
      <rect x="0" y="0" width={width} height="48" rx="10" fill="#111827" stroke="#1e293b" strokeWidth="2" />
      <rect x="16" y="10" width="76" height="28" rx="4" fill="#dc2626" />
      <circle cx="32" cy="24" r="5" fill="#ffffff" />
      <text x="44" y="29" fill="#ffffff" fontSize="15" fontWeight="900" fontFamily="monospace">LIVE</text>
      <text x="110" y="30" fill="#e2e8f0" fontSize="16" fontWeight="700" fontFamily="monospace">
        DAN_TESTER · DUELO EN VIVO (GC)
      </text>
      <text x={width - 20} y="30" textAnchor="end" fill="#f87171" fontSize="15" fontWeight="800" fontFamily="monospace">
        ● {viewerCount} VIENDO
      </text>

      {/* Ventana de video principal */}
      <rect x="14" y="60" width={videoW} height={height - 76} rx="6" fill="#020306" stroke="#1e293b" strokeWidth="2.5" />
      <svg x="14" y="60" width={videoW} height={height - 76} viewBox={`0 0 ${videoW} ${height - 76}`}>
        <rect x="0" y="0" width={videoW} height={height - 76} fill="#020306" />
        {takeoverMeDejaron ? (
          <g>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((row) => (
              <text
                key={row}
                x={videoW / 2}
                y={56 + row * 66}
                textAnchor="middle"
                fill={row === 4 ? "#ef4444" : "#f8fafc"}
                fontSize={row === 4 ? "46" : "30"}
                fontWeight="900"
                fontFamily="monospace"
                letterSpacing="4"
                opacity={row === 4 ? 1 : 0.72}
              >
                ME DEJARON · ME DEJARON
              </text>
            ))}
          </g>
        ) : (
          children
        )}
      </svg>

      {/* Chat lateral derecho */}
      <rect x={videoW + 24} y="60" width="212" height={height - 76} rx="6" fill="#0f172a" stroke="#334155" strokeWidth="2" />
      <rect x={videoW + 24} y="60" width="212" height="34" rx="4" fill="#1e293b" />
      <text x={videoW + 130} y="82" textAnchor="middle" fill="#cbd5e1" fontSize="14" fontWeight="900" fontFamily="monospace">
        CHAT EN VIVO
      </text>
      {chatMsgs.map((m, idx) => (
        <g key={idx} transform={`translate(${videoW + 34}, ${118 + idx * 92})`}>
          <text x="0" y="0" fill={m.err ? "#f87171" : "#38bdf8"} fontSize="14" fontWeight="900" fontFamily="monospace">
            {m.u}:
          </text>
          <text x="0" y="24" fill={m.err ? "#fef2f2" : "#e2e8f0"} fontSize="14" fontWeight="700" fontFamily="'Segoe UI', Arial, sans-serif">
            {m.t.slice(0, 22)}
          </text>
          {m.t.length > 22 && (
            <text x="0" y="44" fill={m.err ? "#fef2f2" : "#e2e8f0"} fontSize="14" fontWeight="700" fontFamily="'Segoe UI', Arial, sans-serif">
              {m.t.slice(22)}
            </text>
          )}
        </g>
      ))}
    </g>
  );
};

/* ============================================================================
   9. Entornos de Juego 2.5D: HyruleFieldBackdrop, KokiriForestBackdrop, FairyFountainBackdrop
   (Diseñados para llenar 1080×1920 o cualquier viewport interno de CRT)
   ============================================================================ */
export const HyruleFieldBackdrop: React.FC<{ bloodSky?: boolean }> = ({
  bloodSky = false,
}) => {
  return (
    <g>
      {/* Cielo nocturno o cielo rojo sangre con polígonos estirados */}
      <defs>
        <linearGradient id={bloodSky ? "hyruleBloodSky" : "hyruleNightSky"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bloodSky ? "#2b0509" : "#070b1a"} />
          <stop offset="55%" stopColor={bloodSky ? "#7f1d1d" : "#152344"} />
          <stop offset="100%" stopColor={bloodSky ? "#b91c1c" : "#1e3a5f"} />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="1080" height="1920" fill={`url(#${bloodSky ? "hyruleBloodSky" : "hyruleNightSky"})`} />
      {/* Luna */}
      <circle cx="820" cy="390" r="68" fill={bloodSky ? "#fca5a5" : "#e2e8f0"} opacity="0.88" />
      <circle cx="820" cy="390" r="110" fill={bloodSky ? "#ef4444" : "#93c5fd"} opacity="0.18" />
      {/* Polígonos estirados corruptos en modo cielo rojo */}
      {bloodSky && (
        <g opacity="0.55">
          <polygon points="0,120 420,480 120,0" fill="#450a0a" stroke="#ef4444" strokeWidth="1.5" />
          <polygon points="1080,80 620,520 960,0" fill="#450a0a" stroke="#ef4444" strokeWidth="1.5" />
          <polygon points="220,300 840,220 540,760" fill="none" stroke="#fca5a5" strokeWidth="1.5" strokeDasharray="8 6" />
        </g>
      )}
      {/* Montañas y castillo low-poly al fondo */}
      <polygon points="0,980 240,720 480,980" fill={bloodSky ? "#2d0b10" : "#0f1b33"} stroke="#090c12" strokeWidth="3" />
      <polygon points="360,980 680,680 1080,980" fill={bloodSky ? "#380d14" : "#132240"} stroke="#090c12" strokeWidth="3" />
      {/* Silueta castillo lejano */}
      <g transform="translate(470, 690)" fill={bloodSky ? "#1c060a" : "#091022"}>
        <rect x="20" y="60" width="100" height="140" />
        <polygon points="16,60 40,12 64,60" />
        <polygon points="76,60 100,12 124,60" />
        <polygon points="44,60 70,0 96,60" />
      </g>
      {/* Llanura low-poly en planos verdes nocturnos / carmesí */}
      <polygon points="0,960 1080,960 1080,1920 0,1920" fill={bloodSky ? "#1c0a0e" : "#102820"} />
      <polygon points="0,960 540,1040 0,1360" fill={bloodSky ? "#2b0d14" : "#153629"} />
      <polygon points="1080,960 540,1040 1080,1420" fill={bloodSky ? "#240a10" : "#122e24"} />
      <polygon points="0,1360 540,1040 1080,1420 540,1920" fill={bloodSky ? "#18070b" : "#0e241c"} />
      {/* Camino de tierra poligonal */}
      <polygon points="470,960 610,960 740,1920 340,1920" fill={bloodSky ? "#3b151a" : "#2e2a24"} opacity="0.72" />
      {/* Valla de madera de rancho en plano medio */}
      <g stroke="#090c12" strokeWidth="3">
        {[80, 220, 860, 1000].map((fx) => (
          <rect key={fx} x={fx} y="920" width="20" height="120" fill="#452718" />
        ))}
        <rect x="0" y="950" width="280" height="14" fill="#5c3621" />
        <rect x="0" y="990" width="280" height="14" fill="#5c3621" />
        <rect x="800" y="950" width="280" height="14" fill="#5c3621" />
        <rect x="800" y="990" width="280" height="14" fill="#5c3621" />
      </g>
    </g>
  );
};

export const KokiriForestBackdrop: React.FC = () => (
  <g>
    <rect x="0" y="0" width="1080" height="1920" fill="#071312" />
    {/* Troncos gigantes low-poly de bosque denso */}
    {[
      { x: -20, w: 180, col: "#1f1814" },
      { x: 240, w: 120, col: "#16110e" },
      { x: 720, w: 130, col: "#16110e" },
      { x: 920, w: 190, col: "#1f1814" },
    ].map((t, i) => (
      <rect key={i} x={t.x} y="160" width={t.w} height="1140" fill={t.col} stroke="#090c12" strokeWidth="3" />
    ))}
    {/* Follaje superior tupido */}
    <polygon points="0,0 1080,0 1080,460 780,380 540,480 280,360 0,440" fill="#0c261d" stroke="#090c12" strokeWidth="4" />
    <polygon points="0,0 440,0 320,310 0,260" fill="#13382b" opacity="0.7" />
    <polygon points="620,0 1080,0 1080,300 760,340" fill="#13382b" opacity="0.7" />
    {/* Casa de madera Kokiri izquierda y derecha */}
    <g transform="translate(64, 720)">
      <path d="M 10 110 L 120 20 L 230 110 L 210 260 L 30 260 Z" fill="#3b2618" stroke="#090c12" strokeWidth="4" />
      <polygon points="0,114 120,10 240,114" fill="#14532d" stroke="#090c12" strokeWidth="3.5" />
      <rect x="92" y="162" width="56" height="98" rx="28" fill="#110b08" stroke="#090c12" strokeWidth="3" />
      <circle cx="120" cy="112" r="20" fill="#f59e0b" opacity="0.6" stroke="#090c12" strokeWidth="2.5" />
    </g>
    <g transform="translate(770, 740)">
      <path d="M 10 110 L 120 20 L 230 110 L 210 260 L 30 260 Z" fill="#352215" stroke="#090c12" strokeWidth="4" />
      <polygon points="0,114 120,10 240,114" fill="#166534" stroke="#090c12" strokeWidth="3.5" />
      <circle cx="120" cy="118" r="18" fill="#f59e0b" opacity="0.45" stroke="#090c12" strokeWidth="2.5" />
    </g>
    {/* Suelo del bosque y neblina fría */}
    <rect x="0" y="960" width="1080" height="960" fill="#0d2118" />
    <polygon points="340,960 740,960 920,1920 160,1920" fill="#231c15" opacity="0.7" />
  </g>
);

export const FairyFountainBackdrop: React.FC<{ corrupted?: boolean }> = ({
  corrupted = true,
}) => (
  <g>
    <rect x="0" y="0" width="1080" height="1920" fill={corrupted ? "#16070d" : "#0b1628"} />
    {/* Paredes de caverna cristalina facetadas */}
    <polygon points="0,0 280,0 180,1080 0,1260" fill={corrupted ? "#290c17" : "#152542"} stroke="#090c12" strokeWidth="3" />
    <polygon points="1080,0 800,0 900,1080 1080,1260" fill={corrupted ? "#240a14" : "#122038"} stroke="#090c12" strokeWidth="3" />
    {/* Columnas talladas */}
    <rect x="190" y="220" width="76" height="820" fill={corrupted ? "#3b1724" : "#223456"} stroke="#090c12" strokeWidth="3.5" />
    <rect x="814" y="220" width="76" height="820" fill={corrupted ? "#3b1724" : "#223456"} stroke="#090c12" strokeWidth="3.5" />
    {/* Estanque brillante de la Fuente de las Hadas */}
    <ellipse cx="540" cy="1110" rx="460" ry="120" fill={corrupted ? "#4c1020" : "#0e7490"} stroke={corrupted ? "#ef4444" : "#67e8f9"} strokeWidth="5" />
    <ellipse cx="540" cy="1110" rx="340" ry="76" fill={corrupted ? "#7f1d1d" : "#22d3ee"} opacity="0.45" />
    {/* Pedestal central de piedra */}
    <polygon points="360,1130 720,1130 780,1920 300,1920" fill="#1f1b24" stroke="#090c12" strokeWidth="4" />
    <polygon points="400,1120 680,1120 650,1060 430,1060" fill="#332c3d" stroke="#090c12" strokeWidth="3" />
  </g>
);
