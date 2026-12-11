import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { HumanBase } from "../components/stock/HumanBase";
import { SonicExeRig } from "../components/stock/SonicExeRig";
import { TomBedroomDesk } from "../components/stock/SonicExeProps";

/**
 * Scene5Round2PlushieBed (frames locales 0–219 | globales 1845–2064, 61.50s–68.80s)
 * "READY FOR ROUND 2, TOM? y el Peluche en la Cama".
 *
 *  - Beat 1 (0–96): dormitorio nocturno en penumbra, monitor "READY FOR
 *                    ROUND 2, TOM?", cartel legible en Zona Segura superior
 *                    y Tom girando lentamente hacia su cama.
 *  - Beat 2 (96–219): macro-zoom cinematográfico suave (1.0 -> 2.38x) hacia
 *                    un plano dedicado ultra-denso de la cama con el peluche
 *                    Sonic.exe sentado e inmóvil; anillo dorado expansivo en
 *                    los últimos 18 frames como transición a la Escena 6.
 *
 * CERO screen shake: solo zooms/paneos suaves con Easing.inOut(Easing.cubic).
 */

// Polvo iluminado por la luna (determinista, primer plano).
const MOON_DUST = Array.from({ length: 24 }, (_, i) => ({
  x: random(i * 3 + 1) * 1080,
  y0: random(i * 7 + 2) * 1300,
  r: 1.2 + random(i * 5 + 3) * 2.4,
  speed: 0.3 + random(i * 11 + 4) * 1.1,
  phase: random(i * 13 + 5) * 400,
}));

/** Transform de cámara: zoom/pan suave anclado a un punto focal. */
const camera = (fx: number, fy: number, s: number): string =>
  `translate(${fx}, ${fy}) scale(${s}) translate(${-fx}, ${-fy})`;

