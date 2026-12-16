import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_MONO, FONT_SANS, SafeCentered } from "../components/SafeZone";
import { SuicideMouseRig } from "../components/stock/SuicideMouseRig";
import { ChannelCtaCard } from "../components/stock/SuicidemouseProps";

/**
 * Scene7OutroCta — Escena 7 (frames locales 0..328).
 *
 * Cierre, Pregunta Final e Invitación a YouTube.
 * Beat 1 (0..108): pantalla dividida diagonal de alto contraste — mitad
 *   monocromática fría con el Carrete Maldito 09:04 (twisted_grin) y mitad
 *   sepia cálida con el Retake de 1928 (larry_retake), carrete metálico
 *   girando sobre la línea diagonal y titular "¿VERÍAS LOS 9 MINUTOS
 *   COMPLETOS?".
 * Beat 2 (96..328): el fondo se oscurece dejando el carrete en penumbra y
 *   entra la tarjeta de invitación a YouTube (ChannelCtaCard); últimos
 *   24 frames con oscurecimiento de cierre cinematográfico.
 */

const SCENE_LEN = 328; // 2987 - 2659

/** Guarda de rango explícita (sin sangrado de valores). */
function clampIn(
  frame: number,
  input: [number, number],
  output: [number, number],
  easing?: (t: number) => number
): number {
  if (frame < input[0]) return output[0];
  if (frame > input[1]) return output[1];
  return interpolate(frame, input, output, {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export const Scene7OutroCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- Beat 2: oscurecimiento del fondo dividido (96..118 -> 0.86) ---
  const darkOverlay = clampIn(frame, [96, 118], [0, 0.86]);

  // --- El carrete baja a penumbra (opacity 0.28) en Beat 2 ---
  const reelOpacity = clampIn(frame, [96, 120], [1, 0.28]);

  // --- Titular se desvanece cuando entra la invitación ---
  const headlineOpacity = clampIn(frame, [96, 112], [1, 0]);

  // --- Entrada limpia de la tarjeta YouTube (104..128) ---
  const ctaSpring = spring({
    frame: Math.max(0, frame - 104),
    fps,
    config: { damping: 15, stiffness: 90, mass: 0.7 },
  });
  const ctaProgress = Math.min(1, ctaSpring);

  // --- Oscurecimiento de cierre cinematográfico (304..328) ---
  const finalDarken = clampIn(frame, [304, SCENE_LEN], [0, 0.92]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d0d10", overflow: "hidden" }}>
      {/* Pantalla dividida diagonal de alto contraste */}
      <SplitScreen frame={frame} />

      {/* Carrete metálico 35mm girando sobre la línea diagonal */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 18,
          pointerEvents: "none",
          opacity: reelOpacity,
        }}
      >
        <SpinningReel frame={frame} />
      </div>

      {/* Titular de la pregunta final en Zona Segura superior */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 10,
          pointerEvents: "none",
          opacity: headlineOpacity,
        }}
      >
        <Headline />
      </div>

      {/* Oscurecimiento del fondo (Beat 2) */}
      {darkOverlay > 0.002 && (
        <AbsoluteFill
          style={{ zIndex: 15, background: "#070709", opacity: darkOverlay }}
        />
      )}

      {/* Motas de polvo en primer plano (penumbra) */}
      <ForegroundDust frame={frame} />

      {/* Tarjeta de invitación a YouTube (zona superior-media) */}
      <AbsoluteFill style={{ zIndex: 25 }}>
        <ChannelCtaCard progress={ctaProgress} />
      </AbsoluteFill>

      {/* Oscurecimiento de cierre cinematográfico (mantiene la tarjeta legible) */}
      {finalDarken > 0.002 && (
        <AbsoluteFill
          style={{ zIndex: 22, background: "#050507", opacity: finalDarken }}
        />
      )}
    </AbsoluteFill>
  );
};

