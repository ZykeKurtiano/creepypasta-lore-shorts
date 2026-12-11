import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { HumanBase } from "../components/stock/HumanBase";
import { SonicExeRig } from "../components/stock/SonicExeRig";
import {
  Flash2010BrowserWindow,
  MasterEmeraldShrine,
} from "../components/stock/SonicExeProps";
import {
  KnucklesRig,
  RetakeSkeletalSonicRig,
  RobotnikRig,
  TailsRig,
} from "../components/stock/SonicVictimsRigs";

/**
 * Scene6SpiritsAndRetake (frames locales 0–482 | globales 2064–2546, 68.80s–84.87s)
 * "Evolución — Spirits of Hell y el Retake Flash Perdido de 2010".
 *
 *  - Primera mitad (0–199): altar épico oscuro de líneas temporales divergentes
 *    (cielo de fracturas doradas/verdes + grietas rojas), la Esmeralda Maestra
 *    irradiando energía, y las víctimas en formación heroica (Tails, Knuckles,
 *    Robotnik) enfrentando a Sonic.exe flotante rodeado de humo negro.
 *  - Segunda mitad (199–482): apagón → apertura de ventana retro hacia un
 *    escritorio nocturno frío con el navegador Flash 2010, la silueta esquelética
 *    emergiendo del reproductor y el usuario de lost media hipnotizado.
 *
 * CERO screen shake: solo zooms/paneos suaves con Easing.inOut(Easing.cubic).
 */

// Ascuas/energía temporal del altar (deterministas).
const TEMPORAL_EMBERS = Array.from({ length: 24 }, (_, i) => ({
  x: random(i * 3 + 1) * 1080,
  y0: random(i * 7 + 2) * 1200,
  r: 1.5 + random(i * 5 + 3) * 2.6,
  speed: 0.4 + random(i * 11 + 4) * 1.3,
  phase: random(i * 13 + 5) * 400,
  gold: i % 3 === 0,
}));

// Polvo nocturno frío (segunda mitad, determinista).
const NIGHT_DUST = Array.from({ length: 20 }, (_, i) => ({
  x: random(i * 5 + 1) * 1080,
  y0: random(i * 9 + 2) * 1200,
  r: 1 + random(i * 6 + 3) * 2,
  speed: 0.3 + random(i * 12 + 4) * 0.9,
  phase: random(i * 14 + 5) * 400,
}));

// Líneas de estática Flash (deterministas, segunda mitad).
const FLASH_STATIC = Array.from({ length: 9 }, (_, i) => ({
  y: 380 + random(i * 17 + 3) * 900,
  w: 200 + random(i * 23 + 5) * 460,
  x: random(i * 29 + 7) * 420,
}));

// Ángulos de los rayos de fractura temporal (irradiando del altar).
const BEAM_ANGLES = [-68, -52, -38, -24, -10, 10, 24, 38, 52, 68];

/** Transform de cámara: zoom/pan suave anclado a un punto focal. */
const camera = (fx: number, fy: number, s: number): string =>
  `translate(${fx}, ${fy}) scale(${s}) translate(${-fx}, ${-fy})`;

