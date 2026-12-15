import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { BEATS, SCENES } from "../data/episodeConfig";
import { FONT_SANS } from "../components/SafeZone";
import { HumanBase, HUMAN_VIEWBOX } from "../components/stock/HumanBase";
import { TicciTobyRig, TOBY_VIEWBOX } from "../components/stock/TicciTobyRig";
import {
  SlendermanProxyRig,
  SLENDER_VIEWBOX,
} from "../components/stock/SlendermanProxyRig";
import { NewsBroadcastTv } from "../components/stock/TicciTobyProps";

/**
 * Scene7NewsForestOutro (frames globales 2349–2658, 78.30–88.60s).
 *
 *  - 7A (2349–2520): El noticiero en la sala de día (luz pálida y silenciosa)
 *    con NewsBroadcastTv centrado en la zona segura superior-media (y 340–840,
 *    muy por encima de la franja de subtítulos 1185–1440) y Connie desolada
 *    observando la pantalla desde un sillón en el lateral izquierdo.
 *  - 7B (2520–2658): Cierre en el bosque nocturno brumoso de pinos en 3 capas,
 *    zoom-out cinematográfico, Ticci-Toby (proxy_final) con halo en sus lentes
 *    anaranjados, Slenderman altísimo entre la bruma, y el remate cinético
 *    "¿TE ADENTRARÍAS ENTRE LOS ÁRBOLES?" (nunca pisando subtítulos).
 */

const S7 = SCENES.scene7.start;

const NEWS_IN_LOCAL = BEATS.weeksLaterNewsFrame - S7; // 11
const FINAL_LOCAL = BEATS.finalQuestionFrame - S7; // 208

const Vignette: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background:
        "radial-gradient(ellipse at center, transparent 58%, rgba(4,6,10,0.35) 86%, rgba(2,3,5,0.8) 100%)",
      pointerEvents: "none",
    }}
  />
);

// =========================================================================
// 7A: Sala de día tranquila con luz pálida (pared clara gris-azulada).
// =========================================================================
const LivingRoomBackdrop: React.FC<{ local: number }> = ({ local }) => (
  <svg
    viewBox="0 0 1080 1920"
    width="1080"
    height="1920"
    style={{ position: "absolute", inset: 0 }}
  >
    <defs>
      <linearGradient id="s7Wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8a97a6" />
        <stop offset="100%" stopColor="#5a6674" />
      </linearGradient>
      <linearGradient id="s7Floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4a525e" />
        <stop offset="100%" stopColor="#2a2f38" />
      </linearGradient>
      <linearGradient id="s7Window" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#c7d4e4" />
        <stop offset="100%" stopColor="#93a7bc" />
      </linearGradient>
      <radialGradient id="s7Daylight" cx="50%" cy="30%" r="80%">
        <stop offset="0%" stopColor="#dbe7f4" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#dbe7f4" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Pared clara gris-azulada de sala de día */}
    <rect width="1080" height="1920" fill="url(#s7Wall)" />
    <rect width="1080" height="1920" fill="url(#s7Daylight)" />

    {/* Ventana con luz diurna fría y silueta lejana de árboles */}
    <g transform="translate(120, 240)">
      <rect x="0" y="0" width="420" height="470" fill="url(#s7Window)" stroke="#39424f" strokeWidth="14" />
      <line x1="210" y1="0" x2="210" y2="470" stroke="#39424f" strokeWidth="10" />
      <line x1="0" y1="235" x2="420" y2="235" stroke="#39424f" strokeWidth="10" />
      {/* Silueta lejana de árboles tras el cristal */}
      <path d="M 40 470 L 96 300 L 152 470 Z" fill="#5c6b7c" opacity="0.7" />
      <path d="M 130 470 L 200 260 L 270 470 Z" fill="#64748b" opacity="0.7" />
      <path d="M 250 470 L 320 300 L 390 470 Z" fill="#5c6b7c" opacity="0.7" />
      {/* Rayos de luz fría */}
      <path d="M 100 0 L 240 470 L 300 470 L 160 0 Z" fill="#ffffff" opacity="0.06" />
      <path d="M 240 0 L 400 470 L 460 470 L 300 0 Z" fill="#ffffff" opacity="0.04" />
    </g>

    {/* Estante con marco familiar */}
    <g transform="translate(680, 320)">
      <rect x="0" y="30" width="320" height="22" rx="4" fill="#4a3a2c" />
      <rect x="40" y="0" width="120" height="160" rx="4" fill="#2e241d" stroke="#1d1713" strokeWidth="5" />
      <rect x="52" y="12" width="96" height="136" fill="#33415a" />
      <circle cx="82" cy="58" r="16" fill="#d9c2ae" />
      <circle cx="120" cy="62" r="15" fill="#e5cbb5" />
      <path d="M 62 142 Q 82 96 100 142 M 100 142 Q 120 98 138 142" fill="#64748b" />
      <rect x="190" y="10" width="110" height="150" rx="4" fill="#33281f" stroke="#1d1713" strokeWidth="5" />
      <rect x="200" y="20" width="90" height="130" fill="#2b3d54" />
      <circle cx="245" cy="70" r="18" fill="#ecd0bc" />
      <path d="M 218 62 Q 245 34 272 62 L 278 96 L 212 96 Z" fill="#d1ab62" />
    </g>

    {/* Piso */}
    <rect x="0" y="1230" width="1080" height="690" fill="url(#s7Floor)" />
    {Array.from({ length: 6 }).map((_, i) => (
      <line
        key={`s7fl-${i}`}
        x1="0"
        y1={1300 + i * 110}
        x2="1080"
        y2={1300 + i * 110}
        stroke="#2e343e"
        strokeWidth="2"
        opacity="0.6"
      />
    ))}

    {/* Sillón del lateral izquierdo (apoyo físico para Connie, respaldo detrás) */}
    <g transform="translate(40, 852)">
      <path d="M 0 120 L 30 40 Q 200 10 330 46 L 360 160 L 360 330 Q 180 360 0 330 Z" fill="#3a4a58" stroke="#242d37" strokeWidth="6" />
      <path d="M 30 120 L 60 130 L 60 330 L 30 330 Z" fill="#2c3944" />
      <rect x="0" y="330" width="360" height="40" rx="12" fill="#27323c" />
      <rect x="20" y="368" width="20" height="70" fill="#1e272f" />
      <rect x="320" y="368" width="20" height="70" fill="#1e272f" />
    </g>
  </svg>
);

