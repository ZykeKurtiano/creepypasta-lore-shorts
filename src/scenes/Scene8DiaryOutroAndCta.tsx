import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BEATS, SCENES } from "../data/episodeConfig";
import { SecretChamberBg } from "../components/stock/FloydTombWorldRigs";
import {
  Angelfire2001SiteCard,
  ChannelCtaCard,
} from "../components/stock/TedCaverProps";
import { FONT_MONO, FONT_SANS } from "../components/SafeZone";

/**
 * Scene8DiaryOutroAndCta — Escena 8 (globales 3328..3844, locales 0..516).
 *
 *  Beat 1 (global < 3592) : Cierre del misterio. Fondo cavernoso con grieta
 *                           vertical iluminada por resplandor verde, tarjeta
 *                           Angelfire 2001 en finalUpdateMode con contador de
 *                           años 2001 -> 2026 (SIN ACTUALIZACIONES) y titular
 *                           dramático "¿CRUZARÍAS LA GRIETA?" con marco de
 *                           evidencia de 4 nodos.
 *  Beat 2 (global >= 3592) : Invitación a YouTube (Anecdo-Pastas). Fondo
 *                           atenuado en glowstick_green y ChannelCtaCard con
 *                           spring seco (damping 14, stiffness 200).
 */

export const Scene8DiaryOutroAndCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = SCENES.scene8.start + frame;

  // --- Beat 1: cierre del misterio ---
  const beat1Opacity = interpolate(globalFrame, [3584, 3598], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat1Zoom = interpolate(
    globalFrame,
    [SCENES.scene8.start, 3592],
    [1.0, 1.09],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Contador de años 2001 -> 2026 (SIN ACTUALIZACIONES).
  const yearCounter = Math.round(
    interpolate(globalFrame, [3440, 3525], [2001, 2026], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // Titular "¿CRUZARÍAS LA GRIETA?" en finalQuestionFrame (3522).
  const questionSpring =
    globalFrame >= BEATS.finalQuestionFrame
      ? spring({
          frame: globalFrame - BEATS.finalQuestionFrame,
          fps,
          config: { damping: 16, stiffness: 170 },
        })
      : 0;

  // --- Beat 2: invitación a YouTube ---
  const beat2Opacity = interpolate(globalFrame, [3592, 3606], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaSpring =
    globalFrame >= BEATS.youtubeCtaStartFrame
      ? spring({
          frame: globalFrame - BEATS.youtubeCtaStartFrame,
          fps,
          config: { damping: 14, stiffness: 200 },
        })
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#030406", overflow: "hidden" }}>
      {/* ================= BEAT 1 — Diario sin actualizar + ¿Cruzarías la grieta? ================= */}
      <AbsoluteFill style={{ opacity: beat1Opacity }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${beat1Zoom})`,
            transformOrigin: "50% 46%",
          }}
        >
          <svg
            viewBox="0 0 1080 1920"
            width="1080"
            height="1920"
            style={{ position: "absolute", inset: 0 }}
          >
            <defs>
              <radialGradient id="crackGlowGrad" cx="50%" cy="46%" r="60%">
                <stop offset="0%" stopColor="#3dff7a" stopOpacity="0.26" />
                <stop offset="46%" stopColor="#15803d" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#030406" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Fondo cavernoso oscuro */}
            <rect width="1080" height="1920" fill="#07080a" />

            {/* Paredes rocosas claustrofóbicas a los lados */}
            <path d="M 0 0 L 230 0 L 180 430 L 250 830 L 190 1240 L 240 1620 L 200 1920 L 0 1920 Z" fill="#0d0c0f" />
            <path d="M 1080 0 L 850 0 L 900 440 L 830 840 L 890 1250 L 830 1630 L 880 1920 L 1080 1920 Z" fill="#0d0c0f" />
            <g stroke="#050508" strokeWidth="4" fill="none" opacity="0.7">
              <path d="M 60 280 L 180 520 L 130 820" />
              <path d="M 1020 300 L 890 560 L 940 860" />
            </g>

            {/* Grieta vertical iluminada desde adentro por el glow stick */}
            <path
              d="M 560 0 C 548 360 572 620 552 980 C 536 1300 566 1620 550 1920 L 596 1920 C 604 1620 580 1300 592 980 C 606 620 582 360 588 0 Z"
              fill="#05070a"
              stroke="#040507"
              strokeWidth="3"
            />
            {/* Núcleo luminoso verde dentro de la grieta */}
            <path
              d="M 566 40 C 560 380 576 640 560 980 C 548 1300 572 1620 560 1880 L 588 1880 C 590 1620 572 1300 584 980 C 596 640 580 380 580 40 Z"
              fill="#3dff7a"
              opacity={0.5 + 0.18 * Math.sin(globalFrame * 0.14)}
            />
            <ellipse cx="574" cy="900" rx="160" ry="360" fill="url(#crackGlowGrad)" />

            {/* Partículas verdes flotando lentamente */}
            <g fill="#86efac">
              {Array.from({ length: 16 }).map((_, i) => {
                const px = 360 + ((i * 67 + globalFrame * (0.4 + (i % 3) * 0.3)) % 620);
                const py = 320 + ((i * 113 + Math.sin(globalFrame * 0.03 + i) * 50) % 1500);
                return (
                  <circle
                    key={i}
                    cx={px}
                    cy={py}
                    r={1.4 + (i % 3)}
                    opacity={0.16 + (i % 3) * 0.1}
                  />
                );
              })}
            </g>
          </svg>
        </div>

        {/* Tarjeta Angelfire 2001 (finalUpdateMode, zona superior-media) */}
        <div
          style={{
            position: "absolute",
            top: 330,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            paddingInline: 60,
            boxSizing: "border-box",
          }}
        >
          <Angelfire2001SiteCard
            finalUpdateMode={true}
            dateLabel="19 MAY 2001"
            yearCounter={yearCounter}
            width={800}
          />
        </div>

        {/* Titular dramático "¿CRUZARÍAS LA GRIETA?" (finalQuestionFrame 3522) */}
        <div
          style={{
            position: "absolute",
            top: 860,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            paddingInline: 90,
            boxSizing: "border-box",
            opacity: questionSpring,
            transform: `translateY(${(1 - questionSpring) * 30}px) scale(${
              0.9 + 0.1 * Math.min(1, questionSpring)
            })`,
          }}
        >
          <div
            style={{
              position: "relative",
              display: "inline-block",
              textAlign: "center",
              fontFamily: FONT_SANS,
              fontSize: 52,
              fontWeight: 900,
              letterSpacing: 1,
              lineHeight: 1.12,
              color: "#f8fafc",
              background: "rgba(4,5,7,0.86)",
              border: "2.5px solid #3dff7a",
              borderRadius: 8,
              padding: "20px 38px",
              textShadow: "0 0 26px rgba(61,255,122,0.4), 0 4px 16px rgba(0,0,0,0.95)",
              whiteSpace: "nowrap",
            }}
          >
            ¿CRUZARÍAS LA GRIETA?
            {/* 4 nodos: superiores verdes, inferiores rojos */}
            <div
              style={{
                position: "absolute",
                top: -6,
                left: -6,
                width: 9,
                height: 9,
                background: "#3dff7a",
                boxShadow: "0 0 10px #3dff7a",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: -6,
                right: -6,
                width: 9,
                height: 9,
                background: "#3dff7a",
                boxShadow: "0 0 10px #3dff7a",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: -6,
                left: -6,
                width: 9,
                height: 9,
                background: "#ef4444",
                boxShadow: "0 0 10px #ef4444",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: -6,
                right: -6,
                width: 9,
                height: 9,
                background: "#ef4444",
                boxShadow: "0 0 10px #ef4444",
              }}
            />
          </div>
        </div>
      </AbsoluteFill>

      {/* ================= BEAT 2 — Invitación a YouTube (Anecdo-Pastas) ================= */}
      <AbsoluteFill style={{ opacity: beat2Opacity }}>
        {/* Cámara subterránea muy atenuada en glowstick_green */}
        <div style={{ position: "absolute", inset: 0, opacity: 0.55 }}>
          <SecretChamberBg
            lightMode="glowstick_green"
            boulderMoved={1}
            showPhoneCable={true}
            glowStickPos={{ x: 860, y: 1120, visible: true }}
          />
        </div>
        {/* Oscurecimiento de profundidad para dar protagonismo a la tarjeta */}
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(3,4,7,0.35) 0%, rgba(3,4,7,0.88) 78%)",
          }}
        />

        {/* ChannelCtaCard centrada limpiamente (top 460, left 160 → y 460..860) */}
        <div
          style={{
            position: "absolute",
            top: 460,
            left: 160,
            width: 760,
            opacity: ctaSpring,
            transform: `translateY(${(1 - ctaSpring) * 34}px) scale(${
              0.9 + 0.1 * Math.min(1, ctaSpring)
            })`,
            transformOrigin: "top center",
          }}
        >
          <ChannelCtaCard enterProgress={Math.min(1, ctaSpring)} />
        </div>

        {/* Sello de archivo superior (refuerza SIN ACTUALIZACIONES) */}
        <div
          style={{
            position: "absolute",
            top: 336,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            paddingInline: 90,
            boxSizing: "border-box",
            opacity: interpolate(globalFrame, [3600, 3614], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: 3,
              color: "#86efac",
              background: "rgba(5,30,20,0.85)",
              border: "1.5px solid #3dff7a",
              padding: "6px 20px",
              borderRadius: 4,
              whiteSpace: "nowrap",
            }}
          >
            ARCHIVO DE TERROR · SIN ACTUALIZACIONES
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
