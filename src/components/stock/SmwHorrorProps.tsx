import React from "react";
import { useCurrentFrame } from "remotion";
import { FONT_MONO, FONT_SANS } from "../SafeZone";

/**
 * SmwHorrorProps v11 — Escenarios densos de 1996 y Super Mario World (100% Vectorial 2.5D)
 * Incluye: RetroPcRoomBg, SmwHudBar, BowserBleedingCave, GhostShipExitRig,
 * CastleCorridorBlocks, RedBossDoor, CrumblingLavaBridge y BloodTextBanner.
 */

const OUTLINE = "#090c12";

/* ============================================================================
 * 1. RetroPcRoomBg — Cuarto y escritorio PC beige de 1996 (1080×1920)
 * ============================================================================ */
export interface RetroPcRoomBgProps {
  crtGlowColor?: string;
  showCheatOverlay?: boolean;
  showSavedCaptures?: boolean;
  darknessLevel?: number;
  /** Contenido vectorial opcional dentro de la pantalla CRT (coords 0..380 x 0..270) */
  screenContent?: React.ReactNode;
  frameOverride?: number;
}

export const RetroPcRoomBg: React.FC<RetroPcRoomBgProps> = ({
  crtGlowColor = "#38bdf8",
  showCheatOverlay = false,
  showSavedCaptures = false,
  darknessLevel = 0.25,
  screenContent,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const ledBlink = Math.floor(frame / 18) % 2 === 0;
  const crtFlicker = 0.94 + Math.sin(frame * 0.45) * 0.06;

  return (
    <g>
      <defs>
        <linearGradient id="roomWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d1322" />
          <stop offset="65%" stopColor="#162036" />
          <stop offset="100%" stopColor="#0c101b" />
        </linearGradient>
        <radialGradient id="crtAmbientGlow" cx="68%" cy="49%" r="48%">
          <stop offset="0%" stopColor={crtGlowColor} stopOpacity={0.38 * crtFlicker} />
          <stop offset="55%" stopColor={crtGlowColor} stopOpacity="0.1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="deskWood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5c3a21" />
          <stop offset="100%" stopColor="#321d10" />
        </linearGradient>
        <linearGradient id="beigePc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dfd8c8" />
          <stop offset="100%" stopColor="#b5ab96" />
        </linearGradient>
        <clipPath id="crtScreenClip">
          <rect x="536" y="742" width="380" height="270" rx="22" />
        </clipPath>
      </defs>

      {/* === CAPA 1: FONDO (Habitación nocturna 1996) === */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#roomWallGrad)" />
      {/* Zócalo y moldura de madera en la pared */}
      <rect x="0" y="1090" width="1080" height="320" fill="#1e1714" stroke={OUTLINE} strokeWidth="4" />
      <rect x="0" y="1084" width="1080" height="16" fill="#3a271b" stroke={OUTLINE} strokeWidth="3" />
      {/* Piso de madera en perspectiva */}
      <rect x="0" y="1410" width="1080" height="510" fill="#18120e" />
      <path d="M 0 1480 L 1080 1480 M 0 1560 L 1080 1560 M 0 1660 L 1080 1660 M 0 1780 L 1080 1780" stroke="#0c0907" strokeWidth="4" />

      {/* Ventana nocturna izquierda con luna y persianas */}
      <g transform="translate(54, 240)">
        <rect x="0" y="0" width="260" height="410" rx="6" fill="#09152b" stroke="#3b281c" strokeWidth="14" />
        {/* Luna creciente y estrellas */}
        <circle cx="192" cy="82" r="30" fill="#e2e8f0" opacity="0.88" />
        <circle cx="204" cy="76" r="26" fill="#09152b" />
        <circle cx="58" cy="64" r="2.5" fill="#f8fafc" />
        <circle cx="118" cy="48" r="2" fill="#f8fafc" />
        <circle cx="88" cy="120" r="2" fill="#cbd5e1" />
        {/* Siluetas de árboles exteriores */}
        <path d="M 8 402 L 8 300 Q 48 250 84 295 Q 124 260 166 310 Q 214 275 252 325 L 252 402 Z" fill="#040812" />
        {/* Persianas semiabiertas */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x="8" y={18 + i * 24} width="244" height="8" fill="#1e293b" opacity="0.82" />
        ))}
        {/* Travesaños de ventana */}
        <rect x="125" y="0" width="10" height="410" fill="#3b281c" />
        <rect x="0" y="200" width="260" height="10" fill="#3b281c" />
      </g>
      {/* Haz sutil de luz lunar */}
      <polygon points="60,650 320,650 560,1410 120,1410" fill="rgba(148,197,255,0.045)" />

      {/* Póster retro 1996 en la pared central-derecha */}
      <g transform="translate(390, 260) rotate(-1.5)">
        <rect x="0" y="0" width="246" height="320" rx="4" fill="#1e3a8a" stroke={OUTLINE} strokeWidth="5" />
        <rect x="12" y="12" width="222" height="296" fill="#0f172a" />
        {/* Cielo SNES + colinas verdes + título retro */}
        <rect x="16" y="16" width="214" height="164" fill="#1d4ed8" />
        <ellipse cx="78" cy="180" rx="52" ry="76" fill="#15803d" stroke={OUTLINE} strokeWidth="3" />
        <ellipse cx="164" cy="180" rx="64" ry="96" fill="#16a34a" stroke={OUTLINE} strokeWidth="3" />
        <rect x="16" y="180" width="214" height="124" fill="#0c1220" />
        <text x="123" y="222" textAnchor="middle" fill="#facc15" fontFamily={FONT_SANS} fontWeight="900" fontSize="24" letterSpacing="1">
          SUPER WORLD
        </text>
        <text x="123" y="252" textAnchor="middle" fill="#ef4444" fontFamily={FONT_MONO} fontWeight="800" fontSize="16">
          16-BIT EDITION • 1996
        </text>
        {/* Cinta adhesiva en esquinas */}
        <rect x="-8" y="8" width="38" height="12" transform="rotate(-32 10 14)" fill="#e2e8f0" opacity="0.6" />
        <rect x="216" y="8" width="38" height="12" transform="rotate(32 234 14)" fill="#e2e8f0" opacity="0.6" />
      </g>

      {/* Estante superior derecho con cartuchos SNES, disquetes y cajas */}
      <g transform="translate(690, 340)">
        <rect x="0" y="162" width="320" height="20" rx="3" fill="#472d1b" stroke={OUTLINE} strokeWidth="4" />
        {/* Soportes */}
        <polygon points="28,182 48,182 28,224" fill="#29190f" stroke={OUTLINE} strokeWidth="3" />
        <polygon points="292,182 272,182 292,224" fill="#29190f" stroke={OUTLINE} strokeWidth="3" />
        {/* Cajas y cartuchos SNES */}
        <rect x="18" y="54" width="34" height="108" fill="#991b1b" stroke={OUTLINE} strokeWidth="3" />
        <rect x="56" y="64" width="30" height="98" fill="#1d4ed8" stroke={OUTLINE} strokeWidth="3" />
        <rect x="90" y="48" width="36" height="114" fill="#ca8a04" stroke={OUTLINE} strokeWidth="3" />
        <rect x="132" y="72" width="28" height="90" fill="#15803d" stroke={OUTLINE} strokeWidth="3" />
        {/* Pila de cartuchos grises */}
        <rect x="172" y="136" width="84" height="26" rx="4" fill="#94a3b8" stroke={OUTLINE} strokeWidth="3" />
        <rect x="178" y="110" width="84" height="26" rx="4" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="3" />
        <rect x="196" y="118" width="44" height="10" fill="#dc2626" />
        {/* Reloj digital nocturno 02:47 */}
        <rect x="266" y="122" width="62" height="40" rx="5" fill="#111827" stroke={OUTLINE} strokeWidth="3" />
        <text x="297" y="148" textAnchor="middle" fill="#ef4444" fontFamily={FONT_MONO} fontWeight="900" fontSize="16">
          02:47
        </text>
      </g>

      {/* === CAPA 2: PLANO MEDIO (Escritorio + PC Beige 1996 + Monitor CRT) === */}
      {/* Resplandor ambiental del CRT */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#crtAmbientGlow)" />

      {/* Escritorio de madera sólido */}
      <g>
        {/* Patas y panel trasero */}
        <rect x="440" y="1140" width="590" height="390" fill="#24150c" stroke={OUTLINE} strokeWidth="4" />
        <rect x="440" y="1120" width="600" height="42" rx="4" fill="url(#deskWood)" stroke={OUTLINE} strokeWidth="5" />
        <rect x="446" y="1124" width="588" height="9" fill="#7c5234" opacity="0.55" />
        {/* Cajonera derecha */}
        <rect x="836" y="1164" width="188" height="354" fill="#3a2314" stroke={OUTLINE} strokeWidth="4" />
        <rect x="850" y="1186" width="160" height="90" rx="3" fill="#4a2e1b" stroke={OUTLINE} strokeWidth="3" />
        <rect x="850" y="1290" width="160" height="90" rx="3" fill="#4a2e1b" stroke={OUTLINE} strokeWidth="3" />
        <rect x="910" y="1224" width="40" height="10" rx="3" fill="#94a3b8" stroke={OUTLINE} strokeWidth="2" />
        <rect x="910" y="1328" width="40" height="10" rx="3" fill="#94a3b8" stroke={OUTLINE} strokeWidth="2" />
      </g>

      {/* Torre horizontal de PC Beige de 1996 bajo el monitor */}
      <g transform="translate(494, 1020)">
        <rect x="0" y="0" width="464" height="100" rx="6" fill="url(#beigePc)" stroke={OUTLINE} strokeWidth="4.5" />
        {/* Rejillas de ventilación */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={26 + i * 14} y1="22" x2={26 + i * 14} y2="78" stroke="#78716c" strokeWidth="4" strokeLinecap="round" />
        ))}
        {/* Disquetera 3.5" + unidad CD-ROM */}
        <rect x="136" y="20" width="150" height="24" rx="2" fill="#a8a29e" stroke={OUTLINE} strokeWidth="2.5" />
        <rect x="150" y="29" width="106" height="6" fill="#1c1917" />
        <rect x="136" y="54" width="150" height="28" rx="2" fill="#c7bfb0" stroke={OUTLINE} strokeWidth="2.5" />
        <rect x="150" y="65" width="96" height="5" fill="#292524" />
        {/* Botón Turbo + Power + LED verde brillante */}
        <rect x="330" y="24" width="44" height="26" rx="3" fill="#d6d3d1" stroke={OUTLINE} strokeWidth="2.5" />
        <circle cx="404" cy="36" r="7" fill={ledBlink ? "#22c55e" : "#15803d"} stroke={OUTLINE} strokeWidth="2" />
        <circle cx="430" cy="36" r="6" fill="#f59e0b" stroke={OUTLINE} strokeWidth="2" />
        <text x="352" y="72" textAnchor="middle" fill="#44403c" fontFamily={FONT_MONO} fontWeight="800" fontSize="13">
          486-DX
        </text>
      </g>

      {/* Monitor CRT Beige Curvo de 1996 */}
      <g>
        {/* Base giratoria del CRT */}
        <path d="M 640 1020 L 664 988 L 788 988 L 812 1020 Z" fill="#a8a08e" stroke={OUTLINE} strokeWidth="4" />
        {/* Carcasa trasera + frontal beige */}
        <rect x="498" y="704" width="456" height="340" rx="26" fill="url(#beigePc)" stroke={OUTLINE} strokeWidth="5.5" />
        <rect x="518" y="724" width="416" height="300" rx="24" fill="#9c9380" stroke={OUTLINE} strokeWidth="3.5" />
        {/* Pantalla de cristal oscuro CRT */}
        <rect x="536" y="742" width="380" height="270" rx="22" fill="#050811" stroke={OUTLINE} strokeWidth="4" />

        {/* Contenido dinámico dentro del monitor CRT */}
        <g clipPath="url(#crtScreenClip)">
          {screenContent ? (
            <g transform="translate(536, 742)">{screenContent}</g>
          ) : (
            <g>
              <rect x="536" y="742" width="380" height="270" fill="#060913" />
              <text x="726" y="875" textAnchor="middle" fill="#64748b" fontFamily={FONT_MONO} fontSize="22" fontWeight="700">
                NO SIGNAL / FILE DELETED
              </text>
            </g>
          )}

          {/* Overlay opcional de códigos de trucos (Game Genie / Hex 1996) */}
          {showCheatOverlay && (
            <g>
              <rect x="550" y="754" width="186" height="82" rx="6" fill="rgba(4,10,24,0.86)" stroke="#38bdf8" strokeWidth="2" />
              <text x="562" y="776" fill="#38bdf8" fontFamily={FONT_MONO} fontSize="13" fontWeight="800">
                CHEAT ENGINE v1.4
              </text>
              <text x="562" y="796" fill="#facc15" fontFamily={FONT_MONO} fontSize="12" fontWeight="700">
                7E1490:FF [STAR]
              </text>
              <text x="562" y="814" fill="#4ade80" fontFamily={FONT_MONO} fontSize="12" fontWeight="700">
                7E0019:02 [MOON]
              </text>
              <text x="562" y="830" fill="#f87171" fontFamily={FONT_MONO} fontSize="11" fontWeight="700">
                LVL_LOCK: BYPASS
              </text>
            </g>
          )}

          {/* Scanlines y reflejo curvo del cristal CRT */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((i) => (
            <line
              key={i}
              x1="536"
              y1={752 + i * 19}
              x2="916"
              y2={752 + i * 19}
              stroke="#ffffff"
              strokeWidth="1.5"
              opacity="0.06"
            />
          ))}
          <path
            d="M 556 756 Q 660 744 848 762 Q 720 792 560 858 Z"
            fill="#ffffff"
            opacity="0.08"
          />
        </g>

        {/* Botón de encendido y LED del monitor */}
        <rect x="862" y="1024" width="24" height="10" rx="2" fill="#78716c" stroke={OUTLINE} strokeWidth="2" />
        <circle cx="898" cy="1029" r="4.5" fill="#22c55e" />
      </g>

      {/* Teclado mecánico beige y mouse sobre el escritorio */}
      <g>
        <polygon points="480,1142 746,1142 732,1112 496,1112" fill="#d6cfc0" stroke={OUTLINE} strokeWidth="3.5" />
        <line x1="506" y1="1122" x2="720" y2="1122" stroke="#78716c" strokeWidth="4" strokeDasharray="10 4" />
        <line x1="500" y1="1132" x2="728" y2="1132" stroke="#57534e" strokeWidth="4" strokeDasharray="12 4" />
        {/* Mousepad y mouse serial */}
        <polygon points="770,1142 864,1142 856,1116 778,1116" fill="#1e3a8a" stroke={OUTLINE} strokeWidth="2.5" />
        <ellipse cx="818" cy="1126" rx="22" ry="12" fill="#dfd8c8" stroke={OUTLINE} strokeWidth="3" />
        <line x1="818" y1="1114" x2="818" y2="1125" stroke="#57534e" strokeWidth="2" />
      </g>

      {/* Capturas guardadas en el escritorio (Escena 7) */}
      {showSavedCaptures && (
        <g transform="translate(884, 960)">
          <g transform="rotate(-12)">
            <rect x="0" y="0" width="94" height="110" rx="4" fill="#f1f5f9" stroke={OUTLINE} strokeWidth="3" />
            <rect x="8" y="8" width="78" height="72" fill="#090c12" />
            <text x="47" y="48" textAnchor="middle" fill="#dc2626" fontFamily={FONT_MONO} fontWeight="900" fontSize="11">
              I HATE YOU
            </text>
            <text x="47" y="99" textAnchor="middle" fill="#334155" fontFamily={FONT_MONO} fontSize="10" fontWeight="700">
              CAP_01.BMP
            </text>
          </g>
          <g transform="translate(30, 32) rotate(8)">
            <rect x="0" y="0" width="94" height="110" rx="4" fill="#e2e8f0" stroke={OUTLINE} strokeWidth="3" />
            <rect x="8" y="8" width="78" height="72" fill="#050507" />
            <text x="47" y="44" textAnchor="middle" fill="#facc15" fontFamily={FONT_MONO} fontWeight="900" fontSize="12">
              THE END
            </text>
            <circle cx="47" cy="60" r="9" fill="#7f1d1d" />
            <text x="47" y="99" textAnchor="middle" fill="#334155" fontFamily={FONT_MONO} fontSize="10" fontWeight="700">
              LUIGI.BMP
            </text>
          </g>
        </g>
      )}

      {/* Oscurecimiento nocturno atmosférico */}
      {darknessLevel > 0 && (
        <rect x="0" y="0" width="1080" height="1920" fill={`rgba(3, 5, 12, ${darknessLevel})`} />
      )}
    </g>
  );
};

