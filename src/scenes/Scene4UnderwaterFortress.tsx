import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {
  CastleCorridorBlocks,
  RedBossDoor,
  SmwHudBar,
} from "../components/stock/SmwHorrorProps";
import { MarioRig } from "../components/stock/MarioLuigiHorrorRigs";
import {
  BloodyThwompRig,
  CreepyMushroomRig,
  DrownedMarioRig,
} from "../components/stock/SmwCursedEnemiesRigs";

/**
 * Scene4UnderwaterFortress — Escena 4 (frames globales 1476..1773, local 0..297).
 *
 *  0..145 : Fortaleza submarina azul con SmwHudBar (TIME 000): Mario nada
 *           esquivando dos BloodyThwompRig que golpean el suelo ensangrentado
 *           mientras tres DrownedMarioRig azules lo persiguen.
 * 145..297: Paneo suave hacia la RedBossDoor gigante con remaches dorados
 *           custodiada por CreepyMushroomRig sonriendo; Macro-Zoom suave (2.35x)
 *           al rostro del hongo antes de que Mario lo ignore y se abra la puerta.
 */

const UnderwaterFortressBg: React.FC<{ frame: number }> = ({ frame }) => {
  const rayShift = Math.sin(frame * 0.04) * 28;
  return (
    <g>
      <defs>
        <linearGradient id="abyssWaterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#041021" />
          <stop offset="48%" stopColor="#0b2847" />
          <stop offset="100%" stopColor="#040b16" />
        </linearGradient>
        <linearGradient id="causticBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Fondo abisal azul marino */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#abyssWaterGrad)" />

      {/* Arcos y pilares sumergidos de la fortaleza azul en silueta */}
      {[110, 390, 670, 950].map((px, i) => (
        <g key={i} opacity="0.58">
          <rect x={px - 44} y="380" width="88" height="700" fill="#0d213a" stroke="#061224" strokeWidth="4" />
          <path
            d={`M ${px + 44} 520 Q ${px + 140} 410 ${px + 236} 520 L ${px + 236} 380 L ${px + 44} 380 Z`}
            fill="#091a30"
          />
          <line x1={px - 26} y1="420" x2={px - 26} y2="1040" stroke="#1e3a5f" strokeWidth="5" opacity="0.5" />
          {/* Ladrillos sumergidos */}
          <rect x={px - 36} y="620" width="72" height="36" fill="#132c4c" opacity="0.5" />
          <rect x={px - 36} y="780" width="72" height="36" fill="#132c4c" opacity="0.5" />
        </g>
      ))}

      {/* Rayos cáusticos diagonales descendiendo por el agua */}
      <polygon
        points={`${140 + rayShift},260 ${290 + rayShift},260 ${150 + rayShift},1220 ${10 + rayShift},1220`}
        fill="url(#causticBeam)"
      />
      <polygon
        points={`${520 - rayShift * 0.7},260 ${710 - rayShift * 0.7},260 ${560 - rayShift * 0.7},1220 ${380 - rayShift * 0.7},1220`}
        fill="url(#causticBeam)"
      />
      <polygon
        points={`${840 + rayShift * 0.5},260 ${990 + rayShift * 0.5},260 ${890 + rayShift * 0.5},1220 ${740 + rayShift * 0.5},1220`}
        fill="url(#causticBeam)"
      />

      {/* Suelo abisal inferior */}
      <rect x="0" y="1235" width="1080" height="685" fill="#040a14" />
    </g>
  );
};

