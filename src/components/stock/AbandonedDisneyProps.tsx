import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PhotoNegativeMickeyRig } from "./PhotoNegativeMickeyRig";

/**
 * AbandonedDisneyProps — Props Físicos v12, Archivo Policial y CTA YouTube
 * 100% Vectorial 2.5D Studio Grade (CERO PNG, CERO gore explícito, CERO shake).
 *
 * Incluye:
 *   1. RedactedResortFiles    — Folletos del resort golpeados por sellos rojos físicos
 *                               [REGISTRO BORRADO] / [ARCHIVO ELIMINADO] con spring seco.
 *   2. PoliceCaseFileOverlay  — Expediente Florida 2003–2007, cinta amarilla, etiqueta
 *                               CASO SIN RESOLVER y cámara confiscada conectada a monitor forense.
 *   3. BirthdayPhoneTwistCard — Smartphone 2012 con foto alegre de fiesta infantil + lupa
 *                               forense haciendo macro-zoom (2.5x) a la botarga pálida de boca negra.
 *   4. ChannelCtaCard         — Tarjeta oscura de cierre ANECDO-PASTAS · SUSCRÍBETE EN YOUTUBE.
 */

const OUTLINE = "#080b10";

// =============================================================================
// 1. REDACTED RESORT FILES (Folletos golpeados por sellos rojos con spring seco)
// =============================================================================
export interface RedactedResortFilesProps {
  /** Frame local en que cae el primer sello [REGISTRO BORRADO] */
  stamp1Frame?: number;
  /** Frame local en que cae el segundo sello [ARCHIVO ELIMINADO] */
  stamp2Frame?: number;
  x?: number;
  y?: number;
  scale?: number;
  frameOverride?: number;
}