/* ============================================================================
 * 2. SmwHudBar — HUD auténtico de Super Mario World dentro de Zona Segura
 *    Siempre centrado en x:[80..900], y por defecto 302 (fuera de y:0-288 y y:1185-1440)
 * ============================================================================ */
export interface SmwHudBarProps {
  top?: number;
  lives?: number;
  stars?: number;
  time?: string;
  coins?: number;
  score?: string;
  reserveItem?: "none" | "star" | "mushroom" | "blood";
  cursedTint?: boolean;
}

export const SmwHudBar: React.FC<SmwHudBarProps> = ({
  top = 302,
  lives = 48,
  stars = 0,
  time = "000",
  coins = 66,
  score = "99000",
  reserveItem = "none",
  cursedTint = false,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 72,
        width: 828,
        height: 86,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "8px 18px",
        boxSizing: "border-box",
        background: cursedTint
          ? "linear-gradient(180deg, rgba(16,4,8,0.92), rgba(8,4,8,0.88))"
          : "linear-gradient(180deg, rgba(6,10,20,0.9), rgba(6,10,20,0.78))",
        border: cursedTint ? "3px solid #991b1b" : "3px solid #334155",
        borderRadius: 10,
        boxShadow: "0 8px 24px rgba(0,0,0,0.65)",
        fontFamily: FONT_MONO,
        zIndex: 25,
      }}
    >
      {/* Izquierda: MARIO X 48 + ★ X */}
      <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 210 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ color: "#ef4444", fontWeight: 900, fontSize: 24, letterSpacing: 2, textShadow: "2px 2px 0 #000" }}>
            MARIO
          </span>
          <span style={{ color: "#f8fafc", fontWeight: 900, fontSize: 24, textShadow: "2px 2px 0 #000" }}>
            ×{lives}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ color: "#dc2626", fontWeight: 900, fontSize: 22, textShadow: "2px 2px 0 #000" }}>★</span>
          <span style={{ color: "#f8fafc", fontWeight: 800, fontSize: 20, textShadow: "2px 2px 0 #000" }}>
            × {stars}
          </span>
        </div>
      </div>

      {/* Centro: Recuadro azul de ítem de reserva SMW */}
      <div
        style={{
          width: 68,
          height: 68,
          borderRadius: 8,
          border: "4px solid #38bdf8",
          background: "#020617",
          boxShadow: "inset 0 0 12px rgba(56,189,248,0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {reserveItem === "star" && (
          <svg width="44" height="44" viewBox="0 0 44 44">
            <path
              d="M 22 4 L 27 16 L 40 16 L 30 24 L 34 38 L 22 30 L 10 38 L 14 24 L 4 16 L 17 16 Z"
              fill="#facc15"
              stroke="#090c12"
              strokeWidth="2.5"
            />
            <rect x="17" y="17" width="3" height="7" fill="#090c12" />
            <rect x="24" y="17" width="3" height="7" fill="#090c12" />
          </svg>
        )}
        {reserveItem === "mushroom" && (
          <svg width="42" height="42" viewBox="0 0 42 42">
            <path d="M 6 22 C 6 10, 36 10, 36 22 Z" fill="#dc2626" stroke="#090c12" strokeWidth="2.5" />
            <circle cx="21" cy="14" r="5" fill="#fff" />
            <rect x="12" y="22" width="18" height="14" rx="4" fill="#fde68a" stroke="#090c12" strokeWidth="2.5" />
          </svg>
        )}
        {reserveItem === "blood" && (
          <svg width="42" height="42" viewBox="0 0 42 42">
            <path d="M 21 6 Q 10 24 21 36 Q 32 24 21 6 Z" fill="#dc2626" stroke="#450a0a" strokeWidth="2" />
          </svg>
        )}
      </div>

      {/* Derecha: TIME 000 amarillo + Monedas / Puntaje 99000 */}
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <span style={{ color: "#facc15", fontWeight: 900, fontSize: 18, letterSpacing: 1.5, textShadow: "2px 2px 0 #000" }}>
            TIME
          </span>
          <span style={{ color: time === "000" ? "#ef4444" : "#facc15", fontWeight: 900, fontSize: 26, textShadow: "2px 2px 0 #000" }}>
            {time}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", minWidth: 118 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ color: "#facc15", fontWeight: 900, fontSize: 20 }}>●</span>
            <span style={{ color: "#f8fafc", fontWeight: 800, fontSize: 20, textShadow: "2px 2px 0 #000" }}>
              ×{coins}
            </span>
          </div>
          <span style={{ color: "#f8fafc", fontWeight: 900, fontSize: 22, letterSpacing: 1, textShadow: "2px 2px 0 #000" }}>
            {score}
          </span>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 3. BowserBleedingCave — Mapa Valley of Bowser con cueva de Bowser llorando sangre
 *    ViewBox sugerido: 0 0 760 660
 * ============================================================================ */
