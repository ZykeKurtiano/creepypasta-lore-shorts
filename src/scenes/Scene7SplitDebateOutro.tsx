import React from "react";
import {
  AbsoluteFill,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SonicExeRig } from "../components/stock/SonicExeRig";
import { SonicExeDisc } from "../components/stock/SonicExeProps";
import { RetakeSkeletalSonicRig } from "../components/stock/SonicVictimsRigs";

/**
 * Scene7SplitDebateOutro (frames locales 0–119 | globales 2546–2665, 84.87s–88.83s)
 * "Cierre y Debate — ¿Jugarías la Ronda 2?".
 *
 * Pantalla dividida diagonal de alto impacto (carmesí sangre vs. azul cobalto
 * abisal), con Sonic.exe clásico (2011) a la izquierda y el retake esquelético
 * (2010) a la derecha, el disco girando en la línea divisoria y el remate
 * cinético "¿JUGARÍAS LA RONDA 2?" con spring de entrada + pulso suave.
 *
 * CERO screen shake: solo spring y pulso suave (sin vibración continua).
 */

// Barras de glitch cian del retake (deterministas).
const RETAKE_GLITCH = Array.from({ length: 7 }, (_, i) => ({
  y: 420 + random(i * 17 + 3) * 1000,
  w: 120 + random(i * 23 + 5) * 300,
  x: random(i * 29 + 7) * 320,
}));

