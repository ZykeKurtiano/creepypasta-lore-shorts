import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HerobrineRig } from "../components/stock/HerobrineRig";
import { LeaflessForest } from "../components/stock/MinecraftWorldRigs";

/**
 * Scene7FinalQuestion — Escena 7 (frames locales 0..181 · globales 2502..2683)
 *
 * Cierre icónico de alto contraste, denso en 3 capas:
 *   1. Fondo   — cielo nocturno brumoso + bosque pelado (LeaflessForest nightMode).
 *   2. Medio   — Herobrine fog_stare semienvuelto en niebla, ojos blancos magnéticos.
 *   3. Frontal — gran tronco pelado de roble a la izquierda + niebla en capas + viñeta.
 *
 * Remate cinético en Zona Segura superior (y 330..530):
 *   · Etiqueta: HEROBRINE · MINECRAFT ALPHA (2010)
 *   · Pregunta: ¿SEGUIRÍAS EXPLORANDO? (spring desde localFrame >= 65)
 *
 * Últimos 18 frames (localFrame >= 163): la niebla y la oscuridad se cierran
 * dejando brillar por un instante final los dos ojos blancos.
 *
 * CERO shake: sólo zoom/paneo suave motivado (Easing.inOut(Easing.cubic)).
 */

const QUESTION_START = 65;
const CLOSE_START = 163;
const CLOSE_END = 181;

/** Coordenadas de los ojos de Herobrine en pantalla (x=345, y=590, scale=1.12). */
const EYE_X = 345 + 1.12 * 166;
const EYE_X2 = 345 + 1.12 * 219;
const EYE_Y = 590 + 1.12 * 153;
const EYE_W = 1.12 * 27;
const EYE_H = 1.12 * 14;

/* ============================================================================
 * Gran tronco pelado de roble en primer plano izquierdo (x: -10..195)
 * ========================================================================== */

const ForegroundOakTrunk: React.FC<{ frame: number }> = ({ frame }) => {
  const rimSweep = 0.4 + 0.12 * Math.sin(frame * 0.03);

  return (
    <g>
      {/* Silueta nudosa del tronco (borde interior irregular, sin hojas) */}
      <path
        d="M -30 1920 L -30 286 L 140 286 L 132 372 L 148 462 L 136 552 L 154 676 L 150 792 L 166 918 L 158 1044 L 180 1186 L 172 1380 L 198 1600 L 204 1920 Z"
        fill="#080c11"
      />
      {/* Vetado vertical pixelado de corteza */}
      {Array.from({ length: 18 }).map((_, i) => {
        const seed = random(`s7_bark_${i}`);
        const x = -22 + seed * 196;
        const y = 292 + random(`s7_bark_y_${i}`) * 760;
        const w = 7 + seed * 12;
        const h = 100 + random(`s7_bark_h_${i}`) * 300;
        return (
          <path
            key={i}
            d={`M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z`}
            fill={i % 3 === 0 ? "#1c2836" : "#111a24"}
            opacity={0.42 + seed * 0.34}
          />
        );
      })}
      {/* Nudos y grietas de corteza */}
      <path d="M 46 618 L 92 606 L 100 632 L 54 646 Z" fill="#05080d" opacity="0.9" />
      <path d="M 58 1002 L 106 990 L 112 1014 L 64 1028 Z" fill="#05080d" opacity="0.85" />
      <path d="M 24 1310 L 78 1298 L 84 1320 L 30 1334 Z" fill="#05080d" opacity="0.8" />

      {/* Rama pelada lateral (sin una sola hoja) */}
      <path
        d="M 150 820 L 246 764 L 318 742 L 322 758 L 250 780 L 158 836 Z"
        fill="#080c11"
      />
      <path d="M 252 772 L 302 706 L 311 714 L 262 784 Z" fill="#080c11" />
      <path d="M 300 748 L 348 724 L 352 736 L 305 760 Z" fill="#080c11" />
      <path d="M 214 786 L 238 712 L 247 718 L 224 790 Z" fill="#080c11" />

      {/* Rim light frío separando el tronco de la niebla */}
      <path
        d="M 140 286 L 132 372 L 148 462 L 136 552 L 154 676 L 150 792 L 166 918 L 158 1044 L 180 1186 L 172 1380 L 198 1600"
        fill="none"
        stroke="#9fb8d0"
        strokeWidth="3.2"
        strokeLinejoin="round"
        opacity={rimSweep * 0.7}
      />
      <path
        d="M 150 792 L 166 918 L 158 1044"
        fill="none"
        stroke="#dbeafe"
        strokeWidth="1.8"
        strokeLinejoin="round"
        opacity={rimSweep}
      />
      <path
        d="M 322 750 L 250 780 L 158 836"
        fill="none"
        stroke="#8fa9c4"
        strokeWidth="2"
        strokeLinejoin="round"
        opacity={rimSweep * 0.5}
      />
    </g>
  );
};

/* ============================================================================
 * Escena
 * ========================================================================== */