export const RedactedResortFiles: React.FC<RedactedResortFilesProps> = ({
  stamp1Frame = 15,
  stamp2Frame = 42,
  x = 540,
  y = 760,
  scale = 1,
  frameOverride,
}) => {
  const ctxFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = frameOverride ?? ctxFrame;

  const s1 = spring({
    frame: Math.max(0, frame - stamp1Frame),
    fps,
    config: { damping: 16, stiffness: 260, mass: 0.7 },
  });
  const s2 = spring({
    frame: Math.max(0, frame - stamp2Frame),
    fps,
    config: { damping: 16, stiffness: 260, mass: 0.7 },
  });

  const stamp1Visible = frame >= stamp1Frame;
  const stamp2Visible = frame >= stamp2Frame;
  const stamp1Scale = stamp1Visible ? 2.1 - s1 * 1.1 : 0;
  const stamp2Scale = stamp2Visible ? 2.1 - s2 * 1.1 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Sombra proyectada sobre escritorio oscuro */}
      <ellipse cx="0" cy="240" rx="340" ry="44" fill="#020408" opacity="0.65" />

      {/* Folleto trasero (Treasure Island Resort, Florida) */}
      <g transform="translate(-55, -25) rotate(-8)">
        <rect x="-250" y="-215" width="500" height="430" rx="10" fill="#d9cfb8" stroke={OUTLINE} strokeWidth="5" />
        <rect x="-230" y="-195" width="460" height="150" rx="6" fill="#2a5a6e" stroke={OUTLINE} strokeWidth="3" />
        {/* Silueta de isla tropical vintage */}
        <path d="M -230 -80 Q -80 -130 60 -85 Q 160 -120 230 -75 L 230 -45 L -230 -45 Z" fill="#1b4332" />
        <circle cx="130" cy="-145" r="28" fill="#fbbf24" opacity="0.85" />
        <text x="-210" y="-10" fill="#1c1917" fontFamily="Georgia, serif" fontWeight="900" fontSize="30">
          TREASURE ISLAND
        </text>
        <text x="-210" y="22" fill="#57534e" fontFamily="Consolas, monospace" fontSize="18">
          BAY LAKE, FLORIDA · CLOSED 1999
        </text>
        {/* Barras negras de censura */}
        <rect x="-210" y="54" width="380" height="22" fill="#090c12" />
        <rect x="-210" y="92" width="310" height="22" fill="#090c12" />
        <rect x="-210" y="130" width="410" height="22" fill="#090c12" />
      </g>

      {/* Folleto delantero (Mowgli's Palace Resort, Emerald Isle) */}
      <g transform="translate(38, 18) rotate(4.5)">
        <rect x="-255" y="-220" width="510" height="440" rx="10" fill="#e7dec9" stroke={OUTLINE} strokeWidth="5.5" />
        {/* Ilustración retro de arco selvático */}
        <rect x="-232" y="-196" width="464" height="175" rx="6" fill="#1d4d3e" stroke={OUTLINE} strokeWidth="3.5" />
        <path d="M -120 -21 L -120 -115 Q 0 -175 120 -115 L 120 -21 Z" fill="#b45309" stroke={OUTLINE} strokeWidth="3" />
        <path d="M -76 -21 L -76 -92 Q 0 -130 76 -92 L 76 -21 Z" fill="#0f2922" />
        <text x="0" y="22" textAnchor="middle" fill="#1c1917" fontFamily="Georgia, serif" fontWeight="900" fontSize="36">
          MOWGLI&apos;S PALACE
        </text>
        <text x="0" y="52" textAnchor="middle" fill="#78350f" fontFamily="Consolas, monospace" fontWeight="700" fontSize="19" letterSpacing="2">
          RESORT PROJECT · ARCHIVO CORPORATIVO
        </text>
        {/* Líneas de folleto parcialmente tachadas */}
        <rect x="-215" y="78" width="430" height="14" rx="2" fill="#a8a29e" />
        <rect x="-215" y="106" width="390" height="14" rx="2" fill="#090c12" />
        <rect x="-215" y="134" width="340" height="14" rx="2" fill="#a8a29e" />
        <rect x="-215" y="162" width="415" height="18" rx="2" fill="#090c12" />
      </g>

      {/* Sello físico 1: [REGISTRO BORRADO] */}
      {stamp1Visible && (
        <g transform={`translate(-35, -75) rotate(-14) scale(${stamp1Scale})`} opacity={Math.min(1, s1 * 1.4)}>
          <rect x="-235" y="-48" width="470" height="96" rx="10" fill="#7f1d1d" fillOpacity="0.16" stroke="#dc2626" strokeWidth="8" />
          <rect x="-221" y="-36" width="442" height="72" rx="6" fill="none" stroke="#dc2626" strokeWidth="3" />
          <text
            x="0"
            y="14"
            textAnchor="middle"
            fill="#dc2626"
            fontFamily="Impact, 'Arial Black', sans-serif"
            fontSize="42"
            letterSpacing="3"
          >
            [REGISTRO BORRADO]
          </text>
        </g>
      )}

      {/* Sello físico 2: [ARCHIVO ELIMINADO] */}
      {stamp2Visible && (
        <g transform={`translate(55, 108) rotate(9) scale(${stamp2Scale})`} opacity={Math.min(1, s2 * 1.4)}>
          <rect x="-245" y="-46" width="490" height="92" rx="10" fill="#991b1b" fillOpacity="0.2" stroke="#ef4444" strokeWidth="8" />
          <rect x="-231" y="-34" width="462" height="68" rx="6" fill="none" stroke="#ef4444" strokeWidth="3" />
          <text
            x="0"
            y="14"
            textAnchor="middle"
            fill="#ef4444"
            fontFamily="Impact, 'Arial Black', sans-serif"
            fontSize="40"
            letterSpacing="3"
          >
            [ARCHIVO ELIMINADO]
          </text>
        </g>
      )}
    </g>
  );
};

