import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { BEATS, SCENES } from "../data/episodeConfig";
import { FONT_MONO } from "../components/SafeZone";
import { HumanBase, HUMAN_VIEWBOX } from "../components/stock/HumanBase";
import { TicciTobyRig, TOBY_VIEWBOX } from "../components/stock/TicciTobyRig";
import { GarageWorkbenchBackdrop } from "../components/stock/TicciTobyProps";

/**
 * Scene4KitchenGarage (frames globales 1542–1953, 51.40–65.10s).
 *
 *  - 4A (1542–1768): La Ruptura en la Cocina — cocina nocturna en sombras con
 *    luz fría azul-carmesí, Toby al centro con zoom-in lento y ecos
 *    tipográficos de las voces; corte limpio a sombras dramáticas de alto
 *    contraste (CERO gore) y plano medio-cerrado de Connie horrorizada.
 *  - 4B (1768–1953): Las Dos Hachas y la Gasolina — zoom a las dos hachas y el
 *    bidón sobre la mesa, destello frío metálico; Toby firme sosteniendo las
 *    herramientas y, al final, la puerta metálica del garaje subiendo hacia la
 *    noche con destellos de patrulla.
 */

const S4 = SCENES.scene4.start;

// Micro-beats (frames locales, derivados de BEATS globales).
const VOICES_LOCAL = BEATS.voicesDominatedFrame - S4; // 40  (~52.72s)
const SNAP_LOCAL = BEATS.kitchenSnapFrame - S4; // 157 (~56.62s)
const GRAB_LOCAL = BEATS.hatchetsGrabFrame - S4; // 259 (~60.02s)

