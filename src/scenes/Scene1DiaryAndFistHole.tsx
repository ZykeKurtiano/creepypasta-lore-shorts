import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BEATS } from "../data/episodeConfig";
import { MysteryCaveBlueprint } from "../components/stock/CaveCrossSectionRig";
import { FistHoleWallBg } from "../components/stock/FloydTombWorldRigs";
import { HumanBase } from "../components/stock/HumanBase";
import { Angelfire2001SiteCard } from "../components/stock/TedCaverProps";
import { FONT_MONO, FONT_SANS } from "../components/SafeZone";

/**
 * Scene1DiaryAndFistHole — Escena 1 (frames globales 0..952, locales 0..952).
 *
 *  Beat A (0..220)  : Hook "20 cm + grito". FistHoleWallBg en zoom lento,
 *                     tarjeta Angelfire 2001 entrando con spring seco y badge
 *                     "ARCHIVO DIGITAL · MARZO 2001". Pulso rojo radial en la
 *                     grieta al llegar a hookScreamFrame.
 *  Beat B (220..485): Corte transversal Rayos X (MysteryCaveBlueprint) con
 *                     scannerProgress 0->1 y routeProgress descendiendo del
 *                     árbol por el pozo de 15m. Presenta "El diario de Ted".
 *  Beat C (485..952): Diciembre 2000 -> La Tumba de Floyd. FistHoleWallBg con
 *                     holeProgress 0.05->0.85 (perforación), escombros y chispas.
 *                     Ted (kneel_drill) + B (stand_tense) perforando. Contador
 *                     DIC 2000 -> MAR 2001 y rótulo rojo "LA TUMBA DE FLOYD".
 */

const MONTHS: Array<{ from: number; label: string }> = [
  { from: 490, label: "DIC 2000" },
  { from: 640, label: "ENE 2001" },
  { from: 740, label: "FEB 2001" },
  { from: 830, label: "MAR 2001" },
];

function monthAt(frame: number): string {
  let label = MONTHS[0].label;
  for (const m of MONTHS) {
    if (frame >= m.from) {
      label = m.label;
    }
  }
  return label;
}

/** 4 nodos cuadrados técnicos en las esquinas (estilo Marco de Evidencia). */
const CornerNodes: React.FC<{ color: string; size?: number }> = ({
  color,
  size = 7,
}) => {
  const pos: React.CSSProperties[] = [
    { top: -5, left: -5 },
    { top: -5, right: -5 },
    { bottom: -5, left: -5 },
    { bottom: -5, right: -5 },
  ];
  return (
    <>
      {pos.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: size,
            height: size,
            background: color,
            boxShadow: `0 0 10px ${color}`,
            ...p,
          }}
        />
      ))}
    </>
  );
};

const HUMAN_VIEWBOX = "0 0 1080 1920";