// =============================================================================
// 2. POLICE CASE FILE OVERLAY (Expediente Florida 2003–2007 + Cámara Forense)
// =============================================================================
export interface PoliceCaseFileOverlayProps {
  /** Mostrar etiqueta CASO SIN RESOLVER golpeando con spring */
  showUnsolvedStamp?: boolean;
  /** Frame local en que cae el sello CASO SIN RESOLVER */
  stampFrame?: number;
  x?: number;
  y?: number;
  scale?: number;
  frameOverride?: number;
}

export const PoliceCaseFileOverlay: React.FC<PoliceCaseFileOverlayProps> = ({
  showUnsolvedStamp = true,
  stampFrame = 18,
  x = 540,
  y = 750,
  scale = 1,
  frameOverride,
}) => {
  const ctxFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = frameOverride ?? ctxFrame;
  const s = spring({
    frame: Math.max(0, frame - stampFrame),
    fps,
    config: { damping: 16, stiffness: 250, mass: 0.7 },
  });
  const blink = Math.floor(frame / 16) % 2 === 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Carpeta manila de policía de Florida */}
      <g transform="translate(-40, -20) rotate(-3)">
        <path d="M -320 -250 L -85 -250 L -50 -290 L 145 -290 L 175 -250 L 320 -250 L 320 265 L -320 265 Z" fill="#c7b07b" stroke={OUTLINE} strokeWidth="5.5" strokeLinejoin="round" />
        <rect x="-295" y="-225" width="590" height="465" rx="6" fill="#dfd0a8" stroke="#968153" strokeWidth="2.5" />

        {/* Cabecera oficial del expediente */}
        <rect x="-270" y="-205" width="540" height="66" rx="4" fill="#172542" />
        <text x="0" y="-175" textAnchor="middle" fill="#facc15" fontFamily="Consolas, monospace" fontSize="22" fontWeight="700" letterSpacing="3">
          ORANGE COUNTY SHERIFF · FLORIDA
        </text>
        <text x="0" y="-149" textAnchor="middle" fill="#e2e8f0" fontFamily="Consolas, monospace" fontSize="17" letterSpacing="2">
          EXPEDIENTE FLORIDA · 2003–2007 · REF #TI-0828
        </text>

        {/* Datos del caso */}
        <text x="-258" y="-102" fill="#1c1917" fontFamily="Consolas, monospace" fontSize="20" fontWeight="700">
          LUGAR: TREASURE ISLAND (RUINAS)
        </text>
        <text x="-258" y="-70" fill="#1c1917" fontFamily="Consolas, monospace" fontSize="20" fontWeight="700">
          TESTIGO: STEVEN JARED (24 AÑOS)
        </text>
        <text x="-258" y="-38" fill="#7f1d1d" fontFamily="Consolas, monospace" fontSize="20" fontWeight="700">
          SOSPECHOSO: TRAJE PÁLIDO · BOCA NEGRA
        </text>

        {/* Monitor forense incrustado + cámara miniDV conectada por cable */}
        <g transform="translate(-255, 8)">
          {/* Pantalla forense reproduciendo cinta confiscada */}
          <rect x="0" y="0" width="275" height="195" rx="8" fill="#0f172a" stroke={OUTLINE} strokeWidth="4" />
          <rect x="14" y="14" width="247" height="145" rx="4" fill="#07131e" stroke="#334155" strokeWidth="2" />
          {/* Silueta pausada en monitor forense */}
          <circle cx="112" cy="60" r="14" fill="#94a3b8" opacity="0.55" />
          <circle cx="164" cy="60" r="14" fill="#94a3b8" opacity="0.55" />
          <ellipse cx="138" cy="84" rx="26" ry="25" fill="#cbd5e1" opacity="0.65" />
          <ellipse cx="138" cy="98" rx="15" ry="9" fill="#020408" />
          <text x="24" y="34" fill="#38bdf8" fontFamily="Consolas, monospace" fontSize="13" fontWeight="700">
            EVIDENCE TAPE #01 · PAUSED
          </text>
          <circle cx="242" cy="29" r="5" fill={blink ? "#ef4444" : "#450a0a"} />
          <rect x="92" y="195" width="90" height="16" fill="#334155" stroke={OUTLINE} strokeWidth="3" />
          <rect x="52" y="211" width="170" height="12" rx="4" fill="#1e293b" stroke={OUTLINE} strokeWidth="3" />
        </g>

        {/* Cable FireWire conectando la cámara confiscada de Steven */}
        <path d="M 20 115 C 65 115, 65 170, 108 165" stroke="#18181b" strokeWidth="6" fill="none" />
        <g transform="translate(105, 92)">
          <rect x="0" y="0" width="148" height="92" rx="10" fill="#1f2937" stroke={OUTLINE} strokeWidth="4" />
          <rect x="136" y="18" width="26" height="54" rx="4" fill="#334155" stroke={OUTLINE} strokeWidth="3.5" />
          <circle cx="122" cy="22" r="6" fill={blink ? "#22c55e" : "#14532d"} />
          {/* Etiqueta de evidencia colgada de la cámara */}
          <rect x="18" y="24" width="90" height="44" rx="3" fill="#fef08a" stroke={OUTLINE} strokeWidth="2.2" />
          <text x="63" y="44" textAnchor="middle" fill="#090c12" fontFamily="Consolas, monospace" fontSize="13" fontWeight="700">
            EVIDENCIA
          </text>
          <text x="63" y="60" textAnchor="middle" fill="#991b1b" fontFamily="Consolas, monospace" fontSize="12" fontWeight="700">
            MINI-DV #07
          </text>
        </g>
      </g>

      {/* Cinta policial amarilla cruzando esquina superior */}
      <g transform="translate(120, -235) rotate(14)">
        <rect x="-230" y="-20" width="460" height="40" fill="#eab308" stroke={OUTLINE} strokeWidth="3.2" />
        <text x="0" y="8" textAnchor="middle" fill="#090c12" fontFamily="Arial Black, sans-serif" fontSize="20" fontWeight="900" letterSpacing="3">
          POLICE LINE · DO NOT CROSS
        </text>
      </g>

      {/* Sello rojo CASO SIN RESOLVER */}
      {showUnsolvedStamp && frame >= stampFrame && (
        <g transform={`translate(78, -50) rotate(-11) scale(${2.0 - s * 1.0})`} opacity={Math.min(1, s * 1.4)}>
          <rect x="-215" y="-42" width="430" height="84" rx="8" fill="#7f1d1d" fillOpacity="0.18" stroke="#dc2626" strokeWidth="7" />
          <text x="0" y="13" textAnchor="middle" fill="#dc2626" fontFamily="Impact, 'Arial Black', sans-serif" fontSize="38" letterSpacing="3">
            CASO SIN RESOLVER
          </text>
        </g>
      )}
    </g>
  );
};

