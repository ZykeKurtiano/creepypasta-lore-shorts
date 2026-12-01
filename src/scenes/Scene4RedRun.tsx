import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { GodzillaRig } from "../components/stock/GodzillaKaijuRigs";
import { RedMonsterRig } from "../components/stock/RedMonsterRig";
import { HumanBase } from "../components/stock/HumanBase";
import {
  CartridgeStack,
  CrtTelevision,
  NesBattleHud,
  NesConsoleSetup,
  NesFireLayers,
  NesGroundFloor,
  NesPlanetBoard,
  ZachRoomBackdrop,
} from "../components/stock/NesGodzillaProps";
import { FONT_MONO } from "../components/SafeZone";

/**
 * Scene4RedRun (frames globales 1614..2392, local 778 frames = 25.93 s):
 *  - Beat A (0..225):   Máscara tribal roja pulsando sobre el mapa oscuro y HUD
 *                       de batalla (0..95); la barra de vida desaparece bruscamente
 *                       dejando cielo negro puro y HUD RUN (95..225) con el suelo
 *                       agrietado empezando a desplazarse y las llamas rugiendo.
 *  - Beat B (225..530): La Persecución de RED: llamas de 3 capas + cenizas, suelo
 *                       desplazándose a gran velocidad, Godzilla huyendo en pánico
 *                       y RED emergiendo desde la izquierda en chase_run (con un
 *                       breve roar_unhinge en 310..375).
 *  - Beat C (530..625): Zach escapa e insulta frente a su CRT (bocadillo retro).
 *  - Beat D (625..778): Macro-zoom 2.5x a la cabeza de RED en stare_viewer.
 */

const INK = "#07090e";

// Zoom cinematográfico suave hacia un punto (cx, cy) con factor s (SIN shake).
const zoomTo = (s: number, cx: number, cy: number): string =>
  `translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`;

// Cenizas deterministas del primer plano (beat B) que vuelan hacia atrás.
const ASH = Array.from({ length: 30 }, (_, i) => ({
  x0: random(i * 7 + 1) * 1080,
  y0: 500 + random(i * 11 + 3) * 640,
  r: 2 + random(i * 5 + 2) * 4,
  speed: 8 + random(i * 13 + 4) * 14,
  drift: 0.6 + random(i * 17 + 5) * 1.2,
}));

// Polvo atmosférico determinista para el cuarto de Zach (beat C).
const ROOM_DUST = Array.from({ length: 20 }, (_, i) => ({
  x: random(i * 3 + 2) * 1080,
  y0: 640 + random(i * 7 + 4) * 640,
  r: 1.4 + random(i * 5 + 3) * 2.2,
  speed: 0.4 + random(i * 9 + 4) * 0.8,
  phase: random(i * 13 + 5) * 500,
}));

// Ícono de máscara tribal roja reutilizable (beat A y remate visual).
const TribalMask: React.FC<{ pulse: number; scale?: number }> = ({
  pulse,
  scale = 1,
}) => (
  <g transform={`translate(540 960) scale(${scale * pulse})`}>
    <path
      d="M 0 -150
         C 95 -150, 160 -78, 160 0
         C 160 92, 95 150, 0 150
         C -95 150, -160 92, -160 0
         C -160 -78, -95 -150, 0 -150 Z"
      fill="#991b1b"
      stroke="#450a0a"
      strokeWidth={8}
    />
    <path d="M -120 -40 L -40 -40 L -80 -10 Z" fill="#1f0306" />
    <path d="M 40 -40 L 120 -40 L 80 -10 Z" fill="#1f0306" />
    <path d="M -95 -70 L -40 -86 L -46 -50 Z" fill="#fde047" />
    <path d="M 40 -86 L 95 -70 L 46 -50 Z" fill="#fde047" />
    <path d="M -8 -30 L 8 -30 L 0 20 Z" fill="#1f0306" />
    <path d="M -96 66 L 0 96 L 96 66 L 0 78 Z" fill="#1f0306" />
    <path d="M -70 72 L 0 96 L 70 72 L 0 82 Z" fill="#dc2626" />
  </g>
);

