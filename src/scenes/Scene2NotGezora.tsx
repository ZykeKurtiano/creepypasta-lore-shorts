import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { GodzillaRig, NotGezoraRig } from "../components/stock/GodzillaKaijuRigs";
import {
  NesBattleHud,
  NesGroundFloor,
} from "../components/stock/NesGodzillaProps";

/**
 * Scene2NotGezora (frames globales 699..1008, local 309 frames = 10.30 s):
 *  - Beat A (0..135):  Batalla NES 8-bit: Godzilla dispara aliento atómico
 *                      contra Gezora, cielo pixelado con montañas/edificios,
 *                      suelo rocoso y HUD clásico LEVEL 07.
 *  - Beat B (135..230): Corrupción: bloques rojos de glitch invaden el cielo y
 *                      el HUD ("???"), la paleta vira a rojo/pizarra helado e
 *                      irrumpe Not-Gezora (más alto, ojo inyectado en sangre)
 *                      mientras Godzilla retrocede.
 *  - Beat C (230..309): Macro-zoom 2.3x al ojo sangriento de Not-Gezora, con
 *                      destellos hexagonales del tablero galáctico corrupto.
 */

const INK = "#06080c";

// Estrellas deterministas del cielo pixelado.
const STARS = Array.from({ length: 54 }, (_, i) => ({
  x: random(i * 19 + 1) * 1080,
  y: 20 + random(i * 31 + 2) * 760,
  r: i % 3 === 0 ? 2.6 : 1.5,
  tw: 0.4 + random(i * 7 + 3) * 0.6,
}));

// Bloques de glitch rojos que invaden el cielo en la corrupción.
const GLITCH_BLOCKS = Array.from({ length: 42 }, (_, i) => ({
  x: random(i * 11 + 1) * 1080,
  y: 90 + random(i * 17 + 2) * 960,
  w: 22 + random(i * 23 + 3) * 62,
  h: 10 + random(i * 29 + 5) * 42,
  col: i % 3 === 0 ? "#dc2626" : i % 3 === 1 ? "#7f1d1d" : "#fca5a5",
}));

// Destellos hexagonales del tablero galáctico corrupto (beat C).
const HEX_GLINTS = Array.from({ length: 14 }, (_, i) => {
  const cx = 120 + random(i * 5 + 1) * 840;
  const cy = 300 + random(i * 13 + 2) * 900;
  const r = 34 + random(i * 17 + 3) * 46;
  const col = i % 2 === 0 ? "#38bdf8" : "#dc2626";
  return { cx, cy, r, col };
});

const hexPoints = (cx: number, cy: number, r: number): string =>
  Array.from({ length: 6 })
    .map((_, k) => {
      const a = (Math.PI / 3) * k + Math.PI / 6;
      return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
    })
    .join(" ");

const zoomTo = (s: number, cx: number, cy: number): string =>
  `translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`;

// Posición fija de Not-Gezora y su ojo (para el macro-zoom).
const GEZORA_X = 430;
const GEZORA_Y = 690;
const GEZORA_SCALE = 1.6;
const EYE_X = GEZORA_X + 178 * GEZORA_SCALE;
const EYE_Y = GEZORA_Y + 112 * GEZORA_SCALE;

