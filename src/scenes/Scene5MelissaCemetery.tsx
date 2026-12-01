import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { BlueAngelRig, GodzillaRig } from "../components/stock/GodzillaKaijuRigs";
import { RedMonsterRig } from "../components/stock/RedMonsterRig";
import { HumanBase } from "../components/stock/HumanBase";
import { NesCemeteryLayer } from "../components/stock/NesGodzillaProps";
import { FONT_MONO } from "../components/SafeZone";

/**
 * Scene5MelissaCemetery (frames globales 2392..2769, local 377 frames = 12.57 s):
 *  - Beat A (0..185):   La Noche de Melissa: cielo estrellado con luna gigante,
 *                       nubes lentas, colina de pasto, valla y poste de luz.
 *                       Melissa en trance mirando la luna. A partir del 105 dos
 *                       haces de faros atraviesan la niebla y destellan en 170..185.
 *  - Beat B (185..377): Cementerio 8-bit y sacrificio del Ángel Azul: RED entra
 *                       desde la izquierda arañando al ángel (cryingBlood) entre
 *                       destellos carmesí, con banner "I WILL HAVE MY REVENGE".
 */

const INK = "#07090e";

// Destello suave (0→1→0) con pico temprano.
const flashEnvelope = (f: number, at: number, dur: number, peak = 1): number => {
  const t = f - at;
  if (t < 0 || t > dur) {
    return 0;
  }
  return (
    peak *
    interpolate(t, [0, dur * 0.18, dur * 0.42, dur], [0, 1, 0.3, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
};

// Estrellas deterministas del cielo nocturno.
const STARS = Array.from({ length: 60 }, (_, i) => ({
  x: random(i * 19 + 1) * 1080,
  y: 40 + random(i * 31 + 2) * 700,
  r: i % 3 === 0 ? 2.6 : 1.5,
  tw: 0.35 + random(i * 7 + 3) * 0.55,
}));

// Nubes lentas que cruzan la luna.
const CLOUDS = Array.from({ length: 4 }, (_, i) => ({
  y: 260 + i * 150,
  w: 260 + random(i * 13 + 3) * 220,
  speed: 0.22 + random(i * 5 + 2) * 0.3,
  base: random(i * 17 + 4) * 1200,
  opacity: 0.14 + random(i * 11 + 5) * 0.1,
}));

// Instantes de los zarpazos carmesí de RED en el cementerio.
const SLASH_TIMES = [255, 285, 315, 345];

export const Scene5MelissaCemetery: React.FC = () => {
  const frame = useCurrentFrame();

  /* ===== Beat A: faros del camión + destello ===== */
  const beamOn = interpolate(frame, [105, 132], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const truckFlash = flashEnvelope(frame, 170, 16, 0.9);

  /* ===== Beat B: RED entra arañando ===== */
  const redX = interpolate(frame, [255, 315], [-220, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const redAttack = frame >= 255;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {frame < 185 ? (
          /* ============ BEAT A — La Noche de Melissa ============ */
          <g>
            {/* Cielo nocturno profundo */}
            <defs>
              <linearGradient id="s5a-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#040914" />
                <stop offset="55%" stopColor="#0a1830" />
                <stop offset="100%" stopColor="#101f3a" />
              </linearGradient>
            </defs>
            <rect x={0} y={0} width={1080} height={1920} fill="url(#s5a-sky)" />

            {/* Estrellas */}
            {STARS.map((s, i) => (
              <circle
                key={`st-${i}`}
                cx={s.x}
                cy={s.y}
                r={s.r}
                fill="#dbeafe"
                opacity={0.3 + s.tw * 0.5 + Math.sin(frame * 0.05 + i) * 0.2}
              />
            ))}

            {/* Luna gigante plateada */}
            <circle cx={540} cy={430} r={210} fill="rgba(186,230,253,0.16)" />
            <circle cx={540} cy={430} r={140} fill="#e0f2fe" stroke="#93c5fd" strokeWidth={4} />
            <circle cx={495} cy={390} r={28} fill="#94a3b8" opacity={0.4} />
            <circle cx={590} cy={470} r={36} fill="#94a3b8" opacity={0.32} />
            <circle cx={560} cy={360} r={16} fill="#94a3b8" opacity={0.3} />

            {/* Nubes lentas */}
            {CLOUDS.map((c, i) => {
              const x = (((c.base + frame * c.speed) % (1080 + c.w)) - c.w / 2);
              return (
                <g key={`cl-${i}`} opacity={c.opacity}>
                  <ellipse cx={x} cy={c.y} rx={c.w * 0.5} ry={34} fill="#cbd5e1" />
                  <ellipse cx={x + c.w * 0.2} cy={c.y - 16} rx={c.w * 0.3} ry={24} fill="#cbd5e1" />
                </g>
              );
            })}

            {/* Colina de pasto en capas (plano medio) */}
            <path
              d="M 0 1080 Q 180 960 380 1010 T 760 1000 T 1080 1040 L 1080 1920 L 0 1920 Z"
              fill="#14241b"
            />
            <path
              d="M 0 1160 Q 240 1060 520 1100 T 1080 1090 L 1080 1920 L 0 1920 Z"
              fill="#0e1a14"
            />
            <path
              d="M 0 1320 Q 300 1220 560 1260 T 1080 1240 L 1080 1920 L 0 1920 Z"
              fill="#0a120d"
            />
            {/* Carretera asfaltada */}
            <path
              d="M -40 1920 L 150 1500 L 240 1480 L 40 1920 Z"
              fill="#15181f"
              stroke="#23272f"
              strokeWidth={3}
            />
            <line x1={52} y1={1880} x2={180} y2={1560} stroke="#fde047" strokeWidth={4} opacity={0.35} />

            {/* Valla de madera */}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <g key={`fence-${i}`} transform={`translate(${120 + i * 160}, ${1150 - (i % 2) * 24})`}>
                <rect x={0} y={0} width={18} height={130} fill="#3a2a1c" stroke={INK} strokeWidth={3} />
                <rect x={-40} y={36} width={98} height={14} fill="#4b3624" stroke={INK} strokeWidth={2.5} />
                <rect x={-40} y={84} width={98} height={14} fill="#4b3624" stroke={INK} strokeWidth={2.5} />
              </g>
            ))}

            {/* Poste de luz */}
            <g transform="translate(820, 660)">
              <rect x={0} y={0} width={22} height={640} fill="#334155" stroke={INK} strokeWidth={3.5} />
              <path d="M 22 0 L 108 0 L 108 22 L 22 22 Z" fill="#334155" stroke={INK} strokeWidth={3.5} />
              <ellipse cx={66} cy={34} rx={34} ry={16} fill="#fde047" opacity={0.9} />
              <polygon points="22,34 110,34 200,620 -60,620" fill="#fde047" opacity={0.1} />
            </g>

            {/* Melissa de pie mirando la luna */}
            <HumanBase
              preset="melissa"
              pose="stand_moon_trance"
              emotion="vacant_trance"
              facing="left"
              scale={1.6}
              x={720}
              y={422}
              showContactShadow
              rimLightColor="#bae6fd"
            />

            {/* Haces cónicos de los faros del camión (a partir del frame 105) */}
            <g opacity={beamOn}>
              <polygon
                points="0,1500 0,1660 520,1380 460,1240"
                fill="rgba(250,240,200,0.14)"
              />
              <polygon
                points="0,1560 0,1700 560,1440 500,1300"
                fill="rgba(250,240,200,0.1)"
              />
              {/* Núcleos brillantes de los faros */}
              <circle cx={0} cy={1540} r={30} fill="#fef3c7" opacity={0.9} />
              <circle cx={0} cy={1640} r={26} fill="#fef3c7" opacity={0.8} />
            </g>

            {/* Niebla iluminada */}
            <g opacity={beamOn * 0.5}>
              <ellipse cx={340} cy={1420} rx={260} ry={90} fill="#e0f2fe" opacity={0.1} />
              <ellipse cx={460} cy={1330} rx={220} ry={80} fill="#e0f2fe" opacity={0.08} />
            </g>

            {/* Destello dramático limpio final */}
            <rect x={0} y={0} width={1080} height={1920} fill="#fef9ec" opacity={truckFlash * 0.85} />
          </g>
        ) : (
          /* ============ BEAT B — Cementerio 8-bit y sacrificio ============ */
          <g>
            <NesCemeteryLayer peaceful={false} />

            {/* Godzilla herido a la derecha (mirando hacia el ángel) */}
            <g>
              <GodzillaRig
                mode="idle"
                facing="left"
                scale={1}
                x={960}
                y={690}
              />
              {/* Tajo carmesí de herida */}
              <g opacity={0.9} stroke="#ef4444" strokeWidth={5} strokeLinecap="round">
                <line x1={710} y1={900} x2={770} y2={960} />
                <line x1={730} y1={920} x2={670} y2={970} />
              </g>
            </g>

            {/* Ángel Azul flotando sereno en el centro protegiendo a Godzilla */}
            <BlueAngelRig
              cryingBlood={redAttack}
              scale={1.35}
              x={380}
              y={555}
            />

            {/* RED entra desde la izquierda arañando al ángel */}
            {redAttack ? (
              <RedMonsterRig
                mode="claw_slash"
                facing="right"
                scale={1}
                x={redX}
                y={595}
              />
            ) : null}

            {/* Destellos carmesí durante el ataque */}
            {SLASH_TIMES.map((t, i) => (
              <rect
                key={`flash-${i}`}
                x={0}
                y={0}
                width={1080}
                height={1920}
                fill="#dc2626"
                opacity={flashEnvelope(frame, t, 18, 0.3)}
              />
            ))}

            {/* Banner retro superior */}
            <g transform="translate(0, 315)">
              <rect x={180} y={0} width={720} height={72} rx={10} fill="#05070c" stroke="#dc2626" strokeWidth={4} />
              <rect x={188} y={8} width={704} height={56} rx={6} fill="none" stroke="#7f1d1d" strokeWidth={2} />
              <text
                x={540}
                y={47}
                textAnchor="middle"
                fill="#f87171"
                fontFamily={FONT_MONO}
                fontWeight={900}
                fontSize={32}
                letterSpacing={3}
              >
                I WILL HAVE MY REVENGE
              </text>
            </g>

            {/* Partículas carmesí de sacrificio */}
            <g pointerEvents="none">
              {Array.from({ length: 24 }).map((_, i) => {
                const x = random(i * 5 + 2) * 1080;
                const y = 700 + ((frame * (1.6 + (i % 4)) + i * 71) % 800);
                return (
                  <circle
                    key={`bp-${i}`}
                    cx={x}
                    cy={y}
                    r={2.4 + (i % 3)}
                    fill={i % 2 === 0 ? "#ef4444" : "#fca5a5"}
                    opacity={0.5}
                  />
                );
              })}
            </g>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
