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
  SlendermanProxyRig,
  SLENDER_CLAIM_VIEWBOX,
  SLENDER_VIEWBOX,
} from "../components/stock/SlendermanProxyRig";
import { FireWall3Layer } from "../components/stock/TicciTobyProps";

/**
 * Scene6ProxyBirth (frames globales 2100–2349, 70.00–78.30s).
 *
 * Bosque en llamas denso de 3 capas:
 *   - Fondo: cielo nocturno saturado de humo y resplandor ámbar (#e86a17) con
 *     múltiples hileras de pinos oscuros (#10241c) de troncos iluminados.
 *   - Plano medio: suelo boscoso cubierto de ceniza y sombras largas.
 *   - Primer plano: FireWall3Layer (0.78) y troncos oscuros en silueta a los
 *     bordes izquierdo/derecho enmarcando la acción.
 *
 * Micro-beats:
 *   - 6A (2100–2165): Toby exhausto entre humo y llamas con acercamiento lento.
 *   - 6B (2165–2252): Macro-Zoom 1.0 → 2.3x a la mano blanca de Slenderman
 *     posándose en el hombro (claimProgress 0.05 → 1.0 entre 2165 y 2225).
 *   - 6C (2252–2349): Fundido icónico ámbar-oscuro del nacimiento de Ticci-Toby
 *     (proxy_final) con Slenderman al fondo y cortina de humo hacia el TV.
 */

const S6 = SCENES.scene6.start;

const THOUGHT_LOCAL = BEATS.thoughtTheEndFrame - S6; // 7
const HAND_LOCAL = BEATS.whiteHandShoulderFrame - S6; // 74
const BORN_LOCAL = BEATS.tobyDiedProxyBornFrame - S6; // 157

const FINE_LINES = [0.2, 0.34, 0.5, 0.66, 0.8, 0.92];

// =========================================================================
// Fondo denso de 3 capas: bosque en llamas (100% vectorial, sin shake).
// =========================================================================
const BurningForestBackdrop: React.FC<{ skyGlow: number; local: number }> = ({
  skyGlow,
  local,
}) => (
  <svg
    viewBox="0 0 1080 1920"
    width="1080"
    height="1920"
    style={{ position: "absolute", inset: 0 }}
  >
    <defs>
      <linearGradient id="s6Sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0c1320" />
        <stop offset="55%" stopColor="#241309" />
        <stop offset="100%" stopColor="#3a1506" />
      </linearGradient>
      <linearGradient id="s6Ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#160a04" />
        <stop offset="100%" stopColor="#050309" />
      </linearGradient>
      <radialGradient id="s6Glow" cx="50%" cy="82%" r="72%">
        <stop offset="0%" stopColor="#e86a17" stopOpacity={0.16 + 0.5 * skyGlow} />
        <stop offset="100%" stopColor="#e86a17" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Cielo nocturno saturado de humo y resplandor ámbar */}
    <rect width="1080" height="1920" fill="url(#s6Sky)" />
    <rect width="1080" height="1920" fill="url(#s6Glow)" />

    {/* Humo volumétrico desplazándose lentamente tras los pinos */}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <circle
        key={`s6smoke-${i}`}
        cx={140 + i * 170 + Math.sin(local * 0.05 + i) * 26}
        cy={470 + (i % 3) * 110 + Math.cos(local * 0.04 + i) * 18}
        r={150 + (i % 2) * 45}
        fill="#1b1f26"
        opacity={0.34}
      />
    ))}

    {/* Hilera lejana de pinos */}
    <g>
      {[40, 150, 260, 370, 480, 590, 700, 810, 920, 1030].map((px, i) => (
        <path
          key={`s6far-${i}`}
          d={`M ${px - 52} 940 L ${px} ${560 + (i % 3) * 50} L ${px + 52} 940 Z`}
          fill="#0b1a14"
        />
      ))}
    </g>

    {/* Plano medio de pinos con troncos iluminados por el fuego */}
    <g>
      {[20, 140, 280, 400, 540, 680, 820, 960, 1060].map((px, i) => (
        <g key={`s6mid-${i}`}>
          <rect x={px - 14} y={620} width={28} height={400} fill="#1a0d06" />
          <path
            d={`M ${px - 70} 760 L ${px} ${430 + (i % 2) * 60} L ${px + 70} 760 Z`}
            fill="#10241c"
          />
          {/* Rim light de fuego en el tronco */}
          <path
            d={`M ${px + 14} 660 L ${px + 14} 960`}
            stroke="#e86a17"
            strokeWidth="3"
            opacity={0.35 + 0.2 * skyGlow}
          />
        </g>
      ))}
    </g>

    {/* Suelo boscoso cubierto de ceniza */}
    <rect x="0" y="1080" width="1080" height="840" fill="url(#s6Ground)" />
    <path
      d="M 0 1080 Q 300 1040 540 1080 T 1080 1080 L 1080 1920 L 0 1920 Z"
      fill="#0d0604"
      opacity="0.6"
    />

    {/* Sombras largas proyectadas sobre la ceniza */}
    {[120, 360, 620, 860].map((sx, i) => (
      <path
        key={`s6shadow-${i}`}
        d={`M ${sx} 1080 L ${sx + 90 + i * 20} 1600 L ${sx + 130 + i * 20} 1600 L ${sx + 60} 1080 Z`}
        fill="#030205"
        opacity={0.5}
      />
    ))}
  </svg>
);