export const Scene7SplitDebateOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Aparición de las dos mitades (fundido breve al abrir la pantalla dividida).
  const halvesOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Etiquetas superiores limpias.
  const leftLabelOpacity = interpolate(frame, [10, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightLabelOpacity = interpolate(frame, [14, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Remate cinético: spring de entrada + pulso suave.
  const outroOpacity = interpolate(frame, [8, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const springPop = spring({
    frame,
    fps,
    config: { damping: 200, mass: 0.6, stiffness: 150 },
  });
  const softPulse = 1 + 0.018 * Math.sin(frame * 0.09);
  const outroScale = springPop * softPulse;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <clipPath id="s7LeftClip">
            <polygon points="0,0 580,0 500,1920 0,1920" />
          </clipPath>
          <clipPath id="s7RightClip">
            <polygon points="580,0 1080,0 1080,1920 500,1920" />
          </clipPath>
          <linearGradient id="s7LeftSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#140206" />
            <stop offset="50%" stopColor="#4c0710" />
            <stop offset="100%" stopColor="#85121b" />
          </linearGradient>
          <linearGradient id="s7RightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#02040c" />
            <stop offset="55%" stopColor="#071021" />
            <stop offset="100%" stopColor="#0b1a33" />
          </linearGradient>
          <radialGradient id="s7DiscGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ================================================================
            MITAD IZQUIERDA (carmesí sangre): Sonic.exe clásico 2011.
        ================================================================= */}
        <g clipPath="url(#s7LeftClip)" opacity={halvesOpacity}>
          <rect x="0" y="0" width="1080" height="1920" fill="url(#s7LeftSky)" />
          {/* Nubes oscuras */}
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M ${i * 340 - 60} ${300 + (i % 2) * 130} Q ${i * 340 + 120 - 60} ${240 + (i % 2) * 130} ${i * 340 + 300 - 60} ${300 + (i % 2) * 130} L ${i * 340 + 300 - 60} ${370 + (i % 2) * 130} L ${i * 340 - 60} ${370 + (i % 2) * 130} Z`}
              fill="#14060b"
              opacity="0.7"
            />
          ))}
          {/* Humo negro flotante */}
          {[0, 1, 2, 3].map((i) => {
            const sx = 180 + Math.sin(frame * 0.03 + i * 1.8) * 60;
            const sy = 620 + i * 160;
            return (
              <ellipse
                key={i}
                cx={sx}
                cy={sy}
                rx={180 + i * 30}
                ry={130}
                fill="#05050a"
                opacity={0.4}
              />
            );
          })}
          {/* Sonic.exe clásico flotante */}
          <SonicExeRig
            mode="floating_classic"
            x={285}
            y={780}
            scale={0.96}
            facing="right"
          />
          {/* Etiqueta superior limpia */}
          <g opacity={leftLabelOpacity}>
            <rect x="120" y="318" width="340" height="56" rx="8" fill="rgba(8,2,4,0.72)" stroke="#dc2626" strokeWidth="3" />
            <text
              x="290"
              y="356"
              textAnchor="middle"
              fontFamily="Impact, 'Arial Black', sans-serif"
              fontSize="30"
              fontWeight="900"
              letterSpacing="4"
              fill="#f8fafc"
              stroke="#2a0205"
              strokeWidth="6"
              paintOrder="stroke"
              strokeLinejoin="round"
            >
              2011 — CLÁSICO
            </text>
          </g>
        </g>

        {/* ================================================================
            MITAD DERECHA (azul cobalto abisal): retake Flash 2010.
        ================================================================= */}
        <g clipPath="url(#s7RightClip)" opacity={halvesOpacity}>
          <rect x="0" y="0" width="1080" height="1920" fill="url(#s7RightSky)" />
          {/* Interfaz Flash rota: fragmentos de menú azul-negro */}
          <rect x="600" y="560" width="240" height="44" rx="4" fill="#0f172a" stroke="#334155" strokeWidth="3" opacity="0.85" />
          <rect x="640" y="660" width="200" height="38" rx="4" fill="#0b1220" stroke="#1e3a8a" strokeWidth="3" opacity="0.7" />
          <rect x="600" y="1060" width="260" height="40" rx="4" fill="#0f172a" stroke="#334155" strokeWidth="3" opacity="0.7" />
          {/* Grietas cian de corrupción Flash */}
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={
                i === 0
                  ? "M 620 480 L 700 560 L 670 660 L 760 760"
                  : i === 1
                    ? "M 980 520 L 900 620 L 940 720 L 850 840"
                    : i === 2
                      ? "M 660 1220 L 740 1320 L 700 1440 L 790 1560"
                      : "M 960 1180 L 880 1300 L 920 1420 L 840 1540"
              }
              stroke="#38bdf8"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
              opacity={0.5 + 0.3 * Math.abs(Math.sin(frame * 0.07 + i))}
            />
          ))}
          {/* Barras de glitch cian */}
          {RETAKE_GLITCH.map((g, i) => {
            const on = random(Math.floor(frame / 4) + i * 7 + 2) > 0.66 ? 1 : 0;
            return (
              <rect
                key={i}
                x={620 + g.x}
                y={g.y}
                width={g.w}
                height={4}
                fill="#38bdf8"
                opacity={on * 0.3}
              />
            );
          })}
          {/* Retake esquelético acechando */}
          <RetakeSkeletalSonicRig
            state="stalk_forward"
            x={775}
            y={790}
            scale={0.94}
            facing="left"
          />
          {/* Etiqueta superior limpia */}
          <g opacity={rightLabelOpacity}>
            <rect x="610" y="318" width="340" height="56" rx="8" fill="rgba(2,4,12,0.72)" stroke="#38bdf8" strokeWidth="3" />
            <text
              x="780"
              y="356"
              textAnchor="middle"
              fontFamily="Impact, 'Arial Black', sans-serif"
              fontSize="30"
              fontWeight="900"
              letterSpacing="4"
              fill="#7dd3fc"
              stroke="#02040c"
              strokeWidth="6"
              paintOrder="stroke"
              strokeLinejoin="round"
            >
              2010 — RETAKE
            </text>
          </g>
        </g>

        {/* Línea divisoria diagonal brillante blanca/roja */}
        <line x1="580" y1="0" x2="500" y2="1920" stroke="#ffffff" strokeWidth="4" opacity="0.9" />
        <line x1="585" y1="0" x2="505" y2="1920" stroke="#dc2626" strokeWidth="2" opacity="0.7" />
        <line x1="572" y1="0" x2="492" y2="1920" stroke="#f87171" strokeWidth="1.5" opacity="0.5" />

        {/* Disco girando justo entre ambas entidades */}
        <circle cx="540" cy="790" r="160" fill="url(#s7DiscGlow)" opacity={0.5 + 0.2 * Math.abs(Math.sin(frame * 0.08))} />
        <SonicExeDisc x={540} y={790} scale={0.78} spinSpeed={4.5} />

        {/* Remate cinético centrado en Zona Segura superior-media */}
        <g opacity={outroOpacity} transform={`translate(540, 485) scale(${outroScale})`}>
          <rect x="-360" y="-72" width="720" height="144" rx="14" fill="rgba(6,2,6,0.8)" stroke="#dc2626" strokeWidth="5" />
          <rect x="-350" y="-62" width="700" height="124" rx="10" fill="none" stroke="rgba(220,38,38,0.35)" strokeWidth="2" />
          <text
            x="0"
            y="10"
            textAnchor="middle"
            fontFamily="Impact, 'Arial Black', sans-serif"
            fontSize="56"
            fontWeight="900"
            letterSpacing="3"
            fill="#ff2a2a"
            stroke="#2a0205"
            strokeWidth="10"
            paintOrder="stroke"
            strokeLinejoin="round"
          >
            ¿JUGARÍAS LA RONDA 2?
          </text>
        </g>

        {/* Viñeta cinematográfica suave */}
        <rect x="0" y="0" width="1080" height="1920" fill="#010204" opacity="0.3" pointerEvents="none" />
      </svg>
    </AbsoluteFill>
  );
};