export const Scene5Round2PlushieBed: React.FC = () => {
  const frame = useCurrentFrame();

  // ---------------------------------------------------------------- Beat 1
  const tomPose = frame < 55 ? "sit_pc_shock" : "turn_bed_terror";
  const tomFacing = frame < 55 ? "right" : "left";
  const signOpacity = interpolate(
    frame,
    [0, 14, 88, 100],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  // Sutil deriva de zoom en el dormitorio (ningún plano estático).
  const bedroomZoom = interpolate(frame, [0, 96], [1, 1.06], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bedroomOpacity = interpolate(frame, [96, 112], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ---------------------------------------------------------------- Beat 2
  const bedPlaneOpacity = interpolate(frame, [96, 112], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zoom5 = interpolate(frame, [96, 219], [1, 2.38], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const plushScale = interpolate(frame, [96, 219], [1.45, 1.68], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const plushOpacity = interpolate(frame, [100, 116], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Anillo dorado luminoso expansivo (últimos 18 frames, f 201–219).
  const ringOpacity = interpolate(frame, [201, 206], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringRadius = interpolate(frame, [201, 219], [60, 1300], {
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
        {/* ================================================================
            CAPA A (Beat 1): dormitorio nocturno en penumbra + Tom + cartel.
        ================================================================= */}
        <g opacity={bedroomOpacity}>
          <g transform={camera(540, 960, bedroomZoom)}>
            {/* Fondo denso del cuarto con cama al fondo izquierda */}
            <TomBedroomDesk
              monitorGlowColor="#dc2626"
              monitorText="READY FOR"
              monitorSubtext="ROUND 2, TOM?"
              showBedBackground
            />

            {/* Tom: sentado en shock -> girando hacia la cama (frame 55) */}
            <HumanBase
              preset="tom"
              pose={tomPose}
              emotion="horrified"
              facing={tomFacing}
              scale={0.98}
              x={415}
              y={810}
              showChair
              showContactShadow
              rimLightColor="#ef4444"
            />

            {/* Resplandor rojo ambiental del monitor */}
            <circle cx="640" cy="880" r="420" fill="#dc2626" opacity="0.08" />
          </g>

          {/* Cartel legible en Zona Segura superior replicando el monitor */}
          <g opacity={signOpacity}>
            <g transform="translate(540, 370)">
              <rect
                x="-440"
                y="-78"
                width="880"
                height="122"
                rx="10"
                fill="rgba(6,2,6,0.74)"
                stroke="#dc2626"
                strokeWidth="4"
              />
              <text
                x="0"
                y="-30"
                textAnchor="middle"
                fontFamily="Impact, Consolas, monospace"
                fontSize="32"
                fontWeight="900"
                letterSpacing="8"
                fill="#facc15"
                stroke="#090c12"
                strokeWidth="7"
                paintOrder="stroke"
                strokeLinejoin="round"
              >
                READY FOR
              </text>
              <text
                x="0"
                y="16"
                textAnchor="middle"
                fontFamily="Impact, 'Arial Black', sans-serif"
                fontSize="50"
                fontWeight="900"
                letterSpacing="4"
                fill="#ff2a2a"
                stroke="#2a0205"
                strokeWidth="9"
                paintOrder="stroke"
                strokeLinejoin="round"
              >
                ROUND 2, TOM?
              </text>
            </g>
          </g>
        </g>

        {/* ================================================================
            CAPA B (Beat 2): plano dedicado ultra-denso de la cama + peluche.
        ================================================================= */}
        <g opacity={bedPlaneOpacity}>
          <g transform={camera(540, 800, zoom5)}>
            <defs>
              <linearGradient id="bed5Wall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#04070f" />
                <stop offset="100%" stopColor="#0a1220" />
              </linearGradient>
              <radialGradient id="bed5Moon" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#bfdbfe" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Pared nocturna fría */}
            <rect x="0" y="0" width="1080" height="1920" fill="url(#bed5Wall)" />

            {/* Ventana con luz fría de luna (arriba a la izquierda) */}
            <g transform="translate(90, 320)">
              <rect
                x="0"
                y="0"
                width="300"
                height="400"
                rx="6"
                fill="#060b18"
                stroke="#1c2b47"
                strokeWidth="10"
              />
              <rect x="14" y="14" width="272" height="372" fill="#0b1a33" />
              <circle cx="220" cy="90" r="52" fill="url(#bed5Moon)" />
              <circle cx="220" cy="90" r="34" fill="#dbeafe" />
              <circle cx="70" cy="70" r="3" fill="#f8fafc" opacity="0.7" />
              <circle cx="140" cy="120" r="2.5" fill="#f8fafc" opacity="0.55" />
              <circle cx="80" cy="210" r="3" fill="#f8fafc" opacity="0.5" />
              {[0, 1, 2, 3, 4, 5, 6].map((b) => (
                <line
                  key={b}
                  x1="8"
                  y1={30 + b * 26}
                  x2="292"
                  y2={30 + b * 26}
                  stroke="#1e293b"
                  strokeWidth="5"
                  opacity="0.6"
                />
              ))}
              <line x1="150" y1="0" x2="150" y2="400" stroke="#1c2b47" strokeWidth="9" />
              <line x1="0" y1="200" x2="300" y2="200" stroke="#1c2b47" strokeWidth="9" />
            </g>

            {/* Haz de luz lunar descendiendo */}
            <polygon
              points="240,720 90,1320 440,1320"
              fill="#bfdbfe"
              opacity="0.07"
            />

            {/* Cama: cabecera, colchón, almohada arrugada y sábana azul oscura */}
            <g>
              {/* Cabecera */}
              <rect x="340" y="540" width="400" height="380" rx="16" fill="#1c2740" stroke="#06080f" strokeWidth="5" />
              <rect x="356" y="556" width="368" height="250" rx="10" fill="#24314f" stroke="#06080f" strokeWidth="4" />
              <path d="M 368 596 Q 540 576 712 596 M 372 672 Q 540 650 708 672" stroke="#16223a" strokeWidth="4" fill="none" />
              {/* Colchón */}
              <rect x="300" y="880" width="480" height="170" rx="12" fill="#2a3a58" stroke="#06080f" strokeWidth="5" />
              {/* Almohada arrugada */}
              <path
                d="M 380 800 Q 540 756 700 800 Q 706 900 660 904 L 420 904 Q 374 900 380 800 Z"
                fill="#cbd5e1"
                stroke="#06080f"
                strokeWidth="5"
              />
              <path
                d="M 420 812 Q 482 800 522 832 M 560 802 Q 622 812 662 852 M 468 840 Q 510 826 548 858"
                stroke="#94a3b8"
                strokeWidth="4"
                fill="none"
                opacity="0.65"
              />
              {/* Sábana azul oscuro con pliegues */}
              <path
                d="M 300 920 Q 540 888 780 920 L 780 1240 Q 540 1292 300 1240 Z"
                fill="#1e3a5f"
                stroke="#06080f"
                strokeWidth="5"
              />
              <path
                d="M 362 1000 Q 424 1062 382 1160 M 540 992 Q 562 1082 520 1200 M 700 1000 Q 660 1082 692 1180"
                stroke="#16304f"
                strokeWidth="5"
                fill="none"
                opacity="0.7"
              />
              {/* Sombras largas sobre el colchón y la sábana */}
              <ellipse cx="430" cy="1150" rx="100" ry="22" fill="#04060d" opacity="0.5" />
              <path d="M 300 880 L 780 880 L 780 900 L 300 900 Z" fill="#101d33" opacity="0.5" />
            </g>

            {/* Peluche Sonic.exe sentado e inmóvil sobre la cama */}
            <g opacity={plushOpacity}>
              <SonicExeRig
                mode="plushie_bed"
                x={540}
                y={780}
                scale={plushScale}
                facing="right"
                bloodIntensity={1}
              />
            </g>
          </g>
        </g>

        {/* Polvo iluminado por la luna en primer plano (Beat 2) */}
        <g opacity={bedPlaneOpacity} pointerEvents="none">
          {MOON_DUST.map((p, i) => {
            const y = 1300 - ((frame * p.speed + p.phase) % 1500);
            const sway = Math.sin(frame * 0.035 + i) * 26;
            return (
              <circle
                key={i}
                cx={p.x + sway}
                cy={y}
                r={p.r}
                fill="#bfdbfe"
                opacity={0.18 + 0.2 * Math.abs(Math.sin(frame * 0.05 + i))}
              />
            );
          })}
        </g>

        {/* Viñeta profunda (Beat 2) */}
        <g opacity={bedPlaneOpacity} pointerEvents="none">
          <rect x="0" y="0" width="1080" height="1920" fill="#020308" opacity="0.3" />
          <rect
            x="0"
            y="0"
            width="1080"
            height="1920"
            fill="#010204"
            opacity="0.45"
          />
        </g>

        {/* Anillo dorado luminoso expansivo (transición a Escena 6) */}
        <g opacity={ringOpacity} pointerEvents="none">
          <circle cx="540" cy="960" r={ringRadius} fill="none" stroke="#facc15" strokeWidth="16" opacity="0.92" />
          <circle cx="540" cy="960" r={ringRadius * 0.86} fill="none" stroke="#fde68a" strokeWidth="6" opacity="0.5" />
          <circle cx="540" cy="960" r={ringRadius * 1.06} fill="none" stroke="#eab308" strokeWidth="4" opacity="0.3" />
          <circle cx="540" cy="960" r={ringRadius * 0.5} fill="#facc15" opacity={ringOpacity * 0.06} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
