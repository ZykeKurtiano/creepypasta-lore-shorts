import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_SANS } from "../components/SafeZone";
import { HumanBase } from "../components/stock/HumanBase";
import { SuicideMouseRig } from "../components/stock/SuicideMouseRig";
import { Studio1928DeskBg } from "../components/stock/SuicidemouseProps";

/**
 * Scene5Retake1928Theft — Escena 5 (frames locales 0..412).
 *
 * El Retake — 1928 · William Gorister, Larry el Ratón y el Robo.
 * Beat A: William dibuja a Larry (sepia cálido, sello de época).
 * Beat B: Joseph Elliot roba el diseño y sabotea el escritorio.
 * Beat C: carta de despido, zoom al escritorio y expresión devastada de William.
 * Cierre: tapa metálica de carrete 35mm girando y cerrando el cuadro.
 */

const JOSEPH_IN = 205; // inicio del robo / sabotaje
const FIRED = 320; // carta de despido
const REEL_CLOSE = 394; // cierre de carrete 35mm (394..412)

export const Scene5Retake1928Theft: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const signatureState = frame < JOSEPH_IN ? "william" : "forged";
  const showSabotageDesk = frame >= JOSEPH_IN;
  const showFiredNotice = frame >= FIRED;

  // --- Crossfades de William (pose/emoción por beat) ---
  const williamAOpacity = interpolate(frame, [JOSEPH_IN, JOSEPH_IN + 8], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const williamBCOpacity = interpolate(frame, [JOSEPH_IN, JOSEPH_IN + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const horrifiedOpacity = interpolate(frame, [FIRED, FIRED + 8], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const melancholyOpacity = interpolate(frame, [FIRED, FIRED + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Joseph Elliot entra deslizándose desde la derecha ---
  const josephX = interpolate(frame, [JOSEPH_IN, JOSEPH_IN + 55], [1180, 515], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Larry emerge como boceto (spring) ---
  const larryPop = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 13, stiffness: 120, mass: 0.6 },
  });
  const larryOpacity =
    Math.min(1, larryPop) *
    interpolate(frame, [JOSEPH_IN - 14, JOSEPH_IN + 4], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // --- Zoom suave del Beat C hacia el escritorio saboteado ---
  const zoom = interpolate(frame, [FIRED, 412], [1.0, 1.16], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Aparición del primer plano del Beat C ---
  const beatCOpacity = interpolate(frame, [FIRED, FIRED + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1a140e", overflow: "hidden" }}>
      {/* Contenido con zoom suave (sin shake) */}
      <AbsoluteFill
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: "50% 66%",
        }}
      >
        <Studio1928DeskBg
          signatureState={signatureState}
          showSabotageDesk={showSabotageDesk}
          showFiredNotice={showFiredNotice}
        />
        <svg
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        >
          {/* William — Beat A: dibujando a Larry */}
          <g opacity={williamAOpacity}>
            <HumanBase
              preset="william_gorister"
              pose="draw_ink_1928"
              emotion="intense"
              facing="right"
              scale={1.25}
              x={40}
              y={530}
              showChair
              rimLightColor="#e5c88c"
            />
          </g>
          {/* William — Beat B: horrorizado por el robo */}
          <g opacity={williamBCOpacity * horrifiedOpacity}>
            <HumanBase
              preset="william_gorister"
              pose="sit_shocked_recoil"
              emotion="horrified"
              facing="right"
              scale={1.25}
              x={40}
              y={530}
              showChair
              rimLightColor="#e5c88c"
            />
          </g>
          {/* William — Beat C: devastado por el despido */}
          <g opacity={williamBCOpacity * melancholyOpacity}>
            <HumanBase
              preset="william_gorister"
              pose="sit_shocked_recoil"
              emotion="melancholy"
              facing="right"
              scale={1.25}
              x={40}
              y={530}
              showChair
              rimLightColor="#e5c88c"
            />
          </g>

          {/* Joseph Elliot con los bocetos robados */}
          <HumanBase
            preset="joseph_elliot"
            pose="hold_stolen_sketches"
            emotion="smug_smirk"
            facing="left"
            scale={1.32}
            x={josephX}
            y={545}
            rimLightColor="#e5c88c"
          />

          {/* Larry el Ratón emergiendo como boceto vivo */}
          <g opacity={larryOpacity}>
            <SuicideMouseRig
              mode="larry_retake"
              larryVariant="happy_sketch"
              x={505}
              y={395}
              scale={0.98}
              facing="right"
              showContactShadow
            />
          </g>
        </svg>
      </AbsoluteFill>

      {/* Sello de época en Zona Segura superior */}
      <PeriodSeal />

      {/* Primer plano Beat C: salpicaduras de tinta sepia + polvo dorado */}
      <InkGoldDust frame={frame} opacity={beatCOpacity} />

      {/* Viñeta sepia + rayas de celuloide */}
      <SepiaVignette frame={frame} />

      {/* Tapa metálica de carrete 35mm girando y cerrando el cuadro */}
      {frame >= REEL_CLOSE && <ReelLidClose frame={frame} />}
    </AbsoluteFill>
  );
};

/** Sello de época RETAKE · LONDRES 1928 (Zona Segura y=298..360). */
const PeriodSeal: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 298,
      left: 0,
      right: 0,
      display: "flex",
      justifyContent: "center",
      zIndex: 12,
      pointerEvents: "none",
    }}
  >
    <div
      style={{
        transform: "rotate(-2deg)",
        border: "2px solid rgba(184,156,114,0.55)",
        borderRadius: 8,
        padding: "10px 26px",
        background: "rgba(26,20,14,0.6)",
        fontFamily: FONT_SANS,
        fontSize: 30,
        fontWeight: 900,
        letterSpacing: 5,
        color: "#e9dcc5",
        textShadow: "0 2px 10px rgba(0,0,0,0.7)",
      }}
    >
      RETAKE · LONDRES 1928
    </div>
  </div>
);

/** Salpicaduras de tinta sepia y polvo dorado bajo la lámpara verde (Beat C). */
const InkGoldDust: React.FC<{ frame: number; opacity: number }> = ({
  frame,
  opacity,
}) => (
  <svg
    viewBox="0 0 1080 1920"
    style={{
      position: "absolute",
      inset: 0,
      zIndex: 9,
      pointerEvents: "none",
      opacity,
    }}
  >
    {/* Salpicaduras sutiles de tinta sepia sobre el escritorio saboteado */}
    <g fill="#0b0908">
      <ellipse cx="240" cy="1080" rx="16" ry="7" opacity="0.55" />
      <ellipse cx="300" cy="1118" rx="10" ry="5" opacity="0.5" />
      <ellipse cx="196" cy="1140" rx="8" ry="4" opacity="0.45" />
      <circle cx="330" cy="1070" r="5" opacity="0.5" />
      <circle cx="262" cy="1128" r="4" opacity="0.45" />
      <circle cx="170" cy="1058" r="3.5" opacity="0.4" />
    </g>
    {/* Polvo dorado flotando bajo la lámpara verde (derecha) */}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => {
      const x = 720 + ((i * 53 + frame * 0.5) % 230);
      const y = 800 + ((i * 41 + frame * 0.18) % 260) + Math.sin(frame * 0.06 + i) * 12;
      const r = 2 + (i % 3);
      const o = 0.35 + ((i * 11) % 10) / 40;
      return <circle key={`gold-${i}`} cx={x} cy={y} r={r} fill="#d9b98b" opacity={o} />;
    })}
  </svg>
);

