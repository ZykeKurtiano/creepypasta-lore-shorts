import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import {
  AnguirusRig,
  FaceRig,
  MothraRig,
  SolomonRig,
} from "../components/stock/GodzillaKaijuRigs";
import { RedMonsterRig } from "../components/stock/RedMonsterRig";
import { HumanBase } from "../components/stock/HumanBase";
import {
  NesBattleHud,
  NesConsoleSetup,
  NesFireLayers,
  NesGroundFloor,
  NesPlanetBoard,
  ZachRoomBackdrop,
} from "../components/stock/NesGodzillaProps";

/**
 * Scene6ZenithPain (frames globales 2769..3078, local 309 frames = 10.30 s):
 *  - Beat A (0..82):    Tablero sangriento ZENITH corrupto con Face derritiéndose
 *                       (glitched_melt) y partículas rojas ascendentes.
 *  - Beat B (82..309):  Pantalla dividida vertical super intensa.
 *                       Mitad superior (288..940, clip CRT infernal): RED final_form
 *                       atacando con furia mientras Mothra/Solomon/Anguirus caen
 *                       derrotados; HUD compacto con leftLife cayendo.
 *                       Mitad inferior (946..1920): cuarto de Zach con ondas de dolor
 *                       rojas sincronizadas a cada zarpazo.
 */

const INK = "#07090e";
const SLASH_PERIOD = 18;

// Partículas rojas ascendentes del Face derritiéndose (beat A).
const MELT_PARTICLES = Array.from({ length: 36 }, (_, i) => ({
  x: 300 + random(i * 5 + 2) * 480,
  y0: 620 + random(i * 11 + 3) * 340,
  r: 2 + random(i * 7 + 4) * 4,
  speed: 1.2 + random(i * 13 + 5) * 1.6,
}));

