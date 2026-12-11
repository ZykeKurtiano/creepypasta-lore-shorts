import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AlphaHudOverlay,
  Desk2010Bg,
} from "../components/stock/HerobrineProps";
import { HumanBase } from "../components/stock/HumanBase";
import { HerobrineRig } from "../components/stock/HerobrineRig";
import { AlphaFogLandscape } from "../components/stock/MinecraftWorldRigs";

/**
 * Scene1FogCapture — Escena 1 (frames locales 0..1005)
 *
 *  Beat 1  0..208   : Cuarto 2010 + alpha_player_2010 frente al PC, zoom 1.00 → 1.12.
 *  Beat 2  208..446 : Entrada al monitor (1.12 → 2.15), tarjeta 4CHAN y HEROBRINE.
 *  Beat 3  446..790 : Minecraft Alpha denso en niebla + Herobrine semiescondido + HUD.
 *  Beat 4  790..1005: Macro-zoom motivado 1.00 → 2.45x al rostro, ojos blancos pulsando.
 *
 *  Todo el movimiento es zoom/paneo suave (Easing.inOut(Easing.cubic)). Cero shake.
 */

const CARD_TOP = 304;
const TITLE_TOP = 420;
const LABEL_TOP = 306;

/* ============================================================================
 * Beat 1 — La captura empieza en el cuarto de 2010
 * ========================================================================== */

const Beat1Desk: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 208], [1, 1.12], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          transformOrigin: "554px 828px",
          transform: `scale(${scale})`,
        }}
      >
        <Desk2010Bg monitorMode="alpha_fog" screenGlowColor="#60a5fa" />
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <HumanBase
            preset="alpha_player_2010"
            pose="sit_pc_playing"
            emotion="curious"
            x={125}
            y={760}
            scale={1.18}
            showChair
            rimLightColor="#60a5fa"
          />
        </svg>
        {/* Viñeta atmosférica fría */}
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse at 50% 52%, rgba(6,10,18,0) 42%, rgba(3,6,11,0.72) 100%)",
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * Beat 2 — La cámara entra al monitor y aparece el nombre
 * ========================================================================== */