// =========================================================================
// Fondo denso de 3 capas: Cocina nocturna (100% vectorial).
// =========================================================================
const KitchenBackdrop: React.FC = () => (
  <svg
    viewBox="0 0 1080 1920"
    width="1080"
    height="1920"
    style={{ position: "absolute", inset: 0 }}
  >
    <defs>
      <linearGradient id="s4kWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0b1220" />
        <stop offset="60%" stopColor="#0a0e18" />
        <stop offset="100%" stopColor="#06080d" />
      </linearGradient>
      <linearGradient id="s4kCounter" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3b4656" />
        <stop offset="100%" stopColor="#1c232e" />
      </linearGradient>
      <linearGradient id="s4kFloor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#14181f" />
        <stop offset="100%" stopColor="#080a0e" />
      </linearGradient>
      <linearGradient id="s4kWindow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#08101c" />
        <stop offset="100%" stopColor="#0d1c16" />
      </linearGradient>
      <linearGradient id="s4kDoorway" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#04060a" />
        <stop offset="100%" stopColor="#0a0f18" />
      </linearGradient>
      <radialGradient id="s4kMoon" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Fondo: pared con degradado frío */}
    <rect width="1080" height="1920" fill="url(#s4kWall)" />

    {/* Sombra de techo */}
    <rect x="0" y="0" width="1080" height="90" fill="#03050a" opacity="0.72" />

    {/* Azulejos oscuros (backsplash) */}
    <rect x="40" y="560" width="1000" height="250" fill="#121a27" />
    <rect x="40" y="560" width="1000" height="250" fill="none" stroke="#0a0f18" strokeWidth="2.5" />
    {Array.from({ length: 5 }).map((_, r) => (
      <line
        key={`s4h${r}`}
        x1="40"
        y1={560 + r * 50}
        x2="1040"
        y2={560 + r * 50}
        stroke="#1b2534"
        strokeWidth="2"
      />
    ))}
    {Array.from({ length: 21 }).map((_, c) => (
      <line
        key={`s4v${c}`}
        x1={40 + c * 50}
        y1="560"
        x2={40 + c * 50}
        y2="810"
        stroke="#1b2534"
        strokeWidth="2"
      />
    ))}

    {/* Alacena superior izquierda */}
    <g>
      <rect x="70" y="300" width="260" height="250" rx="6" fill="#1a2230" stroke="#0a0e16" strokeWidth="3" />
      <line x1="200" y1="300" x2="200" y2="550" stroke="#0a0e16" strokeWidth="3" />
      <rect x="84" y="314" width="102" height="222" rx="3" fill="#151c29" stroke="#0a0e16" strokeWidth="2" />
      <rect x="214" y="314" width="102" height="222" rx="3" fill="#151c29" stroke="#0a0e16" strokeWidth="2" />
      <circle cx="150" cy="428" r="5" fill="#64748b" />
      <circle cx="250" cy="428" r="5" fill="#64748b" />
    </g>

    {/* Alacena superior derecha */}
    <g>
      <rect x="740" y="300" width="270" height="250" rx="6" fill="#1a2230" stroke="#0a0e16" strokeWidth="3" />
      <line x1="875" y1="300" x2="875" y2="550" stroke="#0a0e16" strokeWidth="3" />
      <rect x="754" y="314" width="107" height="222" rx="3" fill="#151c29" stroke="#0a0e16" strokeWidth="2" />
      <rect x="889" y="314" width="107" height="222" rx="3" fill="#151c29" stroke="#0a0e16" strokeWidth="2" />
      <circle cx="800" cy="428" r="5" fill="#64748b" />
      <circle cx="920" cy="428" r="5" fill="#64748b" />
    </g>

    {/* Ventana con noche y pinos (centro, entre alacenas) */}
    <g>
      <rect x="345" y="300" width="380" height="250" fill="url(#s4kWindow)" stroke="#1e293b" strokeWidth="10" />
      <path d="M 355 540 L 400 360 L 445 540 Z" fill="#0b1a14" />
      <path d="M 460 540 L 505 340 L 550 540 Z" fill="#10241c" />
      <path d="M 560 540 L 610 355 L 660 540 Z" fill="#0c1c16" />
      <path d="M 640 540 L 690 375 L 720 540 Z" fill="#0a1812" />
      <circle cx="650" cy="360" r="46" fill="url(#s4kMoon)" />
      <circle cx="650" cy="360" r="17" fill="#cbd5e1" opacity="0.35" />
      <line x1="535" y1="300" x2="535" y2="550" stroke="#1e293b" strokeWidth="8" />
      <line x1="345" y1="425" x2="725" y2="425" stroke="#1e293b" strokeWidth="8" />
      <rect x="335" y="550" width="400" height="16" fill="#2a313c" />
    </g>

    {/* Reloj de pared detenido en las 3:00 AM */}
    <g transform="translate(900, 640)">
      <circle cx="0" cy="0" r="58" fill="#11161f" stroke="#334155" strokeWidth="4" />
      <circle cx="0" cy="0" r="50" fill="#0c111b" />
      <line x1="0" y1="-46" x2="0" y2="-38" stroke="#9aa5b4" strokeWidth="4" strokeLinecap="round" />
      <line x1="46" y1="0" x2="38" y2="0" stroke="#9aa5b4" strokeWidth="4" strokeLinecap="round" />
      <line x1="0" y1="46" x2="0" y2="38" stroke="#9aa5b4" strokeWidth="3" strokeLinecap="round" />
      <line x1="-46" y1="0" x2="-38" y2="0" stroke="#9aa5b4" strokeWidth="3" strokeLinecap="round" />
      {/* Manecillas: 3:00 (minutero arriba, horario a la derecha) */}
      <line x1="0" y1="0" x2="0" y2="-34" stroke="#9aa5b4" strokeWidth="4" strokeLinecap="round" />
      <line x1="0" y1="0" x2="26" y2="0" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
      <circle cx="0" cy="0" r="4" fill="#e86a17" />
    </g>

    {/* Plano medio: encimera, base y fregadero */}
    <rect x="40" y="820" width="1000" height="30" fill="url(#s4kCounter)" />
    <rect x="40" y="850" width="1000" height="190" fill="#161c26" stroke="#0a0e16" strokeWidth="3" />
    {Array.from({ length: 4 }).map((_, i) => (
      <g key={`s4cab${i}`}>
        <rect x={60 + i * 248} y="865" width="228" height="160" rx="4" fill="#1a2230" stroke="#0a0e16" strokeWidth="2.5" />
        <circle cx={180 + i * 248} cy="945" r="6" fill="#64748b" />
      </g>
    ))}

    {/* Fregadero y grifo */}
    <g>
      <rect x="470" y="806" width="200" height="46" rx="10" fill="#0c111b" stroke="#334155" strokeWidth="3" />
      <ellipse cx="570" cy="828" rx="80" ry="12" fill="#06090f" stroke="#1e293b" strokeWidth="2.5" />
      <path d="M 560 806 L 560 782 Q 560 772 570 772 L 592 772 L 592 806" fill="none" stroke="#64748b" strokeWidth="8" strokeLinecap="round" />
      <circle cx="576" cy="784" r="4" fill="#94a3b8" />
    </g>

    {/* Utensilios sobre la encimera */}
    <rect x="150" y="806" width="90" height="16" rx="4" fill="#4a3322" stroke="#0a0e16" strokeWidth="2" />
    <rect x="780" y="790" width="34" height="30" rx="3" fill="#241d17" stroke="#0a0e16" strokeWidth="2" />
    <rect x="786" y="782" width="6" height="10" fill="#64748b" />
    <rect x="796" y="780" width="6" height="12" fill="#94a3b8" />
    <rect x="806" y="784" width="6" height="8" fill="#475569" />

    {/* Piso y reflejos */}
    <rect x="0" y="1048" width="1080" height="872" fill="url(#s4kFloor)" />
    {Array.from({ length: 6 }).map((_, i) => (
      <line
        key={`s4fl${i}`}
        x1="0"
        y1={1100 + i * 150}
        x2="1080"
        y2={1100 + i * 150}
        stroke="#0c0f14"
        strokeWidth="2"
        opacity="0.7"
      />
    ))}
    <path d="M 120 1060 L 340 1920 L 480 1920 L 260 1060 Z" fill="#93c5fd" opacity="0.035" />
    <path d="M 600 1060 L 820 1920 L 940 1920 L 720 1060 Z" fill="#9e1b24" opacity="0.035" />

    {/* Puerta abierta al pasillo (derecha) */}
    <g>
      <rect x="820" y="1040" width="200" height="580" rx="4" fill="#1a2230" stroke="#0a0e16" strokeWidth="4" />
      <rect x="836" y="1056" width="168" height="564" fill="url(#s4kDoorway)" />
      <path d="M 860 1620 L 900 1180 L 920 1180 L 980 1620 Z" fill="#0b1320" />
      <rect x="896" y="1210" width="28" height="120" fill="#0e1726" />
      <path d="M 836 1620 L 1004 1620 L 980 1560 L 860 1560 Z" fill="#e86a17" opacity="0.05" />
    </g>

    {/* Mesa del comedor en primer/medio plano */}
    <g>
      <rect x="150" y="1150" width="420" height="26" rx="8" fill="#3a2a1c" stroke="#0a0e16" strokeWidth="3" />
      <rect x="180" y="1176" width="22" height="240" fill="#241a12" stroke="#0a0e16" strokeWidth="2.5" />
      <rect x="518" y="1176" width="22" height="240" fill="#241a12" stroke="#0a0e16" strokeWidth="2.5" />
      <ellipse cx="260" cy="1150" rx="44" ry="8" fill="#cbd5e1" opacity="0.25" />
      <rect x="430" y="1130" width="26" height="20" rx="3" fill="#1c2a1e" stroke="#0a0e16" strokeWidth="2" />
    </g>
  </svg>
);