export interface BowserBleedingCaveProps {
  x?: number;
  y?: number;
  scale?: number;
  showBanner?: boolean;
  frameOverride?: number;
}

export const BowserBleedingCave: React.FC<BowserBleedingCaveProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  showBanner = true,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const wave = Math.sin(frame * 0.14) * 5;
  const bloodPulse = 0.85 + Math.sin(frame * 0.22) * 0.15;
  const dropOffset = (frame * 3.2) % 48;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Marco subterráneo Valley of Bowser */}
      <rect x="10" y="10" width="740" height="640" rx="18" fill="#1e293b" stroke={OUTLINE} strokeWidth="6" />
      {/* Paredes rocosas oscuras superiores */}
      <path
        d="M 10 10 L 750 10 L 750 240 Q 640 212 560 250 Q 420 202 320 244 Q 180 205 10 254 Z"
        fill="#3b2f2f"
        stroke={OUTLINE}
        strokeWidth="5"
      />
      <path
        d="M 10 10 L 750 10 L 750 165 Q 580 140 440 175 Q 250 135 10 178 Z"
        fill="#261e1e"
      />

      {/* Lago turquesa brillante de Valley of Bowser */}
      <path
        d="M 28 242 Q 180 210 380 232 Q 580 208 732 246 L 732 626 Q 540 606 380 628 Q 180 604 28 626 Z"
        fill="#0891b2"
        stroke={OUTLINE}
        strokeWidth="5"
      />
      {/* Ondas de agua animadas */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M ${64 + i * 104} ${548 + (i % 2) * 26} Q ${96 + i * 104} ${538 + (i % 2) * 26 + wave} ${128 + i * 104} ${548 + (i % 2) * 26}`}
          stroke="#67e8f9"
          strokeWidth="4.5"
          strokeLinecap="round"
          opacity="0.65"
          fill="none"
        />
      ))}

      {/* Isla rocosa central rodeada por el lago */}
      <path
        d="M 140 468 C 122 396, 178 332, 272 320 L 492 320 C 594 334, 636 400, 616 474 C 602 534, 514 568, 380 570 C 244 570, 158 532, 140 468 Z"
        fill="#6b4f3a"
        stroke={OUTLINE}
        strokeWidth="5.5"
      />
      <path
        d="M 176 462 C 166 410, 212 362, 286 352 L 476 352 C 556 364, 588 412, 574 466 C 556 516, 484 540, 380 542 C 276 542, 196 514, 176 462 Z"
        fill="#8c684d"
      />
      {/* Puntos rojos del sendero del mapa SMW */}
      <path d="M 102 508 Q 204 510 278 498" stroke="#facc15" strokeWidth="8" strokeDasharray="16 14" strokeLinecap="round" fill="none" />
      <circle cx="110" cy="508" r="14" fill="#ef4444" stroke={OUTLINE} strokeWidth="3.5" />
      <circle cx="242" cy="502" r="16" fill="#dc2626" stroke="#facc15" strokeWidth="4" />

      {/* Tuberías verdes laterales del mapa */}
      <g transform="translate(56, 360)">
        <rect x="10" y="34" width="60" height="86" fill="#15803d" stroke={OUTLINE} strokeWidth="4.5" />
        <rect x="20" y="34" width="14" height="86" fill="#4ade80" opacity="0.65" />
        <rect x="0" y="0" width="80" height="36" rx="5" fill="#16a34a" stroke={OUTLINE} strokeWidth="4.5" />
        <rect x="12" y="4" width="16" height="28" fill="#86efac" opacity="0.65" />
      </g>
      <g transform="translate(622, 376)">
        <rect x="10" y="34" width="60" height="78" fill="#15803d" stroke={OUTLINE} strokeWidth="4.5" />
        <rect x="20" y="34" width="14" height="78" fill="#4ade80" opacity="0.65" />
        <rect x="0" y="0" width="80" height="36" rx="5" fill="#16a34a" stroke={OUTLINE} strokeWidth="4.5" />
        <rect x="12" y="4" width="16" height="28" fill="#86efac" opacity="0.65" />
      </g>

      {/* === CABEZA DE PIEDRA DE BOWSER (CUEVA LLORANDO SANGRE) === */}
      <g transform="translate(206, 168)">
        {/* Cuernos laterales masivos */}
        <path d="M 64 96 C 14 76, 4 24, 34 8 C 46 38, 68 56, 98 66 Z" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="5.5" />
        <path d="M 284 96 C 334 76, 344 24, 314 8 C 302 38, 280 56, 250 66 Z" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="5.5" />

        {/* Cráneo de roca esculpida */}
        <path
          d="M 52 146 C 48 64, 114 26, 174 26 C 234 26, 300 64, 296 146 L 316 254 C 316 294, 266 318, 174 318 C 82 318, 32 294, 32 254 Z"
          fill="#64748b"
          stroke={OUTLINE}
          strokeWidth="6"
        />
        {/* Sombras y facetas 2.5D de piedra */}
        <path
          d="M 234 46 C 282 78, 294 148, 306 250 C 306 286, 258 310, 184 312 C 242 298, 268 258, 260 154 C 256 106, 246 70, 234 46 Z"
          fill="#334155"
        />
        <path
          d="M 88 58 Q 174 34 252 60"
          stroke="#94a3b8"
          strokeWidth="8"
          strokeLinecap="round"
          opacity="0.7"
          fill="none"
        />

        {/* Cresta frontal y cejas furiosas de piedra */}
        <path
          d="M 62 112 L 146 140 L 174 126 L 202 140 L 286 112 L 278 144 L 200 162 L 174 148 L 148 162 L 70 144 Z"
          fill="#475569"
          stroke={OUTLINE}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />

        {/* Ojos brillantes de Bowser llorando torrentes de sangre roja */}
        <path d="M 86 144 L 146 164 L 136 186 L 84 176 Z" fill="#fef08a" stroke={OUTLINE} strokeWidth="4" />
        <path d="M 262 144 L 202 164 L 212 186 L 264 176 Z" fill="#fef08a" stroke={OUTLINE} strokeWidth="4" />
        <circle cx="118" cy="168" r="10" fill="#dc2626" />
        <circle cx="118" cy="168" r="4.5" fill="#090c12" />
        <circle cx="230" cy="168" r="10" fill="#dc2626" />
        <circle cx="230" cy="168" r="4.5" fill="#090c12" />

        {/* Hocico rocoso esculpido de Bowser con fosas nasales */}
        <path
          d="M 118 188 Q 174 170 230 188 Q 238 208 214 214 Q 174 202 134 214 Q 110 208 118 188 Z"
          fill="#94a3b8"
          stroke={OUTLINE}
          strokeWidth="4"
        />
        <ellipse cx="156" cy="196" rx="7" ry="5" fill="#1e293b" />
        <ellipse cx="192" cy="196" rx="7" ry="5" fill="#1e293b" />

        {/* Entrada oscura de la cueva (boca abierta con colmillos de piedra) */}
        <path
          d="M 78 214 Q 174 196 270 214 L 260 314 L 88 314 Z"
          fill="#050508"
          stroke={OUTLINE}
          strokeWidth="5.5"
        />
        {/* Colmillos de piedra en el arco de entrada */}
        <polygon points="94,214 114,252 134,212" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="3.5" />
        <polygon points="214,212 234,252 254,214" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="3.5" />

        {/* TORRENTES ANIMADOS DE SANGRE ROJA LLORANDO DE AMBOS OJOS */}
        <g opacity={bloodPulse}>
          <path
            d="M 94 176 C 84 226, 78 282, 86 334 L 122 334 C 118 282, 126 226, 134 182 Z"
            fill="#dc2626"
          />
          <path
            d="M 102 180 L 96 330 L 110 330 L 116 184 Z"
            fill="#ef4444"
            opacity="0.78"
          />
          <path
            d="M 214 182 C 222 226, 230 282, 226 334 L 262 334 C 270 282, 264 226, 254 176 Z"
            fill="#dc2626"
          />
          <path
            d="M 232 184 L 238 330 L 252 330 L 246 180 Z"
            fill="#ef4444"
            opacity="0.78"
          />
          {/* Charcos de sangre derramándose en el suelo y hacia el lago */}
          <ellipse cx="104" cy="336" rx="44" ry="12" fill="#991b1b" />
          <ellipse cx="244" cy="336" rx="44" ry="12" fill="#991b1b" />
          {/* Gotas cayendo continuamente */}
          <circle cx="104" cy={200 + dropOffset * 2.4} r="5.5" fill="#fca5a5" opacity="0.7" />
          <circle cx="244" cy={214 + ((dropOffset + 24) % 48) * 2.2} r="5.5" fill="#fca5a5" opacity="0.7" />
        </g>
      </g>

      {/* Cartel superior X8  OH GOD NO fiel a la captura */}
      {showBanner && (
        <g transform="translate(130, 32)">
          <rect x="0" y="0" width="500" height="74" rx="10" fill="rgba(5,7,12,0.92)" stroke="#dc2626" strokeWidth="4" />
          <text
            x="250"
            y="50"
            textAnchor="middle"
            fill="#f8fafc"
            fontFamily={FONT_MONO}
            fontWeight="900"
            fontSize="36"
            letterSpacing="3"
          >
            <tspan fill="#facc15">X8 </tspan>
            <tspan fill="#ef4444">OH GOD NO</tspan>
          </text>
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * 4. GhostShipExitRig — Tubería de salida, techo de madera, llave, cerradura y vórtice
 * ============================================================================ */
export interface GhostShipExitRigProps {
  x?: number;
  y?: number;
  scale?: number;
  vortexProgress?: number; // 0..1
  frameOverride?: number;
}

export const GhostShipExitRig: React.FC<GhostShipExitRigProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  vortexProgress = 0,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const keyBob = Math.sin(frame * 0.14) * 8;
  const spin = (frame * 7) % 360;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Techo de tablas de madera del Barco Fantasma */}
      <rect x="0" y="210" width="680" height="58" fill="#5c3a21" stroke={OUTLINE} strokeWidth="5" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={i * 85} y="210" width="85" height="58" fill={i % 2 === 0 ? "#6b4426" : "#54341c"} stroke={OUTLINE} strokeWidth="3.5" />
      ))}

      {/* Tubería verde clásica de salida SMW debajo del techo */}
      <g transform="translate(476, 368)">
        <rect x="14" y="42" width="112" height="170" fill="#15803d" stroke={OUTLINE} strokeWidth="5.5" />
        <rect x="30" y="42" width="22" height="170" fill="#4ade80" opacity="0.65" />
        <rect x="94" y="42" width="24" height="170" fill="#14532d" opacity="0.7" />
        <rect x="0" y="0" width="140" height="46" rx="6" fill="#16a34a" stroke={OUTLINE} strokeWidth="5.5" />
        <rect x="20" y="5" width="24" height="36" fill="#86efac" opacity="0.72" />
      </g>

      {/* Llave dorada flotando SOBRE el techo (secreto imposible) */}
      <g transform={`translate(212, ${96 + keyBob})`}>
        <circle cx="0" cy="0" r="24" fill="#facc15" stroke={OUTLINE} strokeWidth="4.5" />
        <circle cx="0" cy="0" r="10" fill="#090c12" />
        <path d="M 22 -7 L 78 -7 L 78 7 L 64 7 L 64 20 L 52 20 L 52 7 L 40 7 L 40 16 L 28 16 L 28 7 L 22 7 Z" fill="#facc15" stroke={OUTLINE} strokeWidth="4" />
        {/* Ojos clásicos de la llave SMW */}
        <rect x="-10" y="-6" width="4" height="9" fill="#090c12" />
        <rect x="4" y="-6" width="4" height="9" fill="#090c12" />
      </g>

      {/* Cerradura dorada + vórtice expansivo abriéndose */}
      <g transform="translate(420, 108)">
        {vortexProgress > 0.02 && (
          <g transform={`scale(${0.2 + vortexProgress * 2.8}) rotate(${spin})`}>
            <circle cx="0" cy="0" r="78" fill="#090c12" stroke="#dc2626" strokeWidth="6" />
            <path
              d="M 0 -64 A 64 64 0 0 1 64 0 M 0 64 A 64 64 0 0 1 -64 0 M -44 -44 A 62 62 0 0 1 44 -44"
              stroke="#ef4444"
              strokeWidth="5"
              fill="none"
            />
            <circle cx="0" cy="0" r="38" fill="#1e050a" stroke="#facc15" strokeWidth="4" strokeDasharray="12 10" />
          </g>
        )}
        {/* Silueta clásica de la cerradura SMW */}
        <path
          d="M 0 -42 C 26 -42, 40 -22, 34 0 L 22 14 L 36 52 L -36 52 L -22 14 L -34 0 C -40 -22, -26 -42, 0 -42 Z"
          fill="#090c12"
          stroke="#facc15"
          strokeWidth="6"
        />
      </g>
    </g>
  );
};

/* ============================================================================
 * 5. CastleCorridorBlocks — Bloques de piedra azul-gris SNES (techo/suelo) con sangre opcional
 * ============================================================================ */
export interface CastleCorridorBlocksProps {
  x?: number;
  y?: number;
  width?: number;
  rows?: number;
  blockSize?: number;
  bloody?: boolean;
  tint?: "castle" | "underwater" | "hell";
}

export const CastleCorridorBlocks: React.FC<CastleCorridorBlocksProps> = ({
  x = 0,
  y = 0,
  width = 1080,
  rows = 2,
  blockSize = 90,
  bloody = false,
  tint = "castle",
}) => {
  const cols = Math.ceil(width / blockSize);
  const palette =
    tint === "underwater"
      ? { base: "#1e3a5f", hi: "#3b82f6", lo: "#0f172a" }
      : tint === "hell"
        ? { base: "#3f2727", hi: "#7f4f4f", lo: "#1c0d0d" }
        : { base: "#475569", hi: "#94a3b8", lo: "#1e293b" };

  return (
    <g transform={`translate(${x}, ${y})`}>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => {
          const bx = c * blockSize;
          const by = r * blockSize;
          return (
            <g key={`${r}-${c}`}>
              <rect x={bx} y={by} width={blockSize} height={blockSize} fill={palette.base} stroke={OUTLINE} strokeWidth="4" />
              <path d={`M ${bx + 4} ${by + 4} L ${bx + blockSize - 4} ${by + 4} L ${bx + blockSize - 12} ${by + 12} L ${bx + 12} ${by + 12} Z`} fill={palette.hi} opacity="0.7" />
              <path d={`M ${bx + 4} ${by + blockSize - 4} L ${bx + 12} ${by + blockSize - 12} L ${bx + blockSize - 12} ${by + blockSize - 12} L ${bx + blockSize - 4} ${by + blockSize - 4} Z`} fill={palette.lo} />
              {/* Remaches / textura interior SNES */}
              <circle cx={bx + 16} cy={by + 16} r="3.5" fill={palette.lo} />
              <circle cx={bx + blockSize - 16} cy={by + 16} r="3.5" fill={palette.lo} />
              <circle cx={bx + 16} cy={by + blockSize - 16} r="3.5" fill={palette.lo} />
              <circle cx={bx + blockSize - 16} cy={by + blockSize - 16} r="3.5" fill={palette.lo} />
              {/* Sangre escurriendo por el borde superior del suelo */}
              {bloody && r === 0 && (
                <path
                  d={`M ${bx + 4} ${by + 4} L ${bx + blockSize - 4} ${by + 4} L ${bx + blockSize - 4} ${by + 18 + ((c * 13) % 16)} Q ${bx + blockSize * 0.7} ${by + 36 + ((c * 17) % 24)} ${bx + blockSize * 0.5} ${by + 18} Q ${bx + blockSize * 0.25} ${by + 44 + ((c * 11) % 20)} ${bx + 4} ${by + 20} Z`}
                  fill="#b91c1c"
                  opacity="0.9"
                />
              )}
            </g>
          );
        })
      )}
    </g>
  );
};

/* ============================================================================
 * 6. RedBossDoor — Puerta roja de jefe SMW con remaches dorados y apertura
 * ============================================================================ */
export interface RedBossDoorProps {
  x?: number;
  y?: number;
  scale?: number;
  openProgress?: number; // 0..1
}

export const RedBossDoor: React.FC<RedBossDoorProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  openProgress = 0,
}) => {
  const leafScaleX = Math.max(0.08, 1 - openProgress * 0.92);
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Marco exterior de piedra/hierro */}
      <rect x="0" y="0" width="184" height="274" rx="14" fill="#1e293b" stroke={OUTLINE} strokeWidth="6" />
      {/* Interior abismal oscuro + resplandor infernal detrás de la puerta */}
      <rect x="18" y="18" width="148" height="252" rx="8" fill="#050306" />
      {openProgress > 0.05 && (
        <rect x="18" y="18" width="148" height="252" rx="8" fill="rgba(220,38,38,0.28)" opacity={openProgress} />
      )}

      {/* Hoja roja de la puerta girando hacia adentro */}
      <g transform={`translate(18, 18) scale(${leafScaleX}, 1)`}>
        <rect x="0" y="0" width="148" height="252" rx="6" fill="#dc2626" stroke={OUTLINE} strokeWidth="5" />
        {/* Paneles hundidos 2.5D */}
        <rect x="18" y="20" width="112" height="92" rx="4" fill="#991b1b" stroke={OUTLINE} strokeWidth="3.5" />
        <rect x="18" y="132" width="112" height="98" rx="4" fill="#991b1b" stroke={OUTLINE} strokeWidth="3.5" />
        {/* Brillos verticales en la madera/metal rojo */}
        <rect x="24" y="26" width="14" height="80" fill="#ef4444" opacity="0.45" />
        <rect x="24" y="138" width="14" height="86" fill="#ef4444" opacity="0.45" />
        {/* Remaches dorados alrededor del perímetro */}
        {[24, 74, 124].map((rx) => (
          <React.Fragment key={rx}>
            <circle cx={rx} cy="10" r="5" fill="#facc15" stroke={OUTLINE} strokeWidth="2" />
            <circle cx={rx} cy="242" r="5" fill="#facc15" stroke={OUTLINE} strokeWidth="2" />
          </React.Fragment>
        ))}
        {[64, 122, 182].map((ry) => (
          <React.Fragment key={ry}>
            <circle cx="9" cy={ry} r="5" fill="#facc15" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="139" cy={ry} r="5" fill="#facc15" stroke={OUTLINE} strokeWidth="2" />
          </React.Fragment>
        ))}
        {/* Pomo y cerradura dorada */}
        <circle cx="122" cy="126" r="11" fill="#facc15" stroke={OUTLINE} strokeWidth="3" />
        <circle cx="122" cy="126" r="4" fill="#78350f" />
      </g>
    </g>
  );
};

/* ============================================================================
 * 7. CrumblingLavaBridge — Puente sobre río de lava burbujeante con llamas frontales
 * ============================================================================ */
export interface CrumblingLavaBridgeProps {
  yBridge?: number;
  yLava?: number;
  crumbleOffset?: number;
  frameOverride?: number;
}

export const CrumblingLavaBridge: React.FC<CrumblingLavaBridgeProps> = ({
  yBridge = 1040,
  yLava = 1410,
  crumbleOffset = 0,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const w1 = Math.sin(frame * 0.16) * 14;
  const w2 = Math.cos(frame * 0.22) * 12;

  return (
    <g>
      {/* Cadenas de hierro sosteniendo el puente desde el techo */}
      <line x1="154" y1="220" x2="154" y2={yBridge} stroke="#334155" strokeWidth="14" strokeDasharray="18 10" />
      <line x1="926" y1="220" x2="926" y2={yBridge} stroke="#334155" strokeWidth="14" strokeDasharray="18 10" />

      {/* Tablones/bloques del puente que se desmoronan en el centro */}
      {Array.from({ length: 12 }).map((_, i) => {
        const px = 60 + i * 80;
        const isCenter = i >= 6 && i <= 9;
        const drop = isCenter ? crumbleOffset * (1 + (i - 6) * 0.22) : 0;
        const tilt = isCenter ? crumbleOffset * 0.14 * (i % 2 === 0 ? 1 : -1) : 0;
        return (
          <g key={i} transform={`translate(${px}, ${yBridge + drop}) rotate(${tilt} 40 24)`}>
            <rect x="2" y="0" width="76" height="44" rx="5" fill="#92400e" stroke={OUTLINE} strokeWidth="4.5" />
            <rect x="8" y="6" width="64" height="12" fill="#d97706" opacity="0.6" />
            <circle cx="16" cy="28" r="4" fill="#facc15" stroke={OUTLINE} strokeWidth="1.5" />
            <circle cx="64" cy="28" r="4" fill="#facc15" stroke={OUTLINE} strokeWidth="1.5" />
          </g>
        );
      })}

      {/* Río de lava multicapa burbujeante */}
      <path
        d={`M -20 ${yLava} Q 180 ${yLava - 32 + w1} 360 ${yLava} Q 540 ${yLava + 28 - w2} 720 ${yLava - 12 + w1} Q 900 ${yLava - 34 + w2} 1100 ${yLava} L 1100 1940 L -20 1940 Z`}
        fill="#b91c1c"
        stroke="#7f1d1d"
        strokeWidth="6"
      />
      <path
        d={`M -20 ${yLava + 36} Q 210 ${yLava + 8 - w2} 420 ${yLava + 36} Q 680 ${yLava + 64 + w1} 880 ${yLava + 26} Q 1000 ${yLava + 12 - w1} 1100 ${yLava + 40} L 1100 1940 L -20 1940 Z`}
        fill="#ea580c"
      />
      <path
        d={`M -20 ${yLava + 92} Q 260 ${yLava + 68 + w1} 540 ${yLava + 96} Q 820 ${yLava + 120 - w2} 1100 ${yLava + 88} L 1100 1940 L -20 1940 Z`}
        fill="#facc15"
        opacity="0.72"
      />

      {/* Burbujas y chispas ascendentes de lava */}
      {[0, 1, 2, 3, 4, 5, 6].map((k) => {
        const bx = 95 + k * 146;
        const rise = ((frame * (2.6 + (k % 3) * 0.6) + k * 47) % 240);
        const r = Math.max(3, 12 - rise * 0.035);
        return (
          <circle
            key={k}
            cx={bx + Math.sin(frame * 0.1 + k) * 14}
            cy={yLava + 10 - rise}
            r={r}
            fill={k % 2 === 0 ? "#fde047" : "#fb923c"}
            opacity={Math.max(0, 1 - rise / 240)}
          />
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 8. BloodTextBanner — Mensajes icónicos sangrientos (I HATE YOU / OH GOD NO / THE END)
 * ============================================================================ */
export interface BloodTextBannerProps {
  text: string;
  top?: number;
  fontSize?: number;
  color?: string;
  dripping?: boolean;
  frameOverride?: number;
}

export const BloodTextBanner: React.FC<BloodTextBannerProps> = ({
  text,
  top = 420,
  fontSize = 72,
  color = "#dc2626",
  dripping = true,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;
  const dripLen = dripping ? 10 + Math.sin(frame * 0.12) * 5 : 0;

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingInline: 86,
        boxSizing: "border-box",
        pointerEvents: "none",
        zIndex: 28,
      }}
    >
      <div
        style={{
          maxWidth: 760,
          textAlign: "center",
          fontFamily: FONT_MONO,
          fontWeight: 900,
          fontSize,
          lineHeight: 1.05,
          letterSpacing: 4,
          color,
          textShadow: `0 4px 0 #090c12, 0 0 28px ${color}99, 0 10px 26px rgba(0,0,0,0.92)`,
          WebkitTextStroke: "2px #1c0408",
        }}
      >
        {text}
      </div>
      {dripping && (
        <svg width="520" height="44" viewBox="0 0 520 44" style={{ marginTop: -8 }}>
          {[46, 128, 210, 298, 378, 462].map((dx, i) => (
            <path
              key={dx}
              d={`M ${dx - 5} 0 L ${dx + 5} 0 L ${dx + 2} ${16 + dripLen + (i % 3) * 7} Q ${dx} ${24 + dripLen + (i % 3) * 7} ${dx - 2} ${16 + dripLen + (i % 3) * 7} Z`}
              fill={color}
              opacity="0.9"
            />
          ))}
        </svg>
      )}
    </div>
  );
};
