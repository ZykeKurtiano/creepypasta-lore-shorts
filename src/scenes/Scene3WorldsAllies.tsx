import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import {
  AnguirusRig,
  FaceRig,
  MothraRig,
  SolomonRig,
} from "../components/stock/GodzillaKaijuRigs";
import {
  NesGroundFloor,
  NesPlanetBoard,
} from "../components/stock/NesGodzillaProps";
import { FONT_MONO } from "../components/SafeZone";

/**
 * Scene3WorldsAllies (frames globales 1008..1614, local 606 frames = 20.20 s):
 *  - Beat A (0..225):  Mundos Imposibles: tablero planetario alternando
 *                      PATHOS/TRANCE/DEMENTIA/ENTROPY con un ícono viajando por
 *                      los nodos hexagonales.
 *  - Beat B (225..405): Quiz inquietante: Face grande centrado (neutral → manic),
 *                      pregunta "DO YOU FEAR DEATH?" y botones YES/NO en y=960.
 *  - Beat C (405..606): Nuevos aliados: Anguirus + Mothra (405..500), revelación
 *                      de Solomon (500..606) y máscara tribal carmesí final.
 */

const INK = "#06080c";

const WORLD_NAMES = ["PATHOS", "TRANCE", "DEMENTIA", "ENTROPY"] as const;

// Nodos activos del tablero hexagonal por los que viaja el ícono.
const TRAVEL_NODES = [
  { x: 470, y: 744 },
  { x: 538, y: 868 },
  { x: 742, y: 992 },
];

// Partículas estelares del primer plano (beat A).
const STAR_PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  x: random(i * 3 + 1) * 1080,
  y0: random(i * 7 + 2) * 1400,
  r: 1.6 + random(i * 5 + 3) * 2.6,
  speed: 0.6 + random(i * 9 + 4) * 1.4,
  phase: random(i * 13 + 5) * 600,
}));

// Partículas cian para la revelación de Solomon.
const CYAN_PARTICLES = Array.from({ length: 26 }, (_, i) => ({
  x: 300 + random(i * 5 + 2) * 480,
  y0: 700 + random(i * 11 + 3) * 600,
  r: 2 + random(i * 17 + 5) * 3,
}));

