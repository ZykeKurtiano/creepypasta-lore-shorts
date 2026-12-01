import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { AcaciusRig, BlueAngelRig } from "../components/stock/GodzillaKaijuRigs";
import { RedMonsterRig } from "../components/stock/RedMonsterRig";
import {
  NesBattleHud,
  NesFireLayers,
  NesGroundFloor,
} from "../components/stock/NesGodzillaProps";
import { FONT_MONO } from "../components/SafeZone";

/**
 * Scene7AcaciusTriumph (frames globales 3078..3369, local 291 frames = 9.70 s):
 *  - Beat A (0..115):  Intervención del Espíritu de Melissa. Sobre el infierno
 *                      oscuro de Zenith, un haz celestial azul-plata desciende
 *                      trayendo al Ángel Azul radiante (cryingBlood=false). El
 *                      haz rompe las cadenas/ondas rojas de parálisis y desbloquea
 *                      un 5º ícono dorado: banner "5TH ALLY UNLOCKED" en y=315.
 *  - Beat B (115..291): Entrada de Acacius y Destrucción de RED. HUD de batalla
 *                      (ACACIUS vs RED, ZENITH) con rightLife cayendo de 0.95 a 0.0
 *                      (165..260). Acacius (firingBeam desde el 155) perfora con su
 *                      rayo dorado a RED (final_form, facing left) que se desintegra
 *                      (opacity 1→0 en 200..265) en partículas carmesí/doradas.
 */

// Partículas de desintegración de RED (carmesí + doradas ascendentes).
const DISINTEGRATE_PARTICLES = Array.from({ length: 44 }, (_, i) => ({
  x: 560 + random(i * 7 + 1) * 390,
  y0: 690 + random(i * 11 + 3) * 290,
  r: 3 + random(i * 5 + 2) * 5,
  speed: 2.6 + random(i * 13 + 4) * 3.4,
  phase: random(i * 17 + 5) * 120,
  gold: i % 3 === 0,
  sway: random(i * 3 + 2) * 6 - 3,
}));