export const Scene1DiaryAndFistHole: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- Beat A (0..220) ---
  const beatAOpacity = interpolate(frame, [225, 265], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beatAZoom = interpolate(frame, [0, 225], [1, 1.12], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulso rojo radial en la grieta al llegar al grito (hookScreamFrame 136).
  const redPulse = interpolate(
    frame,
    [
      BEATS.hookScreamFrame - 8,
      BEATS.hookScreamFrame + 2,
      BEATS.hookScreamFrame + 26,
    ],
    [0, 0.55, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Entrada spring seco de la tarjeta Angelfire 2001.
  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 150 },
  });

  // --- Beat B (220..485) ---
  const beatBOpacity = interpolate(
    frame,
    [225, 255, 470, 500],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const beatBZoom = interpolate(frame, [225, 485], [1.04, 1.1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scannerProgress = interpolate(frame, [235, 465], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const routeProgress = interpolate(frame, [245, 475], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Título "El diario de Ted el Espeleólogo" (tedDiaryTitleFrame 392).
  const diaryTitleOpacity = interpolate(
    frame,
    [BEATS.tedDiaryTitleFrame - 12, BEATS.tedDiaryTitleFrame + 10],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // --- Beat C (485..952) ---
  const beatCOpacity = interpolate(frame, [485, 512], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beatCZoom = interpolate(frame, [485, 952], [1.08, 1.0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // El agujero crece al perforar (drillMonthsFrame 874 -> 950).
  const holeProgress = interpolate(
    frame,
    [BEATS.drillMonthsFrame, 950],
    [0.05, 0.85],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Rótulo rojo "LA TUMBA DE FLOYD" con spring seco (floydTombLabelFrame 817).
  const floydSpring =
    frame >= BEATS.floydTombLabelFrame
      ? spring({
          frame: frame - BEATS.floydTombLabelFrame,
          fps,
          config: { damping: 16, stiffness: 160 },
        })
      : 0;

  const currentMonth = monthAt(frame);

  return (
    <AbsoluteFill style={{ backgroundColor: "#040507", overflow: "hidden" }}>
      {/* ================= BEAT A — Hook 20 cm + Grito ================= */}
      <AbsoluteFill style={{ opacity: beatAOpacity }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${beatAZoom})`,
            transformOrigin: "50% 46%",
          }}
        >
          <FistHoleWallBg holeProgress={0.38} windActive={true} />
          {/* Pulso rojo radial en la grieta al fondo */}
          <div
            style={{
              position: "absolute",
              left: 665 - 180,
              top: 915 - 180,
              width: 360,
              height: 360,
              background:
                "radial-gradient(circle, rgba(239,68,68,0.6) 0%, rgba(239,68,68,0) 70%)",
              opacity: redPulse,
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Badge superior técnico */}
        <div
          style={{
            position: "absolute",
            top: 300,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            paddingInline: 90,
            boxSizing: "border-box",
            opacity: cardSpring,
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 3,
              color: "#7dd3fc",
              background: "rgba(10,20,32,0.85)",
              border: "1px solid #38bdf8",
              padding: "6px 18px",
              borderRadius: 4,
              whiteSpace: "nowrap",
            }}
          >
            ARCHIVO DIGITAL · MARZO 2001
          </span>
        </div>

        {/* Tarjeta Angelfire 2001 */}
        <div
          style={{
            position: "absolute",
            top: 344,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            paddingInline: 60,
            boxSizing: "border-box",
            opacity: cardSpring,
            transform: `translateY(${(1 - cardSpring) * 44}px) scale(${
              0.92 + 0.08 * cardSpring
            })`,
          }}
        >
          <Angelfire2001SiteCard dateLabel="23 MAR 2001" width={820} />
        </div>
      </AbsoluteFill>

      {/* ================= BEAT B — Blueprint Rayos X ================= */}
      <AbsoluteFill style={{ opacity: beatBOpacity }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${beatBZoom})`,
            transformOrigin: "50% 50%",
          }}
        >
          <MysteryCaveBlueprint
            routeProgress={routeProgress}
            scannerProgress={scannerProgress}
          />
        </div>

        {/* Título "El diario de Ted el Espeleólogo" */}
        <div
          style={{
            position: "absolute",
            top: 356,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            paddingInline: 90,
            boxSizing: "border-box",
            opacity: diaryTitleOpacity,
          }}
        >
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 42,
              fontWeight: 900,
              letterSpacing: 1,
              color: "#fbbf24",
              background: "rgba(4,5,7,0.82)",
              border: "1px solid rgba(251,191,36,0.5)",
              borderRadius: 8,
              padding: "12px 26px",
              textShadow: "0 3px 14px rgba(0,0,0,0.95)",
              textAlign: "center",
            }}
          >
            El diario de Ted el Espeleólogo
          </span>
        </div>
      </AbsoluteFill>

      {/* ================= BEAT C — Diciembre 2000 · La Tumba de Floyd ================= */}
      <AbsoluteFill style={{ opacity: beatCOpacity }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${beatCZoom})`,
            transformOrigin: "50% 50%",
          }}
        >
          <FistHoleWallBg holeProgress={holeProgress} windActive={true} />
        </div>

        {/* B detrás iluminando con su casco azul */}
        <svg
          viewBox={HUMAN_VIEWBOX}
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0, overflow: "visible" }}
        >
          <HumanBase
            preset="b_partner"
            pose="stand_tense"
            facing="right"
            x={75}
            y={565}
            scale={0.92}
          />
        </svg>

        {/* Ted perforando la pared a la izquierda del agujero */}
        <svg
          viewBox={HUMAN_VIEWBOX}
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0, overflow: "visible" }}
        >
          <HumanBase
            preset="ted_caver"
            pose="kneel_drill"
            emotion="intense"
            facing="right"
            x={275}
            y={585}
            scale={0.95}
          />
        </svg>

        {/* Calendario/contador técnico DIC 2000 -> MAR 2001 */}
        <div
          style={{
            position: "absolute",
            top: 298,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            paddingInline: 90,
            boxSizing: "border-box",
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: 3,
              color: "#fde68a",
              background: "rgba(24,17,5,0.9)",
              border: "1.5px solid #f59e0b",
              padding: "8px 22px",
              borderRadius: 4,
              whiteSpace: "nowrap",
            }}
          >
            FECHA DE PERFORACIÓN · {currentMonth}
          </span>
        </div>

        {/* Rótulo rojo "LA TUMBA DE FLOYD" con 4 nodos */}
        <div
          style={{
            position: "absolute",
            top: 368,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            paddingInline: 90,
            boxSizing: "border-box",
            opacity: floydSpring,
            transform: `scale(${0.88 + 0.12 * floydSpring})`,
          }}
        >
          <div
            style={{
              position: "relative",
              display: "inline-block",
              fontFamily: FONT_MONO,
              fontSize: 40,
              fontWeight: 900,
              letterSpacing: 3,
              color: "#ff4d5a",
              background: "rgba(24,4,7,0.88)",
              border: "2.5px solid #ff4d5a",
              borderRadius: 4,
              padding: "12px 30px",
              textShadow: "0 0 24px rgba(255,77,90,0.55), 0 3px 14px rgba(0,0,0,0.95)",
              whiteSpace: "nowrap",
            }}
          >
            LA TUMBA DE FLOYD
            <CornerNodes color="#ff4d5a" />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
