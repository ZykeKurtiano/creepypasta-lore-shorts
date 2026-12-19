import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BEATS, SCENES } from "../data/episodeConfig";
import {
  FistHoleWallBg,
  WhipTerrierRig,
} from "../components/stock/FloydTombWorldRigs";
import { HumanBase } from "../components/stock/HumanBase";
import { FONT_MONO } from "../components/SafeZone";

/**
 * Scene2WarningsAndScream — Escena 2 (globales 952..1632, locales 0..680).
 *
 *  Micro-beat 1 (global < 1235) : Whip paralizada en primer plano, B intenta
 *                                 llamarla detrás. Badge "ADVERTENCIA #1 · WHIP".
 *  Micro-beat 2 (1235..1455)     : piedra raspando (indicador acústico) y el
 *                                 viento se detiene en seco (windActive -> false).
 *  Micro-beat 3 (>= 1455)        : grito desgarrador (ondas rojas) y Ted horrorizado,
 *                                 luego barricada de piedras (barricadeProgress 0->1).
 */

const HUMAN_VIEWBOX = "0 0 1080 1920";

export const Scene2WarningsAndScream: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = SCENES.scene2.start + frame;

  // Base: el agujero ya excavado al 85%.
  const holeProgress = 0.85;

  // El viento helado se detiene en seco en windStopsDeadFrame (1342).
  const windActive = globalFrame < BEATS.windStopsDeadFrame;

  // Ondas sonoras rojas del grito desgarrador (0 -> 1 -> 0.2).
  const screamWaveIntensity = interpolate(
    globalFrame,
    [
      BEATS.excavationScreamFrame,
      BEATS.excavationScreamFrame + 10,
      BEATS.excavationScreamFrame + 46,
    ],
    [0, 1, 0.2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Barricada de piedras sube con spring seco (blockRocksFrame 1585).
  const barricadeProgress =
    globalFrame >= BEATS.blockRocksFrame
      ? spring({
          frame: globalFrame - BEATS.blockRocksFrame,
          fps,
          config: { damping: 16, stiffness: 120 },
        })
      : 0;

  // Whip visible solo en el micro-beat 1.
  const whipOpacity = interpolate(
    globalFrame,
    [1226, 1246],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Badge "ADVERTENCIA #1 · WHIP".
  const whipBadgeOpacity = whipOpacity;

  // Indicador acústico "SONIDO: ROCA CONTRA ROCA" (stoneScrape1Frame 1244).
  const scrapeIndicatorOpacity = interpolate(
    globalFrame,
    [BEATS.stoneScrape1Frame, BEATS.stoneScrape1Frame + 8, BEATS.stoneScrape1Frame + 70],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Placa "VIENTO DETENIDO EN SECO" (windStopsDeadFrame 1342).
  const windStopPlateOpacity = interpolate(
    globalFrame,
    [BEATS.windStopsDeadFrame, BEATS.windStopsDeadFrame + 8, BEATS.windStopsDeadFrame + 95],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Ted cambia de kneel_drill a stand_tense horrorizado en el grito.
  const tedPose = globalFrame >= BEATS.excavationScreamFrame ? "stand_tense" : "kneel_drill";
  const tedEmotion = globalFrame >= BEATS.excavationScreamFrame ? "horrified_gasp" : "intense";

  return (
    <AbsoluteFill style={{ backgroundColor: "#040507", overflow: "hidden" }}>
      {/* Escenario base de 3 capas con el agujero excavado */}
      <FistHoleWallBg
        holeProgress={holeProgress}
        windActive={windActive}
        barricadeProgress={barricadeProgress}
        screamWaveIntensity={screamWaveIntensity}
      />

      {/* B detrás intentando llamar a Whip */}
      <svg
        viewBox={HUMAN_VIEWBOX}
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, overflow: "visible" }}
      >
        <HumanBase
          preset="b_partner"
          pose="stand_tense"
          emotion="worried"
          facing="right"
          x={90}
          y={575}
          scale={0.90}
        />
      </svg>

      {/* Ted perforando (luego horrorizado ante el grito) */}
      <svg
        viewBox={HUMAN_VIEWBOX}
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, overflow: "visible" }}
      >
        <HumanBase
          preset="ted_caver"
          pose={tedPose}
          emotion={tedEmotion}
          facing="right"
          x={275}
          y={565}
          scale={0.94}
        />
      </svg>

      {/* Whip en primer plano clavando la mirada en el agujero */}
      <svg
        viewBox={HUMAN_VIEWBOX}
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, overflow: "visible", opacity: whipOpacity }}
      >
        <WhipTerrierRig x={220} y={890} scale={1.35} facing="right" fearLevel={0.95} />
      </svg>

      {/* Badge "ADVERTENCIA #1 · WHIP" */}
      <div
        style={{
          position: "absolute",
          top: 306,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          paddingInline: 90,
          boxSizing: "border-box",
          opacity: whipBadgeOpacity,
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: 3,
            color: "#fbbf24",
            background: "rgba(20,14,4,0.9)",
            border: "1.5px solid #fbbf24",
            padding: "8px 22px",
            borderRadius: 4,
            whiteSpace: "nowrap",
          }}
        >
          ADVERTENCIA #1 · WHIP
        </span>
      </div>

      {/* Indicador acústico grave "SONIDO: ROCA CONTRA ROCA" */}
      <div
        style={{
          position: "absolute",
          top: 306,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          paddingInline: 90,
          boxSizing: "border-box",
          opacity: scrapeIndicatorOpacity,
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: 3,
            color: "#94a3b8",
            background: "rgba(8,10,14,0.9)",
            border: "1.5px solid #64748b",
            padding: "8px 22px",
            borderRadius: 4,
            whiteSpace: "nowrap",
          }}
        >
          ▓ SONIDO: ROCA CONTRA ROCA
        </span>
      </div>

      {/* Placa "VIENTO DETENIDO EN SECO" */}
      <div
        style={{
          position: "absolute",
          top: 392,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          paddingInline: 90,
          boxSizing: "border-box",
          opacity: windStopPlateOpacity,
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: 3,
            color: "#bae6fd",
            background: "rgba(7,15,24,0.9)",
            border: "2px solid #38bdf8",
            padding: "10px 26px",
            borderRadius: 4,
            textShadow: "0 0 18px rgba(56,189,248,0.5)",
            whiteSpace: "nowrap",
          }}
        >
          VIENTO DETENIDO EN SECO
        </span>
      </div>
    </AbsoluteFill>
  );
};