// =============================================================================
// 3. BIRTHDAY PHONE TWIST CARD (Celular 2012 + Foto Fiesta Infantil + Lupa 2.5x)
// =============================================================================
export interface BirthdayPhoneTwistCardProps {
  /** 0 = vista normal de la foto en el celular, 1 = lupa forense haciendo macro-zoom 2.5x a la boca negra */
  zoomProgress?: number;
  /** Vibración sutil de entrada (0..1) */
  vibrateAmount?: number;
  x?: number;
  y?: number;
  scale?: number;
  frameOverride?: number;
}

export const BirthdayPhoneTwistCard: React.FC<BirthdayPhoneTwistCardProps> = ({
  zoomProgress = 0.85,
  vibrateAmount = 0,
  x = 540,
  y = 755,
  scale = 1,
  frameOverride,
}) => {
  const ctxFrame = useCurrentFrame();
  const frame = frameOverride ?? ctxFrame;
  const zp = Math.max(0, Math.min(1, zoomProgress));
  const vibX = vibrateAmount > 0 ? Math.sin(frame * 2.1) * 5 * vibrateAmount : 0;

  // Render reutilizable de la foto alegre de fiesta infantil con retake_pale_suit al fondo derecho
  const renderBirthdayPhoto = () => (
    <g>
      {/* Cielo soleado alegre y jardín de cumpleaños */}
      <rect x="0" y="0" width="440" height="450" fill="#bae6fd" />
      <rect x="0" y="255" width="440" height="195" fill="#86efac" />
      {/* Seto oscuro / árboles del fondo derecho donde se esconde la botarga pálida */}
      <path d="M 0 265 Q 85 180 175 255 Q 260 170 350 245 Q 405 185 440 230 L 440 280 L 0 280 Z" fill="#15803d" />
      <rect x="265" y="130" width="175" height="175" fill="#143322" opacity="0.88" />
      <circle cx="315" cy="145" r="52" fill="#166534" />
      <circle cx="395" cy="150" r="64" fill="#14532d" />

      {/* Banderines festivos de colores */}
      <path d="M 0 58 Q 220 112 440 52" stroke="#475569" strokeWidth="3" fill="none" />
      {[
        { x: 45, y: 70, c: "#f472b6" },
        { x: 110, y: 84, c: "#fbbf24" },
        { x: 175, y: 92, c: "#60a5fa" },
        { x: 240, y: 92, c: "#34d399" },
        { x: 305, y: 84, c: "#f87171" },
        { x: 370, y: 70, c: "#a78bfa" },
      ].map((b, i) => (
        <polygon key={`fl-${i}`} points={`${b.x - 22},${b.y - 6} ${b.x + 22},${b.y - 6} ${b.x},${b.y + 38}`} fill={b.c} stroke="#1e293b" strokeWidth="1.5" />
      ))}

      {/* ENTIDAD OCULTA AL FONDO DERECHO: retake_pale_suit mirando directo a la cámara */}
      <g transform="translate(262, 134) scale(0.32)">
        <PhotoNegativeMickeyRig
          mode="retake_pale_suit"
          x={0}
          y={0}
          scale={1}
          backlightIntensity={0.25}
          showContactShadow={false}
          frameOverride={frame}
        />
      </g>

      {/* Mesa de pastel y globos coloridos en primer plano (contraste perturbador) */}
      <g>
        {/* Globos brillantes */}
        <line x1="62" y1="210" x2="72" y2="330" stroke="#64748b" strokeWidth="2" />
        <ellipse cx="62" cy="175" rx="34" ry="42" fill="#f472b6" stroke="#831843" strokeWidth="2.5" />
        <ellipse cx="50" cy="162" rx="8" ry="13" fill="#fce7f3" opacity="0.65" />

        <line x1="120" y1="190" x2="112" y2="330" stroke="#64748b" strokeWidth="2" />
        <ellipse cx="120" cy="155" rx="32" ry="40" fill="#fbbf24" stroke="#92400e" strokeWidth="2.5" />
        <ellipse cx="109" cy="144" rx="8" ry="12" fill="#fef9c3" opacity="0.7" />

        <line x1="176" y1="220" x2="154" y2="335" stroke="#64748b" strokeWidth="2" />
        <ellipse cx="176" cy="188" rx="30" ry="37" fill="#60a5fa" stroke="#1e3a8a" strokeWidth="2.5" />

        {/* Mesa de fiesta con mantel blanco y pastel */}
        <rect x="28" y="330" width="235" height="120" rx="6" fill="#fef3c7" stroke="#92400e" strokeWidth="3" />
        <rect x="28" y="330" width="235" height="22" fill="#f472b6" />
        {/* Pastel de cumpleaños con velas */}
        <rect x="108" y="294" width="76" height="38" rx="5" fill="#fffbeb" stroke="#78350f" strokeWidth="2.5" />
        <path d="M 108 308 Q 124 318 146 308 Q 168 318 184 308 L 184 294 L 108 294 Z" fill="#f472b6" />
        <line x1="130" y1="294" x2="130" y2="276" stroke="#38bdf8" strokeWidth="4" />
        <line x1="146" y1="294" x2="146" y2="274" stroke="#fbbf24" strokeWidth="4" />
        <line x1="162" y1="294" x2="162" y2="276" stroke="#34d399" strokeWidth="4" />
        <circle cx="130" cy="272" r="4" fill="#fde047" />
        <circle cx="146" cy="270" r="4.5" fill="#fb923c" />
        <circle cx="162" cy="272" r="4" fill="#fde047" />

        {/* Siluetas felices de niñas con gorrito de fiesta (primer plano) */}
        <circle cx="84" cy="316" r="24" fill="#fed7aa" stroke="#431407" strokeWidth="2.5" />
        <polygon points="66,298 102,298 84,258" fill="#a855f7" stroke="#3b0764" strokeWidth="2" />
        <path d="M 52 385 Q 84 338 116 385 L 122 450 L 46 450 Z" fill="#ec4899" stroke="#831843" strokeWidth="2.5" />

        <circle cx="215" cy="322" r="22" fill="#fde68a" stroke="#431407" strokeWidth="2.5" />
        <polygon points="198,304 232,304 215,268" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="2" />
        <path d="M 185 390 Q 215 344 245 390 L 250 450 L 180 450 Z" fill="#6366f1" stroke="#312e81" strokeWidth="2.5" />
      </g>
    </g>
  );

  // Centro del rostro/boca negra dentro del sistema de coordenadas de la foto (440x450):
  // PhotoNegativeMickeyRig está en translate(262, 134) scale(0.32); su cabeza está en (270, 195):
  // focusX = 262 + 270 * 0.32 = 348.4, focusY = 134 + 205 * 0.32 = 199.6
  const focusX = 348;
  const focusY = 200;
  const magRadius = 112;
  const zoomFactor = 1 + zp * 1.6; // hasta 2.6x macro-zoom real

  return (
    <g transform={`translate(${x + vibX}, ${y}) scale(${scale})`}>
      <defs>
        <clipPath id="phoneScreenClip">
          <rect x="-220" y="-215" width="440" height="450" rx="10" />
        </clipPath>
        <clipPath id="forensicLoupeClip">
          <circle cx="0" cy="0" r={magRadius} />
        </clipPath>
      </defs>

      {/* Sombra del smartphone 2012 */}
      <rect x="-248" y="-366" width="520" height="790" rx="44" fill="#02050a" opacity="0.6" />

      {/* Cuerpo del smartphone 2012 (marco negro mate + altavoz + botón home) */}
      <rect x="-256" y="-380" width="512" height="780" rx="42" fill="#111827" stroke="#334155" strokeWidth="6" />
      <rect x="-242" y="-366" width="484" height="752" rx="34" fill="#090d16" />
      {/* Altavoz y cámara frontal */}
      <rect x="-42" y="-344" width="84" height="8" rx="4" fill="#334155" />
      <circle cx="-68" cy="-340" r="6" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      {/* Botón Home clásico de 2012 */}
      <circle cx="0" cy="346" r="26" fill="#0f172a" stroke="#334155" strokeWidth="3" />
      <rect x="-9" y="337" width="18" height="18" rx="4" fill="none" stroke="#64748b" strokeWidth="2.5" />

      {/* Pantalla activa del smartphone */}
      <rect x="-228" y="-314" width="456" height="622" rx="12" fill="#0f172a" stroke="#1e293b" strokeWidth="3" />

      {/* Barra de estado 2012 */}
      <rect x="-228" y="-314" width="456" height="34" rx="8" fill="#020617" />
      <text x="-210" y="-292" fill="#94a3b8" fontFamily="Consolas, monospace" fontSize="15" fontWeight="700">
        3G · 18:42
      </text>
      <text x="210" y="-292" textAnchor="end" fill="#e2e8f0" fontFamily="Consolas, monospace" fontSize="15" fontWeight="700">
        2012 · MMS
      </text>

      {/* Burbuja de mensaje entrante */}
      <rect x="-212" y="-270" width="424" height="48" rx="12" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
      <text x="0" y="-249" textAnchor="middle" fill="#e0f2fe" fontFamily="Segoe UI, Arial, sans-serif" fontSize="15.5" fontWeight="700">
        &quot;Mira quién vino a la fiesta de la amiga
      </text>
      <text x="0" y="-231" textAnchor="middle" fill="#7dd3fc" fontFamily="Segoe UI, Arial, sans-serif" fontSize="15" fontWeight="700">
        de nuestra hija...&quot;
      </text>

      {/* Foto de la fiesta de cumpleaños infantil dentro de la pantalla */}
      <g clipPath="url(#phoneScreenClip)">
        <g transform="translate(-220, -215)">
          {renderBirthdayPhoto()}
        </g>
        {/* Recuadro de alerta roja marcando a la botarga en el fondo derecho */}
        {zp > 0.12 && (
          <rect
            x={-220 + focusX - 42}
            y={-215 + focusY - 46}
            width="84"
            height="94"
            fill="none"
            stroke="#ef4444"
            strokeWidth="3"
            strokeDasharray="6 4"
            opacity={Math.min(1, zp * 1.4)}
          />
        )}
      </g>

      {/* Pie de foto */}
      <text x="0" y="274" textAnchor="middle" fill="#94a3b8" fontFamily="Consolas, monospace" fontSize="15" letterSpacing="1.5">
        IMG_20120814.JPG · ZOOM FORENSE {(1 + zp * 1.6).toFixed(1)}X
      </text>

      {/* LUPA FORENSE HACIENDO MACRO-ZOOM (2.5x–2.6x) SOBRE LA BOCA NEGRA */}
      {zp > 0.04 && (
        <g
          transform={`translate(${128}, ${-15 - (1 - zp) * 40}) scale(${0.45 + zp * 0.65})`}
          opacity={Math.min(1, zp * 1.5)}
        >
          {/* Línea de conexión hacia el área de la foto */}
          <line x1="-18" y1="62" x2="-34" y2="12" stroke="#ef4444" strokeWidth="3" strokeDasharray="5 5" opacity="0.7" />
          {/* Sombra de la lupa */}
          <circle cx="8" cy="12" r={magRadius + 10} fill="#020617" opacity="0.65" />
          {/* Interior ampliado (macro-zoom real 2.6x centrado en la cabeza/boca negra) */}
          <g clipPath="url(#forensicLoupeClip)">
            <rect x={-magRadius} y={-magRadius} width={magRadius * 2} height={magRadius * 2} fill="#0c1a12" />
            <g transform={`scale(${zoomFactor}) translate(${-focusX}, ${-focusY})`}>
              {renderBirthdayPhoto()}
            </g>
            {/* Retícula forense sobre la boca negra */}
            <g stroke="#ef4444" strokeWidth="1.8" opacity="0.75">
              <line x1={-magRadius} y1="12" x2={magRadius} y2="12" strokeDasharray="8 6" />
              <line x1="0" y1={-magRadius} x2="0" y2={magRadius} strokeDasharray="8 6" />
              <circle cx="0" cy="12" r="34" fill="none" stroke="#ef4444" strokeWidth="2.5" />
            </g>
          </g>
          {/* Aro metálico de la lupa + mango */}
          <circle cx="0" cy="0" r={magRadius} fill="none" stroke="#ef4444" strokeWidth="7" />
          <circle cx="0" cy="0" r={magRadius + 6} fill="none" stroke="#e2e8f0" strokeWidth="3.5" />
          <path d="M 80 80 L 146 146" stroke="#1e293b" strokeWidth="20" strokeLinecap="round" />
          <path d="M 80 80 L 146 146" stroke="#64748b" strokeWidth="10" strokeLinecap="round" />
          {/* Etiqueta roja junto a la lupa */}
          <rect x="-92" y={-magRadius - 36} width="184" height="30" rx="5" fill="#991b1b" stroke="#fecaca" strokeWidth="2" />
          <text x="0" y={-magRadius - 16} textAnchor="middle" fill="#ffffff" fontFamily="Consolas, monospace" fontSize="15" fontWeight="700" letterSpacing="1.5">
            BOCA NEGRA · 2.6X
          </text>
        </g>
      )}
    </g>
  );
};