export const Scene7AcaciusTriumph: React.FC = () => {
  const frame = useCurrentFrame();

  /* ===== Beat A: haz celestial, romper cadenas y desbloquear 5º aliado ===== */
  const beamP = interpolate(frame, [8, 66], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beamBottom = interpolate(beamP, [0, 1], [0, 730], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const unlockP = interpolate(beamP, [0.55, 0.85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const spark = 0.6 + Math.sin(frame * 0.2) * 0.4;

  /* ===== Beat B: duelo Acacius vs RED ===== */
  const rightLife = interpolate(frame, [165, 260], [0.95, 0.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const redOpacity = interpolate(frame, [200, 265], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const closeGlow = interpolate(frame, [252, 290], [0, 0.6], {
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
        <defs>
          <linearGradient id="s7-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0a0204" />
            <stop offset="55%" stopColor="#2a0509" />
            <stop offset="100%" stopColor="#4d0a10" />
          </linearGradient>
          <linearGradient id="s7-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#bae6fd" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="s7-gold" cx="50%" cy="46%" r="62%">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.55" />
            <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {frame < 115 ? (
          /* ============ BEAT A — Intervención del Espíritu de Melissa ============ */
          <g>
            {/* Cielo infernal oscuro de Zenith */}
            <rect x={0} y={0} width={1080} height={1920} fill="url(#s7-sky)" />

            {/* Llamas de fondo y suelo carmesí */}
            <NesFireLayers y={1050} width={1080} height={360} intensity={1.1} />
            <NesGroundFloor variant="hell_crimson" y={1050} width={1080} height={870} />

            {/* Ondas/cadenas rojas de parálisis que se rompen con el haz */}
            {[0, 1].map((row) => {
              const brk = interpolate(
                beamP,
                [0.12 + row * 0.2, 0.45 + row * 0.2],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }
              );
              const baseY = 640 + row * 150;
              const d = (() => {
                let path = `M -20 ${baseY}`;
                for (let x = 0; x <= 1080; x += 60) {
                  const y = baseY + Math.sin(x * 0.02 + frame * 0.06 + row) * 22;
                  path += ` Q ${x + 30} ${y + 12} ${x + 60} ${baseY}`;
                }
                return path;
              })();
              return (
                <g key={`wave-${row}`} opacity={1 - brk * 0.85}>
                  <path d={d} stroke="#dc2626" strokeWidth={5} fill="none" strokeLinecap="round" />
                  <path d={d} stroke="#ef4444" strokeWidth={2} fill="none" opacity={0.5} />
                  {Array.from({ length: 12 }).map((_, i) => {
                    const lx = i * 92;
                    const ly = baseY + Math.sin(lx * 0.02 + frame * 0.06 + row) * 22;
                    return (
                      <ellipse
                        key={`lk-${row}-${i}`}
                        cx={lx}
                        cy={ly - brk * (30 + (i % 3) * 16)}
                        rx={14}
                        ry={7}
                        fill="none"
                        stroke="#dc2626"
                        strokeWidth={4}
                        opacity={1 - brk}
                      />
                    );
                  })}
                </g>
              );
            })}

            {/* Haz celestial azul-plata descendiendo */}
            <g opacity={beamP}>
              <polygon
                points={`512,0 568,0 ${540 + 155},${beamBottom} ${540 - 155},${beamBottom}`}
                fill="url(#s7-beam)"
              />
              <polygon
                points={`528,0 552,0 ${540 + 58},${beamBottom} ${540 - 58},${beamBottom}`}
                fill="#ffffff"
                opacity={0.5}
              />
            </g>

            {/* Resplandor al alcanzar el ángel */}
            <g opacity={beamP}>
              <ellipse cx={540} cy={690} rx={150 * beamP} ry={60 * beamP} fill="rgba(186,230,253,0.35)" />
            </g>

            {/* Ángel Azul radiante (sin lágrimas de sangre) */}
            <BlueAngelRig cryingBlood={false} scale={1.25} x={340} y={430} />

            {/* Banner retro: 5º aliado desbloqueado con ícono dorado */}
            <g transform="translate(0, 315)" opacity={unlockP}>
              <rect x={180} y={0} width={720} height={80} rx={10} fill="#05070c" stroke="#f59e0b" strokeWidth={4} />
              <rect x={188} y={8} width={704} height={64} rx={6} fill="none" stroke="#a16207" strokeWidth={2} />
              <text
                x={540}
                y={53}
                textAnchor="middle"
                fill="#fde047"
                fontFamily={FONT_MONO}
                fontWeight={900}
                fontSize={33}
                letterSpacing={3}
              >
                5TH ALLY UNLOCKED
              </text>
              <g transform="translate(270, 40)">
                <polygon points="0,-26 26,0 0,26 -26,0" fill="#fde047" stroke="#a16207" strokeWidth={4} />
                <polygon points="0,-13 13,0 0,13 -13,0" fill="#fef9c3" />
                <path
                  d="M 0 -42 L 0 -30 M 0 30 L 0 42 M -42 0 L -30 0 M 30 0 L 42 0"
                  stroke="#fde047"
                  strokeWidth={3}
                  opacity={spark}
                />
              </g>
              <g transform="translate(810, 40)">
                <polygon points="0,-26 26,0 0,26 -26,0" fill="#fde047" stroke="#a16207" strokeWidth={4} />
                <polygon points="0,-13 13,0 0,13 -13,0" fill="#fef9c3" />
                <path
                  d="M 0 -42 L 0 -30 M 0 30 L 0 42 M -42 0 L -30 0 M 30 0 L 42 0"
                  stroke="#fde047"
                  strokeWidth={3}
                  opacity={spark}
                />
              </g>
            </g>

            {/* Partículas celestes suaves */}
            <g pointerEvents="none">
              {Array.from({ length: 22 }).map((_, i) => {
                const x = random(i * 5 + 2) * 1080;
                const y = 900 + ((frame * (0.8 + (i % 4)) + i * 71) % 600);
                return (
                  <circle
                    key={`cp-${i}`}
                    cx={x}
                    cy={y}
                    r={2 + (i % 3)}
                    fill={i % 2 === 0 ? "#bae6fd" : "#fde047"}
                    opacity={0.4}
                  />
                );
              })}
            </g>
          </g>
        ) : (
          /* ============ BEAT B — Acacius destruye a RED ============ */
          <g>
            {/* Cielo infernal + llamas + suelo */}
            <rect x={0} y={0} width={1080} height={1920} fill="url(#s7-sky)" />
            <NesFireLayers y={1080} width={1080} height={300} intensity={1.05} />
            <NesGroundFloor variant="hell_crimson" y={1080} width={1080} height={840} />

            {/* HUD de batalla con la vida de RED cayendo */}
            <NesBattleHud
              x={80}
              y={300}
              width={820}
              leftLabel="ACACIUS"
              rightLabel="RED"
              levelText="ZENITH"
              leftPower={0.9}
              leftLife={0.95}
              rightPower={0.7}
              rightLife={rightLife}
            />

            {/* Resplandor dorado del rayo perforador */}
            <g opacity={frame >= 155 ? 0.5 + Math.sin(frame * 0.4) * 0.2 : 0}>
              <ellipse cx={760} cy={824} rx={150} ry={70} fill="rgba(250,204,21,0.25)" />
            </g>

            {/* Acacius a la izquierda desatando su rayo dorado */}
            <AcaciusRig
              firingBeam={frame >= 155}
              facing="right"
              scale={1.0}
              x={20}
              y={650}
            />

            {/* RED forma final recibiendo el impacto (facing left, visible en x:560..980) */}
            <g opacity={redOpacity}>
              <RedMonsterRig
                mode="final_form"
                facing="left"
                scale={0.8}
                x={980}
                y={692}
                auraIntensity={1}
              />
            </g>

            {/* Partículas carmesí y doradas ascendentes de la desintegración */}
            <g pointerEvents="none">
              {DISINTEGRATE_PARTICLES.map((p, i) => {
                const local = frame - 200 - p.phase * 0.15;
                if (local < 0) {
                  return null;
                }
                const y = p.y0 - local * p.speed;
                const x = p.x + Math.sin(local * 0.06 + p.sway) * 12;
                const op = interpolate(local, [0, 14, 60], [0, 0.9, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return (
                  <circle
                    key={`dp-${i}`}
                    cx={x}
                    cy={y}
                    r={p.r}
                    fill={p.gold ? "#fde047" : "#dc2626"}
                    opacity={op}
                  />
                );
              })}
            </g>

            {/* Resplandor dorado suave de cierre */}
            <rect x={0} y={0} width={1080} height={1920} fill="url(#s7-gold)" opacity={closeGlow} />
            <rect x={0} y={0} width={1080} height={1920} fill="#fde68a" opacity={closeGlow * 0.16} />
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
