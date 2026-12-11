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
  RobotnikCandleHallway,
} from "../components/stock/SonicExeProps";
import { RobotnikRig } from "../components/stock/SonicVictimsRigs";

/**
 * Scene4RobotnikIamGod (frames locales 0–247 | globales 1598–1845, 53.27s–61.50s)
 * "El Pasillo de Robotnik y I AM GOD.".
 *
 *  - Beat 1 (0–115): pasillo oscuro de 3 capas con velas rojas -> azules,
 *                     Robotnik (sweat_panic) avanzando apresurado + ceniza violeta.
 *  - Beat 2 (115–176): Sonic.exe (chase_smoke) emerge del arco oscuro con humo
 *                      negro, deteniendo a Robotnik, acercamiento lento 1.0 -> 1.25x.
 *  - Beat 3 (176–247): CLÍMAX "I AM GOD." — corte dramático a negro + close-up
 *                      extremo sincronizado con iamgod_boom (frame local ~184).
 *
 * CERO screen shake: solo zooms/paneos suaves con Easing.inOut(Easing.cubic).
 */

// Partículas violetas/ceniza de primer plano (deterministas).
const VIOLET_ASH = Array.from({ length: 26 }, (_, i) => ({
  x: random(i * 3 + 1) * 1080,
  y0: random(i * 7 + 2) * 1300,
  r: 1.5 + random(i * 5 + 3) * 3,
  speed: 0.5 + random(i * 11 + 4) * 1.5,
  phase: random(i * 13 + 5) * 400,
  violet: i % 3 === 0,
}));

// Barras de estática carmesí para el clímax (Beat 3).
const CRIMSON_STATIC = Array.from({ length: 12 }, (_, i) => ({
  x: random(i * 17 + 3) * 960,
  y: random(i * 23 + 5) * 1860,
  w: 80 + random(i * 29 + 7) * 260,
  h: 3 + random(i * 31 + 11) * 7,
}));

/** Transform de cámara: zoom/pan suave anclado a un punto focal. */
const camera = (fx: number, fy: number, s: number): string =>
  `translate(${fx}, ${fy}) scale(${s}) translate(${-fx}, ${-fy})`;