export const Scene3WorldsAllies: React.FC = () => {
  const frame = useCurrentFrame();

  /* ===== Beat A: Mundos Imposibles ===== */
  const worldIdx = Math.floor(frame / 55) % WORLD_NAMES.length;
  const worldName = WORLD_NAMES[worldIdx];
  const seg = Math.floor(frame / 55) % TRAVEL_NODES.length;
  const segT = (frame % 55) / 55;
  const from = TRAVEL_NODES[seg];
  const to = TRAVEL_NODES[(seg + 1) % TRAVEL_NODES.length];
  const iconX = interpolate(segT, [0, 1], [from.x, to.x], {
    easing: Easing.inOut(Easing.cubic),
  });
  const iconY = interpolate(segT, [0, 1], [from.y, to.y], {
    easing: Easing.inOut(Easing.cubic),
  });

  /* ===== Beat B: Face y quiz ===== */
  const faceExpr = frame < 315 ? "neutral_grin" : "manic";
  const yesBlink = Math.floor(frame / 16) % 2 === 0 ? 1 : 0.28;
  const noBlink = Math.floor(frame / 16) % 2 === 1 ? 1 : 0.28;

  /* ===== Beat C: aliados ===== */
  const alliesOpacity = interpolate(frame, [478, 504], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const solomonOpacity = interpolate(frame, [500, 526], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const maskProg = interpolate(frame, [582, 606], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const maskScale = interpolate(maskProg, [0, 1], [0.4, 6.5], {
    easing: Easing.in(Easing.cubic),
  });
  const maskOpacity = interpolate(maskProg, [0, 0.35, 1], [0, 0.95, 1]);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {frame < 225 ? (
          /* ================= BEAT A: Mundos Imposibles ================= */
          <g>
            <NesPlanetBoard worldName={worldName} corrupted={false} />

            {/* Ícono viajero por los nodos hexagonales */}
            <g transform={`translate(${iconX} ${iconY})`}>
              <circle r={26} fill="rgba(253,224,71,0.18)" />
              <circle r={12} fill="#fde047" stroke={INK} strokeWidth={3} />
              <circle r={4} fill="#7f1d1d" />
            </g>

            {/* Tarjetas retro en zona segura */}
            <g>
              <rect x={150} y={1020} width={240} height={92} rx={6} fill="#05070c" stroke="#38bdf8" strokeWidth={3} />
              <text x={270} y={1058} textAnchor="middle" fill="#5ff2f2" fontFamily={FONT_MONO} fontWeight={900} fontSize={22} letterSpacing={2}>
                NODE MAP
              </text>
              <text x={270} y={1090} textAnchor="middle" fill="#e2e8f0" fontFamily={FONT_MONO} fontSize={16}>
                {worldName}
              </text>
              <rect x={650} y={1020} width={240} height={92} rx={6} fill="#05070c" stroke="#f97316" strokeWidth={3} />
              <text x={770} y={1058} textAnchor="middle" fill="#fdba74" fontFamily={FONT_MONO} fontWeight={900} fontSize={22} letterSpacing={2}>
                CARTRIDGE
              </text>
              <text x={770} y={1090} textAnchor="middle" fill="#e2e8f0" fontFamily={FONT_MONO} fontSize={16}>
                NES GODZILLA
              </text>
            </g>

            {/* Partículas estelares en primer plano */}
            <g pointerEvents="none">
              {STAR_PARTICLES.map((p, i) => {
                const y = p.y0 - ((frame * p.speed + p.phase) % 800);
                return (
                  <circle
                    key={`sp-${i}`}
                    cx={p.x}
                    cy={y}
                    r={p.r}
                    fill="#e0f2fe"
                    opacity={0.35 + Math.sin(frame * 0.05 + i) * 0.25}
                  />
                );
              })}
            </g>
          </g>
        ) : frame < 405 ? (
          /* ================= BEAT B: Face y quiz ================= */
          <g>
            {/* Tablero oscuro */}
            <NesPlanetBoard worldName="ENTROPY" corrupted />

            {/* Marco pixelado del quiz */}
            <rect x={110} y={330} width={860} height={820} fill="rgba(4,6,10,0.82)" stroke="#38bdf8" strokeWidth={4} />
            <rect x={122} y={342} width={836} height={796} fill="none" stroke="#0e7490" strokeWidth={2} />

            {/* Caja de pregunta */}
            <rect x={240} y={356} width={600} height={62} rx={4} fill="#05070c" stroke="#dc2626" strokeWidth={3} />
            <text x={540} y={398} textAnchor="middle" fill="#fca5a5" fontFamily={FONT_MONO} fontWeight={900} fontSize={28} letterSpacing={3}>
              DO YOU FEAR DEATH?
            </text>

            {/* Face grande centrado (neutral → manic) */}
            <FaceRig
              expression={faceExpr as "neutral_grin" | "manic"}
              scale={1.7}
              x={268}
              y={418}
            />

            {/* Botones YES / NO parpadeando en y=960 */}
            <g transform="translate(0, 960)">
              <g opacity={yesBlink}>
                <rect x={340} y={0} width={180} height={70} rx={6} fill="#7f1d1d" stroke="#dc2626" strokeWidth={4} />
                <text x={430} y={47} textAnchor="middle" fill="#fef08a" fontFamily={FONT_MONO} fontWeight={900} fontSize={30}>
                  YES
                </text>
              </g>
              <g opacity={noBlink}>
                <rect x={560} y={0} width={180} height={70} rx={6} fill="#0f172a" stroke="#38bdf8" strokeWidth={4} />
                <text x={650} y={47} textAnchor="middle" fill="#e0f2fe" fontFamily={FONT_MONO} fontWeight={900} fontSize={30}>
                  NO
                </text>
              </g>
            </g>
          </g>
        ) : (
          /* ================= BEAT C: Nuevos aliados ================= */
          <g>
            {/* Cielo dramático */}
            <defs>
              <linearGradient id="s3c-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0a1020" />
                <stop offset="60%" stopColor="#1b1a33" />
                <stop offset="100%" stopColor="#3a1a1a" />
              </linearGradient>
            </defs>
            <rect x={0} y={0} width={1080} height={1920} fill="url(#s3c-sky)" />
            <circle cx={540} cy={430} r={140} fill="#f97316" opacity={0.12} />
            <circle cx={540} cy={430} r={90} fill="#fdba74" opacity={0.16} />

            {/* Montañas rotas al fondo */}
            <path
              d="M 0 820 L 150 640 L 320 760 L 520 620 L 720 780 L 900 640 L 1080 760 L 1080 1080 L 0 1080 Z"
              fill="#151022"
              stroke="#475569"
              strokeWidth={3}
              opacity={0.9}
            />

            {/* Suelo rocoso */}
            <NesGroundFloor variant="rock_cracked" y={1080} width={1080} height={840} />

            {/* Anguirus marchando + Mothra aleteando (405..500) */}
            <g opacity={alliesOpacity}>
              <AnguirusRig facing="right" scale={1.2} x={70} y={1122} />
              <MothraRig scale={1.1} x={330} y={690} />
            </g>

            {/* Revelación heroica de Solomon + partículas cian (500..606) */}
            <g opacity={solomonOpacity}>
              {CYAN_PARTICLES.map((p, i) => {
                const y = p.y0 - ((frame * 1.1 + i * 37) % 520);
                return (
                  <circle
                    key={`cy-${i}`}
                    cx={p.x}
                    cy={y}
                    r={p.r}
                    fill="#22d3ee"
                    opacity={0.5 + Math.sin(frame * 0.08 + i) * 0.3}
                  />
                );
              })}
              <SolomonRig
                wingsOpen
                showBanner
                facing="right"
                scale={1.5}
                x={195}
                y={885}
              />
            </g>

            {/* Máscara tribal carmesí expandiéndose a pantalla completa */}
            {maskProg > 0 ? (
              <g transform={`translate(540 960) scale(${maskScale})`} opacity={maskOpacity}>
                <path
                  d="M 0 -150
                     C 95 -150, 160 -78, 160 0
                     C 160 92, 95 150, 0 150
                     C -95 150, -160 92, -160 0
                     C -160 -78, -95 -150, 0 -150 Z"
                  fill="#991b1b"
                  stroke="#450a0a"
                  strokeWidth={8}
                />
                {/* Frente tribal */}
                <path d="M -120 -40 L -40 -40 L -80 -10 Z" fill="#1f0306" />
                <path d="M 40 -40 L 120 -40 L 80 -10 Z" fill="#1f0306" />
                {/* Ojos angulares */}
                <path d="M -95 -70 L -40 -86 L -46 -50 Z" fill="#fde047" />
                <path d="M 40 -86 L 95 -70 L 46 -50 Z" fill="#fde047" />
                {/* Nariz vertical */}
                <path d="M -8 -30 L 8 -30 L 0 20 Z" fill="#1f0306" />
                {/* Boca tribal ancha */}
                <path d="M -96 66 L 0 96 L 96 66 L 0 78 Z" fill="#1f0306" />
                <path d="M -70 72 L 0 96 L 70 72 L 0 82 Z" fill="#dc2626" />
              </g>
            ) : null}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
