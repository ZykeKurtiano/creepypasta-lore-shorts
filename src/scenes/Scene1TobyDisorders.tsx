import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONT_MONO, FONT_SANS, SafeCentered } from "../components/SafeZone";
import { TicciTobyRig, TOBY_VIEWBOX } from "../components/stock/TicciTobyRig";
import {
  CarInteriorOverlay,
  DiagnosisCards,
} from "../components/stock/TicciTobyProps";

/**
 * Scene1TobyDisorders (frames globales 0–612, 0.00–20.40s).
 *
 * Escenario denso de 3 capas: interior del auto de noche (ventanilla con
 * bosque de pinos en paralaje, asiento trasero y espejo retrovisor que
 * refleja a Connie), Toby Rogers sentado mirando por la ventanilla y, en
 * primer plano, reflejos de vidrio, pilar de la puerta y destello creciente
 * de faros preparando el impacto de la Escena 2.
 */

const PLATE_IN = 245;
const PLATE_HOLD = 396;
const PLATE_OUT = 414;

export const Scene1TobyDisorders: React.FC = () => {
  const frame = useCurrentFrame(); // local == global (escena 1 arranca en 0)

  // --- Cámara motivada (paneo/zoom suave hacia Toby, SIN shake) ---
  const introProg = interpolate(frame, [0, 143], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const macroProg = interpolate(frame, [415, 563], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camScale = 1 + introProg * 0.08 + macroProg * 0.18;
  const camX = interpolate(frame, [0, 143], [0, -22], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Pulso visual frío sobre el retrovisor (143–245) ---
  const mirrorPulse = interpolate(
    frame,
    [143, 182, 245],
    [0, 0.62, 0.22],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // --- Grieta luminosa estilizada en el reflejo de la ventanilla ---
  const crackOpacity = interpolate(frame, [168, 226], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Destello creciente de faros (588–612) ---
  const headlightFlash = interpolate(frame, [588, 604, 612], [0, 0.6, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Placa sobria superior "EXPEDIENTE #17 · TOBY ROGERS" ---
  const plateOpacity = interpolate(
    frame,
    [PLATE_IN, PLATE_IN + 30, PLATE_HOLD, PLATE_OUT],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      {/* Escenario + Toby bajo la cámara motivada */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${camX}px, 0px) scale(${camScale})`,
          transformOrigin: "62% 60%",
        }}
      >
        {/* Fondo / Plano medio: interior del auto, bosque y retrovisor */}
        <CarInteriorOverlay
          showMirrorConnie
          headlightFlash={headlightFlash}
        />

        {/* Pulso visual frío sobre el retrovisor */}
        <div
          style={{
            position: "absolute",
            top: 300,
            left: 250,
            width: 560,
            height: 150,
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(96,165,250,0.5), rgba(96,165,250,0.12) 55%, transparent 78%)",
            opacity: mirrorPulse,
            pointerEvents: "none",
          }}
        />

        {/* Grieta luminosa estilizada en el reflejo de la ventanilla */}
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{
            position: "absolute",
            inset: 0,
            opacity: crackOpacity,
            pointerEvents: "none",
          }}
        >
          <g
            stroke="#aee2ff"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Grieta confinada a la ventanilla (y 470–1030, x 80–560), nunca sobre el espejo */}
            <path d="M 200 470 L 250 540 L 220 640 L 300 760 L 260 880" strokeWidth="5" opacity="0.9" />
            <path d="M 250 540 L 340 580 L 326 670" strokeWidth="3" opacity="0.7" />
            <path d="M 220 640 L 150 690 L 160 760" strokeWidth="3" opacity="0.7" />
            <path d="M 300 760 L 380 790 L 370 900" strokeWidth="2.5" opacity="0.55" />
            <path d="M 200 470 L 250 540 L 220 640 L 300 760 L 260 880" strokeWidth="1.4" opacity="0.95" />
          </g>
        </svg>

        {/* Toby sentado en el asiento trasero derecho mirando por la ventanilla */}
        <div style={{ position: "absolute", left: 600, top: 460 }}>
          <svg
            viewBox={TOBY_VIEWBOX}
            width={420}
            height={680}
            style={{ overflow: "visible" }}
          >
            <TicciTobyRig
              stage="hospital_civilian"
              action="car_window_gaze"
              facing="right"
              scale={1}
              rimLightColor="#60a5fa"
            />
          </svg>
        </div>
      </div>

      {/* Primer plano: pilar de la puerta desenfocado (derecha) */}
      <div
        style={{
          position: "absolute",
          top: -80,
          right: -60,
          width: 220,
          height: 2080,
          background:
            "linear-gradient(90deg, rgba(4,6,10,0) 0%, rgba(4,6,10,0.9) 55%, rgba(2,3,5,0.98) 100%)",
          filter: "blur(8px)",
          pointerEvents: "none",
        }}
      />
      {/* Reflejos diagonales de vidrio nocturno */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(115deg, transparent 20%, rgba(190,220,245,0.07) 34%, transparent 46%, transparent 62%, rgba(190,220,245,0.05) 74%, transparent 86%)",
          pointerEvents: "none",
        }}
      />

      {/* Placa sobria superior (top 304, fuera de la franja de subtítulos) */}
      {plateOpacity > 0.01 && (
        <SafeCentered top={304} zIndex={8}>
          <div
            style={{
              display: "inline-block",
              opacity: plateOpacity,
              padding: "12px 26px",
              background: "rgba(12,19,32,0.82)",
              border: "1px solid rgba(158,27,36,0.55)",
              borderLeft: "6px solid #9e1b24",
              borderRadius: 8,
              boxShadow: "0 12px 34px rgba(0,0,0,0.6)",
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 16,
                letterSpacing: 4,
                color: "#f87171",
                fontWeight: 700,
              }}
            >
              EXPEDIENTE #17
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: FONT_SANS,
                fontSize: 30,
                fontWeight: 900,
                letterSpacing: 1.5,
                color: "#f1f5f9",
                textShadow: "0 2px 16px rgba(0,0,0,0.9)",
              }}
            >
              TOBY ROGERS
            </div>
          </div>
        </SafeCentered>
      )}

      {/* Fichas clínicas progresivas (a la izquierda sobre la ventanilla, debajo
          del espejo retrovisor y encima de los subtítulos, sin tapar a Toby) */}
      <div
        style={{
          position: "absolute",
          top: 185,
          left: -10,
          transform: "scale(0.66)",
          transformOrigin: "top left",
        }}
      >
        <DiagnosisCards
          showPainCard={frame >= 415}
          showTouretteCard={frame >= 460}
          showSchoolEcho={frame >= 563}
        />
      </div>
    </AbsoluteFill>
  );
};
