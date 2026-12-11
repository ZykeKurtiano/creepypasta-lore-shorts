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
import {
  CorruptedTitleEmblem,
  SonicExeDisc,
  TomBedroomDesk,
} from "../components/stock/SonicExeProps";

/**
 * Scene1KyleDiscTitle (frames locales 0–975 | globales 0–975, 0.00s–32.50s)
 * "2011 · El Disco de Kyle y el Título ©SEGA 666".
 *
 * 3 capas densas + micro-beats cada 1.5–2.5s:
 *  - Beat 1 (0–185): gancho del disco en primer plano + etiqueta.
 *  - Beat 2 (185–360): sello retro 2011 + cuarto oscurecido + silueta fantasmal.
 *  - Beat 3 (360–612): Tom leyendo la nota desesperada de Kyle.
 *  - Beat 4 (612–700): el CD se desliza a la torre + zoom suave al monitor.
 *  - Beat 5 (700–975): título 16-bit corrompiéndose ©SEGA 666 + Sonic.exe.
 *
 * CERO screen shake: solo zooms/paneos suaves con Easing.inOut(Easing.cubic).
 */

// Partículas carmesí deterministas (primer plano, Beat 5).
const CRIMSON_EMBER = Array.from({ length: 34 }, (_, i) => ({
  x: random(i * 3 + 1) * 1080,
  y0: random(i * 7 + 2) * 1920,
  r: 2 + random(i * 5 + 3) * 3.5,
  speed: 0.5 + random(i * 11 + 4) * 1.6,
  phase: random(i * 13 + 5) * 400,
  alpha: 0.2 + random(i * 17 + 6) * 0.55,
}));

// Barras de estática/glitch sutiles (deterministas).
const GLITCH_BARS = Array.from({ length: 6 }, (_, i) => ({
  y: 360 + random(i * 23 + 9) * 900,
  h: 3 + random(i * 29 + 4) * 7,
  w: 240 + random(i * 31 + 2) * 500,
  x: random(i * 37 + 8) * 400,
}));

// Humo negro flotante en primer plano (determinista).
const SMOKE_PUFFS = Array.from({ length: 7 }, (_, i) => ({
  x: 120 + random(i * 41 + 6) * 760,
  y0: 300 + random(i * 43 + 11) * 900,
  rx: 90 + random(i * 47 + 2) * 150,
  ry: 70 + random(i * 53 + 3) * 110,
  drift: 8 + random(i * 59 + 4) * 18,
  phase: random(i * 61 + 5) * 300,
}));

/** Transform de cámara: zoom/pan suave anclado a un punto focal. */
const camera = (fx: number, fy: number, s: number): string =>
  `translate(${fx}, ${fy}) scale(${s}) translate(${-fx}, ${-fy})`;

