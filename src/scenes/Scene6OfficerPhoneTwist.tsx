import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BirthdayPhoneTwistCard,
  PoliceCaseFileOverlay,
} from "../components/stock/AbandonedDisneyProps";
import { HumanBase } from "../components/stock/HumanBase";
import { FONT_MONO, SafeCentered } from "../components/SafeZone";
import { BEATS } from "../data/episodeConfig";

/**
 * Scene6OfficerPhoneTwist (frames globales 2314–2640, local 0–326).
 *
 * Beat A (0–122): comisaría nocturna 2.5D vectorial (3 capas) con ventana de
 *   persianas venecianas dejando pasar destellos azul/rojo lejanos, tablero de
 *   investigación con hilos rojos y lámpara de escritorio cálida con motas de
 *   polvo. Calendario mecánico superior (y=360) que salta físicamente de 2007
 *   -> 2012 en local 64 (BEATS.vanished2012Frame - 2314) con spring seco.
 *   Oficial Mclochlainn (hold_casefile, serious_inspect) junto al expediente
 *   policial (PoliceCaseFileOverlay, CASO SIN RESOLVER).
 * Beat B (122–326): en local 127 (BEATS.officerPhotoPingFrame - 2314) el oficial
 *   cambia a look_phone_horror / horrified_gasp y retrocede suavemente al fondo
 *   izquierdo (opacity 0.42), mientras en primer plano central entra con spring
 *   seco BirthdayPhoneTwistCard vibrando brevemente (local 125–148). A partir de
 *   local 188 (BEATS.birthdayPhotoZoomFrame - 2314) avanza el macro-zoom forense
 *   2.6x con lupa sobre retake_pale_suit y su boca completamente negra.
 */

const SCENE_START = 2314;
const VANISHED_LOCAL = BEATS.vanished2012Frame - SCENE_START; // 64
const PHOTO_PING_LOCAL = BEATS.officerPhotoPingFrame - SCENE_START; // 127
const PHOTO_ZOOM_LOCAL = BEATS.birthdayPhotoZoomFrame - SCENE_START; // 188
const BEAT_B = 122;

// Polvo determinista flotando en el haz de la lámpara de escritorio.
const OFFICE_DUST = Array.from({ length: 10 }, (_, i) => ({
  x0: 150 + ((i * 131) % 720),
  r: 2 + (i % 3),
  speed: 0.3 + (i % 4) * 0.1,
  phase: i * 47,
}));

