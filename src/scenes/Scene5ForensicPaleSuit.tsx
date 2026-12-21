import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { TreasureIslandBasementBg } from "../components/stock/AbandonedParkWorldRigs";
import { HumanBase } from "../components/stock/HumanBase";
import { PhotoNegativeMickeyRig } from "../components/stock/PhotoNegativeMickeyRig";
import { FONT_MONO, FONT_SANS, SafeCentered } from "../components/SafeZone";

/**
 * Scene5ForensicPaleSuit (frames globales 1962–2314, local 0–352).
 *
 * Beat A (0–175): sótano con el hallazgo forense censurado con cinta policial
 *   amarilla y la nota en la botarga caída (showForensicTape). Steven
 *   (shock_drop) retrocede en shock y aparece la etiqueta forense superior
 *   "HALLAZGO — CASO DESAPARECIDA 2003".
 * Beat B (175–352): el sujeto pálido de boca negra (retake_pale_suit) emerge de
 *   la puerta trasera caminando calmado y creciendo en perspectiva mientras
 *   Steven retrocede hacia la izquierda. En los últimos 45 frames, un suave
 *   acercamiento cinematográfico encuadra la boca negra y la señal miniDV corta
 *   con un cartel técnico "NO SIGNAL — REC STOPPED" (sin shake).
 */

const BEAT_B = 175;
const ZOOM_START = 290;
const ZOOM_END = 345;
const NO_SIGNAL_START = 334;

export const Scene5ForensicPaleSuit: React.FC = () => {
  const frame = useCurrentFrame();

  // --- Beat A: puerta abriéndose y hallazgo forense ---
  const backDoorOpen = interpolate(frame, [0, 120], [0.45, 0.95], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const labelOpacity = interpolate(
    frame,
    [10, 40, BEAT_B - 14, BEAT_B + 8],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Steven retrocede unos pasos en shock (Beat A) y huye a la izquierda (Beat B).
  const stevenX =
    frame < BEAT_B
      ? interpolate(frame, [0, 55], [205, 185], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(frame, [BEAT_B, BEAT_B + 135], [185, 40], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // --- Beat B: retake_pale_suit emerge de la puerta creciendo en perspectiva ---
  const mickeyX = interpolate(frame, [BEAT_B, BEAT_B + 155], [490, 375], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mickeyScale = interpolate(frame, [BEAT_B, BEAT_B + 155], [0.62, 1.08], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mickeyFloorY = interpolate(frame, [BEAT_B, BEAT_B + 155], [1405, 1465], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mickeyY = mickeyFloorY - 710 * mickeyScale;
  const walkCycle = Math.max(0, frame - BEAT_B);

  // --- Acercamiento cinematográfico final encuadrando la boca negra ---
  const zoomProgress = interpolate(frame, [ZOOM_START, ZOOM_END], [0, 1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camScale = 1 + zoomProgress * 0.18;
  // Centro del rostro de la botarga dentro del viewBox 540x760 del rig.
  const faceCX = mickeyX + 270 * mickeyScale;
  const faceCY = mickeyY + 182 * mickeyScale;

  // --- Corte de señal miniDV (sin shake, solo estática técnica) ---
  const noSignalOpacity = interpolate(
    frame,
    [NO_SIGNAL_START, NO_SIGNAL_START + 6],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const focusGlow = 0.5 + 0.2 * Math.sin(frame * 0.1);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, overflow: "hidden" }}
      >
        <defs>
          <radialGradient id="s5-focus" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.4" />
            <stop offset="60%" stopColor="#fef3c7" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#fef3c7" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g
          transform={`translate(${faceCX}, ${faceCY}) scale(${camScale}) translate(${-faceCX}, ${-faceCY})`}
        >
          <TreasureIslandBasementBg
            vinylSpin
            padlockBroken={1}
            backDoorOpen={backDoorOpen}
            showForensicTape={frame < BEAT_B}
            showCamcorderHud
          />

          {/* Foco de la cámara iluminando el rincón censurado */}
          <g opacity={0.12}>
            <polygon
              points={`${stevenX + 150},940 560,1000 940,1240`}
              fill="url(#s5-focus)"
            />
          </g>
          <ellipse cx="880" cy="1290" rx="300" ry="270" fill="url(#s5-focus)" opacity={focusGlow} />

          <HumanBase
            preset="steven_jared"
            pose="shock_drop"
            emotion="horrified"
            facing="right"
            x={stevenX}
            y={935}
            scale={0.95}
            showContactShadow
            rimLightColor="#fca5a5"
          />

          {frame >= BEAT_B && (
            <PhotoNegativeMickeyRig
              mode="retake_pale_suit"
              x={mickeyX}
              y={mickeyY}
              scale={mickeyScale}
              facing="left"
              walkCycle={walkCycle}
              backlightIntensity={0.9}
            />
          )}
        </g>
      </svg>

      {/* Etiqueta forense superior */}
      {labelOpacity > 0 && (
        <SafeCentered top={365} zIndex={6}>
          <div
            style={{
              display: "inline-block",
              opacity: labelOpacity,
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 4,
              color: "#f8fafc",
              textShadow: "0 2px 14px rgba(0,0,0,0.95)",
              border: "1px solid rgba(250,204,21,0.45)",
              borderLeft: "5px solid #eab308",
              borderRadius: 6,
              padding: "9px 24px",
              background: "rgba(4,6,10,0.66)",
            }}
          >
            HALLAZGO — CASO DESAPARECIDA 2003
          </div>
        </SafeCentered>
      )}

      {/* Corte de señal miniDV: NO SIGNAL · REC STOPPED */}
      {noSignalOpacity > 0 && (
        <AbsoluteFill
          style={{ zIndex: 30, background: "rgba(2,4,8,0.96)", opacity: noSignalOpacity }}
        >
          {/* Estática técnica (scanlines fijas, sin shake) */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "repeating-linear-gradient(to bottom, rgba(148,163,184,0.05) 0px, rgba(148,163,184,0.05) 1px, transparent 1px, transparent 4px)",
            }}
          />
          <SafeCentered top={870} zIndex={31}>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 900,
                fontSize: 72,
                letterSpacing: 6,
                color: "#e2e8f0",
                textShadow: "0 0 22px rgba(148,163,184,0.5)",
              }}
            >
              NO SIGNAL
            </div>
            <div
              style={{
                marginTop: 16,
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: 4,
                color: "#94a3b8",
              }}
            >
              REC STOPPED · MINI-DV #07
            </div>
            <div
              style={{
                width: 180,
                height: 2,
                margin: "20px auto 0",
                background:
                  "linear-gradient(90deg, transparent, rgba(148,163,184,0.6), transparent)",
              }}
            />
          </SafeCentered>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