export const Scene1KyleDiscTitle: React.FC = () => {
  const frame = useCurrentFrame();

  // ---------------------------------------------------------------- Beat 1
  const labelOpacity = interpolate(
    frame,
    [8, 30, 160, 185],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // CD en primer plano: opacidad y posición a lo largo de la escena.
  const cdOpacity = interpolate(
    frame,
    [0, 20, 250, 300, 612, 640, 695, 705],
    [0, 1, 1, 0.16, 0.16, 0.95, 0.9, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cdX = interpolate(frame, [612, 700], [540, 862], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cdY = interpolate(frame, [612, 700], [590, 940], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cdScale = interpolate(frame, [612, 700], [1.15, 0.55], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ---------------------------------------------------------------- Beat 2
  const stampOpacity = interpolate(
    frame,
    [185, 205, 340, 360],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const ghostOpacity = interpolate(
    frame,
    [200, 240, 340, 360],
    [0, 0.24, 0.24, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const redShadow = interpolate(frame, [185, 320], [0, 0.34], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ---------------------------------------------------------------- Beat 3
  const noteOpacity = interpolate(
    frame,
    [360, 390, 580, 612],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const tomSeated = frame >= 360;

  // ---------------------------------------------------------------- Beat 4
  const zoom4 = interpolate(frame, [612, 700], [1, 2.35], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const emblemSmallOpacity = interpolate(
    frame,
    [632, 665, 690, 700],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // El cuarto se desvanece al entrar el título a pantalla completa (700).
  const bedroomOpacity = interpolate(frame, [695, 705], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ---------------------------------------------------------------- Beat 5
  const beat5Opacity = interpolate(frame, [700, 712], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const corruption = interpolate(frame, [705, 765], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleRigOpacity = interpolate(frame, [720, 785], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zoom5 = interpolate(frame, [945, 975], [1, 1.3], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const monitorSubtext =
    frame < 360 ? "¿JUGAR O DESTRUIR?" : frame < 612 ? "NOTA DE KYLE..." : "INSTALLING...";
  const monitorGlowColor = frame >= 612 ? "#dc2626" : "#2563eb";

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* ================================================================
            CAPA A (Beats 1–4): cuarto de Tom + CD + Tom + nota, con zoom al
            monitor en Beat 4.
        ================================================================= */}
        <g opacity={bedroomOpacity}>
          <g transform={camera(664, 889, zoom4)}>
            {/* Fondo denso del cuarto (pared, ventana, póster, cama, escritorio, PC) */}
            <TomBedroomDesk
              monitorGlowColor={monitorGlowColor}
              monitorText="SONIC.EXE"
              monitorSubtext={monitorSubtext}
              showBedBackground
              showNoteOnDesk
              showCdCase
            />

            {/* Silueta fantasmal de Sonic.exe tras la ventana (Beat 2) */}
            <g opacity={ghostOpacity}>
              <SonicExeRig
                mode="floating_classic"
                x={210}
                y={470}
                scale={0.55}
                facing="right"
              />
            </g>

            {/* Tom: de pie con el disco (Beats 1–2) → sentado en shock (Beat 3) */}
            <HumanBase
              preset="tom"
              pose={tomSeated ? "sit_pc_shock" : "hold_cd_note"}
              emotion={tomSeated ? "horrified" : "unease"}
              facing="right"
              scale={0.96}
              x={tomSeated ? 300 : 210}
              y={810}
              showChair={tomSeated}
              showContactShadow
              rimLightColor={monitorGlowColor}
            />

            {/* CD girando en primer plano (gancho) → se desliza a la torre (Beat 4) */}
            <g opacity={cdOpacity}>
              <SonicExeDisc x={cdX} y={cdY} scale={cdScale} spinSpeed={2.5} />
            </g>

            {/* Destellos rojos alrededor del disco (Beat 1) */}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const pulse = 0.4 + 0.5 * Math.abs(Math.sin(frame * 0.2 + i * 1.7));
              const ang = (i / 6) * Math.PI * 2;
              const rr = 120 + (i % 2) * 40;
              const fx = cdX + Math.cos(ang) * rr;
              const fy = cdY + Math.sin(ang) * rr * 0.6;
              return (
                <circle
                  key={i}
                  cx={fx}
                  cy={fy}
                  r={3 + (i % 3) * 2}
                  fill="#dc2626"
                  opacity={pulse * cdOpacity}
                />
              );
            })}

            {/* Emblema 16-bit alegre apareciendo dentro del monitor (Beat 4) */}
            <g opacity={emblemSmallOpacity}>
              <CorruptedTitleEmblem
                corruption={0}
                x={664}
                y={890}
                scale={0.28}
                showBackdrop={false}
              />
            </g>

            {/* Sombra roja que oscurece el cuarto (Beat 2) */}
            <rect
              x="0"
              y="0"
              width="1080"
              height="1920"
              fill="#3a050c"
              opacity={redShadow * 0.4}
            />
          </g>

          {/* Salpicaduras carmesí de primer plano (capa 3, fijas) */}
          <g pointerEvents="none">
            <path
              d="M -20 1490 C 60 1470, 150 1510, 210 1484 C 250 1550, 180 1580, 120 1590 L -20 1620 Z"
              fill="#6b0a12"
              opacity="0.6"
            />
            <path
              d="M 900 1560 C 980 1540, 1060 1570, 1100 1546 C 1100 1610, 1030 1640, 960 1650 L 900 1680 Z"
              fill="#7f1119"
              opacity="0.55"
            />
            <circle cx="250" cy="1620" r="18" fill="#880c14" opacity="0.5" />
            <circle cx="820" cy="1700" r="12" fill="#7f1d1d" opacity="0.45" />
          </g>

          {/* Etiqueta de gancho (Beat 1) */}
          <g opacity={labelOpacity}>
            <text
              x="540"
              y="340"
              textAnchor="middle"
              fontFamily="Impact, 'Arial Black', sans-serif"
              fontSize="46"
              fontWeight="900"
              letterSpacing="4"
              fill="#f2efe9"
              stroke="#090c12"
              strokeWidth="8"
              paintOrder="stroke"
              strokeLinejoin="round"
            >
              ¿DESTRUIRLO O JUGARLO?
            </text>
            <text
              x="540"
              y="378"
              textAnchor="middle"
              fontFamily="Consolas, monospace"
              fontSize="20"
              fontWeight="700"
              letterSpacing="5"
              fill="#dc2626"
              stroke="#090c12"
              strokeWidth="6"
              paintOrder="stroke"
              strokeLinejoin="round"
            >
              UN DISCO DE KYLE
            </text>
          </g>

          {/* Sello retro 2011 — SONIC.EXE (Beat 2) */}
          <g opacity={stampOpacity}>
            <rect x="300" y="316" width="480" height="64" rx="8" fill="rgba(8,2,4,0.72)" stroke="#dc2626" strokeWidth="3" />
            <text
              x="540"
              y="360"
              textAnchor="middle"
              fontFamily="Impact, 'Arial Black', sans-serif"
              fontSize="42"
              fontWeight="900"
              letterSpacing="6"
              fill="#facc15"
              stroke="#090c12"
              strokeWidth="7"
              paintOrder="stroke"
              strokeLinejoin="round"
            >
              2011 — SONIC.EXE
            </text>
          </g>

          {/* Nota arrugada de Kyle, acercamiento legible (Beat 3) */}
          <g opacity={noteOpacity}>
            <g transform="translate(540, 355) rotate(-2)">
              <rect x="-260" y="-60" width="520" height="120" rx="6" fill="#f5ecd6" stroke="#090c12" strokeWidth="5" />
              <path d="M -252 -46 L 252 -54 M -254 -32 L 254 -38 M -252 -18 L 252 -24" stroke="#d9cbaa" strokeWidth="2" opacity="0.7" />
              <text
                x="0"
                y="-10"
                textAnchor="middle"
                fontFamily="Consolas, monospace"
                fontSize="42"
                fontWeight="900"
                letterSpacing="3"
                fill="#991b1b"
                stroke="#090c12"
                strokeWidth="7"
                paintOrder="stroke"
                strokeLinejoin="round"
              >
                DESTRUYE EL DISCO
              </text>
              <text
                x="0"
                y="40"
                textAnchor="middle"
                fontFamily="Consolas, monospace"
                fontSize="32"
                fontWeight="900"
                letterSpacing="4"
                fill="#0f172a"
                stroke="#f5ecd6"
                strokeWidth="6"
                paintOrder="stroke"
                strokeLinejoin="round"
              >
                — KYLE
              </text>
            </g>
          </g>
        </g>

        {/* ================================================================
            CAPA B (Beat 5): título a pantalla completa corrompiéndose.
        ================================================================= */}
        <g opacity={beat5Opacity}>
          <g transform={camera(540, 748, zoom5)}>
            <CorruptedTitleEmblem
              corruption={corruption}
              x={540}
              y={760}
              scale={1}
              showBackdrop
            />
            <g opacity={titleRigOpacity}>
              <SonicExeRig
                mode="title_corrupt"
                x={540}
                y={640}
                scale={1.08}
                facing="right"
                bloodIntensity={corruption}
              />
            </g>
          </g>

          {/* Partículas carmesí en primer plano */}
          {CRIMSON_EMBER.map((p, i) => {
            const y = 1920 - ((frame * p.speed + p.phase) % 2100);
            const a = p.alpha * (0.6 + 0.4 * Math.sin(frame * 0.08 + i));
            return (
              <circle
                key={i}
                cx={p.x}
                cy={y}
                r={p.r}
                fill="#dc2626"
                opacity={a * beat5Opacity}
              />
            );
          })}

          {/* Estática oscura sutil */}
          {GLITCH_BARS.map((gb, i) => {
            const on = random(Math.floor(frame / 5) + i * 13 + 1) > 0.62 ? 1 : 0;
            return (
              <rect
                key={i}
                x={gb.x}
                y={gb.y}
                width={gb.w}
                height={gb.h}
                fill={i % 2 === 0 ? "#dc2626" : "#0a0c14"}
                opacity={on * 0.28 * beat5Opacity}
              />
            );
          })}
        </g>

        {/* Humo negro flotante en primer plano (capa 3, siempre) */}
        <g pointerEvents="none">
          {SMOKE_PUFFS.map((s, i) => {
            const dx = Math.sin(frame * 0.02 + s.phase) * s.drift;
            const dy = ((frame * 0.3 + s.phase) % 400) - 200;
            return (
              <ellipse
                key={i}
                cx={s.x + dx}
                cy={s.y0 + dy * 0.4}
                rx={s.rx}
                ry={s.ry}
                fill="#05050a"
                opacity="0.22"
              />
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