const NewsLivingRoom: React.FC<{ local: number }> = ({ local }) => {
  const tvIn = interpolate(local, [NEWS_IN_LOCAL, NEWS_IN_LOCAL + 12], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dustDrift = Math.sin(local * 0.03);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#6d7a89" }}>
      <LivingRoomBackdrop local={local} />

      {/* Televisor de noticias centrado en la zona segura superior-media */}
      <div
        style={{
          position: "absolute",
          left: 130,
          top: 340,
          opacity: tvIn,
          transform: `scale(${0.97 + 0.03 * tvIn})`,
          transformOrigin: "50% 50%",
        }}
      >
        <svg
          viewBox="0 0 820 520"
          width={820}
          height={520}
          style={{ overflow: "visible" }}
        >
          <NewsBroadcastTv />
        </svg>
      </div>

      {/* Connie desolada observando la pantalla, sentada EN el sillón */}
      <div style={{ position: "absolute", left: 60, top: 810 }}>
        <svg
          viewBox={HUMAN_VIEWBOX}
          width={360}
          height={620}
          style={{ overflow: "visible" }}
        >
          <HumanBase
            preset="connie_mom"
            pose="sit_dining_table"
            emotion="sad_empty"
            facing="right"
            scale={1.02}
            rimLightColor="#9fb3c8"
          />
        </svg>
      </div>

      {/* Cojín / descansabrazos en primer plano, alineado con las caderas de
          Connie (la asienta EN el sillón, no encima del respaldo) */}
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <rect x="40" y="1178" width="360" height="46" rx="13" fill="#27323c" stroke="#242d37" strokeWidth="5" />
        <rect x="40" y="1178" width="360" height="12" rx="6" fill="#33424f" />
        <path d="M 40 1182 L 72 1132 L 108 1132 L 108 1224 L 40 1224 Z" fill="#2c3944" stroke="#242d37" strokeWidth="5" />
      </svg>

      {/* Tenue polvo diurno flotando */}
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {[0.18, 0.34, 0.5, 0.68, 0.84].map((fx, i) => (
          <circle
            key={`s7dust-${i}`}
            cx={300 + i * 150 + dustDrift * (i % 2 === 0 ? 20 : -16)}
            cy={500 + i * 170}
            r={2 + (i % 3)}
            fill="#eef3f8"
            opacity={0.16}
          />
        ))}
      </svg>

      <Vignette />
    </AbsoluteFill>
  );
};

