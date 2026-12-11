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
  GenesisHudBar,
  YouCantRunStage,
} from "../components/stock/SonicExeProps";
import { KnucklesRig } from "../components/stock/SonicVictimsRigs";

/**
 * Scene3KnucklesMetalRun (frames locales 0–246 | globales 1352–1598, 45.05s–53.25s)
 * "YOU CAN'T RUN — Knuckles sobre el Suelo Metálico".
 *
 *  - Beat 1 (0–110): Knuckles entra desde humo negro corriendo desesperado.
 *  - Beat 2 (110–185): Sonic.exe (chase_smoke) aparece; Knuckles golpea;
 *                      Sonic.exe se desvanece en teletransporte.
 *  - Beat 3 (185–246): Sonic.exe (floating_classic) reaparece detrás con
 *                      zoom suave 1.0 → 1.32x y humo negro envolviendo bordes.
 */

// Chispas rojas de primer plano (deterministas).
const RED_SPARKS = Array.from({ length: 20 }, (_, i) => ({
  x: random(i * 3 + 1) * 1080,
  y0: random(i * 7 + 2) * 1400,
  r: 2 + random(i * 5 + 3) * 3,
  speed: 0.8 + random(i * 11 + 4) * 2.2,
  phase: random(i * 13 + 5) * 400,
}));

// Barras de estática oscura.
const DARK_STATIC = Array.from({ length: 5 }, (_, i) => ({
  y: 360 + random(i * 17 + 3) * 950,
  w: 300 + random(i * 23 + 5) * 620,
  x: random(i * 29 + 7) * 400,
}));

const camera = (fx: number, fy: number, s: number): string =>
  `translate(${fx}, ${fy}) scale(${s}) translate(${-fx}, ${-fy})`;

export const Scene3KnucklesMetalRun: React.FC = () => {
  const frame = useCurrentFrame();

  // Escenario con scroll rápido (el suelo metálico corre bajo Knuckles).
  const scrollX = frame * 6;

  // ---------------------------------------------------------------- Beat 1
  const knucklesX = interpolate(frame, [0, 110], [120, 520], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const knucklesIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ---------------------------------------------------------------- Beat 2
  const exe2Opacity = interpolate(
    frame,
    [110, 125, 170, 185],
    [0, 1, 1, 0.15],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const knucklesPunch = frame >= 110;

  // ---------------------------------------------------------------- Beat 3
  const zoom3 = interpolate(frame, [185, 246], [1, 1.32], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exe3Opacity = interpolate(frame, [185, 205], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const smokeEdge = interpolate(frame, [185, 246], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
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
        {/* Mundo de la escena con zoom suave en Beat 3 */}
        <g transform={camera(540, 960, zoom3)}>
          {/* Escenario industrial denso de 3 capas + banner YOU CAN'T RUN */}
          <YouCantRunStage scrollX={scrollX} showBanner />

          {/* Knuckles corriendo / golpeando */}
          <g opacity={knucklesIn}>
            <KnucklesRig
              state={knucklesPunch ? "punch_desperate" : "run_escape"}
              x={knucklesX}
              y={1036}
              scale={1.2}
              facing="right"
            />
          </g>

          {/* Sonic.exe (chase_smoke) frente a Knuckles (Beat 2) */}
          <g opacity={exe2Opacity}>
            <SonicExeRig
              mode="chase_smoke"
              x={820}
              y={980}
              scale={1.25}
              facing="left"
            />
          </g>

          {/* Sonic.exe (floating_classic) reaparece detrás de Knuckles (Beat 3) */}
          <g opacity={exe3Opacity}>
            <SonicExeRig
              mode="floating_classic"
              x={300}
              y={940}
              scale={1.35}
              facing="right"
            />
          </g>
        </g>

        {/* HUD 16-bit (fuera del zoom, siempre legible) */}
        <GenesisHudBar
          character="KNUCKLES"
          score={0}
          timeText="1:24"
          rings={0}
          lives={18}
          topY={316}
        />

        {/* Chispas rojas de primer plano */}
        {RED_SPARKS.map((s, i) => {
          const y = 1400 - ((frame * s.speed + s.phase) % 1600);
          return (
            <circle
              key={i}
              cx={s.x}
              cy={y}
              r={s.r}
              fill="#ff2a2a"
              opacity={0.5 + 0.4 * Math.abs(Math.sin(frame * 0.1 + i))}
            />
          );
        })}

        {/* Estática oscura de primer plano */}
        {DARK_STATIC.map((g, i) => {
          const on = random(Math.floor(frame / 4) + i * 5 + 3) > 0.66 ? 1 : 0;
          return (
            <rect
              key={i}
              x={g.x}
              y={g.y}
              width={g.w}
              height={4}
              fill={i % 2 === 0 ? "#dc2626" : "#06070d"}
              opacity={on * 0.3}
            />
          );
        })}

        {/* Humo negro envolviendo los bordes (transición al pasillo, Beat 3) */}
        <g opacity={smokeEdge}>
          <ellipse cx="-60" cy="960" rx="360" ry="700" fill="#04040a" />
          <ellipse cx="1140" cy="960" rx="360" ry="700" fill="#04040a" />
          <ellipse cx="540" cy="-160" rx="700" ry="360" fill="#04040a" />
          <ellipse cx="540" cy="2080" rx="700" ry="380" fill="#04040a" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
