import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { SonicExeRig } from "../components/stock/SonicExeRig";
import {
  CharacterSelectPanel,
  GenesisHudBar,
  GreenHillCorruptBg,
} from "../components/stock/SonicExeProps";
import { TailsRig } from "../components/stock/SonicVictimsRigs";

/**
 * Scene2SelectTailsHill (frames locales 0–377 | globales 975–1352, 32.50s–45.05s)
 * "Selección de Víctimas y Hill Act 1 (Tails)".
 *
 *  - Beat 1 (0–130): pantalla de selección (TAILS → KNUCKLES → ROBOTNIK → TAILS).
 *  - Beat 2 (130–245): Hill Act 1 con Green Hill corrupto + Tails afligido.
 *  - Beat 3 (245–330): Sonic.exe persiguiendo a Tails en fuga.
 *  - Beat 4 (330–377): corte a negro con "YOU'RE TOO SLOW".
 */

// Ceniza y hojas secas carmesí en primer plano (deterministas).
const ASH_FLAKES = Array.from({ length: 22 }, (_, i) => ({
  x: random(i * 3 + 1) * 1080,
  y0: random(i * 7 + 2) * 1300,
  r: 2 + random(i * 5 + 3) * 3,
  speed: 0.6 + random(i * 11 + 4) * 1.8,
  phase: random(i * 13 + 5) * 400,
}));

// Barras de estática de la pantalla de selección.
const SELECT_GLITCH = Array.from({ length: 5 }, (_, i) => ({
  y: 400 + random(i * 19 + 3) * 900,
  w: 300 + random(i * 23 + 5) * 600,
  x: random(i * 29 + 7) * 400,
}));

