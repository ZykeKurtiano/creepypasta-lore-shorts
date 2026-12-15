import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { BEATS, SCENES } from "../data/episodeConfig";
import { TicciTobyRig, TOBY_VIEWBOX } from "../components/stock/TicciTobyRig";
import {
  DistantPatrolLights,
  FireWall3Layer,
} from "../components/stock/TicciTobyProps";

/**
 * Scene5FireWallSirens (frames globales 1953–2100, 65.10–70.00s).
 *
 * Escenario denso de 3 capas: calle nocturna con cielo teñido de resplandor
 * ámbar-carmesí, hilera de pinos, dos patrullas lejanas con destellos rojo-azul,
 * asfalto mojado con reguero de gasolina y Toby retrocediendo hacia el bosque.
 * En primer plano: un fósforo cae en arco, estalla el muro de llamas de 3 capas
 * (intensity 0.15 -> 1.0) y una cortina cálida de humo cierra hacia la Escena 6.
 */

const S5 = SCENES.scene5.start;

// Micro-beats (frames locales derivados de BEATS globales).
const SIRENS_LOCAL = BEATS.policeSirensFrame - S5; // 15 (~65.62s)
const IGNITE_LOCAL = BEATS.fireIgniteFrame - S5; // 62 (~67.18s)

// =========================================================================
// Fondo + plano medio: calle nocturna, patrullas y reguero de gasolina.
// =========================================================================
const StreetBackdrop: React.FC<{ policeFlash: number }> = ({ policeFlash }) => (
  <svg
    viewBox="0 0 1080 1920"
    width="1080"
    height="1920"
    style={{ position: "absolute", inset: 0 }}
  >
    <defs>
      <linearGradient id="s5Sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0c1320" />
        <stop offset="70%" stopColor="#0e1826" />
        <stop offset="100%" stopColor="#10241c" />
      </linearGradient>
      <linearGradient id="s5Road" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#12161e" />
        <stop offset="100%" stopColor="#07090d" />
      </linearGradient>
      <radialGradient id="s5Moon" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Fondo: cielo nocturno */}
    <rect width="1080" height="1920" fill="url(#s5Sky)" />
    <circle cx="820" cy="240" r="46" fill="url(#s5Moon)" />
    <circle cx="820" cy="240" r="17" fill="#cbd5e1" opacity="0.3" />

    {/* Hilera densa de pinos lejanos */}
    {[0, 1, 2, 3].map((tile) => (
      <g key={`s5pine-${tile}`} transform={`translate(${tile * 270}, 0)`}>
        {[40, 130, 220].map((px, i) => (
          <path
            key={i}
            d={`M ${px} 720 L ${px + 45} ${470 + (i % 2) * 55} L ${px + 90} 720 Z`}
            fill="#0b1a14"
          />
        ))}
      </g>
    ))}
    <g opacity="0.9">
      {[20, 150, 300, 440, 600, 740, 880, 1010].map((px, i) => (
        <path
          key={`s5pine2-${i}`}
          d={`M ${px - 60} 760 L ${px} ${500 + (i % 3) * 45} L ${px + 60} 760 Z`}
          fill="#10241c"
        />
      ))}
    </g>

    {/* Asfalto mojado en perspectiva hacia el horizonte */}
    <path d="M 0 1920 L 140 740 L 940 740 L 1080 1920 Z" fill="url(#s5Road)" />
    <path d="M 0 1920 L 140 740 L 160 740 L 60 1920 Z" fill="#0a0d12" />
    <path d="M 1080 1920 L 940 740 L 920 740 L 1020 1920 Z" fill="#0a0d12" />

    {/* Línea central discontinua */}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <path
        key={`s5lane-${i}`}
        d={`M ${540 + i * 4} ${860 + i * 190} L ${540 + i * 14} ${860 + (i + 1) * 190 - 90}`}
        stroke="#39424f"
        strokeWidth="5"
        opacity="0.5"
      />
    ))}

    {/* Reflejos húmedos de luces policiales en el asfalto */}
    <path d="M 240 1180 L 360 1920 L 430 1920 L 300 1180 Z" fill="#dc2626" opacity={0.14 * policeFlash} />
    <path d="M 700 1180 L 820 1920 L 900 1920 L 780 1180 Z" fill="#2563eb" opacity={0.14 * policeFlash} />
    <path d="M 200 1050 L 300 1700 L 330 1700 L 230 1050 Z" fill="#93c5fd" opacity="0.04" />
    <path d="M 760 1080 L 860 1750 L 890 1750 L 790 1080 Z" fill="#93c5fd" opacity="0.04" />

    {/* Reguero brillante de gasolina en el suelo */}
    <path d="M 470 1920 L 620 1920 L 570 960 L 512 940 Z" fill="#e86a17" opacity="0.16" />
    <path d="M 500 1920 L 590 1920 L 555 960 L 530 940 Z" fill="#f59e0b" opacity="0.2" />
    <path d="M 542 1300 L 547 1580" stroke="#fef3c7" strokeWidth="4" opacity="0.32" />
    <path d="M 532 1100 L 537 1260" stroke="#fde68a" strokeWidth="3" opacity="0.22" />

    {/* Siluetas lejanas de 2 patrullas al final de la calle */}
    <g transform="translate(430, 690)">
      <rect x="0" y="0" width="90" height="46" rx="7" fill="#05070b" />
      <rect x="14" y="-14" width="62" height="20" rx="3" fill="#0b0e14" />
      <rect x="30" y="-10" width="8" height="14" fill="#7f1d1d" />
      <circle cx="24" cy="46" r="13" fill="#05070b" />
      <circle cx="72" cy="46" r="13" fill="#05070b" />
    </g>
    <g transform="translate(590, 700)">
      <rect x="0" y="0" width="90" height="46" rx="7" fill="#05070b" />
      <rect x="14" y="-14" width="62" height="20" rx="3" fill="#0b0e14" />
      <rect x="30" y="-10" width="8" height="14" fill="#1e3a8a" />
      <circle cx="24" cy="46" r="13" fill="#05070b" />
      <circle cx="72" cy="46" r="13" fill="#05070b" />
    </g>
  </svg>
);

