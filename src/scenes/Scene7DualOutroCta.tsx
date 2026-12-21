import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ChannelCtaCard } from "../components/stock/AbandonedDisneyProps";
import { PhotoNegativeMickeyRig } from "../components/stock/PhotoNegativeMickeyRig";
import { FONT_SANS, SafeCentered } from "../components/SafeZone";
import { BEATS } from "../data/episodeConfig";

/**
 * Scene7DualOutroCta (frames globales 2640–2948, local 0–308).
 *
 * Beat 1 (0–82): composición dual cinematográfica con divisor diagonal central.
 *   Izquierda (fondo azul foto-negativo): PhotoNegativeMickeyRig "photo_negative"
 *   con etiqueta "CLÁSICO · 2012". Derecha (fondo gris forense):
 *   PhotoNegativeMickeyRig "retake_pale_suit" con etiqueta "RETAKE POLICIAL".
 *   Centro-fondo: silueta iluminada de la puerta CHARACTER PREP 1. Arriba en
 *   Zona Segura (y=325) el titular "¿EXPLORARÍAS UN PARQUE ABANDONADO?".
 * Beat 2 (82–308): el fondo dual se oscurece a penumbra (opacity 0.24), entra
 *   un disco de vinilo girando en y=1020 con ondas sutiles, y ChannelCtaCard
 *   (enterFrame=84, x=540, y=660) destaca "ANECDO-PASTAS · SUSCRÍBETE EN YOUTUBE".
 */

const SCENE_START = 2640;
const BEAT_2 = BEATS.youtubeCtaStartFrame - SCENE_START; // 82
const CTA_ENTER_LOCAL = 84;