export const Scene6OfficerPhoneTwist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- Beat A: calendario 2007 -> 2012 con spring seco ---
  const calendarFlip = spring({
    frame: Math.max(0, frame - VANISHED_LOCAL),
    fps,
    config: { damping: 11, stiffness: 240, mass: 0.8 },
  });
  const flip = Math.max(0, Math.min(1, calendarFlip));

  // Destellos de patrulla rojo/azul lejanos a través de la persiana.
  const redPulse = Math.floor(frame / 10) % 2 === 0 ? 0.5 : 0.15;
  const bluePulse = Math.floor(frame / 10) % 2 === 0 ? 0.15 : 0.5;

  // --- Transición de Beat A -> Beat B (expediente y calendario se retiran) ---
  const caseOpacity = interpolate(frame, [BEAT_B - 14, BEAT_B], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const calendarOpacity = interpolate(frame, [BEAT_B - 10, BEAT_B], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Beat B: el oficial recibe la foto y retrocede al fondo izquierdo ---
  const officerX =
    frame < PHOTO_PING_LOCAL
      ? 110
      : interpolate(frame, [PHOTO_PING_LOCAL, PHOTO_PING_LOCAL + 28], [110, 26], {
          easing: Easing.inOut(Easing.sin),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const officerScale =
    frame < PHOTO_PING_LOCAL
      ? 1.02
      : interpolate(frame, [PHOTO_PING_LOCAL, PHOTO_PING_LOCAL + 28], [1.02, 0.88], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const officerOpacity =
    frame < PHOTO_PING_LOCAL
      ? 1
      : interpolate(frame, [PHOTO_PING_LOCAL, PHOTO_PING_LOCAL + 28], [1, 0.42], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // --- Entrada con spring seco del smartphone 2012 ---
  const phoneEnter = spring({
    frame: Math.max(0, frame - PHOTO_PING_LOCAL),
    fps,
    config: { damping: 15, stiffness: 230, mass: 0.7 },
  });
  const phoneScale = interpolate(phoneEnter, [0, 1], [0.82, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneY = interpolate(phoneEnter, [0, 1], [820, 750], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneOpacity = Math.min(1, phoneEnter * 1.4);

  // Vibración breve de llegada solo entre local 125 y 148.
  const vibrateAmount = interpolate(
    frame,
    [125, 130, 144, 148],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // --- Macro-zoom forense 2.6x sobre la boca negra ---
  const zoomProgress = interpolate(
    frame,
    [PHOTO_ZOOM_LOCAL, PHOTO_ZOOM_LOCAL + 90],
    [0, 1],
    { easing: Easing.inOut(Easing.sin), extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const lampWarm = 0.6 + 0.12 * Math.sin(frame * 0.09);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, overflow: "hidden" }}
      >
        <defs>
          <linearGradient id="s6-wall" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0a0f18" />
            <stop offset="55%" stopColor="#0c121c" />
            <stop offset="100%" stopColor="#05070c" />
          </linearGradient>
          <linearGradient id="s6-desk" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a202b" />
            <stop offset="100%" stopColor="#0b0f16" />
          </linearGradient>
          <radialGradient id="s6-lamp" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.5" />
            <stop offset="55%" stopColor="#fbbf24" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0a0f18" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="s6-redPatrol" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="s6-bluePatrol" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ===================== CAPA 1: muro nocturno + ventana de persianas ===================== */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#s6-wall)" />

        {/* Ventana con persianas venecianas dejando pasar destellos policiales */}
        <g transform="translate(680, 520)">
          <rect x="-240" y="-180" width="480" height="360" rx="8" fill="#0b1626" stroke="#22303f" strokeWidth="6" />
          {/* Destellos rojo/azul proyectados a través de las lamas */}
          <rect x="-230" y="-170" width="460" height="340" fill="#050a12" />
          <g opacity={redPulse}>
            <ellipse cx="-120" cy="0" rx="190" ry="150" fill="url(#s6-redPatrol)" />
          </g>
          <g opacity={bluePulse}>
            <ellipse cx="120" cy="0" rx="190" ry="150" fill="url(#s6-bluePatrol)" />
          </g>
          {/* Lamas horizontales de la persiana */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <rect key={`slat-${i}`} x="-236" y={-166 + i * 40} width="472" height="16" rx="3" fill="#1c2836" stroke="#0b111a" strokeWidth="2" />
          ))}
          {/* Marco metálico */}
          <rect x="-252" y="-192" width="504" height="384" rx="10" fill="none" stroke="#334155" strokeWidth="8" />
          <rect x="-240" y="-180" width="480" height="360" rx="8" fill="none" stroke="#111827" strokeWidth="3" />
        </g>

        {/* ===================== CAPA 2: tablero de investigación con hilos rojos ===================== */}
        <g transform="translate(0, 0)">
          <rect x="30" y="820" width="440" height="420" rx="8" fill="#131922" stroke="#2a3644" strokeWidth="4" />
          {/* Fotos y recortes del tablero */}
          <g fill="#1e293b" stroke="#0b111a" strokeWidth="2.5">
            <rect x="58" y="850" width="150" height="110" rx="3" />
            <rect x="288" y="846" width="150" height="110" rx="3" />
            <rect x="58" y="1080" width="150" height="110" rx="3" />
            <rect x="288" y="1080" width="150" height="110" rx="3" />
          </g>
          {/* Siluetas vagas en las fotos */}
          <g fill="#334155" opacity="0.7">
            <circle cx="133" cy="900" r="22" />
            <circle cx="363" cy="896" r="22" />
            <circle cx="133" cy="1130" r="22" />
            <circle cx="363" cy="1130" r="22" />
          </g>
          {/* Hilos rojos conectando las pistas */}
          <g stroke="#dc2626" strokeWidth="3" fill="none" opacity="0.85">
            <line x1="133" y1="905" x2="363" y2="901" />
            <line x1="133" y1="1135" x2="363" y2="1131" />
            <line x1="133" y1="905" x2="133" y2="1135" />
            <line x1="363" y1="901" x2="363" y2="1131" />
            <line x1="133" y1="905" x2="363" y2="1131" />
          </g>
          {/* Chinchetas */}
          <g fill="#fbbf24">
            <circle cx="133" cy="905" r="5" />
            <circle cx="363" cy="901" r="5" />
            <circle cx="133" cy="1135" r="5" />
            <circle cx="363" cy="1131" r="5" />
          </g>
          {/* Etiqueta del tablero */}
          <rect x="70" y="1226" width="360" height="30" rx="4" fill="#0a0f18" stroke="#1e293b" strokeWidth="2" />
          <text x="250" y="1247" textAnchor="middle" fill="#94a3b8" fontFamily="Consolas, monospace" fontSize="15" fontWeight="700" letterSpacing="2">
            CASO #TI-0828 · SIN RESOLVER
          </text>
        </g>

        {/* ===================== CAPA 3: escritorio, lámpara cálida y motas de polvo ===================== */}
        <rect x="0" y="1360" width="1080" height="560" fill="url(#s6-desk)" />
        <rect x="0" y="1360" width="1080" height="10" fill="#26313f" />
        {/* Lámpara de escritorio con cono de luz cálida */}
        <g transform="translate(150, 1190)">
          <ellipse cx="0" cy="180" rx="300" ry="240" fill="url(#s6-lamp)" opacity={lampWarm} />
          <rect x="-14" y="-10" width="28" height="180" rx="8" fill="#1f2937" stroke="#0b111a" strokeWidth="3" />
          <path d="M -60 -8 Q 0 -60 60 -8 L 60 14 L -60 14 Z" fill="#14532d" stroke="#0b111a" strokeWidth="3" />
          <ellipse cx="0" cy="16" rx="46" ry="12" fill="#fef3c7" opacity="0.9" />
        </g>

        {/* Motas de polvo en el haz de la lámpara */}
        {OFFICE_DUST.map((d, i) => {
          const y = 1080 + ((i * 173 + frame * d.speed + d.phase) % 360);
          const x = d.x0 + Math.sin(frame * 0.05 + i) * 34;
          return (
            <circle
              key={`s6d-${i}`}
              cx={x}
              cy={y}
              r={d.r}
              fill="#fef3c7"
              opacity={0.12 + 0.2 * Math.abs(Math.sin(frame * 0.09 + i))}
            />
          );
        })}

        {/* ===================== CALENDARIO MECÁNICO 2007 -> 2012 ===================== */}
        <g transform="translate(540, 360)" opacity={calendarOpacity}>
          <rect x="-190" y="-78" width="380" height="156" rx="14" fill="#0b1220" stroke="#334155" strokeWidth="5" />
          <rect x="-172" y="-60" width="344" height="120" rx="8" fill="#05080f" stroke="#1e293b" strokeWidth="2.5" />
          {/* Tarjeta antigua 2007 (se repliega hacia arriba) */}
          <g transform={`translate(0, -40) scale(1, ${1 - flip}) translate(0, 40)`} opacity={1 - flip}>
            <rect x="-150" y="-46" width="300" height="92" rx="6" fill="#1a2433" stroke="#0b111a" strokeWidth="3" />
            <text x="0" y="20" textAnchor="middle" fill="#94a3b8" fontFamily="Consolas, monospace" fontSize="54" fontWeight="700">
              2007
            </text>
          </g>
          {/* Tarjeta nueva 2012 (se despliega hacia abajo, roja de alarma) */}
          <g transform={`translate(0, -40) scale(1, ${flip}) translate(0, 40)`} opacity={flip}>
            <rect x="-150" y="-46" width="300" height="92" rx="6" fill="#450a0a" stroke="#7f1d1d" strokeWidth="3" />
            <text x="0" y="20" textAnchor="middle" fill="#fca5a5" fontFamily="Consolas, monospace" fontSize="54" fontWeight="700">
              2012
            </text>
          </g>
          {/* Tornillos laterales */}
          <circle cx="-182" cy="-60" r="5" fill="#475569" />
          <circle cx="182" cy="-60" r="5" fill="#475569" />
          <circle cx="-182" cy="60" r="5" fill="#475569" />
          <circle cx="182" cy="60" r="5" fill="#475569" />
        </g>

        {/* ===================== OFICIAL MCLOCHLAINN ===================== */}
        <g opacity={officerOpacity}>
          <HumanBase
            preset="officer_mclochlainn"
            pose={frame >= PHOTO_PING_LOCAL ? "look_phone_horror" : "hold_casefile"}
            emotion={frame >= PHOTO_PING_LOCAL ? "horrified_gasp" : "serious_inspect"}
            facing="right"
            x={officerX}
            y={860}
            scale={officerScale}
            showContactShadow
            rimLightColor={frame >= PHOTO_PING_LOCAL ? "#7dd3fc" : "#fde68a"}
          />
        </g>

        {/* ===================== EXPEDIENTE POLICIAL (Beat A) ===================== */}
        <g opacity={caseOpacity}>
          <PoliceCaseFileOverlay
            showUnsolvedStamp
            stampFrame={14}
            x={635}
            y={760}
            scale={0.68}
          />
        </g>

        {/* ===================== SMARTPHONE 2012 + FOTO DE CUMPLEAÑOS (Beat B) ===================== */}
        {frame >= BEAT_B && (
          <g
            transform={`translate(515, ${phoneY}) scale(${phoneScale})`}
            opacity={phoneOpacity}
          >
            <BirthdayPhoneTwistCard
              zoomProgress={zoomProgress}
              vibrateAmount={vibrateAmount}
              x={0}
              y={0}
              scale={1}
            />
          </g>
        )}
      </svg>

      {/* Placa técnica en Zona Segura superior */}
      <SafeCentered top={325} zIndex={6}>
        <div
          style={{
            display: "inline-block",
            opacity: frame >= PHOTO_PING_LOCAL ? 0 : 1,
            fontFamily: FONT_MONO,
            fontSize: 21,
            fontWeight: 700,
            letterSpacing: 3,
            color: "#f8fafc",
            textShadow: "0 2px 14px rgba(0,0,0,0.95)",
            border: "1px solid rgba(56,189,248,0.4)",
            borderLeft: "5px solid #3b82f6",
            borderRight: "5px solid #ef4444",
            borderRadius: 6,
            padding: "9px 22px",
            background: "rgba(4,6,10,0.66)",
          }}
        >
          DEPARTAMENTO POLICIAL · 2012
        </div>
      </SafeCentered>
    </AbsoluteFill>
  );
};
