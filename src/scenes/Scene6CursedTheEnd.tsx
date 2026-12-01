import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {
  LuigiRig,
  MarioRig,
  PeachRig,
} from "../components/stock/MarioLuigiHorrorRigs";
import { FONT_MONO, SafeCentered } from "../components/SafeZone";

/**
 * Scene6CursedTheEnd — Escena 6 (frames globales 2177..2465, local 0..288).
 *
 * Revela la pantalla maldita icónica de THE END sobre fondo negro absoluto
 * con marco CRT tenue: Mario furioso a la izquierda, Peach llorando lágrimas
 * azul brillante en el centro, y Luigi como cadáver calcinado a la derecha.
 * Macro-Zoom lento y suave (1.0 -> 2.25x) hacia el rostro descompuesto de Luigi.
 */

export const Scene6CursedTheEnd: React.FC = () => {
  const frame = useCurrentFrame();

  // Aparición dramática desde negro sincronizada con cursed_fanfare
  const revealOpacity = interpolate(frame, [0, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Macro-Zoom lento e inexorable (1.0 -> 2.25x) hacia el rostro calcinado de Luigi
  const luigiZoom = interpolate(frame, [145, 286], [1, 2.25], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Oscurecimiento selectivo que aísla a Luigi durante el macro-zoom
  const luigiSpotlight = interpolate(frame, [155, 265], [0, 0.72], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Goteo sutil en THE END conforme avanza la escena
  const bloodDripLen = interpolate(frame, [50, 240], [0, 28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Brillo rojo tenebroso detrás del cadáver de Luigi
  const corpseAura = 0.24 + Math.sin(frame * 0.09) * 0.08;

  return (
    <AbsoluteFill style={{ background: "#030305", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: revealOpacity,
          transform: `scale(${luigiZoom})`,
          transformOrigin: "78% 45%",
        }}
      >
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <defs>
            <radialGradient id="corpseRedHalo" cx="79%" cy="49%" r="32%">
              <stop offset="0%" stopColor="#991b1b" stopOpacity={corpseAura} />
              <stop offset="65%" stopColor="#450a0a" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="stageFloorGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14141c" />
              <stop offset="100%" stopColor="#030305" />
            </linearGradient>
          </defs>

          {/* Capa 1: Fondo negro absoluto retro SNES + marco arcade sutil + halo carmesí tras Luigi */}
          <rect x="0" y="0" width="1080" height="1920" fill="#030305" />
          <rect
            x="48"
            y="296"
            width="984"
            height="870"
            rx="18"
            fill="#050509"
            stroke="#1e1b24"
            strokeWidth="4"
          />
          <rect x="0" y="0" width="1080" height="1920" fill="url(#corpseRedHalo)" />

          {/* Motas sutiles de estática calma / ceniza flotante */}
          {Array.from({ length: 18 }).map((_, k) => {
            const px = 80 + ((k * 167) % 920);
            const py = 340 + (((k * 97 + frame * 1.1) % 780));
            return (
              <circle
                key={k}
                cx={px}
                cy={py}
                r={1.5 + (k % 2)}
                fill={k % 3 === 0 ? "#ef4444" : "#94a3b8"}
                opacity="0.22"
              />
            );
          })}

          {/* Capa 2: Pedestal/suelo sombrío firme en y=1092 */}
          <ellipse cx="540" cy="1102" rx="455" ry="38" fill="url(#stageFloorGrad)" stroke="#1f1d28" strokeWidth="2" />
          <line x1="92" y1="1094" x2="988" y2="1094" stroke="#272734" strokeWidth="3" opacity="0.65" />

          {/* 1. Izquierda: Mario furioso (THE END) */}
          <MarioRig mode="the_end_angry" facing="right" x={78} y={778} scale={1.04} />

          {/* 2. Centro: Peach desconsolada llorando lágrimas azul brillante */}
          <PeachRig crying x={402} y={744} scale={1.06} />

          {/* 3. Derecha: Luigi calcinado (facing="right" para L derecha, cuenca derecha negra vacía y ojo izquierdo amarillo) */}
          <LuigiRig mode="the_end_corpse" facing="right" x={718} y={760} scale={1.06} />

          {/* Capa 3: Sombra dramática que aísla a Mario y Peach cuando hacemos macro-zoom a Luigi */}
          {luigiSpotlight > 0.01 && (
            <rect
              x="0"
              y="0"
              width="665"
              height="1920"
              fill="#020204"
              opacity={luigiSpotlight}
            />
          )}

          {/* Reflejo curvo tenue de cristal CRT sobre la pantalla THE END */}
          <path
            d="M 80 322 Q 480 296 970 330 Q 600 410 110 530 Z"
            fill="#ffffff"
            opacity="0.035"
          />
        </svg>

        {/* Título icónico THE END en Zona Segura superior (y=346) */}
        <SafeCentered top={346} zIndex={26} maxWidth={740}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontWeight: 900,
                fontSize: 94,
                letterSpacing: 14,
                color: "#f8fafc",
                textShadow:
                  "0 5px 0 #7f1d1d, 0 0 28px rgba(220,38,38,0.65), 0 10px 28px rgba(0,0,0,0.95)",
                WebkitTextStroke: "3px #180509",
                lineHeight: 1,
              }}
            >
              THE END
            </div>
            {/* Goteo oscuro carmesí que brota lentamente de las letras */}
            <svg width="460" height="36" viewBox="0 0 460 36" style={{ marginTop: -4 }}>
              {[58, 134, 210, 318, 396].map((dx, i) => (
                <path
                  key={dx}
                  d={`M ${dx - 4} 0 L ${dx + 4} 0 L ${dx + 1.5} ${bloodDripLen * (0.65 + (i % 3) * 0.22)} Q ${dx} ${bloodDripLen * (0.65 + (i % 3) * 0.22) + 8} ${dx - 1.5} ${bloodDripLen * (0.65 + (i % 3) * 0.22)} Z`}
                  fill="#991b1b"
                  opacity={bloodDripLen > 2 ? 0.9 : 0}
                />
              ))}
            </svg>
          </div>
        </SafeCentered>
      </div>
    </AbsoluteFill>
  );
};