export const Scene7DualOutroCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- Beat 1: titular con spring seco ---
  const headlinePop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.7 },
  });

  // --- Beat 2: el fondo dual se oscurece a penumbra ---
  const bgDim = interpolate(frame, [BEAT_2, BEAT_2 + 30], [1, 0.24], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headlineOpacity = interpolate(frame, [BEAT_2, BEAT_2 + 16], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Vinilo girando suavemente en la parte inferior-media (sin tapar subtítulos).
  const spinAngle = (frame * 4) % 360;
  const vinylEnter = interpolate(frame, [BEAT_2 + 6, BEAT_2 + 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Ondas sonoras sutiles saliendo del vinilo (deterministas).
  const waves = [0, 1, 2];

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, overflow: "hidden" }}
      >
        <defs>
          <linearGradient id="s7-negBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#05182a" />
            <stop offset="60%" stopColor="#072038" />
            <stop offset="100%" stopColor="#030b14" />
          </linearGradient>
          <linearGradient id="s7-forensicBg" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#15181d" />
            <stop offset="60%" stopColor="#1b1f24" />
            <stop offset="100%" stopColor="#0a0c0f" />
          </linearGradient>
          <radialGradient id="s7-doorGlow" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#0e7490" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#05070c" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="s7-vinylGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ===================== COMPOSICIÓN DUAL (divisor diagonal) ===================== */}
        <g opacity={bgDim}>
          {/* Mitad izquierda: fondo azul foto-negativo */}
          <polygon points="0,0 580,0 420,1920 0,1920" fill="url(#s7-negBg)" />
          {/* Mitad derecha: fondo gris forense */}
          <polygon points="580,0 1080,0 1080,1920 420,1920" fill="url(#s7-forensicBg)" />

          {/* Textura sutil de scanlines en la mitad foto-negativa */}
          <g opacity="0.08">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map((i) => (
              <line key={`negsl-${i}`} x1="0" y1={i * 110} x2="580" y2={i * 110} stroke="#7dd3fc" strokeWidth="2" />
            ))}
          </g>

          {/* Borde brillante del divisor diagonal */}
          <line x1="580" y1="0" x2="420" y2="1920" stroke="#7dd3fc" strokeWidth="5" opacity="0.6" />
          <line x1="580" y1="0" x2="420" y2="1920" stroke="#e2e8f0" strokeWidth="1.5" opacity="0.5" />

          {/* Centro-fondo: silueta iluminada de la puerta CHARACTER PREP 1 */}
          <g transform="translate(540, 700)">
            <ellipse cx="0" cy="120" rx="250" ry="360" fill="url(#s7-doorGlow)" />
            {/* Silueta de la puerta metálica */}
            <rect x="-140" y="-160" width="280" height="640" rx="10" fill="#0a0e14" stroke="#1e293b" strokeWidth="8" />
            <rect x="-116" y="-136" width="232" height="592" rx="6" fill="none" stroke="#0b1626" strokeWidth="4" />
            {/* Remaches */}
            <g fill="#334155">
              <circle cx="-104" cy="-104" r="6" />
              <circle cx="104" cy="-104" r="6" />
              <circle cx="-104" cy="104" r="6" />
              <circle cx="104" cy="104" r="6" />
            </g>
            {/* Manija */}
            <rect x="70" y="-20" width="34" height="96" rx="6" fill="#475569" stroke="#0b111a" strokeWidth="3" />
            {/* Placa CHARACTER PREP 1 iluminada */}
            <g transform="translate(0, -40)">
              <rect x="-110" y="-34" width="220" height="68" rx="6" fill="#0f172a" stroke="#7dd3fc" strokeWidth="3" />
              <text x="0" y="-6" textAnchor="middle" fill="#7dd3fc" fontFamily="Consolas, monospace" fontSize="16" fontWeight="700" letterSpacing="3">
                CHARACTER PREP 1
              </text>
              <text x="0" y="16" textAnchor="middle" fill="#475569" fontFamily="Consolas, monospace" fontSize="12" fontWeight="700" letterSpacing="2">
                AUTHORIZED PERSONNEL ONLY
              </text>
            </g>
          </g>

          {/* Izquierda: PHOTO-NEGATIVE MICKEY (Clásico 2012) */}
          <PhotoNegativeMickeyRig
            mode="photo_negative"
            x={45}
            y={520}
            scale={0.72}
            backlightIntensity={1.25}
          />

          {/* Derecha: RETAKE PALE SUIT (boca negra) */}
          <PhotoNegativeMickeyRig
            mode="retake_pale_suit"
            x={565}
            y={520}
            scale={0.72}
            facing="left"
            backlightIntensity={1.1}
          />

          {/* Etiqueta limpia CLÁSICO · 2012 */}
          <g transform="translate(240, 890)">
            <rect x="-120" y="-24" width="240" height="48" rx="8" fill="#05182a" stroke="#38bdf8" strokeWidth="2.5" />
            <text x="0" y="8" textAnchor="middle" fill="#7dd3fc" fontFamily="Consolas, monospace" fontSize="20" fontWeight="700" letterSpacing="2">
              CLÁSICO · 2012
            </text>
          </g>

          {/* Etiqueta limpia RETAKE POLICIAL */}
          <g transform="translate(760, 890)">
            <rect x="-120" y="-24" width="240" height="48" rx="8" fill="#15181d" stroke="#ef4444" strokeWidth="2.5" />
            <text x="0" y="8" textAnchor="middle" fill="#fca5a5" fontFamily="Consolas, monospace" fontSize="20" fontWeight="700" letterSpacing="2">
              RETAKE POLICIAL
            </text>
          </g>
        </g>

        {/* ===================== BEAT 2: VINILO GIRANDO ===================== */}
        {frame >= BEAT_2 + 4 && (
          <g transform="translate(540, 1020)" opacity={vinylEnter}>
            <ellipse cx="0" cy="0" rx="300" ry="200" fill="url(#s7-vinylGlow)" />
            {/* Ondas sonoras sutiles expandiéndose */}
            {waves.map((w) => {
              const p = ((frame * 0.03 + w * 0.33) % 1);
              const r = 120 + p * 150;
              return (
                <ellipse
                  key={`s7w-${w}`}
                  cx="0"
                  cy="0"
                  rx={r}
                  ry={r * 0.52}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="3"
                  opacity={(1 - p) * 0.4}
                />
              );
            })}
            {/* Disco de vinilo antiguo girando */}
            <g transform={`rotate(${spinAngle})`}>
              <circle cx="0" cy="0" r="130" fill="#0d0f14" stroke="#334155" strokeWidth="4" />
              {[0, 1, 2, 3, 4, 5].map((g) => (
                <circle key={`groove-${g}`} cx="0" cy="0" r={30 + g * 18} fill="none" stroke="#1f2937" strokeWidth="2" />
              ))}
              <circle cx="0" cy="0" r="46" fill="#b45309" stroke="#0b111a" strokeWidth="3" />
              <circle cx="0" cy="0" r="12" fill="#e2e8f0" stroke="#0b111a" strokeWidth="2" />
              {/* Marca de giro */}
              <line x1="0" y1="0" x2="118" y2="0" stroke="#64748b" strokeWidth="3" opacity="0.7" />
            </g>
          </g>
        )}

        {/* ===================== BEAT 2: CTA ANECDO-PASTAS ===================== */}
        {frame >= CTA_ENTER_LOCAL && (
          <ChannelCtaCard
            enterFrame={CTA_ENTER_LOCAL}
            x={540}
            y={660}
            scale={1.02}
          />
        )}
      </svg>

      {/* Titular impactante en Zona Segura superior */}
      <SafeCentered top={325} zIndex={6}>
        <div
          style={{
            opacity: headlineOpacity,
            transform: `scale(${0.9 + 0.1 * headlinePop})`,
            fontFamily: FONT_SANS,
            fontWeight: 900,
            fontSize: 60,
            letterSpacing: 1,
            lineHeight: 1.02,
            color: "#F2EFE9",
            textShadow:
              "0 3px 0 #7f1d1d, 0 6px 30px rgba(0,0,0,0.85), 0 0 40px rgba(56,189,248,0.35)",
          }}
        >
          ¿EXPLORARÍAS UN
          <br />
          PARQUE ABANDONADO?
        </div>
      </SafeCentered>
    </AbsoluteFill>
  );
};