// =========================================================================
// Primer plano: troncos oscuros en silueta enmarcando los bordes.
// =========================================================================
const ForegroundTrunks: React.FC = () => (
  <svg
    viewBox="0 0 1080 1920"
    width="1080"
    height="1920"
    style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
  >
    <g transform="translate(-30, 0)">
      <rect x="0" y="0" width="110" height="1920" fill="#04070a" />
      <path d="M 0 760 L 55 200 L 110 760 Z" fill="#070d0b" />
      <path d="M 0 1000 L 55 360 L 110 1000 Z" fill="#0a1410" />
    </g>
    <g transform="translate(1010, 0)">
      <rect x="0" y="0" width="120" height="1920" fill="#04070a" />
      <path d="M 0 820 L 60 240 L 120 820 Z" fill="#070d0b" />
      <path d="M 0 1080 L 60 420 L 120 1080 Z" fill="#0a1410" />
    </g>
  </svg>
);

const Vignette: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background:
        "radial-gradient(ellipse at center, transparent 55%, rgba(4,5,8,0.4) 86%, rgba(2,3,4,0.85) 100%)",
      pointerEvents: "none",
    }}
  />
);

// =========================================================================
// 6A (2100–2165): Toby exhausto entre el humo y las llamas, cámara lenta.
// =========================================================================
const ExhaustedSubscene: React.FC<{ local: number }> = ({ local }) => {
  const zoom = interpolate(local, [0, 65], [1, 1.12], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const skyGlow = interpolate(local, [0, 65], [0.25, 0.6], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const thoughtFlare = interpolate(
    local,
    [THOUGHT_LOCAL, THOUGHT_LOCAL + 16, THOUGHT_LOCAL + 40],
    [0, 0.6, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0c1320" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "50% 58%",
        }}
      >
        <BurningForestBackdrop skyGlow={skyGlow} local={local} />

        {/* Resplandor tenue de realización detrás de Toby */}
        {thoughtFlare > 0.004 && (
          <div
            style={{
              position: "absolute",
              left: 250,
              top: 440,
              width: 560,
              height: 560,
              background:
                "radial-gradient(circle at 50% 60%, rgba(232,106,23,0.5), transparent 68%)",
              opacity: thoughtFlare,
              pointerEvents: "none",
            }}
          />
        )}

        {/* Toby exhausto detenido entre el humo */}
        <div style={{ position: "absolute", left: 330, top: 600 }}>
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
              scale={1.06}
              rimLightColor="#f97316"
            />
          </svg>
        </div>
      </div>

      <FireWall3Layer intensity={0.78} />
      <ForegroundTrunks />
      <Vignette />
    </AbsoluteFill>
  );
};

// =========================================================================
// 6B (2165–2252): Macro-Zoom cinematográfico a la mano blanca en el hombro.
// =========================================================================
const HandClaimSubscene: React.FC<{ local: number }> = ({ local }) => {
  const macroZoom = interpolate(local, [65, 125], [1, 2.3], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const claimProgress = interpolate(local, [65, 125], [0.05, 1.0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const staticLines = interpolate(local, [HAND_LOCAL, HAND_LOCAL + 46], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0c1320" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${macroZoom})`,
          transformOrigin: "50% 55%",
        }}
      >
        <BurningForestBackdrop skyGlow={0.72} local={local} />

        {/* Mano blanca de Slenderman posándose sobre el hombro de Toby (más grande
            y centrado verticalmente para fundir el borde inferior del hombro) */}
        <div style={{ position: "absolute", left: 220, top: 560 }}>
          <svg
            viewBox={SLENDER_CLAIM_VIEWBOX}
            width={620}
            height={620}
            style={{ overflow: "visible" }}
          >
            <SlendermanProxyRig
              mode="shoulder_hand_claim"
              rimLightColor="#f97316"
              claimProgress={claimProgress}
            />
          </svg>
        </div>
      </div>

      {/* Degradado oscuro-ámbar fundiendo el borde inferior del hombro de Toby
          hacia las llamas (cero línea horizontal dura cortando la sudadera) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 940,
          height: 500,
          background:
            "linear-gradient(180deg, rgba(16,8,4,0) 0%, rgba(42,18,6,0.5) 36%, rgba(232,106,23,0.44) 70%, rgba(158,27,36,0.55) 100%)",
          pointerEvents: "none",
        }}
      />

      <FireWall3Layer intensity={0.62} />

      {/* Finas líneas de estática (SIN shake) durante el macro-zoom */}
      {FINE_LINES.map((fy, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: fy * 1920,
            height: 2,
            background: "rgba(226,232,240,0.7)",
            opacity: staticLines * (0.1 + (i % 3) * 0.05),
          }}
        />
      ))}

      <ForegroundTrunks />
      <Vignette />
    </AbsoluteFill>
  );
};

