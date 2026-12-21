import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CharacterPrepRoomBg,
  MowglisPalaceBg,
} from "../components/stock/AbandonedParkWorldRigs";
import { HumanBase } from "../components/stock/HumanBase";
import { PhotoNegativeMickeyRig } from "../components/stock/PhotoNegativeMickeyRig";
import { FONT_MONO, FONT_SANS, SafeCentered } from "../components/SafeZone";

/**
 * Scene2PhotoNegativeMickey (frames globales 750–1378, local 0–628).
 *
 * Beat A (0–235): Photo-Negative Mickey se levanta de la oscuridad y el
 *   barrido de inversión Foto-Negativa transforma la sala a cian/cobalt/amarillo.
 * Beat B (235–475): la línea helada "¿QUIERES VER CÓMO ME QUITO LA CABEZA?"
 *   y el arrancado de cabeza con líquido amarillo espeso.
 * Beat C (475–628): corte al exterior, el letrero ahora dice ABANDONED BY GOD.
 */

const INVERT_FRAME = 136; // BEATS.negativeInvertFrame - 750
const QUOTE_FRAME = 238;
const HEAD_PULL_FRAME = 348; // BEATS.headPullYellowFrame - 750
const BEAT_C = 475;

export const Scene2PhotoNegativeMickey: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- Beat A ---
  const riseProgress = interpolate(frame, [35, 130], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const negativeInvert = interpolate(frame, [INVERT_FRAME, INVERT_FRAME + 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const backlightIntensity = interpolate(frame, [INVERT_FRAME, INVERT_FRAME + 40], [0.7, 1.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const plateOpacity = interpolate(frame, [INVERT_FRAME + 6, INVERT_FRAME + 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Beat B ---
  const quotePop = spring({
    frame: frame - QUOTE_FRAME,
    fps,
    config: { damping: 15, stiffness: 260 },
  });
  const quoteVisible = frame >= QUOTE_FRAME && frame < HEAD_PULL_FRAME + 20;
  const headLiftProgress = interpolate(frame, [HEAD_PULL_FRAME, HEAD_PULL_FRAME + 36], [0.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camZoom = interpolate(frame, [HEAD_PULL_FRAME, HEAD_PULL_FRAME + 120], [1, 1.12], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Beat C ---
  const fleeX = interpolate(frame, [BEAT_C, BEAT_C + 130], [700, 190], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const redGlow = interpolate(frame, [BEAT_C, BEAT_C + 40], [0.15, 0.42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const mode = frame >= HEAD_PULL_FRAME ? "head_off_yellow" : "photo_negative";

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, overflow: "hidden" }}
      >
        <defs>
          <radialGradient id="s2-redGlow" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#dc2626" stopOpacity="0.5" />
            <stop offset="60%" stopColor="#7f1d1d" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#05070c" stopOpacity="0" />
          </radialGradient>
        </defs>

        {frame < BEAT_C ? (
          /* ------------------------- BEAT A + B: Character Prep + Mickey ------------------------- */
          <g transform={`translate(540, 960) scale(${camZoom}) translate(-540, -960)`}>
            <CharacterPrepRoomBg
              doorOpenProgress={1}
              negativeInvert={negativeInvert}
              showWallGraffiti
            />
            <PhotoNegativeMickeyRig
              mode={mode}
              x={270}
              y={500}
              scale={1.02}
              facing="right"
              riseProgress={riseProgress}
              headLiftProgress={headLiftProgress}
              backlightIntensity={backlightIntensity}
              showContactShadow
            />
          </g>
        ) : (
          /* ------------------------- BEAT C: exterior, ABANDONED BY GOD ------------------------- */
          <g>
            <MowglisPalaceBg wallSignMode="god" beamSweep={0.4} />
            {/* Foco rojo policial iluminando la pintada goteante */}
            <rect x="0" y="0" width="1080" height="1920" fill="url(#s2-redGlow)" opacity={redGlow} />
            <HumanBase
              preset="urbex_explorer"
              pose="turn_sprint"
              emotion="horrified"
              facing="left"
              x={fleeX}
              y={915}
              scale={1.0}
              showContactShadow
              rimLightColor="#f87171"
            />
          </g>
        )}
      </svg>

      {/* Placa técnica ANOMALÍA */}
      {frame < BEAT_C && (
        <SafeCentered top={325} zIndex={6}>
          <div
            style={{
              display: "inline-block",
              opacity: plateOpacity,
              fontFamily: FONT_MONO,
              fontSize: 21,
              fontWeight: 700,
              letterSpacing: 3,
              color: "#fde047",
              textShadow: "0 2px 14px rgba(0,0,0,0.95)",
              border: "1px solid rgba(253,224,71,0.45)",
              borderRadius: 6,
              padding: "8px 22px",
              background: "rgba(4,6,10,0.62)",
            }}
          >
            ANOMALÍA: PHOTO-NEGATIVE MICKEY
          </div>
        </SafeCentered>
      )}

      {/* Línea flotante helada */}
      {quoteVisible && (
        <SafeCentered top={465} zIndex={7}>
          <div
            style={{
              opacity: Math.min(1, quotePop * 1.4),
              transform: `scale(${0.9 + 0.1 * quotePop})`,
              fontFamily: FONT_SANS,
              fontWeight: 900,
              fontSize: 46,
              letterSpacing: 1,
              lineHeight: 1.1,
              color: "#e0f2fe",
              textShadow:
                "0 0 18px rgba(56,189,248,0.65), 0 3px 26px rgba(0,0,0,0.95)",
            }}
          >
            ¿QUIERES VER CÓMO
            <br />
            ME QUITO LA CABEZA?
          </div>
        </SafeCentered>
      )}
    </AbsoluteFill>
  );
};