export const Scene6SpiritsAndRetake: React.FC = () => {
  const frame = useCurrentFrame();

  // ------------------------------------------------------ Primera mitad
  const spiritsOpacity = interpolate(frame, [180, 199], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const spiritsZoom = interpolate(frame, [0, 199], [1, 1.06], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badgeOpacity = interpolate(frame, [8, 24, 165, 185], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ------------------------------------------------------ Apagón de transición
  const blackOut = interpolate(
    frame,
    [186, 194, 202, 212],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // ------------------------------------------------------ Segunda mitad
  const flashOpacity = interpolate(frame, [199, 218], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flashScale = interpolate(frame, [199, 232], [0.9, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glitchIntensity = interpolate(frame, [218, 482], [0.2, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const retakeOpacity = interpolate(frame, [222, 242], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const retakeScale = interpolate(frame, [222, 482], [0.72, 1.15], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const retakeState = frame < 340 ? "emerge_glitch" : "stalk_forward";

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="s6Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#030409" />
            <stop offset="55%" stopColor="#0a0a1e" />
            <stop offset="100%" stopColor="#131022" />
          </linearGradient>
          <linearGradient id="s6Floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b1e2b" />
            <stop offset="100%" stopColor="#07080d" />
          </linearGradient>
          <radialGradient id="s6EmeraldGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4ade80" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#16a34a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="s6DeskWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#040914" />
            <stop offset="100%" stopColor="#0a1626" />
          </linearGradient>
          <radialGradient id="s6CyanGlow" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ================================================================
            CAPA A (0–199): Spirits of Hell · Líneas Temporales Divergentes.
        ================================================================= */}
        <g opacity={spiritsOpacity}>
          <g transform={camera(540, 690, spiritsZoom)}>
            {/* Cielo de fracturas temporales (capa 1) */}
            <rect x="0" y="0" width="1080" height="1920" fill="url(#s6Sky)" />
            {/* Estrellas frías */}
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((i) => (
              <circle
                key={i}
                cx={random(i * 7 + 3) * 1080}
                cy={random(i * 11 + 5) * 600}
                r={random(i * 5 + 1) * 1.6 + 0.5}
                fill={i % 4 === 0 ? "#fde68a" : "#93c5fd"}
                opacity={0.3 + 0.4 * Math.abs(Math.sin(frame * 0.05 + i))}
              />
            ))}
            {/* Rayos de fractura temporal (dorados/verdes) */}
            {BEAM_ANGLES.map((deg, i) => {
              const rad = (deg * Math.PI) / 180;
              const len = 480 + (i % 3) * 120;
              const ex = 540 + Math.cos(rad) * len;
              const ey = 690 - Math.sin(rad) * len;
              const pulse = 0.4 + 0.35 * Math.abs(Math.sin(frame * 0.07 + i * 1.3));
              return (
                <g key={deg} opacity={pulse}>
                  <line
                    x1="540"
                    y1="690"
                    x2={ex}
                    y2={ey}
                    stroke={i % 2 === 0 ? "#eab308" : "#22c55e"}
                    strokeWidth={i % 2 === 0 ? 3 : 2.5}
                    opacity={0.5}
                  />
                  <line
                    x1="540"
                    y1="690"
                    x2={ex * 0.98}
                    y2={ey * 0.98}
                    stroke={i % 2 === 0 ? "#fde68a" : "#4ade80"}
                    strokeWidth="1"
                    opacity="0.6"
                  />
                </g>
              );
            })}
            {/* Grietas rojas de la línea temporal rota */}
            {[0, 1, 2, 3].map((i) => (
              <path
                key={i}
                d={
                  i === 0
                    ? "M 90 340 L 150 420 L 120 540 L 210 660"
                    : i === 1
                      ? "M 990 300 L 920 410 L 960 560 L 870 700"
                      : i === 2
                        ? "M 70 820 L 160 900 L 130 1020 L 220 1120"
                        : "M 1010 780 L 920 880 L 960 1010 L 860 1130"
                }
                stroke="#dc2626"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
                opacity={0.5 + 0.25 * Math.abs(Math.sin(frame * 0.06 + i))}
              />
            ))}

            {/* Altar de piedra (capa 2: suelo y obeliscos) */}
            <rect x="0" y="1140" width="1080" height="780" fill="url(#s6Floor)" />
            <line x1="0" y1="1140" x2="1080" y2="1140" stroke="#39424f" strokeWidth="6" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <line
                key={i}
                x1="0"
                y1={1200 + i * 108}
                x2="1080"
                y2={1200 + i * 108}
                stroke="#10131c"
                strokeWidth="3"
                opacity="0.6"
              />
            ))}
            {/* Obeliscos laterales oscuros */}
            <path d="M 60 1140 L 120 1140 L 104 760 L 76 760 Z" fill="#141722" stroke="#2a3142" strokeWidth="4" />
            <path d="M 960 1140 L 1020 1140 L 1004 760 L 976 760 Z" fill="#141722" stroke="#2a3142" strokeWidth="4" />

            {/* Aura esmeralda expansiva detrás del altar */}
            <circle cx="540" cy="690" r="360" fill="url(#s6EmeraldGlow)" />

            {/* Esmeralda Maestra irradiando energía */}
            <MasterEmeraldShrine x={540} y={745} scale={0.98} />

            {/* Víctimas en formación heroica sobre el altar */}
            <TailsRig state="hero_rebel" x={245} y={970} scale={0.86} facing="right" />
            <KnucklesRig state="hero_rebel" x={520} y={964} scale={0.9} facing="right" />
            <RobotnikRig state="hero_rebel" x={800} y={945} scale={0.82} facing="left" />

            {/* Sonic.exe flotante amenazante arriba, rodeado de humo negro */}
            <g>
              {[0, 1, 2, 3].map((i) => {
                const sx = 540 + Math.sin(frame * 0.04 + i * 1.9) * (50 + i * 40);
                const sy = 470 + Math.cos(frame * 0.035 + i * 1.5) * 30;
                return (
                  <ellipse
                    key={i}
                    cx={sx}
                    cy={sy}
                    rx={150 + i * 55}
                    ry={110 + i * 25}
                    fill="#05050a"
                    opacity={0.4}
                  />
                );
              })}
              <SonicExeRig
                mode="floating_classic"
                x={540}
                y={525}
                scale={0.70}
                facing="right"
              />
            </g>
          </g>

          {/* Ascuas temporales de primer plano (capa 3) */}
          <g pointerEvents="none">
            {TEMPORAL_EMBERS.map((p, i) => {
              const y = 1300 - ((frame * p.speed + p.phase) % 1500);
              const sway = Math.sin(frame * 0.04 + i) * 26;
              return (
                <circle
                  key={i}
                  cx={p.x + sway}
                  cy={y}
                  r={p.r}
                  fill={p.gold ? "#facc15" : "#22c55e"}
                  opacity={0.3 + 0.3 * Math.abs(Math.sin(frame * 0.07 + i))}
                />
              );
            })}
          </g>

          {/* Insignia limpia arriba (Zona Segura, sin tapar el rostro) */}
          <g opacity={badgeOpacity}>
            <rect
              x="310"
              y="295"
              width="460"
              height="74"
              rx="8"
              fill="rgba(4,6,10,0.72)"
              stroke="#eab308"
              strokeWidth="3"
            />
            <text
              x="540"
              y="331"
              textAnchor="middle"
              fontFamily="Impact, 'Arial Black', sans-serif"
              fontSize="30"
              fontWeight="900"
              letterSpacing="4"
              fill="#facc15"
              stroke="#090c12"
              strokeWidth="6"
              paintOrder="stroke"
              strokeLinejoin="round"
            >
              SPIRITS OF HELL
            </text>
            <text
              x="540"
              y="355"
              textAnchor="middle"
              fontFamily="Consolas, monospace"
              fontSize="16"
              fontWeight="700"
              letterSpacing="5"
              fill="#22c55e"
              stroke="#090c12"
              strokeWidth="4"
              paintOrder="stroke"
              strokeLinejoin="round"
            >
              — LÍNEAS TEMPORALES —
            </text>
          </g>
        </g>

        {/* ================================================================
            CAPA B (199–482): Retake Juego Flash Perdido de 2010.
        ================================================================= */}
        <g opacity={flashOpacity}>
          {/* Fondo: escritorio nocturno frío iluminado en azul cian */}
          <rect x="0" y="0" width="1080" height="1920" fill="url(#s6DeskWall)" />
          {/* Ventana con luna cian al fondo */}
          <g transform="translate(60, 320)">
            <rect x="0" y="0" width="230" height="300" rx="6" fill="#060b18" stroke="#1c2b47" strokeWidth="8" />
            <rect x="12" y="12" width="206" height="276" fill="#0b1a33" />
            <circle cx="168" cy="66" r="34" fill="#7dd3fc" opacity="0.6" />
            <circle cx="168" cy="66" r="22" fill="#dbeafe" />
            <line x1="115" y1="0" x2="115" y2="300" stroke="#1c2b47" strokeWidth="7" />
            <line x1="0" y1="150" x2="230" y2="150" stroke="#1c2b47" strokeWidth="7" />
          </g>
          {/* Repisa con cajas retro al fondo */}
          <g transform="translate(760, 360)">
            <rect x="0" y="70" width="230" height="16" rx="3" fill="#1e293b" stroke="#06080f" strokeWidth="4" />
            {[14, 58, 102, 146].map((cx, i) => (
              <rect key={cx} x={cx} y="10" width="34" height="60" rx="3" fill={i % 2 === 0 ? "#1f2937" : "#374151"} stroke="#06080f" strokeWidth="3" />
            ))}
          </g>
          {/* Superficie del escritorio oscuro */}
          <rect x="0" y="1500" width="1080" height="420" fill="#0a111f" />
          <line x1="0" y1="1500" x2="1080" y2="1500" stroke="#1c2b47" strokeWidth="6" />

          {/* Resplandor cian ambiental del monitor */}
          <rect x="0" y="0" width="1080" height="1920" fill="url(#s6CyanGlow)" />

          {/* Navegador Flash 2010 (apertura de ventana retro) */}
          <g transform={`translate(${540 * (1 - flashScale)}, ${960 * (1 - flashScale)}) scale(${flashScale})`}>
            <Flash2010BrowserWindow
              x={90}
              y={316}
              width={820}
              height={750}
              glitchIntensity={glitchIntensity}
            />
          </g>

          {/* Silueta esquelética emergiendo del reproductor Flash */}
          <g opacity={retakeOpacity}>
            <RetakeSkeletalSonicRig
              state={retakeState}
              x={365}
              y={765}
              scale={retakeScale}
              facing="right"
            />
          </g>

          {/* Usuario de lost media hipnotizado frente a la pantalla (primer plano) */}
          <HumanBase
            preset="lost_media_user"
            pose="sit_pc_reading"
            emotion="horrified"
            facing="left"
            scale={0.78}
            x={665}
            y={760}
            showChair
            showContactShadow
            rimLightColor="#38bdf8"
          />

          {/* Líneas de estática Flash + corrupción de menú (primer plano) */}
          <g pointerEvents="none">
            {FLASH_STATIC.map((g, i) => {
              const on =
                random(Math.floor(frame / 4) + i * 7 + 2) > 0.68 ? 1 : 0;
              return (
                <rect
                  key={i}
                  x={g.x}
                  y={g.y}
                  width={g.w}
                  height={3 + (i % 3) * 2}
                  fill={i % 2 === 0 ? "#38bdf8" : "#dc2626"}
                  opacity={on * (0.18 + glitchIntensity * 0.2)}
                />
              );
            })}
          </g>

          {/* Polvo nocturno frío de primer plano */}
          <g pointerEvents="none">
            {NIGHT_DUST.map((p, i) => {
              const y = 1300 - ((frame * p.speed + p.phase) % 1500);
              const sway = Math.sin(frame * 0.035 + i) * 22;
              return (
                <circle
                  key={i}
                  cx={p.x + sway}
                  cy={y}
                  r={p.r}
                  fill="#bfdbfe"
                  opacity={0.14 + 0.16 * Math.abs(Math.sin(frame * 0.05 + i))}
                />
              );
            })}
          </g>
        </g>

        {/* Apagón de transición (mitad → segunda mitad) */}
        <rect x="0" y="0" width="1080" height="1920" fill="#020308" opacity={blackOut} />

        {/* Viñeta cinematográfica suave */}
        <rect x="0" y="0" width="1080" height="1920" fill="#010204" opacity="0.35" pointerEvents="none" />
      </svg>
    </AbsoluteFill>
  );
};