// =========================================================================
// Ecos tipográficos de las voces (traslúcidos, lejos de los subtítulos).
// =========================================================================
const ECHOES: { text: string; start: number; left: number; top: number; color: string }[] = [
  { text: "HAZLO", start: VOICES_LOCAL, left: 150, top: 400, color: "#f87171" },
  { text: "ACABA CON ÉL", start: VOICES_LOCAL + 18, left: 560, top: 356, color: "#fca5a5" },
  { text: "NO SIENTES DOLOR", start: VOICES_LOCAL + 36, left: 330, top: 618, color: "#e86a17" },
];

const echoOpacity = (local: number, start: number): number => {
  const appear = interpolate(local, [start, start + 16], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 0.5 + 0.5 * Math.sin((local - start) * 0.08);
  return appear * (0.28 + 0.55 * pulse);
};

// =========================================================================
// 4A: La Ruptura en la Cocina.
// =========================================================================
const KitchenRupture: React.FC<{ local: number; global: number }> = ({ local }) => {
  // Zoom-in lento motivado 1.0 -> 1.24 (1542–1675).
  const zoom = interpolate(local, [0, VOICES_LOCAL + 93], [1, 1.24], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Corte limpio a sombras dramáticas de alto contraste (1675–1768).
  const snapCut = interpolate(local, [133, 149], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Connie horrorizada aparece justo en kitchenSnapFrame.
  const connieIn = interpolate(local, [SNAP_LOCAL, SNAP_LOCAL + 16], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "50% 30%",
        }}
      >
        <KitchenBackdrop />

        {/* Toby al centro, mirada trastornada */}
        <div style={{ position: "absolute", left: 300, top: 360 }}>
          <svg
            viewBox={TOBY_VIEWBOX}
            width={420}
            height={680}
            style={{ overflow: "visible" }}
          >
            <TicciTobyRig
              stage="hospital_civilian"
              action="kitchen_snap"
              facing="right"
              scale={1.2}
              rimLightColor="#9e1b24"
            />
          </svg>
        </div>

        {/* Ecos tipográficos alrededor de la cabeza (y: 356–636) */}
        {ECHOES.map((e, i) => {
          const o = echoOpacity(local, e.start);
          const pulse = 0.5 + 0.5 * Math.sin((local - e.start) * 0.08);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: e.left,
                top: e.top,
                opacity: o,
                transform: `scale(${0.96 + 0.06 * pulse})`,
                transformOrigin: "0% 50%",
                fontFamily: FONT_MONO,
                fontSize: i === 2 ? 26 : 30,
                fontWeight: 900,
                letterSpacing: 6,
                color: e.color,
                textShadow: "0 0 18px rgba(220,38,38,0.6)",
                whiteSpace: "nowrap",
                pointerEvents: "none",
              }}
            >
              {e.text}
            </div>
          );
        })}
      </div>

      {/* Tinte frío azul-carmesí de primer plano */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(150deg, rgba(96,130,180,0.08) 0%, transparent 45%, rgba(158,27,36,0.12) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Corte: sombras dramáticas de alto contraste (CERO gore) */}
      {snapCut > 0.004 && (
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0, opacity: snapCut, pointerEvents: "none" }}
        >
          <defs>
            <radialGradient id="s4kSnapGlow" cx="18%" cy="80%" r="85%">
              <stop offset="0%" stopColor="#9e1b24" stopOpacity="0.6" />
              <stop offset="58%" stopColor="#3a0810" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#05060a" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Fondo en silueta carmesí-negro */}
          <rect width="1080" height="1920" fill="url(#s4kSnapGlow)" />
          {/* Sombras largas proyectadas sobre la pared de la cocina */}
          <path d="M 120 300 L 340 300 L 480 820 L 300 900 L 160 560 Z" fill="#05060a" opacity="0.86" />
          <path d="M 700 260 L 960 260 L 1080 720 L 840 780 L 720 520 Z" fill="#05060a" opacity="0.8" />
          {/* Silueta alta del padre (sombra alargada) */}
          <path d="M 420 300 L 522 300 L 560 720 L 500 900 L 440 720 Z" fill="#03050a" opacity="0.92" />
          {/* Silueta de Toby con brazo alzado (abstracta) */}
          <path d="M 610 340 L 690 340 L 720 640 L 760 700 L 660 680 L 620 640 Z" fill="#03050a" opacity="0.9" />
          {/* Rim light carmesí sobre los bordes de las sombras */}
          <path d="M 120 300 L 340 300 L 480 820 L 300 900 L 160 560 Z" fill="none" stroke="#dc2626" strokeWidth="3" opacity="0.5" />
          <path d="M 700 260 L 960 260 L 1080 720 L 840 780 L 720 520 Z" fill="none" stroke="#dc2626" strokeWidth="3" opacity="0.45" />
          <path d="M 420 300 L 522 300 L 560 720 L 500 900 L 440 720 Z" fill="none" stroke="#dc2626" strokeWidth="2.5" opacity="0.4" />
        </svg>
      )}

      {/* Plano medio-cerrado: Connie horrorizada en el marco de la puerta */}
      <div
        style={{
          position: "absolute",
          left: 540,
          top: 470,
          opacity: connieIn,
        }}
      >
        {/* Marco de la puerta de la cocina */}
        <svg
          viewBox="0 0 420 700"
          width={420}
          height={700}
          style={{ position: "absolute", left: -30, top: -40, opacity: 0.9 }}
        >
          <rect x="30" y="10" width="340" height="680" fill="none" stroke="#1a2230" strokeWidth="26" />
          <rect x="30" y="10" width="340" height="680" fill="#0a0f18" opacity="0.55" />
        </svg>
        <svg
          viewBox={HUMAN_VIEWBOX}
          width={360}
          height={620}
          style={{ overflow: "visible" }}
        >
          <HumanBase
            preset="connie_mom"
            pose="hands_to_mouth_horror"
            emotion="horrified_gasp"
            facing="left"
            scale={1.4}
            rimLightColor="#dc2626"
          />
        </svg>
      </div>

      {/* Viñeta fría de primer plano */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 42%, rgba(4,6,10,0.5) 80%, rgba(2,3,5,0.94) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

// =========================================================================
// 4B-1: Zoom hacia las dos hachas y el bidón (1768–1835).
// =========================================================================
const GarageHatchets: React.FC<{ local: number; global: number }> = ({ local }) => {
  const zoom = interpolate(local, [226, 293], [1, 1.85], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Destello frío metálico sobre las hojas en hatchetsGrabFrame.
  const glint = interpolate(local, [GRAB_LOCAL - 2, GRAB_LOCAL, GRAB_LOCAL + 6, GRAB_LOCAL + 12], [0, 1, 0.45, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "43% 53%",
        }}
      >
        <GarageWorkbenchBackdrop showHatchetsOnBench />
      </div>

      {/* Destello frío metálico sobre las hojas de las hachas */}
      {glint > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 360,
            top: 890,
            width: 280,
            height: 230,
            background:
              "radial-gradient(ellipse at 50% 40%, rgba(226,232,240,0.9), rgba(147,197,253,0.4) 45%, transparent 72%)",
            opacity: glint,
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Viñeta */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(3,4,7,0.5) 86%, rgba(2,3,5,0.94) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

// =========================================================================
// 4B-2: Toby firme con las dos hachas y el bidón + puerta del garaje (1835–1953).
// =========================================================================
const GarageEscape: React.FC<{ local: number; global: number }> = ({ local }) => {
  // Ligero zoom-in heroico oscuro.
  const heroZoom = interpolate(local, [293, 383], [1, 1.14], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Puerta metálica del garaje: recogida arriba (sin tapar el panel perforado
  // de herramientas ni los frascos) antes de global 1924; solo sube revelando
  // la calle a partir de global >= 1924 (local >= 382).
  const doorTop = interpolate(local, [382, 410], [0, -580], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const nightReveal = interpolate(local, [383, 396], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const redPulse = Math.max(0, Math.sin(local * 0.34));
  const bluePulse = Math.max(0, -Math.sin(local * 0.34));

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      {/* Escenario + Toby bajo zoom heroico */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${heroZoom})`,
          transformOrigin: "50% 62%",
        }}
      >
        <GarageWorkbenchBackdrop showHatchetsOnBench={false} />

        {/* Toby firme sosteniendo las dos hachas y el bidón rojo */}
        <div style={{ position: "absolute", left: 310, top: 620 }}>
          <svg
            viewBox={TOBY_VIEWBOX}
            width={420}
            height={680}
            style={{ overflow: "visible" }}
          >
            <TicciTobyRig
              stage="garage_escape"
              action="hold_tools"
              facing="right"
              scale={1.32}
              rimLightColor="#e86a17"
            />
          </svg>
        </div>
      </div>

      {/* Noche revelada tras la puerta del garaje */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 620,
          opacity: nightReveal,
          background: "linear-gradient(180deg, #08101c 0%, #0c1826 100%)",
          overflow: "hidden",
        }}
      >
        {/* Siluetas de pinos lejanos */}
        {[90, 250, 420, 580, 760, 940].map((px, i) => (
          <path
            key={i}
            d={`M ${px - 55} 620 L ${px} ${360 + (i % 3) * 50} L ${px + 55} 620 Z`}
            fill="#0b1a14"
          />
        ))}
        {/* Destellos azul-rojo de patrulla lejana */}
        <svg viewBox="0 0 1080 620" width="1080" height="620" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <radialGradient id="s4gRed" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#dc2626" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="s4gBlue" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="330" cy="330" r="190" fill="url(#s4gRed)" opacity={redPulse} />
          <circle cx="760" cy="330" r="190" fill="url(#s4gBlue)" opacity={bluePulse} />
          {/* Siluetas de 2 patrullas */}
          <rect x="290" y="390" width="84" height="42" rx="6" fill="#05070b" />
          <rect x="330" y="376" width="8" height="16" fill={redPulse > 0.4 ? "#dc2626" : "#7f1d1d"} />
          <rect x="720" y="390" width="84" height="42" rx="6" fill="#05070b" />
          <rect x="760" y="376" width="8" height="16" fill={bluePulse > 0.4 ? "#2563eb" : "#1e3a8a"} />
        </svg>
      </div>

      {/* Puerta metálica acanalada subiendo (solo visible desde global 1924) */}
      {local >= 382 && (
      <div
        style={{
          position: "absolute",
          top: doorTop,
          left: 0,
          right: 0,
          height: 580,
        }}
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: i * 72,
              left: 0,
              right: 0,
              height: 64,
              borderRadius: 3,
              background:
                "linear-gradient(180deg, #2c333e 0%, #171b22 62%, #232a35 100%)",
              boxShadow:
                "0 2px 0 rgba(0,0,0,0.45) inset, 0 -1px 0 rgba(120,130,150,0.14) inset",
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 16,
            background: "#0d1117",
            boxShadow: "0 -3px 10px rgba(0,0,0,0.5)",
          }}
        />
        {/* Reflejo frío superior en el filo de los paneles */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: "rgba(147,197,253,0.25)",
          }}
        />
      </div>
      )}

      {/* Viñeta oscura de cierre */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(3,4,7,0.5) 84%, rgba(2,3,5,0.95) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

// =========================================================================
// Escena 4 principal.
// =========================================================================
export const Scene4KitchenGarage: React.FC = () => {
  const local = useCurrentFrame();
  const global = SCENES.scene4.start + local;

  if (local < 226) {
    return <KitchenRupture local={local} global={global} />;
  }
  if (local < 293) {
    return <GarageHatchets local={local} global={global} />;
  }
  return <GarageEscape local={local} global={global} />;
};