// =========================================================================
// 6C (2252–2349): Nacimiento de Ticci-Toby + cortina de humo hacia el TV.
// =========================================================================
const ProxyBirthSubscene: React.FC<{ local: number; global: number }> = ({
  local,
  global,
}) => {
  const birthFlash = interpolate(
    local,
    [152, BORN_LOCAL, 168],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const tobyIn = interpolate(local, [156, 178], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slenderIn = interpolate(local, [168, 192], [0, 0.6], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const smokeCurtain = interpolate(local, [226, 248], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0c1320" }}>
      <BurningForestBackdrop skyGlow={0.8} local={local} />

      {/* Silueta alta de Slenderman al fondo entre brasas */}
      <div style={{ position: "absolute", left: 560, top: 150, opacity: slenderIn }}>
        <svg
          viewBox={SLENDER_VIEWBOX}
          width={460}
          height={820}
          style={{ overflow: "visible" }}
        >
          <SlendermanProxyRig
            mode="streetlight_watch"
            rimLightColor="#f97316"
          />
        </svg>
      </div>

      {/* Ticci-Toby proxy_final emergiendo en toda su gloria */}
      <div style={{ position: "absolute", left: 290, top: 470, opacity: tobyIn }}>
        <svg
          viewBox={TOBY_VIEWBOX}
          width={420}
          height={680}
          style={{ overflow: "visible" }}
        >
          <TicciTobyRig
            stage="proxy_final"
            action="proxy_guard"
            facing="right"
            scale={1.32}
            rimLightColor="#f97316"
          />
        </svg>
      </div>

      <FireWall3Layer intensity={0.78} />

      {/* Fundido icónico con destello ámbar-oscuro */}
      {birthFlash > 0.004 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 46%, rgba(232,106,23,0.9), rgba(20,8,4,0.85) 60%, rgba(3,2,4,0.96) 100%)",
            opacity: birthFlash,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Cortina de humo oscuro cerrándose limpiamente hacia el TV (2326–2349) */}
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
                "linear-gradient(180deg, rgba(12,8,6,0.0) 0%, rgba(8,5,4,0.55) 40%, rgba(2,2,3,0.97) 82%)",
            }}
          />
          <svg
            viewBox="0 0 1080 1920"
            width="1080"
            height="1920"
            style={{ position: "absolute", inset: 0 }}
          >
            {Array.from({ length: 28 }).map((_, i) => {
              const sx = 80 + ((i * 137) % 920);
              const sy = 1900 - ((global * (2 + (i % 4)) + i * 150) % 1750);
              const r = 2 + (i % 3) * 2;
              return (
                <circle
                  key={`s6spark-${i}`}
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

      <ForegroundTrunks />
      <Vignette />
    </AbsoluteFill>
  );
};

export const Scene6ProxyBirth: React.FC = () => {
  const local = useCurrentFrame();
  const global = SCENES.scene6.start + local;

  if (local < 65) {
    return <ExhaustedSubscene local={local} />;
  }
  if (local < 152) {
    return <HandClaimSubscene local={local} />;
  }
  return <ProxyBirthSubscene local={local} global={global} />;
};