// =========================================================================
// Escena 5 principal.
// =========================================================================
export const Scene5FireWallSirens: React.FC = () => {
  const local = useCurrentFrame();
  const global = SCENES.scene5.start + local;

  // Destellos de patrulla (rojo-azul) desde policeSirensFrame.
  const policeFlash = interpolate(local, [SIRENS_LOCAL, SIRENS_LOCAL + 8], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Muro de llamas: intensity 0.15 -> 1.0 con Easing.out(Easing.cubic).
  const fireIntensity = interpolate(local, [IGNITE_LOCAL, 146], [0.15, 1.0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Resplandor ámbar-carmesí del cielo creciendo con el fuego.
  const skyGlow = interpolate(local, [IGNITE_LOCAL, 146], [0, 0.75], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Humo oscuro que oculta las patrullas al fondo.
  const horizonSmoke = interpolate(local, [IGNITE_LOCAL, 146], [0, 0.9], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Toby retrocediendo desde la calle hacia el borde del bosque (plano medio,
  // x entre 360 y 640, sin árboles atravesando su cuerpo o rostro).
  const tobyX = interpolate(local, [30, 146], [360, 640], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tobyY = interpolate(local, [30, 146], [620, 500], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tobyScale = interpolate(local, [30, 146], [1.18, 0.92], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fósforo encendido cayendo en arco (1995–2018 -> local 42–65).
  const matchT = interpolate(local, [42, 62], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const matchX = interpolate(local, [42, 62], [450, 522], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const matchY = interpolate(local, [42, 62], [760, 1330], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }) - Math.sin(matchT * Math.PI) * 220;
  const matchRot = interpolate(local, [42, 62], [22, -30], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const matchVisible = local >= 42 && local <= 66;

  // Destello en el punto de ignición.
  const igniteFlash = interpolate(local, [62, 64, 70], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cortina cálida de humo oscuro y chispas (2078–2100 -> local 125–146).
  const smokeCurtain = interpolate(local, [125, 146], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0c1320" }}>
      {/* Fondo / plano medio: calle, patrullas, reguero de gasolina */}
      <StreetBackdrop policeFlash={policeFlash} />

      {/* Destellos azul-rojo de patrulla lejana */}
      <div style={{ position: "absolute", inset: 0, opacity: policeFlash, pointerEvents: "none" }}>
        <DistantPatrolLights opacity={0.85} />
      </div>

      {/* Resplandor ámbar-carmesí del cielo */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 760,
          background:
            "linear-gradient(180deg, rgba(232,106,23,0.0) 0%, rgba(158,27,36,0.32) 55%, rgba(232,106,23,0.5) 100%)",
          opacity: skyGlow,
          pointerEvents: "none",
        }}
      />

      {/* Muro de llamas de 3 capas + humo volumétrico + brasas */}
      {local >= IGNITE_LOCAL && (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <FireWall3Layer intensity={fireIntensity} />
        </div>
      )}

      {/* Humo oscuro ocultando las patrullas al fondo */}
      {horizonSmoke > 0.004 && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 980,
            opacity: horizonSmoke,
            pointerEvents: "none",
          }}
        >
          <svg viewBox="0 0 1080 980" width="1080" height="980" style={{ position: "absolute", inset: 0 }}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle
                key={i}
                cx={140 + i * 170 + Math.sin(local * 0.05 + i) * 22}
                cy={520 + (i % 3) * 90 + Math.cos(local * 0.04 + i) * 16}
                r={150 + (i % 2) * 40}
                fill="#1b110a"
                opacity={0.5}
              />
            ))}
            {[0, 1, 2, 3].map((i) => (
              <circle
                key={`s5hs-${i}`}
                cx={520 + Math.sin(local * 0.06 + i) * 40}
                cy={620 + i * 70}
                r={120}
                fill="#120b07"
                opacity={0.55}
              />
            ))}
          </svg>
        </div>
      )}

      {/* Toby retrocediendo hacia el bosque */}
      <div style={{ position: "absolute", left: tobyX, top: tobyY }}>
        <svg
          viewBox={TOBY_VIEWBOX}
          width={420}
          height={680}
          style={{ overflow: "visible" }}
        >
          <TicciTobyRig
            stage="garage_escape"
            action="hold_tools"
            facing="left"
            scale={tobyScale}
            rimLightColor="#f97316"
          />
        </svg>
      </div>

      {/* Troncos de pinos en primer plano (bordes laterales extremos) */}
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <g transform="translate(60, 0)">
          <rect x="-26" y="0" width="52" height="1920" fill="#060c0a" />
          <path d="M -26 700 L 0 300 L 26 700 Z" fill="#091612" />
          <path d="M -26 900 L 0 480 L 26 900 Z" fill="#0b1a14" />
          <path d="M -26 1120 L 0 660 L 26 1120 Z" fill="#10241c" />
        </g>
        <g transform="translate(990, 0)">
          <rect x="-30" y="0" width="60" height="1920" fill="#050a08" />
          <path d="M -30 780 L 0 340 L 30 780 Z" fill="#0a1812" />
          <path d="M -30 1000 L 0 520 L 30 1000 Z" fill="#10241c" />
        </g>
      </svg>

      {/* Fósforo encendido cayendo en arco limpio */}
      {matchVisible && (
        <svg
          viewBox="0 0 40 70"
          width={40}
          height={70}
          style={{
            position: "absolute",
            left: matchX - 20,
            top: matchY - 12,
            transform: `rotate(${matchRot}deg)`,
            transformOrigin: "50% 50%",
            pointerEvents: "none",
          }}
        >
          <circle cx="20" cy="14" r="18" fill="#fde047" opacity="0.5" />
          <circle cx="20" cy="14" r="9" fill="#f97316" opacity="0.85" />
          <path d="M 16 14 Q 18 0 20 -4 Q 22 0 24 14 Z" fill="#fde047" />
          <path d="M 18 14 Q 20 6 22 14 Z" fill="#fff7cc" />
          <rect x="18" y="16" width="4" height="40" rx="2" fill="#d6c8a8" stroke="#090c12" strokeWidth="1" />
          <rect x="18" y="16" width="4" height="8" rx="2" fill="#7c2d12" />
        </svg>
      )}

      {/* Destello de ignición */}
      {igniteFlash > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 522,
            top: 1330,
            width: 300,
            height: 300,
            transform: "translate(-150px, -150px)",
            background:
              "radial-gradient(circle at center, rgba(254,240,138,0.95), rgba(249,115,22,0.6) 45%, transparent 72%)",
            opacity: igniteFlash,
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Cortina cálida de humo oscuro y chispas naranjas (transición Escena 6) */}
      {smokeCurtain > 0.004 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: smokeCurtain,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(20,10,6,0.0) 0%, rgba(14,8,5,0.55) 42%, rgba(5,3,2,0.94) 80%)",
            }}
          />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            {Array.from({ length: 30 }).map((_, i) => {
              const sx = 80 + ((i * 137) % 920);
              const sy = 1900 - ((global * (2 + (i % 4)) + i * 150) % 1750);
              const r = 2 + (i % 3) * 2;
              return (
                <circle
                  key={`s5spark-${i}`}
                  cx={sx}
                  cy={sy}
                  r={r}
                  fill={i % 3 === 0 ? "#fde047" : "#f97316"}
                  opacity={0.5 + (i % 4) * 0.12}
                />
              );
            })}
          </svg>
        </div>
      )}

      {/* Viñeta suave */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(4,5,8,0.4) 86%, rgba(2,3,4,0.85) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