export const Scene6ZenithPain: React.FC = () => {
  const frame = useCurrentFrame();

  /* ===== Beat B: sincronización de zarpazos ===== */
  const slashElapsed = frame - 82;
  const ringP = slashElapsed >= 0 ? (slashElapsed % SLASH_PERIOD) / SLASH_PERIOD : 0;
  const slashFlash = slashElapsed >= 0 ? Math.sin(ringP * Math.PI) : 0;
  const leftLife = interpolate(frame, [82, 309], [0.7, 0.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const topShakeGlow = 0.75 + slashFlash * 0.25;

  // Ondas concéntricas de dolor (centro del pecho de Zach).
  const PAIN_CX = 510;
  const PAIN_CY = 1330;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {frame < 82 ? (
          /* ============ BEAT A — Tablero ZENITH y Face derritiéndose ============ */
          <g>
            <NesPlanetBoard worldName="ZENITH" corrupted />

            {/* Face desintegrándose con partículas rojas ascendentes */}
            <FaceRig expression="glitched_melt" scale={1.9} x={236} y={676} />

            {/* Partículas rojas ascendentes */}
            <g pointerEvents="none">
              {MELT_PARTICLES.map((p, i) => {
                const y = p.y0 - ((frame * p.speed + i * 13) % 460);
                const fade = interpolate(p.y0 - y, [0, 460], [0.9, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return (
                  <circle
                    key={`mp-${i}`}
                    cx={p.x}
                    cy={y}
                    r={p.r}
                    fill="#ef4444"
                    opacity={fade * 0.8}
                  />
                );
              })}
            </g>
          </g>
        ) : (
          /* ============ BEAT B — Pantalla dividida vertical ============ */
          <g>
            <defs>
              <clipPath id="s6-top">
                <rect x={0} y={288} width={1080} height={652} />
              </clipPath>
              <clipPath id="s6-bot">
                <rect x={0} y={946} width={1080} height={974} />
              </clipPath>
              <linearGradient id="s6-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0a0204" />
                <stop offset="60%" stopColor="#2a0509" />
                <stop offset="100%" stopColor="#4d0a10" />
              </linearGradient>
            </defs>

            {/* ============ MITAD SUPERIOR — Zenith infernal (288..940) ============ */}
            <g clipPath="url(#s6-top)">
              <rect x={0} y={288} width={1080} height={652} fill="url(#s6-sky)" />

              {/* Llamas rugiendo */}
              <NesFireLayers y={940} width={1080} height={280} intensity={1.2} />

              {/* Suelo infernal carmesí */}
              <NesGroundFloor variant="hell_crimson" y={900} width={1080} height={120} />

              {/* Kaijus derrotados oscurecidos */}
              <g transform="translate(232 565) rotate(-24) translate(-232 -565)" opacity={0.32}>
                <MothraRig scale={0.75} x={30} y={430} />
              </g>
              <g transform="translate(174 646) rotate(-60) translate(-174 -646)" opacity={0.3}>
                <SolomonRig wingsOpen scale={0.8} x={-10} y={470} />
              </g>
              <g transform="translate(832 696) rotate(16) translate(-832 -696)" opacity={0.3}>
                <AnguirusRig scale={0.8} x={640} y={560} />
              </g>

              {/* RED forma final colosal atacando con furia */}
              <g opacity={topShakeGlow}>
                <RedMonsterRig
                  mode="final_form"
                  facing="right"
                  scale={1.15}
                  x={120}
                  y={342}
                  auraIntensity={1}
                />
              </g>

              {/* HUD compacto */}
              <NesBattleHud
                x={80}
                y={300}
                width={820}
                leftLabel="TEAM"
                rightLabel="RED"
                levelText="ZENITH"
                leftPower={0.5}
                leftLife={leftLife}
                rightPower={0.9}
                rightLife={0.95}
              />
            </g>

            {/* Barra divisoria carmesí luminosa */}
            <rect x={0} y={936} width={1080} height={14} fill="#0a0204" />
            <rect x={0} y={938} width={1080} height={4} fill="#dc2626" />
            <rect x={0} y={944} width={1080} height={6} fill="#7f1d1d" />
            <rect x={0} y={938} width={1080} height={4} fill="#ef4444" opacity={0.5 + slashFlash * 0.5} />

            {/* ============ MITAD INFERIOR — Cuarto de Zach (946..1920) ============ */}
            <g clipPath="url(#s6-bot)">
              {/* Cuarto ajustado al panel inferior */}
              <g transform="translate(0, 720)">
                <ZachRoomBackdrop
                  timeOfDay="red_glow"
                  showLaptop
                  laptopText="CAPTURING: ZENITH"
                />
              </g>

              {/* Consola NES a la izquierda del escritorio (laptop a la derecha) */}
              <NesConsoleSetup x={140} y={1610} scale={0.7} powerOn />

              {/* Cables serpenteantes desde la consola */}
              <path
                d="M 320 1660 C 380 1700, 480 1680, 620 1740"
                stroke="#111827"
                strokeWidth={6}
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M 280 1660 C 240 1720, 180 1740, 120 1700"
                stroke="#18181b"
                strokeWidth={5}
                fill="none"
                strokeLinecap="round"
              />

              {/* Silla de Zach */}
              <g>
                <rect x={390} y={1720} width={180} height={40} rx={8} fill="#4b3222" stroke={INK} strokeWidth={5} />
                <rect x={396} y={1750} width={20} height={150} fill="#352116" stroke={INK} strokeWidth={4} />
                <rect x={544} y={1750} width={20} height={150} fill="#352116" stroke={INK} strokeWidth={4} />
                <rect x={376} y={1900} width={208} height={30} rx={8} fill="#4b3222" stroke={INK} strokeWidth={5} />
              </g>

              {/* Zach paralizado sufriendo */}
              <HumanBase
                preset="zach"
                pose="paralyzed_pain"
                emotion="agony_paralyzed"
                facing="right"
                scale={1.5}
                x={240}
                y={880}
                showContactShadow
                rimLightColor="#ef4444"
              />

              {/* Ondas concéntricas de dolor rojo sincronizadas a cada zarpazo */}
              <g pointerEvents="none">
                {[0, 1, 2].map((k) => {
                  const p = (((ringP - k / 3) % 1) + 1) % 1;
                  const r = interpolate(p, [0, 1], [40, 220], {
                    easing: Easing.out(Easing.cubic),
                  });
                  const op = interpolate(p, [0, 0.2, 1], [0, 0.7, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });
                  return (
                    <circle
                      key={`wave-${k}`}
                      cx={PAIN_CX}
                      cy={PAIN_CY}
                      r={r}
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth={4 + k * 2}
                      opacity={op}
                    />
                  );
                })}
                {/* Núcleo de dolor pulsante */}
                <circle
                  cx={PAIN_CX}
                  cy={PAIN_CY}
                  r={14 + slashFlash * 14}
                  fill="#ef4444"
                  opacity={0.4 + slashFlash * 0.5}
                />
              </g>

              {/* Flash rojo ambiental del panel inferior */}
              <rect
                x={0}
                y={946}
                width={1080}
                height={974}
                fill="#dc2626"
                opacity={slashFlash * 0.16}
              />
            </g>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