export const Scene4RedRun: React.FC = () => {
  const frame = useCurrentFrame();

  /* ===== Beat A: máscara (0..95) → RUN (95..225) ===== */
  const maskPulse = 1 + Math.sin(frame * 0.22) * 0.12;
  const maskGlow = 0.55 + Math.sin(frame * 0.45) * 0.35;
  const beatAScroll = frame * 6;

  /* ===== Beat B: persecución (225..530) ===== */
  const chaseScroll = frame * 18;
  const godzillaX = 610 + (Math.sin(frame * 0.5) * 0.5 + 0.5) * 90;
  const redEnterX = interpolate(frame, [225, 305], [-280, 70], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const redX = frame < 305 ? redEnterX : 70 + Math.sin(frame * 0.22) * 8;
  const redMode = frame >= 310 && frame <= 375 ? "roar_unhinge" : "chase_run";

  /* ===== Beat C: Zach insulta frente a su CRT (530..625) ===== */
  const zachEmotion = frame < 585 ? "nostalgic_smile" : "unease";

  /* ===== Beat D: macro-zoom 2.5x a la cabeza de RED (625..778) ===== */
  const RED_SCALE = 1.7;
  const RED_X = -210;
  const RED_Y = 610;
  const HEAD_X = RED_X + 443 * RED_SCALE;
  const HEAD_Y = RED_Y + 205 * RED_SCALE;
  const zoom = interpolate(frame, [625, 778], [1, 2.5], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stareProgress = interpolate(frame, [625, 705], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {frame < 95 ? (
          /* ============ BEAT A.1 — Máscara tribal sobre mapa oscuro ============ */
          <g>
            <NesPlanetBoard worldName="ENTROPY" corrupted />

            {/* Barra de vida / HUD de batalla que desaparecerá bruscamente */}
            <NesBattleHud
              x={80}
              y={300}
              width={820}
              leftLabel="GODZILLA"
              rightLabel="???"
              levelText="LEVEL ??"
              leftPower={0.7}
              leftLife={0.55}
              rightPower={0.95}
              rightLife={0.98}
            />

            {/* Máscara tribal roja pulsando */}
            <g opacity={maskGlow}>
              <TribalMask pulse={maskPulse} scale={1.05} />
            </g>
          </g>
        ) : frame < 225 ? (
          /* ============ BEAT A.2 — Cielo negro puro + RUN ============ */
          <g>
            {/* Cielo negro puro */}
            <rect x={0} y={0} width={1080} height={1080} fill="#020204" />

            {/* Llamas rugiendo detrás del suelo */}
            <NesFireLayers y={1085} width={1080} height={380} intensity={1.1} />

            {/* Suelo agrietado empezando a desplazarse */}
            <NesGroundFloor
              variant="rock_cracked"
              y={1080}
              width={1080}
              height={840}
              scrollX={beatAScroll}
            />

            {/* HUD modo RUN (palabra blanca pixelada) */}
            <NesBattleHud mode="run" x={80} y={305} width={820} />
          </g>
        ) : frame < 530 ? (
          /* ============ BEAT B — La Persecución de RED ============ */
          <g>
            {/* Cielo infernal negro-carmesí */}
            <defs>
              <linearGradient id="s4b-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#070305" />
                <stop offset="55%" stopColor="#1c0507" />
                <stop offset="100%" stopColor="#3a090d" />
              </linearGradient>
            </defs>
            <rect x={0} y={0} width={1080} height={1920} fill="url(#s4b-sky)" />

            {/* HUD RUN persistente sobre el cielo negro superior */}
            <NesBattleHud mode="run" x={80} y={305} width={820} />

            {/* Llamas de 3 capas rugiendo */}
            <NesFireLayers y={1085} width={1080} height={400} intensity={1.25} />

            {/* Suelo agrietado desplazándose velozmente */}
            <NesGroundFloor
              variant="rock_cracked"
              y={1080}
              width={1080}
              height={840}
              scrollX={chaseScroll}
            />

            {/* Godzilla huyendo en pánico hacia la derecha */}
            <GodzillaRig
              mode="run_panic"
              facing="right"
              scale={1.35}
              x={godzillaX}
              y={553}
            />

            {/* RED irrumpiendo desde la izquierda (4 patas + cola azotando) */}
            <RedMonsterRig
              mode={redMode}
              facing="right"
              scale={1.05}
              x={redX}
              y={571}
            />

            {/* Cenizas volando en primer plano */}
            <g pointerEvents="none">
              {ASH.map((a, i) => {
                const x =
                  (((a.x0 - frame * a.speed) % 1080) + 1080) % 1080;
                const y = a.y0 - ((frame * a.drift + i * 47) % 340);
                return (
                  <rect
                    key={`ash-${i}`}
                    x={x}
                    y={y}
                    width={a.r}
                    height={a.r * 0.7}
                    fill={i % 2 === 0 ? "#fb923c" : "#fca5a5"}
                    opacity={0.55}
                  />
                );
              })}
            </g>
          </g>
        ) : frame < 625 ? (
          /* ============ BEAT C — Zach escapa e insulta frente a su CRT ============ */
          <g>
            {/* Cuarto oscuro de Zach bajo luz roja */}
            <ZachRoomBackdrop timeOfDay="red_glow" showLaptop={false} />

            {/* Televisor CRT al fondo mostrando bloques de glitch */}
            <CrtTelevision x={190} y={430} width={700} height={500} screenGlow="#450a0a">
              <g>
                <rect x={48} y={44} width={604} height={378} fill="#0a0305" />
                {[0, 1, 2, 3, 4].map((r) =>
                  [0, 1, 2, 3, 4, 5, 6].map((c) => (
                    <rect
                      key={`gl-${r}-${c}`}
                      x={60 + c * 82}
                      y={56 + r * 70}
                      width={72}
                      height={60}
                      fill={(r * 3 + c) % 3 === 0 ? "#7f1d1d" : (r * 5 + c) % 3 === 1 ? "#1f0306" : "#dc2626"}
                      opacity={0.5 + 0.4 * Math.abs(Math.sin(frame * 0.3 + r + c))}
                    />
                  ))
                )}
              </g>
            </CrtTelevision>

            {/* Consola NES y pila de cartuchos */}
            <NesConsoleSetup x={620} y={990} scale={0.7} powerOn />
            <CartridgeStack x={84} y={900} scale={0.7} />

            {/* Silla y Zach jugando */}
            <g>
              <rect x={330} y={1290} width={172} height={40} rx={8} fill="#4b3222" stroke={INK} strokeWidth={5} />
              <rect x={336} y={1318} width={20} height={176} fill="#352116" stroke={INK} strokeWidth={4} />
              <rect x={476} y={1318} width={20} height={176} fill="#352116" stroke={INK} strokeWidth={4} />
              <rect x={316} y={1486} width={200} height={42} rx={8} fill="#4b3222" stroke={INK} strokeWidth={5} />
              <rect x={326} y={1528} width={20} height={332} fill="#352116" stroke={INK} strokeWidth={4} />
              <rect x={486} y={1528} width={20} height={332} fill="#352116" stroke={INK} strokeWidth={4} />
            </g>

            <g transform="translate(80, 940)">
              <HumanBase
                preset="zach"
                pose="sit_play_nes"
                emotion={zachEmotion as "nostalgic_smile" | "unease"}
                facing="right"
                scale={1.55}
                x={0}
                y={0}
                showContactShadow
                rimLightColor="#dc2626"
              />
            </g>

            {/* Bocadillo retro discreto arriba */}
            <g transform="translate(0, 340)">
              <rect x={330} y={0} width={420} height={86} rx={14} fill="#0c0807" stroke="#dc2626" strokeWidth={4} />
              <path d="M 500 86 L 520 116 L 556 88 Z" fill="#0c0807" stroke="#dc2626" strokeWidth={4} />
              <text
                x={540}
                y={56}
                textAnchor="middle"
                fill="#fef08a"
                fontFamily={FONT_MONO}
                fontWeight={900}
                fontSize={38}
                letterSpacing={2}
              >
                ¡TOMA ESO!
              </text>
            </g>

            {/* Polvo rojizo en primer plano */}
            <g pointerEvents="none">
              {ROOM_DUST.map((d, i) => {
                const y = d.y0 - ((frame * d.speed + d.phase) % 500);
                return (
                  <circle
                    key={`rd-${i}`}
                    cx={d.x}
                    cy={y}
                    r={d.r}
                    fill="#fca5a5"
                    opacity={0.1 + 0.2 * Math.abs(Math.sin(frame * 0.05 + i))}
                  />
                );
              })}
            </g>
          </g>
        ) : (
          /* ============ BEAT D — Macro-zoom 2.5x: RED mira fijamente ============ */
          <g transform={zoomTo(zoom, HEAD_X, HEAD_Y)}>
            {/* Marco CRT infernal */}
            <rect x={-60} y={-60} width={1200} height={2040} rx={40} fill="#060405" stroke="#3f0a0d" strokeWidth={10} />
            <rect x={-20} y={-20} width={1120} height={1960} rx={28} fill="#0a0305" />

            {/* Llamas tenues al fondo */}
            <NesFireLayers y={1460} width={1080} height={320} intensity={0.7} />

            {/* RED mirando directamente al espectador */}
            <RedMonsterRig
              mode="stare_viewer"
              facing="right"
              scale={RED_SCALE}
              x={RED_X}
              y={RED_Y}
              stareProgress={stareProgress}
              auraIntensity={0.9}
            />

            {/* Scanlines CRT */}
            <g pointerEvents="none" opacity={0.16}>
              {Array.from({ length: 130 }).map((_, i) => (
                <line
                  key={`scan-${i}`}
                  x1={0}
                  y1={i * 15}
                  x2={1080}
                  y2={i * 15}
                  stroke="#ffffff"
                  strokeWidth={2}
                />
              ))}
            </g>

            {/* Viñeta CRT */}
            <rect
              x={0}
              y={0}
              width={1080}
              height={1920}
              fill="url(#s4d-vig)"
            />
            <defs>
              <radialGradient id="s4d-vig" cx="50%" cy="45%" r="75%">
                <stop offset="55%" stopColor="rgba(0,0,0,0)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0.72)" />
              </radialGradient>
            </defs>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