export const Scene4RobotnikIamGod: React.FC = () => {
  const frame = useCurrentFrame();

  // ---------------------------------------------------------------- Beat 1
  // Velas rojas -> azul espectral (cruza 0.5 alrededor del frame 75).
  const flameBlue = interpolate(frame, [40, 110], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Robotnik avanza apresurado de izquierda a derecha.
  const robotnikX = interpolate(frame, [0, 115], [130, 520], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ---------------------------------------------------------------- Beat 2
  // Acercamiento lento de cámara (1.0 -> 1.25x) hacia el arco oscuro.
  const zoom2 = interpolate(frame, [115, 176], [1, 1.25], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exeOpacity = interpolate(frame, [115, 135], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exeScale = interpolate(frame, [115, 176], [0.8, 1.3], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exeY = interpolate(frame, [115, 176], [1010, 930], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const emergeFlash =
    frame >= 138 && frame <= 152
      ? interpolate(frame, [138, 141, 148, 152], [0, 0.3, 0.14, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // ---------------------------------------------------------------- Beat 3
  const cutBlack = interpolate(frame, [176, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const closeupScale = interpolate(frame, [176, 247], [1.45, 1.62], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const closeupOpacity = interpolate(frame, [178, 186], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Destello de impacto sincronizado con iamgod_boom (frame local 184).
  const boomFlash =
    frame >= 184 && frame <= 196
      ? interpolate(frame, [184, 186, 190, 196], [0, 0.8, 0.25, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* ================================================================
            CAPA A (Beats 1–2): pasillo oscuro + Robotnik + Sonic.exe emergiendo.
        ================================================================= */}
        <g transform={camera(540, 930, zoom2)}>
          {/* Escenario denso de 3 capas: pasillo gótico con velas */}
          <RobotnikCandleHallway flameBlue={flameBlue} />

          {/* Robotnik sudando en pánico, avanzando y luego detenido */}
          <RobotnikRig
            state="sweat_panic"
            x={robotnikX}
            y={1018}
            scale={1.1}
            facing="right"
          />

          {/* Sonic.exe emergiendo del arco oscuro rodeado de humo negro */}
          <g opacity={exeOpacity}>
            <SonicExeRig
              mode="chase_smoke"
              x={470}
              y={exeY}
              scale={exeScale}
              facing="left"
            />
          </g>

          {/* Humo negro extra envolviendo la aparición */}
          <g opacity={exeOpacity}>
            {[0, 1, 2].map((i) => {
              const sx =
                470 + Math.sin(frame * 0.05 + i * 2.1) * (40 + i * 30);
              return (
                <ellipse
                  key={i}
                  cx={sx}
                  cy={930 + i * 60}
                  rx={180 + i * 50}
                  ry={150}
                  fill="#05050a"
                  opacity={0.4}
                />
              );
            })}
          </g>
        </g>

        {/* Destello carmesí sutil al consumarse la aparición (Beat 2) */}
        {emergeFlash > 0.004 ? (
          <rect
            x="0"
            y="0"
            width="1080"
            height="1920"
            fill="#7f1d1d"
            opacity={emergeFlash}
          />
        ) : null}

        {/* HUD 16-bit ROBOTNIK (fuera del zoom, siempre legible) */}
        <GenesisHudBar
          character="ROBOTNIK"
          score={0}
          timeText="6:66"
          rings={0}
          lives={1}
          topY={316}
          livesY={1106}
        />

        {/* Partículas violetas/ceniza en primer plano */}
        {VIOLET_ASH.map((p, i) => {
          const y = 1300 - ((frame * p.speed + p.phase) % 1500);
          const sway = Math.sin(frame * 0.04 + i) * 24;
          return (
            <circle
              key={i}
              cx={p.x + sway}
              cy={y}
              r={p.r}
              fill={p.violet ? "#a78bfa" : "#6b7280"}
              opacity={0.28 + 0.26 * Math.abs(Math.sin(frame * 0.06 + i))}
            />
          );
        })}

        {/* ================================================================
            CAPA B (Beat 3): pantalla negra absoluta + close-up I AM GOD.
        ================================================================= */}
        <g opacity={cutBlack}>
          {/* Negro absoluto */}
          <rect x="0" y="0" width="1080" height="1920" fill="#000000" />

          {/* Venas/estática carmesí sutil en los bordes */}
          <g opacity={closeupOpacity * 0.5}>
            {CRIMSON_STATIC.map((s, i) => {
              const on =
                random(Math.floor(frame / 4) + i * 13 + 2) > 0.55 ? 1 : 0;
              return (
                <rect
                  key={i}
                  x={s.x}
                  y={s.y}
                  width={s.w}
                  height={s.h}
                  fill="#7f1d1d"
                  opacity={on * 0.3}
                />
              );
            })}
            {/* Venas curvas de corrupción en las esquinas */}
            <path
              d="M -20 300 C 90 340, 150 470, 120 620"
              stroke="#991b1b"
              strokeWidth="4"
              fill="none"
              opacity="0.5"
            />
            <path
              d="M 1100 360 C 1010 420, 960 560, 990 700"
              stroke="#991b1b"
              strokeWidth="4"
              fill="none"
              opacity="0.5"
            />
            <path
              d="M -20 1560 C 80 1500, 140 1380, 120 1240"
              stroke="#991b1b"
              strokeWidth="4"
              fill="none"
              opacity="0.45"
            />
            <path
              d="M 1100 1480 C 1020 1530, 950 1640, 980 1760"
              stroke="#991b1b"
              strokeWidth="4"
              fill="none"
              opacity="0.45"
            />
          </g>
        </g>

        {/* Sonic.exe close-up extremo llenando la Zona Segura */}
        <g opacity={closeupOpacity}>
          <SonicExeRig
            mode="iamgod_closeup"
            x={540}
            y={765}
            scale={closeupScale}
            facing="right"
            showIamGodText
            bloodIntensity={1}
          />
        </g>

        {/* Destello de impacto sincronizado con iamgod_boom */}
        {boomFlash > 0.004 ? (
          <rect
            x="0"
            y="0"
            width="1080"
            height="1920"
            fill="#dc2626"
            opacity={boomFlash * 0.5}
          />
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