/** Fondo dividido diagonal: monocromático frío (izq) vs sepia cálido (der). */
const SplitScreen: React.FC<{ frame: number }> = ({ frame }) => {
  const leftPoly = "0,0 1080,1920 0,1920";
  const rightPoly = "0,0 1080,0 1080,1920";
  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0 }}
    >
      <defs>
        <clipPath id="s7splitLeft">
          <polygon points={leftPoly} />
        </clipPath>
        <clipPath id="s7splitRight">
          <polygon points={rightPoly} />
        </clipPath>
        <linearGradient id="s7monoGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#121218" />
          <stop offset="100%" stopColor="#0a0a0e" />
        </linearGradient>
        <linearGradient id="s7sepiaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2b2015" />
          <stop offset="100%" stopColor="#1a140e" />
        </linearGradient>
      </defs>

      {/* Mitad izquierda: monocromática fría con cuadrícula de celuloide */}
      <g clipPath="url(#s7splitLeft)">
        <rect x="0" y="0" width="1080" height="1920" fill="url(#s7monoGrad)" />
        {/* Cuadrícula de celuloide (líneas verticales + perforaciones) */}
        {Array.from({ length: 14 }).map((_, i) => (
          <line
            key={`mono-gx-${i}`}
            x1={i * 82}
            y1="0"
            x2={i * 82}
            y2="1920"
            stroke="#252529"
            strokeWidth="1"
            opacity="0.4"
          />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <g key={`mono-spr-${i}`} opacity="0.3">
            {[0, 1, 2, 3, 4].map((k) => (
              <rect
                key={`hole-${k}`}
                x={24 + i * 82}
                y={180 + k * 360 + ((frame * 0.3 + i * 20) % 360)}
                width="16"
                height="12"
                rx="2"
                fill="#050507"
              />
            ))}
          </g>
        ))}

        {/* El Carrete Maldito 09:04 (twisted_grin) */}
        <SuicideMouseRig
          mode="twisted_grin"
          distortion={0.9}
          x={18}
          y={550}
          scale={1.28}
          facing="right"
          rimLightColor="#9c9ca6"
          showContactShadow
        />
      </g>

      {/* Mitad derecha: sepia cálida con manchas de tinta */}
      <g clipPath="url(#s7splitRight)">
        <rect x="0" y="0" width="1080" height="1920" fill="url(#s7sepiaGrad)" />
        {/* Manchas de tinta sepia */}
        <g fill="#0f0a06" opacity="0.6">
          <ellipse cx="700" cy="330" rx="70" ry="34" transform="rotate(-14 700 330)" />
          <ellipse cx="900" cy="520" rx="48" ry="24" transform="rotate(12 900 520)" />
          <ellipse cx="620" cy="1180" rx="90" ry="40" transform="rotate(-8 620 1180)" />
          <ellipse cx="960" cy="1320" rx="56" ry="26" transform="rotate(16 960 1320)" />
          <circle cx="820" cy="900" r="26" />
          <circle cx="680" cy="1520" r="34" />
        </g>
        {/* Vetas de tinta escurriendo */}
        <g stroke="#0f0a06" strokeWidth="5" fill="none" opacity="0.5">
          <path d="M 760 380 C 762 500, 756 580, 762 720" strokeLinecap="round" />
          <path d="M 920 560 C 918 700, 926 780, 920 900" strokeLinecap="round" />
          <path d="M 660 1240 C 664 1380, 656 1460, 662 1580" strokeLinecap="round" />
        </g>

        {/* El Retake de 1928 (larry_retake) */}
        <SuicideMouseRig
          mode="larry_retake"
          larryVariant="melancholic_sabotage"
          x={530}
          y={550}
          scale={1.28}
          facing="left"
          rimLightColor="#d9b98b"
          showContactShadow
        />
      </g>

      {/* Línea diagonal limpia de separación */}
      <line x1="0" y1="0" x2="1080" y2="1920" stroke="#ecece6" strokeWidth="3" opacity="0.55" />
      <line x1="0" y1="0" x2="1080" y2="1920" stroke="#b89c72" strokeWidth="10" opacity="0.18" />
    </svg>
  );
};

