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
import { HumanBase } from "../components/stock/HumanBase";
import { FieldPhoneAndGlowStick } from "../components/stock/TedCaverProps";
import { FONT_MONO } from "../components/SafeZone";

/**
 * Scene6PhoneBlackoutGlowstick — Escena 6 (globales 2480..2872, locales 0..392).
 *
 *  Cambio de lente dramático de 3 fases sobre SecretChamberBg:
 *   Fase 1 (global < 2734): headlamp + teléfono de cable CONECTADO y raspado.
 *   Fase 2 (2734..2805)   : golpe de casco -> apagón total pitch_black, SIN SEÑAL.
 *   Fase 3 (>= 2805)      : quiebre/lanzamiento del glow stick verde (#3dff7a).
 */

const HUMAN_VIEWBOX = "0 0 1080 1920";

export const Scene6PhoneBlackoutGlowstick: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = SCENES.scene6.start + frame;

  // --- Fases de cambio de lente ---
  const isBlack =
    globalFrame >= BEATS.helmetHitDarkFrame && globalFrame < 2805;
  const isGreen = globalFrame >= 2805;
  const lightMode: "headlamp" | "pitch_black" | "glowstick_green" = isGreen
    ? "glowstick_green"
    : isBlack
      ? "pitch_black"
      : "headlamp";

  // Fase 1: barrido del haz del casco 0.3 -> 0.75.
  const headlampAim = interpolate(
    globalFrame,
    [BEATS.fieldPhoneFrame, BEATS.stoneScrape2Frame],
    [0.3, 0.75],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Ted: avanza en la Sala Grande, cambia de emoción al raspado y a glow stick.
  const tedPose = isGreen ? "panic_glowstick" : "stand_tense";
  const tedEmotion = isGreen
    ? "horrified_gasp"
    : globalFrame >= BEATS.stoneScrape2Frame
      ? "horrified"
      : "unease";
  const headlampOff = globalFrame >= BEATS.helmetHitDarkFrame;
  const tedRim: string | undefined = isGreen
    ? "#3dff7a"
    : isBlack
      ? "#334155"
      : undefined;
  const tedOpacity = isBlack ? 0.15 : 1;

  // Teléfono de campo + glow stick.
  const signalLost = globalFrame >= BEATS.helmetHitDarkFrame;
  const crackProgress = isGreen
    ? spring({
        frame: globalFrame - 2805,
        fps,
        config: { damping: 15, stiffness: 180 },
      })
    : 0;
  const throwProgress = isGreen
    ? interpolate(globalFrame, [2805, 2862], [0, 1], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  // Glow stick volando en arco parabólico hacia la roca redonda (SecretChamberBg).
  const throwT = interpolate(globalFrame, [2805, 2846], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const gsX = interpolate(throwT, [0, 1], [520, 730]);
  const gsY =
    interpolate(throwT, [0, 1], [940, 1000]) - Math.sin(throwT * Math.PI) * 190;
  const glowStickPos = {
    x: gsX,
    y: gsY,
    visible: isGreen && throwT > 0.02 && throwT < 0.88,
  };

  // Destello blanco de 4 frames al golpearse el casco.
  const flashOpacity = interpolate(
    globalFrame,
    [
      BEATS.helmetHitDarkFrame,
      BEATS.helmetHitDarkFrame + 2,
      BEATS.helmetHitDarkFrame + 5,
    ],
    [0, 0.95, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Ondas sísmicas graves emanando del borde derecho (stoneScrape2Frame).
  const seismicIntensity = interpolate(
    globalFrame,
    [
      BEATS.stoneScrape2Frame,
      BEATS.stoneScrape2Frame + 12,
      BEATS.stoneScrape2Frame + 60,
    ],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Indicador de respiración/pulso durante el apagón total.
  const pulseOpacity = interpolate(
    globalFrame,
    [BEATS.helmetHitDarkFrame + 6, BEATS.helmetHitDarkFrame + 18, 2794, 2805],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const pulse = 0.55 + 0.45 * Math.sin(globalFrame * 0.55);

  return (
    <AbsoluteFill style={{ backgroundColor: "#030406", overflow: "hidden" }}>
      {/* Cámara subterránea con cambio de lente + cable + glow stick volando */}
      <SecretChamberBg
        lightMode={lightMode}
        boulderMoved={0}
        showPhoneCable={true}
        headlampAim={headlampAim}
        glowStickPos={glowStickPos}
      />

      {/* Ted avanzando / a oscuras / en pánico con glow stick */}
      <svg
        viewBox={HUMAN_VIEWBOX}
        width="1080"
        height="1920"
        style={{
          position: "absolute",
          inset: 0,
          overflow: "visible",
          opacity: tedOpacity,
        }}
      >
        <HumanBase
          preset="ted_caver"
          pose={tedPose}
          emotion={tedEmotion}
          facing="right"
          headlampOff={headlampOff}
          rimLightColor={tedRim}
          x={150}
          y={570}
          scale={0.90}
        />
      </svg>

      {/* Ondas sísmicas graves desde el borde derecho */}
      <svg
        viewBox={HUMAN_VIEWBOX}
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, overflow: "visible" }}
      >
        <g fill="none" stroke="#94a3b8" opacity={seismicIntensity}>
          {[0, 1, 2].map((i) => {
            const r =
              40 +
              i * 42 +
              Math.max(0, globalFrame - BEATS.stoneScrape2Frame) * 2.5;
            return (
              <ellipse
                key={i}
                cx={890}
                cy={950}
                rx={r * 1.4}
                ry={r * 0.8}
                strokeWidth={4 - i}
                opacity={Math.max(0, 1 - i * 0.3)}
              />
            );
          })}
        </g>
      </svg>

      {/* Destello blanco del golpe de casco */}
      <AbsoluteFill style={{ background: "#f8fafc", opacity: flashOpacity }} />

      {/* Teléfono de campo + glow stick (zona superior segura) */}
      <div
        style={{
          position: "absolute",
          top: 290,
          left: 95,
          transform: "scale(0.68)",
          transformOrigin: "top left",
        }}
      >
        <FieldPhoneAndGlowStick
          signalLost={signalLost}
          crackProgress={crackProgress}
          throwProgress={throwProgress}
        />
      </div>

      {/* Indicador de respiración/pulso en la oscuridad */}
      <div
        style={{
          position: "absolute",
          top: 590,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          paddingInline: 90,
          boxSizing: "border-box",
          opacity: pulseOpacity,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: FONT_MONO,
            background: "rgba(6,6,8,0.82)",
            border: "1px solid #7f1d1d",
            borderRadius: 4,
            padding: "8px 20px",
          }}
        >
          <span
            style={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              background: "#ef4444",
              opacity: pulse,
              boxShadow: "0 0 12px rgba(239,68,68,0.8)",
            }}
          />
          <span
            style={{
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: 3,
              color: "#fca5a5",
            }}
          >
            SIN LUZ · PULSO ELEVADO
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