export const Scene2NotGezora: React.FC = () => {
  const frame = useCurrentFrame();

  const rightLabel = frame < 135 ? "GEZORA" : "???";
  const godzillaMode = frame < 135 ? "atomic_breath" : "march";
  const godzillaX = interpolate(frame, [135, 230], [40, -50], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Corrupción: paleta roja/pizarra helado + bloques de glitch.
  const corruption = interpolate(frame, [135, 205], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const redTint = corruption * 0.5;

  // Not-Gezora irrumpe en beat B.
  const gezoraReveal = interpolate(frame, [135, 168], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Macro-zoom 2.3x al ojo en beat C.
  const zoom = interpolate(frame, [230, 309], [1, 2.3], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hexOpacity = interpolate(frame, [240, 292], [0, 0.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const mountainFill = corruption > 0.5 ? "#450a0a" : "#0f172a";

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* ===== FONDO: cielo pixelado azul marino estrellado ===== */}
        <defs>
          <linearGradient id="s2-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#071024" />
            <stop offset="60%" stopColor="#0e1f3d" />
            <stop offset="100%" stopColor="#12294d" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1080} height={1920} fill="url(#s2-sky)" />

        {/* Estrellas parpadeantes */}
        {STARS.map((s, i) => (
          <circle
            key={`st-${i}`}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill="#e0f2fe"
            opacity={0.35 + s.tw * 0.5 + Math.sin(frame * 0.05 + i) * 0.25}
          />
        ))}

        {/* Montañas pixeladas rotas al horizonte */}
        <path
          d="M 0 720 L 130 560 L 250 660 L 400 520 L 560 640 L 720 520 L 900 640 L 1080 540 L 1080 840 L 0 840 Z"
          fill={mountainFill}
          stroke={corruption > 0.5 ? "#dc2626" : "#1e3a8a"}
          strokeWidth={3}
          opacity={0.9}
        />
        {/* Edificios 8-bit al fondo */}
        <g fill="#0b1526" stroke="#1e3a8a" strokeWidth={2.5}>
          <rect x={90} y={600} width={70} height={220} />
          <rect x={104} y={540} width={20} height={60} />
          <rect x={150} y={560} width={18} height={20} />
          <rect x={820} y={580} width={80} height={240} />
          <rect x={842} y={520} width={16} height={60} />
          <rect x={900} y={620} width={60} height={200} />
        </g>

        {/* Corrupción: capa roja/pizarra helado + bloques de glitch */}
        <rect
          x={0}
          y={0}
          width={1080}
          height={1920}
          fill="#1a0306"
          opacity={redTint}
        />
        <g opacity={corruption * 0.85}>
          {GLITCH_BLOCKS.map((b, i) => (
            <rect
              key={`gb-${i}`}
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              fill={b.col}
              stroke={INK}
              strokeWidth={2}
            />
          ))}
        </g>

        {/* ===== PLANO MEDIO: suelo rocoso agrietado ===== */}
        <NesGroundFloor variant="rock_cracked" y={1080} width={1080} height={840} />

        {/* Bloques de batalla retro (plataformas pixeladas) */}
        <g>
          <rect x={180} y={980} width={160} height={34} fill="#334155" stroke={INK} strokeWidth={3} />
          <rect x={760} y={920} width={150} height={32} fill="#475569" stroke={INK} strokeWidth={3} />
        </g>

        {/* HUD clásico de batalla NES */}
        <NesBattleHud
          y={300}
          x={80}
          width={820}
          leftLabel="GODZILLA"
          rightLabel={rightLabel}
          levelText="LEVEL 07"
          leftPower={frame < 135 ? 0.85 : 0.7}
          rightPower={frame < 135 ? 0.9 : 1}
        />

        {/* Godzilla peleando a la izquierda (retrocede en la corrupción) */}
        <GodzillaRig
          mode={godzillaMode as "atomic_breath" | "march"}
          facing="right"
          scale={1.4}
          x={godzillaX}
          y={904}
        />

        {/* ===== Not-Gezora a la derecha + macro-zoom al ojo ===== */}
        {/* Destellos hexagonales del tablero corrupto (detrás, no escalados) */}
        <g opacity={hexOpacity} pointerEvents="none">
          {HEX_GLINTS.map((h, i) => (
            <g key={`hg-${i}`}>
              <polygon
                points={hexPoints(h.cx, h.cy, h.r)}
                fill="none"
                stroke={h.col}
                strokeWidth={3}
                opacity={0.55 + Math.sin(frame * 0.12 + i) * 0.3}
              />
              <polygon
                points={hexPoints(h.cx, h.cy, h.r * 0.55)}
                fill={h.col}
                opacity={0.12}
              />
            </g>
          ))}
        </g>

        {/* Not-Gezora (irrumpe en beat B, macro-zoom en beat C) */}
        <g transform={zoomTo(zoom, EYE_X, EYE_Y)}>
          <g opacity={gezoraReveal}>
            <NotGezoraRig
              facing="left"
              scale={GEZORA_SCALE}
              x={GEZORA_X}
              y={GEZORA_Y}
            />
          </g>
        </g>

        {/* ===== PRIMER PLANO: partículas de batalla / ceniza ===== */}
        <g pointerEvents="none">
          {Array.from({ length: 20 }).map((_, i) => {
            const px = random(i * 3 + 2) * 1080;
            const py = 900 + ((frame * (2 + (i % 3)) + i * 61) % 600);
            return (
              <rect
                key={`sp-${i}`}
                x={px}
                y={py}
                width={5 + (i % 3) * 3}
                height={5 + (i % 2) * 3}
                fill={corruption > 0.4 ? "#fca5a5" : "#bae6fd"}
                opacity={0.6}
              />
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