export const Scene7FinalQuestion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* --- Cámara: push-in muy suave (sin shake) --- */
  const camScale = interpolate(frame, [0, CLOSE_END], [1, 1.05], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camPanY = interpolate(frame, [0, CLOSE_END], [0, -14], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* --- Etiqueta superior --- */
  const labelIn = interpolate(frame, [24, 44], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const labelLift = interpolate(frame, [24, 44], [12, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* --- Pregunta gancho (spring desde localFrame >= 65) --- */
  const qSpring = spring({
    frame: Math.max(0, frame - QUESTION_START),
    fps,
    config: { damping: 15, stiffness: 86, mass: 0.95 },
  });
  const qOpacity = interpolate(frame, [QUESTION_START, QUESTION_START + 14], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const qScale = 0.86 + 0.14 * qSpring;
  const qLift = (1 - qSpring) * 26;

  /* --- Cierre: niebla y oscuridad envolviendo la escena --- */
  const closeAmount = interpolate(frame, [CLOSE_START, CLOSE_END], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* --- Ojos blancos: último destello antes del corte --- */
  const eyeBoost = interpolate(frame, [CLOSE_START + 2, CLOSE_START + 12], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eyePulse = 0.82 + 0.18 * Math.sin(frame * 0.14);

  /* --- Niebla en capas desplazándose muy lento --- */
  const fogDriftA = ((frame * 0.55) % 520) - 260;
  const fogDriftB = -((frame * 0.38) % 480) + 240;
  const fogDriftC = ((frame * 0.8) % 600) - 300;

  return (
    <AbsoluteFill style={{ backgroundColor: "#03060b" }}>
      {/* ===== CAPAS 1 + 2: cielo brumoso, bosque pelado y Herobrine ===== */}
      <AbsoluteFill
        style={{
          transformOrigin: "540px 900px",
          transform: `translateY(${camPanY}px) scale(${camScale})`,
        }}
      >
        <LeaflessForest nightMode />

        {/* Oscurecido atmosférico sobre el bosque */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(3,6,11,0.72) 0%, rgba(5,9,16,0.42) 34%, rgba(4,7,12,0.5) 72%, rgba(2,4,8,0.86) 100%)",
          }}
        />

        {/* Luna fría y brumosa arriba a la derecha del encuadre seguro */}
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient id="s7_moon_halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.34" />
              <stop offset="52%" stopColor="#93b4d4" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#33475e" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="812" cy="486" rx="196" ry="196" fill="url(#s7_moon_halo)" />
          <path
            d="M 766 442 L 858 442 L 858 534 L 766 534 Z"
            fill="#c7d8e8"
            opacity="0.24"
          />
          <path d="M 784 470 L 806 470 L 806 486 L 784 486 Z" fill="#8fa9c4" opacity="0.28" />
          <path d="M 824 498 L 842 498 L 842 512 L 824 512 Z" fill="#8fa9c4" opacity="0.22" />
        </svg>

        {/* Herobrine semienvuelto en la bruma (centro-derecha) */}
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <HerobrineRig
            mode="fog_stare"
            x={345}
            y={590}
            scale={1.12}
            eyeGlowIntensity={1.35 + 0.5 * eyeBoost}
          />
        </svg>

        {/* ===== CAPA 3: bancos de niebla azul-gris en capas ===== */}
        <div
          style={{
            position: "absolute",
            left: fogDriftA,
            top: 800,
            width: 1360,
            height: 400,
            background:
              "radial-gradient(ellipse 52% 50% at 50% 50%, rgba(139,163,192,0.44) 0%, rgba(59,82,107,0.2) 54%, rgba(20,32,46,0) 82%)",
            filter: "blur(24px)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: fogDriftB,
            top: 1030,
            width: 1440,
            height: 440,
            background:
              "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(165,187,210,0.38) 0%, rgba(59,82,107,0.18) 56%, rgba(20,32,46,0) 84%)",
            filter: "blur(30px)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: fogDriftC,
            top: 1300,
            width: 1560,
            height: 560,
            background:
              "radial-gradient(ellipse 54% 50% at 50% 50%, rgba(120,146,174,0.4) 0%, rgba(45,63,84,0.16) 58%, rgba(12,20,30,0) 86%)",
            filter: "blur(34px)",
            pointerEvents: "none",
          }}
        />
      </AbsoluteFill>

      {/* Oscurecido del cielo/bruma tras el tronco para asegurar alto contraste del remate */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 800,
          background:
            "linear-gradient(180deg, rgba(3,6,11,0.9) 0%, rgba(3,6,11,0.76) 30%, rgba(3,6,11,0.4) 64%, rgba(3,6,11,0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Gran tronco pelado de roble en primer plano izquierdo */}
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <ForegroundOakTrunk frame={frame} />
      </svg>

      {/* ===== Cierre final: niebla y oscuridad envolviendo ===== */}
      <AbsoluteFill
        style={{
          opacity: closeAmount,
          background:
            "radial-gradient(ellipse 58% 44% at 50% 52%, rgba(6,11,18,0.35) 0%, rgba(4,8,14,0.82) 62%, rgba(2,4,8,0.97) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 900,
          opacity: closeAmount,
          background:
            "linear-gradient(180deg, rgba(9,16,26,0) 0%, rgba(12,22,34,0.6) 46%, rgba(4,8,14,0.96) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -(360 + closeAmount * 220),
          top: 1180,
          width: 1500,
          height: 640,
          opacity: closeAmount * 0.9,
          background:
            "radial-gradient(ellipse 52% 48% at 50% 50%, rgba(148,170,196,0.5) 0%, rgba(71,96,124,0.22) 54%, rgba(20,32,46,0) 84%)",
          filter: "blur(36px)",
          pointerEvents: "none",
        }}
      />

      {/* Niebla baja envolviendo la base de la silueta */}
      <div
        style={{
          position: "absolute",
          left: -140 + ((frame * 0.5) % 220),
          top: 1060,
          width: 1380,
          height: 340,
          opacity: 0.55,
          background:
            "radial-gradient(ellipse 52% 48% at 50% 50%, rgba(170,192,214,0.4) 0%, rgba(74,99,126,0.18) 56%, rgba(20,32,46,0) 84%)",
          filter: "blur(30px)",
          pointerEvents: "none",
        }}
      />

      {/* Último destello de los dos ojos blancos sobre la oscuridad */}
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <radialGradient id="s7_eye_bloom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="34%" stopColor="#e0f2fe" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0" />
          </radialGradient>
        </defs>
        {[EYE_X, EYE_X2].map((ex, i) => (
          <g key={i}>
            <ellipse
              cx={ex + EYE_W / 2}
              cy={EYE_Y + EYE_H / 2}
              rx={74}
              ry={62}
              fill="url(#s7_eye_bloom)"
              opacity={0.4 * eyePulse + 0.5 * eyeBoost}
            />
            <g opacity={eyeBoost}>
              <path
                d={`M ${ex} ${EYE_Y} L ${ex + EYE_W} ${EYE_Y} L ${ex + EYE_W} ${EYE_Y + EYE_H} L ${ex} ${EYE_Y + EYE_H} Z`}
                fill="#ffffff"
              />
            </g>
          </g>
        ))}
      </svg>

      {/* Viñeta de contraste (bajo el remate de texto) */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 58% 44% at 50% 52%, rgba(4,7,12,0) 40%, rgba(3,5,9,0.5) 76%, rgba(1,2,5,0.94) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* ===== Remate cinético en Zona Segura superior (y: 330..530) ===== */}
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 0,
          right: 0,
          height: 300,
          background:
            "radial-gradient(ellipse 54% 62% at 50% 46%, rgba(3,6,11,0.78) 0%, rgba(3,6,11,0.42) 58%, rgba(3,6,11,0) 82%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 336,
          left: 0,
          right: 0,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          textAlign: "center",
          paddingInline: 90,
          boxSizing: "border-box",
          opacity: labelIn,
          transform: `translateY(${labelLift}px)`,
        }}
      >
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 21,
            fontWeight: 800,
            letterSpacing: 3.4,
            color: "#e8eef6",
            textShadow: "0 2px 14px rgba(0,0,0,0.95)",
            whiteSpace: "nowrap",
          }}
        >
          HEROBRINE · MINECRAFT ALPHA (2010)
        </div>
      </div>

      {/* Filete de acento rojo/hielo bajo la etiqueta */}
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: labelIn,
        }}
      >
        <div
          style={{
            width: 296,
            height: 3,
            background:
              "linear-gradient(90deg, rgba(220,38,38,0) 0%, #dc2626 26%, #7dd3fc 74%, rgba(125,211,252,0) 100%)",
            boxShadow: "0 0 16px rgba(125,211,252,0.5)",
          }}
        />
      </div>

      {/* Pregunta gancho */}
      <div
        style={{
          position: "absolute",
          top: 402,
          left: 0,
          right: 0,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          textAlign: "center",
          paddingInline: 90,
          boxSizing: "border-box",
          opacity: qOpacity,
          transform: `translateY(${qLift}px) scale(${qScale})`,
          transformOrigin: "540px 0px",
        }}
      >
        <div
          style={{
            maxWidth: 740,
            fontFamily:
              '"Segoe UI", "Helvetica Neue", Arial, system-ui, sans-serif',
            fontSize: 86,
            fontWeight: 900,
            lineHeight: 0.96,
            letterSpacing: 0.6,
            color: "#ffffff",
            textShadow:
              "0 4px 0 rgba(0,0,0,0.5), 0 12px 34px rgba(0,0,0,0.95), 0 0 52px rgba(0,0,0,0.85)",
          }}
        >
          <div>¿SEGUIRÍAS</div>
          <div>
            EXPLORANDO
            <span
              style={{
                color: "#e0f2fe",
                textShadow:
                  "0 0 30px rgba(125,211,252,0.95), 0 0 60px rgba(56,189,248,0.6), 0 12px 34px rgba(0,0,0,0.95)",
              }}
            >
              ?
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