export const Scene2SelectTailsHill: React.FC = () => {
  const frame = useCurrentFrame();

  // ---------------------------------------------------------------- Beat 1
  let selectedIndex: 0 | 1 | 2 = 0;
  if (frame >= 55 && frame < 85) selectedIndex = 1;
  else if (frame >= 85 && frame < 110) selectedIndex = 2;
  const lockedMask: [boolean, boolean, boolean] =
    frame >= 110 ? [false, true, true] : [false, false, false];
  const lockFlash = interpolate(frame, [110, 116, 130], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const selectOpacity = interpolate(frame, [0, 12, 120, 145], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ---------------------------------------------------------------- Beat 2
  const hillOpacity = interpolate(frame, [130, 148], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dread = interpolate(frame, [130, 330], [0.35, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scrollX = frame * 3;

  // Tails: camina afligido (Beat 2) → huye volando (Beat 3).
  const tailsX2 = interpolate(frame, [130, 245], [380, 620], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tailsX3 = interpolate(frame, [245, 330], [620, 950], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tailsY3 = interpolate(frame, [245, 330], [1040, 880], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tailsState = frame < 245 ? "sad_walk" : "terror_run";
  const tailsX = frame < 245 ? tailsX2 : tailsX3;
  const tailsY = frame < 245 ? 1040 : tailsY3;

  // ---------------------------------------------------------------- Beat 3
  const exeMode = frame < 280 ? "floating_classic" : "chase_smoke";
  const exeX = interpolate(frame, [245, 330], [40, 620], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exeY = interpolate(frame, [245, 330], [780, 950], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exeOpacity = interpolate(frame, [245, 262], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ---------------------------------------------------------------- Beat 4
  const blackIn = interpolate(frame, [330, 340], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tooSlowOpacity = interpolate(frame, [338, 352], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* ================================================================
            CAPA A (Beat 1): pantalla de selección oscura de 16 bits.
        ================================================================= */}
        <g opacity={selectOpacity}>
          <rect x="0" y="0" width="1080" height="1920" fill="#05070d" />
          {/* Rejilla retro tenue de fondo */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((i) => (
            <line
              key={`v${i}`}
              x1={90 + i * 80}
              y1="0"
              x2={90 + i * 80}
              y2="1920"
              stroke="#0d1220"
              strokeWidth="1.5"
              opacity="0.6"
            />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map(
            (i) => (
              <line
                key={`h${i}`}
                x1="0"
                y1={200 + i * 110}
                x2="1080"
                y2={200 + i * 110}
                stroke="#0d1220"
                strokeWidth="1.5"
                opacity="0.55"
              />
            )
          )}
          <defs>
            <radialGradient id="selGlow" cx="50%" cy="30%" r="60%">
              <stop offset="0%" stopColor="#dc2626" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="1080" height="1920" fill="url(#selGlow)" />
          {/* Silueta fantasma tenue detrás del panel */}
          <g opacity="0.12">
            <SonicExeRig mode="floating_classic" x={540} y={1520} scale={1.1} facing="right" />
          </g>

          <CharacterSelectPanel
            selectedIndex={selectedIndex}
            lockedMask={lockedMask}
            y={490}
          />

          {/* Destello rojo al bloquear la selección en TAILS */}
          {lockFlash > 0.01 ? (
            <rect
              x="0"
              y="0"
              width="1080"
              height="1920"
              fill="#dc2626"
              opacity={lockFlash * 0.32}
            />
          ) : null}

          {/* Estática del menú */}
          {SELECT_GLITCH.map((g, i) => {
            const on = random(Math.floor(frame / 4) + i * 7 + 2) > 0.7 ? 1 : 0;
            return (
              <rect
                key={i}
                x={g.x}
                y={g.y}
                width={g.w}
                height={4}
                fill="#38bdf8"
                opacity={on * 0.22}
              />
            );
          })}
        </g>

        {/* ================================================================
            CAPA B (Beats 2–3): Hill Act 1 con Green Hill corrupto.
        ================================================================= */}
        <g opacity={hillOpacity}>
          <GreenHillCorruptBg
            dreadLevel={dread}
            scrollX={scrollX}
            showDeadAnimals
          />
          <GenesisHudBar
            character="TAILS"
            timeText="0:42"
            rings={0}
            lives={3}
            topY={316}
          />

          {/* Tails afligido / huyendo */}
          <TailsRig
            state={tailsState}
            x={tailsX}
            y={tailsY}
            scale={1.15}
            facing="right"
          />

          {/* Sonic.exe descendiendo en persecución (Beat 3) */}
          <g opacity={exeOpacity}>
            <SonicExeRig
              mode={exeMode}
              x={exeX}
              y={exeY}
              scale={1.25}
              facing="right"
            />
          </g>

          {/* Ceniza y hojas secas en primer plano */}
          {ASH_FLAKES.map((f, i) => {
            const y = 1300 - ((frame * f.speed + f.phase) % 1500);
            const sway = Math.sin(frame * 0.04 + i) * 30;
            return (
              <ellipse
                key={i}
                cx={f.x + sway}
                cy={y}
                rx={f.r}
                ry={f.r * 0.6}
                fill={i % 2 === 0 ? "#7f1d1d" : "#6b4a2a"}
                opacity={0.4 + 0.3 * Math.abs(Math.sin(frame * 0.06 + i))}
              />
            );
          })}

          {/* Humo negro avanzando en primer plano (Beat 3) */}
          <g opacity={exeOpacity}>
            {[0, 1, 2].map((i) => {
              const sx = interpolate(
                frame,
                [245, 330],
                [-120 - i * 120, 1080],
                {
                  easing: Easing.inOut(Easing.cubic),
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }
              );
              return (
                <ellipse
                  key={i}
                  cx={sx}
                  cy={1150 + i * 90}
                  rx={200 + i * 80}
                  ry={140}
                  fill="#05050a"
                  opacity={0.4}
                />
              );
            })}
          </g>
        </g>

        {/* ================================================================
            CAPA C (Beat 4): corte a negro + "YOU'RE TOO SLOW".
        ================================================================= */}
        <g opacity={blackIn}>
          <rect x="0" y="0" width="1080" height="1920" fill="#020205" />
          {/* Humo oscuro flotando */}
          {[0, 1, 2, 3].map((i) => {
            const dx = Math.sin(frame * 0.02 + i * 1.8) * 40;
            return (
              <ellipse
                key={i}
                cx={200 + i * 240 + dx}
                cy={700 + i * 220}
                rx={240}
                ry={170}
                fill="#08070e"
                opacity={0.5}
              />
            );
          })}
        </g>

        {/* Texto YOU'RE TOO SLOW + ojos rojos detrás (Beat 4) */}
        <g opacity={tooSlowOpacity}>
          {/* Ojos rojos diminutos brillando detrás del texto */}
          {[-90, 90].map((ox) => {
            const pulse = 0.55 + 0.45 * Math.abs(Math.sin(frame * 0.14 + ox));
            return (
              <g key={ox}>
                <circle cx={540 + ox} cy={720} r={14} fill="#dc2626" opacity={0.25 * pulse} />
                <circle cx={540 + ox} cy={720} r={5} fill="#ff2a2a" opacity={pulse} />
              </g>
            );
          })}

          <text
            x="540"
            y="796"
            textAnchor="middle"
            fontFamily="Impact, 'Arial Black', sans-serif"
            fontSize="96"
            fontWeight="900"
            letterSpacing="4"
            fill="#f8fafc"
            stroke="#7f1d1d"
            strokeWidth="12"
            paintOrder="stroke"
            strokeLinejoin="round"
          >
            YOU&apos;RE TOO SLOW
          </text>
          <text
            x="540"
            y="840"
            textAnchor="middle"
            fontFamily="Consolas, monospace"
            fontSize="26"
            fontWeight="700"
            letterSpacing="8"
            fill="#dc2626"
            stroke="#020205"
            strokeWidth="6"
            paintOrder="stroke"
            strokeLinejoin="round"
          >
            — HILL ACT 1 —
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