const Beat2Monitor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = interpolate(frame, [0, 238], [1.12, 2.15], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardIn = interpolate(frame, [8, 28], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardY = interpolate(frame, [8, 28], [22, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleVisible = frame >= 196; // 404 global
  const titlePop = spring({
    frame: frame - 196,
    fps,
    config: { damping: 16, stiffness: 110, mass: 0.7 },
  });

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          transformOrigin: "554px 828px",
          transform: `scale(${scale})`,
        }}
      >
        <Desk2010Bg monitorMode="alpha_fog" screenGlowColor="#60a5fa" />
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <HumanBase
            preset="alpha_player_2010"
            pose="sit_pc_playing"
            emotion="curious"
            x={125}
            y={760}
            scale={1.18}
            showChair
            rimLightColor="#60a5fa"
          />
        </svg>
      </AbsoluteFill>

      {/* Tarjeta de archivo 4CHAN */}
      <div
        style={{
          position: "absolute",
          top: CARD_TOP,
          left: 64,
          width: 854,
          display: "flex",
          justifyContent: "center",
          opacity: cardIn,
          transform: `translateY(${cardY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 25,
            letterSpacing: 5,
            fontWeight: 700,
            color: "#cbd5e1",
            background: "rgba(8,12,20,0.8)",
            border: "1px solid rgba(96,165,250,0.45)",
            borderRadius: 6,
            padding: "10px 22px",
            boxShadow: "0 0 26px rgba(59,130,246,0.28)",
            whiteSpace: "nowrap",
          }}
        >
          4CHAN /v/ · AUG 2010 · ANONYMOUS
        </div>
      </div>

      {/* Título frío HEROBRINE */}
      {titleVisible ? (
        <div
          style={{
            position: "absolute",
            top: TITLE_TOP,
            left: 64,
            width: 854,
            textAlign: "center",
            opacity: titlePop,
            transform: `scale(${0.86 + 0.14 * titlePop})`,
            fontFamily: "monospace",
            fontSize: 88,
            lineHeight: 1,
            fontWeight: 900,
            letterSpacing: 12,
            color: "#e2e8f0",
            textShadow:
              "0 0 22px rgba(148,197,255,0.55), 0 0 58px rgba(56,189,248,0.35), 0 4px 0 #0b1220",
          }}
        >
          HEROBRINE
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * Beat 3 — Dentro de Minecraft Alpha, Herobrine semiescondido en la niebla
 * ========================================================================== */

const Beat3AlphaWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 26], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(frame, [0, 344], [1, 1.06], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rigOpacity = interpolate(frame, [10, 52], [0, 0.78], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: enter }}>
      <AbsoluteFill
        style={{
          transformOrigin: "540px 900px",
          transform: `scale(${scale})`,
        }}
      >
        <AlphaFogLandscape fogDensity={0.92} showWater />
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <HerobrineRig
            mode="fog_stare"
            x={450}
            y={620}
            scale={0.56}
            opacity={rigOpacity}
            eyeGlowIntensity={1.05}
          />
        </svg>
      </AbsoluteFill>

      {/* Bancos de niebla frontales que respiran sobre el sujeto */}
      <div
        style={{
          position: "absolute",
          left: -140,
          top: 880,
          width: 1360,
          height: 520,
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(226,232,240,0.42) 0%, rgba(148,163,184,0) 76%)",
          filter: "blur(30px)",
          opacity: 0.8,
        }}
      />

      <AlphaHudOverlay
        hotbarY={1076}
        selectedSlot={1}
        showRenderDistance
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * Beat 4 — Macro-zoom motivated al rostro y los ojos blancos
 * ========================================================================== */

const EYE_L_X = 532;
const EYE_R_X = 590;
const EYE_Y = 709;

const Beat4WhiteEyes: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 215], [1, 2.45], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const labelIn = interpolate(frame, [10, 32], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 0.62 + 0.3 * Math.sin(frame * 0.28);

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          transformOrigin: "561px 709px",
          transform: `scale(${scale})`,
        }}
      >
        <AlphaFogLandscape fogDensity={0.88} showWater />
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <HerobrineRig
            mode="fog_stare"
            x={330}
            y={530}
            scale={1.12}
            eyeGlowIntensity={1.35}
          />
        </svg>

        {/* Pulso luminoso sobre los ojos blancos */}
        {[EYE_L_X, EYE_R_X].map((eyeX, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: eyeX - 26,
              top: EYE_Y - 16,
              width: 52,
              height: 32,
              borderRadius: 16,
              background:
                "radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.95) 0%, rgba(219,234,254,0.5) 40%, rgba(147,197,253,0) 78%)",
              filter: "blur(4px)",
              mixBlendMode: "screen",
              opacity: pulse,
            }}
          />
        ))}
      </AbsoluteFill>

      {/* Etiqueta superior limpia dentro de zona segura */}
      <div
        style={{
          position: "absolute",
          top: LABEL_TOP,
          left: 64,
          width: 854,
          display: "flex",
          justifyContent: "center",
          opacity: labelIn,
        }}
      >
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 23,
            letterSpacing: 4,
            fontWeight: 800,
            color: "#e2e8f0",
            background: "rgba(6,10,18,0.74)",
            border: "1px solid rgba(226,232,240,0.35)",
            borderRadius: 6,
            padding: "9px 20px",
            boxShadow: "0 0 20px rgba(191,219,254,0.22)",
            whiteSpace: "nowrap",
          }}
        >
          NO NAMETAG · WHITE EYES
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * Maestro
 * ========================================================================== */

export const Scene1FogCapture: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#04060a" }}>
      <Sequence from={0} durationInFrames={208}>
        <Beat1Desk />
      </Sequence>
      <Sequence from={208} durationInFrames={238}>
        <Beat2Monitor />
      </Sequence>
      <Sequence from={446} durationInFrames={344}>
        <Beat3AlphaWorld />
      </Sequence>
      <Sequence from={790} durationInFrames={215}>
        <Beat4WhiteEyes />
      </Sequence>
    </AbsoluteFill>
  );
};