// =============================================================================
// 4. CHANNEL CTA CARD (Cierre elegante ANECDO-PASTAS · SUSCRÍBETE EN YOUTUBE)
// =============================================================================
export interface ChannelCtaCardProps {
  /** Frame local de entrada con spring seco */
  enterFrame?: number;
  x?: number;
  y?: number;
  scale?: number;
  frameOverride?: number;
}

export const ChannelCtaCard: React.FC<ChannelCtaCardProps> = ({
  enterFrame = 0,
  x = 540,
  y = 660,
  scale = 1,
  frameOverride,
}) => {
  const ctxFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = frameOverride ?? ctxFrame;

  const enter = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.75 },
  });
  const pulse = 0.85 + 0.15 * Math.sin(frame * 0.14);

  return (
    <g
      transform={`translate(${x}, ${y + (1 - enter) * 44}) scale(${scale * (0.86 + enter * 0.14)})`}
      opacity={Math.min(1, enter * 1.3)}
    >
      <defs>
        <linearGradient id="ctaBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#09111c" />
          <stop offset="55%" stopColor="#120c14" />
          <stop offset="100%" stopColor="#070a10" />
        </linearGradient>
        <linearGradient id="ctaAccent" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#facc15" />
        </linearGradient>
      </defs>

      {/* Halo suave de fondo */}
      <ellipse cx="0" cy="0" rx="355" ry="155" fill="#dc2626" opacity={0.14 * pulse} />

      {/* Tarjeta principal en Zona Segura (ancho total 680 -> cabe holgado en 740 max) */}
      <rect x="-340" y="-128" width="680" height="256" rx="22" fill="url(#ctaBgGrad)" stroke="url(#ctaAccent)" strokeWidth="4.5" />
      <rect x="-324" y="-112" width="648" height="224" rx="15" fill="none" stroke="#334155" strokeWidth="1.8" strokeDasharray="10 6" />

      {/* 4 Nodos técnicos de evidencia en las esquinas */}
      {[
        [-340, -128],
        [340, -128],
        [-340, 128],
        [340, 128],
      ].map(([nx, ny], i) => (
        <rect key={`ctan-${i}`} x={nx - 7} y={ny - 7} width="14" height="14" rx="2" fill="#38bdf8" stroke="#020617" strokeWidth="2.5" />
      ))}

      {/* Botón icono de YouTube 2.5D */}
      <g transform="translate(-225, -8)">
        <rect x="-64" y="-44" width="128" height="88" rx="22" fill="#dc2626" stroke="#fef2f2" strokeWidth="3" />
        <polygon points="-16,-22 -16,22 26,0" fill="#ffffff" />
      </g>

      {/* Títulos del canal */}
      <text x="-132" y="-44" fill="#7dd3fc" fontFamily="Consolas, monospace" fontSize="20" fontWeight="700" letterSpacing="4">
        MÁS CREEPYPASTAS Y TERROR
      </text>
      <text x="-132" y="10" fill="#f8fafc" fontFamily="Impact, 'Arial Black', sans-serif" fontSize="54" letterSpacing="2.5">
        ANECDO-PASTAS
      </text>

      {/* Píldora roja SUSCRÍBETE EN YOUTUBE */}
      <g transform="translate(-132, 34)">
        <rect x="0" y="0" width="410" height="52" rx="26" fill="#dc2626" stroke="#fca5a5" strokeWidth="2.4" />
        <text x="205" y="34" textAnchor="middle" fill="#ffffff" fontFamily="Arial Black, sans-serif" fontSize="24" fontWeight="900" letterSpacing="2.5">
          SUSCRÍBETE EN YOUTUBE
        </text>
      </g>
    </g>
  );
};