/** Carrete metálico 35mm girando suavemente sobre la línea diagonal. */
const SpinningReel: React.FC<{ frame: number }> = ({ frame }) => {
  const rot = frame * 3.2;
  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <g transform="translate(540, 960)">
        {/* Sombra */}
        <circle cx="0" cy="0" r="210" fill="#000000" opacity="0.4" />

        {/* Cuerpo metálico girando */}
        <g transform={`rotate(${rot})`}>
          {/* Aro exterior con perforaciones de película */}
          <circle cx="0" cy="0" r="196" fill="#252529" stroke="#0b0b0d" strokeWidth="6" />
          <circle cx="0" cy="0" r="176" fill="#141418" stroke="#717787" strokeWidth="3" />
          {Array.from({ length: 16 }).map((_, i) => (
            <rect
              key={`sprocket-${i}`}
              x="-12"
              y="-192"
              width="24"
              height="26"
              rx="4"
              fill="#0b0b0d"
              transform={`rotate(${i * 22.5})`}
            />
          ))}
          {/* Radios metálicos */}
          {Array.from({ length: 6 }).map((_, i) => (
            <rect
              key={`spoke-${i}`}
              x="-9"
              y="-176"
              width="18"
              height="176"
              fill="#252529"
              stroke="#0b0b0d"
              strokeWidth="3"
              transform={`rotate(${i * 60})`}
            />
          ))}
          <circle cx="0" cy="0" r="64" fill="#1e1e24" stroke="#717787" strokeWidth="4" />
        </g>

        {/* Buje central fijo */}
        <circle cx="0" cy="0" r="40" fill="#2c2c34" stroke="#0b0b0d" strokeWidth="4" />
        <circle cx="0" cy="0" r="16" fill="#0b0b0d" />
        <circle cx="-6" cy="-6" r="5" fill="#8d8d94" opacity="0.8" />

        {/* Brillo metálico superior */}
        <path
          d="M -130 -140 A 190 190 0 0 1 130 -140"
          stroke="#ecece6"
          strokeWidth="6"
          fill="none"
          opacity="0.22"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};

/** Titular limpio en Zona Segura superior (y: 304..450). */
const Headline: React.FC = () => (
  <SafeCentered top={316} zIndex={10}>
    <div
      style={{
        fontFamily: FONT_SANS,
        color: "#ecece6",
        textShadow: "0 2px 18px rgba(0,0,0,0.85)",
        lineHeight: 1.04,
      }}
    >
      <div
        style={{
          fontSize: 62,
          fontWeight: 900,
          letterSpacing: 1,
        }}
      >
        ¿VERÍAS LOS 9 MINUTOS
      </div>
      <div
        style={{
          fontSize: 62,
          fontWeight: 900,
          letterSpacing: 1,
          color: "#e9dcc5",
        }}
      >
        COMPLETOS?
      </div>
      <div
        style={{
          marginTop: 16,
          display: "inline-block",
          padding: "8px 24px",
          borderRadius: 999,
          background: "rgba(10,10,14,0.72)",
          border: "1.5px solid rgba(184,156,114,0.5)",
          fontFamily: FONT_MONO,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 4,
          color: "#b89c72",
        }}
      >
        09:04 · 1928 · 2009
      </div>
    </div>
  </SafeCentered>
);

/** Motas de polvo tenues en primer plano (penumbra del cierre). */
const ForegroundDust: React.FC<{ frame: number }> = ({ frame }) => (
  <svg
    viewBox="0 0 1080 1920"
    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 19, pointerEvents: "none" }}
  >
    {[0, 1, 2, 3, 4, 5, 6].map((i) => {
      const x = 90 + ((i * 137 + frame * 0.55) % 900);
      const y = 260 + ((i * 89 + frame * 0.2) % 1300) + Math.sin(frame * 0.05 + i) * 14;
      const r = 1.6 + (i % 3);
      const o = 0.18 + ((i * 13) % 10) / 45;
      return <circle key={`dust-${i}`} cx={x} cy={y} r={r} fill="#ecece6" opacity={o} />;
    })}
  </svg>
);