/** Viñeta sepia cálida + rayas sutiles de celuloide (defecto de película). */
const SepiaVignette: React.FC<{ frame: number }> = ({ frame }) => (
  <>
    <AbsoluteFill
      style={{
        zIndex: 8,
        pointerEvents: "none",
        background:
          "radial-gradient(ellipse at center, rgba(26,20,14,0) 42%, rgba(26,20,14,0.38) 86%, rgba(10,7,4,0.82) 100%)",
      }}
    />
    {[0, 1, 2].map((i) => {
      const drift = (frame * (0.08 + i * 0.04) + i * 300) % 1080;
      return (
        <div
          key={`scr-${i}`}
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: drift,
            width: 2,
            background: "rgba(233,220,197,0.75)",
            opacity: 0.03,
            zIndex: 8,
            pointerEvents: "none",
          }}
        />
      );
    })}
  </>
);

/** Tapa metálica de carrete 35mm girando y cerrando el cuadro hacia la Escena 6. */
const ReelLidClose: React.FC<{ frame: number }> = ({ frame }) => {
  const p = interpolate(frame, [REEL_CLOSE, 412], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const r = interpolate(p, [0, 1], [30, 1250], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rot = frame * 9;

  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, zIndex: 45, pointerEvents: "none" }}
    >
      <defs>
        <radialGradient id="s5reelLidGrad" cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#5a4734" />
          <stop offset="55%" stopColor="#2e2216" />
          <stop offset="100%" stopColor="#17110b" />
        </radialGradient>
        <clipPath id="s5reelLidClip">
          <circle cx="540" cy="960" r={r} />
        </clipPath>
      </defs>

      {/* Cuerpo metálico de la tapa */}
      <circle cx="540" cy="960" r={r} fill="url(#s5reelLidGrad)" stroke="#0a0806" strokeWidth="6" />

      {/* Radios girando (recortados al círculo) */}
      <g clipPath="url(#s5reelLidClip)">
        <g transform={`translate(540, 960) rotate(${rot})`}>
          {Array.from({ length: 12 }).map((_, i) => (
            <rect
              key={`spoke-${i}`}
              x="-7"
              y="-1320"
              width="14"
              height="1320"
              fill="#0f0b07"
              opacity="0.5"
              transform={`rotate(${i * 30})`}
            />
          ))}
          <circle r="320" fill="none" stroke="#0f0b07" strokeWidth="8" opacity="0.4" />
          <circle r="640" fill="none" stroke="#0f0b07" strokeWidth="8" opacity="0.3" />
          <circle r="960" fill="none" stroke="#0f0b07" strokeWidth="8" opacity="0.22" />
        </g>
      </g>

      {/* Borde metálico brillante */}
      <circle cx="540" cy="960" r={r} fill="none" stroke="#b89c72" strokeWidth="12" opacity="0.4" />
      {/* Buje central */}
      <circle cx="540" cy="960" r={Math.min(r, 46)} fill="#4d3a26" stroke="#0a0806" strokeWidth="4" />
      <circle cx="540" cy="960" r={Math.min(r, 18)} fill="#0a0806" />
    </svg>
  );
};