// =========================================================================
// 7B: Bosque nocturno brumoso de pinos en 3 capas + remate cinético.
// =========================================================================
const FoggyForestBackdrop: React.FC<{ local: number }> = ({ local }) => (
  <svg
    viewBox="0 0 1080 1920"
    width="1080"
    height="1920"
    style={{ position: "absolute", inset: 0 }}
  >
    <defs>
      <linearGradient id="s7Sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0c1320" />
        <stop offset="70%" stopColor="#0e1a26" />
        <stop offset="100%" stopColor="#10241c" />
      </linearGradient>
      <radialGradient id="s7Moon" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Cielo nocturno y luna fría */}
    <rect width="1080" height="1920" fill="url(#s7Sky)" />
    <circle cx="540" cy="300" r="150" fill="url(#s7Moon)" />
    <circle cx="540" cy="300" r="42" fill="#cbd5e1" opacity="0.28" />

    {/* Rayos lunares fríos diagonales */}
    <path d="M 240 0 L 520 900 L 640 900 L 360 0 Z" fill="#cbd5e1" opacity="0.05" />
    <path d="M 560 0 L 820 1000 L 940 1000 L 680 0 Z" fill="#94a3b8" opacity="0.04" />

    {/* Capa lejana de pinos envueltos en niebla */}
    <g opacity="0.55">
      {[40, 160, 280, 400, 520, 640, 760, 880, 1000].map((px, i) => (
        <path
          key={`s7pine-far-${i}`}
          d={`M ${px - 60} 1000 L ${px} ${560 + (i % 3) * 60} L ${px + 60} 1000 Z`}
          fill="#0b1a14"
        />
      ))}
    </g>

    {/* Capa media de pinos */}
    <g>
      {[20, 150, 300, 440, 580, 720, 860, 1000, 1120].map((px, i) => (
        <g key={`s7pine-mid-${i}`}>
          <rect x={px - 13} y={660} width={26} height={520} fill="#0a120d" />
          <path
            d={`M ${px - 78} 880 L ${px} ${470 + (i % 2) * 50} L ${px + 78} 880 Z`}
            fill="#10241c"
          />
        </g>
      ))}
    </g>

    {/* Niebla gris desplazándose lentamente */}
    {[0, 1, 2, 3].map((i) => (
      <ellipse
        key={`s7fog-${i}`}
        cx={(local * 1.6 + i * 320) % 1400 - 160}
        cy={1120 + i * 180}
        rx={300 + (i % 2) * 90}
        ry={90 + (i % 3) * 24}
        fill="#9aa5b4"
        opacity={0.1}
      />
    ))}

    {/* Suelo boscoso sombrío */}
    <rect x="0" y="1460" width="1080" height="460" fill="#0a120f" />
    <path d="M 0 1460 Q 400 1420 1080 1460 L 1080 1920 L 0 1920 Z" fill="#060b08" />
  </svg>
);

const ForestOutro: React.FC<{ local: number }> = ({ local }) => {
  const zoomOut = interpolate(local, [171, 250], [1.18, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tobyIn = interpolate(local, [171, 202], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slenderIn = interpolate(local, [190, 226], [0, 0.62], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const questionIn = interpolate(local, [FINAL_LOCAL, FINAL_LOCAL + 26], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lensGlow = 0.55 + 0.45 * Math.sin(local * 0.06);
  const amberGlow = 0.5 + 0.5 * Math.sin(local * 0.045);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0c1320" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoomOut})`,
          transformOrigin: "50% 45%",
        }}
      >
        <FoggyForestBackdrop local={local} />

        {/* Ticci-Toby (proxy_final) emergiendo entre los árboles con halo en lentes */}
        <div style={{ position: "absolute", left: 300, top: 560, opacity: tobyIn }}>
          <div
            style={{
              position: "absolute",
              left: -60,
              top: -70,
              width: 360,
              height: 340,
              background:
                "radial-gradient(circle at 50% 40%, rgba(232,106,23,0.5), transparent 70%)",
              opacity: lensGlow,
              pointerEvents: "none",
            }}
          />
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
              scale={1.28}
              rimLightColor="#e86a17"
            />
          </svg>
        </div>

        {/* Slenderman altísimo flanqueando al fondo entre la bruma */}
        <div style={{ position: "absolute", left: 600, top: 190, opacity: slenderIn }}>
          <svg
            viewBox={SLENDER_VIEWBOX}
            width={460}
            height={820}
            style={{ overflow: "visible" }}
          >
            <SlendermanProxyRig
              mode="streetlight_watch"
              rimLightColor="#94a3b8"
            />
          </svg>
        </div>
      </div>

      {/* Remate cinético elegante (más arriba y en ancho limpio, sin pisar a
          Slenderman a la derecha) */}
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 72,
          width: 620,
          opacity: questionIn,
          textAlign: "left",
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 46,
            fontWeight: 900,
            letterSpacing: 1,
            lineHeight: 1.12,
            color: "#f2efe9",
            textShadow: `0 0 26px rgba(232,106,23,${0.55 * amberGlow}), 0 4px 22px rgba(0,0,0,0.75)`,
          }}
        >
          ¿TE ADENTRARÍAS
          <br />
          ENTRE LOS ÁRBOLES?
        </div>
        {/* Línea carmesí inferior */}
        <div
          style={{
            width: 260,
            height: 5,
            margin: "26px 0 0",
            background: "#9e1b24",
            boxShadow: "0 0 18px rgba(158,27,36,0.7)",
          }}
        />
      </div>

      <Vignette />
    </AbsoluteFill>
  );
};

export const Scene7NewsForestOutro: React.FC = () => {
  const local = useCurrentFrame();

  if (local < 171) {
    return <NewsLivingRoom local={local} />;
  }
  return <ForestOutro local={local} />;
};