export const Scene4UnderwaterFortress: React.FC = () => {
  const frame = useCurrentFrame();

  // Fase 1 (0..145): Tramo de Thwomps + Marios ahogados
  // Fase 2 (145..297): Tramo de la Puerta Roja + CreepyMushroomRig
  const worldPanX = interpolate(frame, [118, 165], [0, -1080], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Macro-Zoom suave (2.35x) hacia CreepyMushroomRig (165..225) y regreso (225..255)
  const mushroomZoomIn = interpolate(frame, [168, 212], [1, 2.35], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mushroomZoomOut = interpolate(frame, [226, 256], [2.35, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cameraScale = frame < 220 ? mushroomZoomIn : mushroomZoomOut;

  // Thwomp 1 cae fuerte en frame 45 (sincronizado con SFX_CUES.thwompSlam = 1521 = 1476 + 45)
  const thwomp1Y =
    frame < 34
      ? 470
      : frame < 46
        ? interpolate(frame, [34, 46], [470, 815], {
            easing: Easing.in(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : frame < 72
          ? 815
          : interpolate(frame, [72, 118], [815, 470], {
              easing: Easing.inOut(Easing.cubic),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

  const thwomp2Y =
    frame < 78
      ? 490
      : frame < 92
        ? interpolate(frame, [78, 92], [490, 815], {
            easing: Easing.in(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 815;

  const thwompSplash = interpolate(frame, [45, 50, 68], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Mario nadando por la fortaleza hacia la puerta roja
  const marioWorldX = interpolate(frame, [0, 145, 225, 286], [90, 830, 1260, 1740], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const marioSwimY = 805 + Math.sin(frame * 0.14) * 26;
  const marioDoorFade = interpolate(frame, [268, 290], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // DrownedMarioRig persiguiendo en el agua
  const drowned1X = interpolate(frame, [0, 160], [-120, 620], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const drowned2X = interpolate(frame, [10, 170], [-240, 440], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const drowned3X = interpolate(frame, [30, 190], [920, 560], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Apertura de la puerta roja (242..294)
  const doorOpen = interpolate(frame, [242, 292], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "#041021", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${cameraScale})`,
          transformOrigin: "44% 52%",
        }}
      >
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* Capa 1: Fondo submarino denso */}
          <UnderwaterFortressBg frame={frame} />

          {/* Capa 2: Mundo continuo de 2 tramos (2160px de ancho) */}
          <g transform={`translate(${worldPanX}, 0)`}>
            {/* Techo de bloques de fortaleza azul */}
            <CastleCorridorBlocks x={0} y={395} width={2160} rows={1} blockSize={90} tint="underwater" />

            {/* Suelo ensangrentado de bloques azules */}
            <CastleCorridorBlocks
              x={0}
              y={1055}
              width={2160}
              rows={2}
              blockSize={90}
              bloody
              tint="underwater"
            />

            {/* TRAMO 1: Thwomps ensangrentados + Marios ahogados */}
            <BloodyThwompRig x={295} y={thwomp1Y} scale={0.94} slamming={frame >= 38 && frame <= 65} />
            <BloodyThwompRig x={665} y={thwomp2Y} scale={0.94} slamming={frame >= 82} />

            {/* Salpicadura de sangre y burbujas al golpear el Thwomp 1 */}
            {thwompSplash > 0.02 && (
              <g opacity={thwompSplash}>
                <ellipse cx="416" cy="1058" rx={70 + (1 - thwompSplash) * 60} ry="16" fill="#dc2626" />
                {[0, 1, 2, 3, 4].map((k) => (
                  <circle
                    key={k}
                    cx={325 + k * 46}
                    cy={1035 - (1 - thwompSplash) * (40 + (k % 2) * 35)}
                    r={7 + (k % 3) * 3}
                    fill={k % 2 === 0 ? "#ef4444" : "#7dd3fc"}
                  />
                ))}
              </g>
            )}

            {/* Cadáveres azules de Mario nadando en persecución */}
            <DrownedMarioRig x={drowned1X} y={565} scale={0.86} facing="right" seedOffset={1} />
            <DrownedMarioRig x={drowned2X} y={765} scale={0.82} facing="right" seedOffset={4} />
            <DrownedMarioRig x={drowned3X} y={530} scale={0.78} facing="left" seedOffset={7} />

            {/* TRAMO 2 (x: 1080..2160): Puerta Roja con remaches dorados + Hongo perturbador */}
            {/* Pedestal de piedra detrás de la puerta */}
            <rect x="1660" y="695" width="276" height="360" rx="10" fill="#132945" stroke="#060d18" strokeWidth="6" />
            <RedBossDoor x={1706} y={782} scale={1.0} openProgress={doorOpen} />

            {/* Hongo con sonrisa humana perturbadora junto a la puerta */}
            <CreepyMushroomRig x={1448} y={880} scale={0.92} />

            {/* Mario nadando y luego cruzando la puerta roja */}
            <g opacity={marioDoorFade}>
              <MarioRig
                mode="run_narrow"
                facing="right"
                x={marioWorldX}
                y={marioSwimY}
                scale={0.82}
              />
            </g>
          </g>

          {/* Capa 3: Primer plano — Burbujas submarinas ascendentes y velos de agua */}
          {Array.from({ length: 16 }).map((_, k) => {
            const bx = 56 + ((k * 137) % 970);
            const speed = 2.6 + (k % 4) * 0.9;
            const by = 1320 - ((frame * speed + k * 89) % 980);
            const r = 4 + (k % 4) * 2.8;
            return (
              <g key={k} opacity="0.58">
                <circle
                  cx={bx + Math.sin(frame * 0.08 + k) * 14}
                  cy={by}
                  r={r}
                  fill="rgba(125,211,252,0.22)"
                  stroke="#bae6fd"
                  strokeWidth="2"
                />
                <circle
                  cx={bx + Math.sin(frame * 0.08 + k) * 14 - r * 0.3}
                  cy={by - r * 0.3}
                  r={r * 0.25}
                  fill="#ffffff"
                />
              </g>
            );
          })}

          {/* Halo oscuro submarino superior e inferior */}
          <rect x="0" y="0" width="1080" height="290" fill="rgba(2,8,18,0.45)" />
        </svg>
      </div>

      {/* HUD auténtico SMW en Zona Segura superior */}
      <SmwHudBar
        top={302}
        lives={48}
        stars={5}
        time="000"
        coins={66}
        score="99000"
        reserveItem="mushroom"
        cursedTint
      />
    </AbsoluteFill>
  );
};
