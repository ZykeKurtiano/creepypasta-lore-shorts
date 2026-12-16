import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { FONT_MONO } from "../components/SafeZone";
import { HumanBase } from "../components/stock/HumanBase";
import { SuicideMouseRig } from "../components/stock/SuicideMouseRig";
import { ArchiveProjectionRoomBg } from "../components/stock/SuicidemouseProps";
import { SixBuildingsLoopBg } from "../components/stock/VintageToonWorldRigs";
import { BEATS, SCENES } from "../data/episodeConfig";

/**
 * Scene1VaultMaltin — Escena 1 (frames locales 0..828).
 *
 * 2009 · La Bóveda, Leonard Maltin y el Archivo 09:04.
 * Escenario denso de 3 capas con micro-beats cada 1.5–2.5 s.
 */

// Frames locales (scene1.start === 0, por lo que local == global aquí).
const YEAR_2009 = BEATS.year2009Frame - SCENES.scene1.start;
const TITLE_FRAME = BEATS.suicidemouseTitleFrame - SCENES.scene1.start;
const NINE_OH_FOUR = BEATS.nineOhFourRevealFrame - SCENES.scene1.start;

/** Recorte de un círculo sobre negro (iris clásica de caricatura). */
function irisHolePath(cx: number, cy: number, r: number): string {
  const rr = Math.max(0.0001, r);
  return `M 0 0 H 1080 V 1920 H 0 Z M ${cx - rr} ${cy} A ${rr} ${rr} 0 1 0 ${
    cx + rr
  } ${cy} A ${rr} ${rr} 0 1 0 ${cx - rr} ${cy} Z`;
}

/** Motas de polvo deterministas (sin Math.random). */
function dustMote(i: number, frame: number) {
  const x = 110 + ((i * 137 + frame * 0.62) % 860);
  const y = 330 + ((i * 89 + frame * 0.24) % 620) + Math.sin(frame * 0.05 + i) * 12;
  const r = 1.6 + (i % 3);
  const o = 0.28 + ((i * 13) % 10) / 40;
  return { x, y, r, o };
}

export const Scene1VaultMaltin: React.FC = () => {
  const frame = useCurrentFrame();

  // --- Cámara: zooms suaves motivados (CERO shake) ---
  let zoom: number;
  let originX: string;
  let originY: string;
  if (frame < 316) {
    // Beat A: zoom lento 1.0 -> 1.12 centrado.
    zoom = interpolate(frame, [0, 316], [1.0, 1.12], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    originX = "50%";
    originY = "50%";
  } else if (frame < 510) {
    // Beat B: zoom suave entrando hacia el haz del proyector (izquierda).
    zoom = interpolate(frame, [316, 510], [1.08, 1.32], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    originX = "30%";
    originY = "56%";
  } else {
    zoom = 1.0;
    originX = "50%";
    originY = "50%";
  }

  // --- Beat A/B: bóveda y digitalización ---
  const timecode = frame < YEAR_2009 ? "00:00 / 09:04" : "02:30 / 09:04";
  const timelineProgress =
    frame < YEAR_2009
      ? interpolate(frame, [0, YEAR_2009], [0.05, 0.28], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(frame, [YEAR_2009, 510], [0.28, 0.52], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // Transición de emoción serious_inspect -> unease (crossfade ~10 frames).
  const inspectOpacity = interpolate(frame, [316, 326], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const uneaseOpacity = interpolate(frame, [316, 326], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Sello de archivo (Zona Segura superior y=320..420) ---
  const stampLine1Opacity = interpolate(frame, [140, YEAR_2009], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleOpacity = interpolate(frame, [TITLE_FRAME, TITLE_FRAME + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleScale = interpolate(frame, [TITLE_FRAME, TITLE_FRAME + 10], [1.5, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Beat C: HUD de línea de tiempo ---
  const anomaly = frame >= NINE_OH_FOUR;
  const hudPop = interpolate(frame, [NINE_OH_FOUR, NINE_OH_FOUR + 8], [1.6, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Iris abriendo hacia la calle (frames 510..540) ---
  const irisRadius = interpolate(frame, [510, 540], [0, 1700], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Fundido negro de celuloide + "06:00" (frames 806..828) ---
  const fadeOut = interpolate(frame, [806, 828], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const inVault = frame < 510;

  return (
    <AbsoluteFill style={{ backgroundColor: "#050507", overflow: "hidden" }}>
      {/* Cámara con zoom suave */}
      <AbsoluteFill
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: `${originX} ${originY}`,
        }}
      >
        {inVault ? (
          <>
            <ArchiveProjectionRoomBg
              projectorActive={frame > 100}
              timecode={timecode}
              timelineProgress={timelineProgress}
            />
            <svg
              viewBox="0 0 1080 1920"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            >
              {/* Leonard Maltin: inspección -> inquietud */}
              <g opacity={inspectOpacity}>
                <HumanBase
                  preset="leonard_maltin"
                  pose="hold_film_reel"
                  emotion="serious_inspect"
                  facing="right"
                  scale={1.38}
                  x={150}
                  y={660}
                />
              </g>
              <g opacity={uneaseOpacity}>
                <HumanBase
                  preset="leonard_maltin"
                  pose="hold_film_reel"
                  emotion="unease"
                  facing="right"
                  scale={1.38}
                  x={150}
                  y={660}
                />
              </g>
            </svg>
          </>
        ) : (
          <>
            <SixBuildingsLoopBg distortion={0} scrollSpeed={3.4} />
            <svg
              viewBox="0 0 1080 1920"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            >
              {/* Mickey camina triste frente a los 6 edificios */}
              <SuicideMouseRig
                mode="sad_walk"
                x={240}
                y={685}
                scale={1.45}
                facing="right"
                distortion={0}
                showContactShadow
              />
            </svg>
          </>
        )}
      </AbsoluteFill>

      {/* Sello de archivo vintage (Beat A) */}
      {inVault && (
        <div
          style={{
            position: "absolute",
            top: 322,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            zIndex: 10,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              transform: "rotate(-3deg)",
              border: "3px dashed rgba(236,230,230,0.7)",
              borderRadius: 10,
              padding: "10px 30px",
              background: "rgba(11,11,13,0.55)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 30,
                fontWeight: 800,
                letterSpacing: 6,
                color: "#ecece6",
                opacity: stampLine1Opacity,
              }}
            >
              2009 · ARCHIVO 35MM
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 26,
                fontWeight: 900,
                letterSpacing: 4,
                color: "#8f1d2c",
                opacity: titleOpacity,
                transform: `scale(${titleScale})`,
                marginTop: 6,
              }}
            >
              SUICIDEMOUSE.AVI
            </div>
          </div>
        </div>
      )}

      {/* HUD de línea de tiempo de digitalización (Beat C) */}
      {!inVault && (
        <div
          style={{
            position: "absolute",
            top: 310,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            zIndex: 10,
            pointerEvents: "none",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                letterSpacing: 4,
                color: "#8d8d94",
                opacity: 0.85,
              }}
            >
              DIGITALIZACIÓN · 35MM
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 56,
                fontWeight: 900,
                letterSpacing: 3,
                color: anomaly ? "#dc2626" : "#ecece6",
                textShadow: anomaly
                  ? "0 0 28px rgba(220,38,38,0.6)"
                  : "0 2px 14px rgba(0,0,0,0.85)",
                transform: `scale(${anomaly ? hudPop : 1})`,
              }}
            >
              {anomaly ? "02:30 → 09:04" : "02:30"}
            </div>
          </div>
        </div>
      )}

      {/* Motas de polvo en primer plano (Beat C) */}
      {!inVault && (
        <svg
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, zIndex: 5, pointerEvents: "none" }}
        >
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const m = dustMote(i, frame);
            return (
              <circle
                key={`dust-${i}`}
                cx={m.x}
                cy={m.y}
                r={m.r}
                fill="#f3f3eb"
                opacity={m.o}
              />
            );
          })}
        </svg>
      )}

      {/* Iris abriendo hacia la calle (corte a la película) */}
      {frame >= 510 && frame < 540 && (
        <svg
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, zIndex: 30, pointerEvents: "none" }}
        >
          <path d={irisHolePath(540, 960, irisRadius)} fill="#000000" fillRule="evenodd" />
        </svg>
      )}

      {/* Fundido negro de celuloide + "06:00" antes de la Escena 2 */}
      {frame >= 806 && (
        <AbsoluteFill
          style={{ zIndex: 40, pointerEvents: "none", background: "rgba(0,0,0,1)", opacity: fadeOut }}
        >
          <div
            style={{
              position: "absolute",
              top: 470,
              left: 0,
              right: 0,
              textAlign: "center",
              fontFamily: FONT_MONO,
              fontSize: 72,
              fontWeight: 900,
              letterSpacing: 10,
              color: "#ecece6",
              opacity: fadeOut,
            }}
          >
            06:00
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
