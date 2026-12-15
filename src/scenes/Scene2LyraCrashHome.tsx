import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { flashEnvelope } from "../components/Camera25D";
import { HumanBase, HUMAN_VIEWBOX } from "../components/stock/HumanBase";
import { TicciTobyRig, TOBY_VIEWBOX } from "../components/stock/TicciTobyRig";
import {
  DiningTableEmptyChair,
  RogersHouseFacade,
} from "../components/stock/TicciTobyProps";
import { SCENES } from "../data/episodeConfig";

/**
 * Scene2LyraCrashHome (frames globales 612–1032, 20.40–34.40s).
 *
 * Dos sub-beats cinematográficos densos de 3 capas:
 *  - 2A (612–811): El accidente de Lyra (carretera, auto siniestrado, vidrios,
 *    retrato enmarcado de Lyra que se agrieta en BEATS.lyraLostFrame=748).
 *  - 2B (811–1032): Regreso a la casa azul Rogers (fachada con zoom) y el
 *    comedor con la silla vacía, el padre agresivo y Toby cabizbajo.
 */

// --- Vidrios cayendo en cámara lenta determinista ---
const SHARDS = Array.from({ length: 20 }, (_, i) => ({
  x: 110 + random(i * 13 + 3) * 860,
  y0: 260 + random(i * 17 + 7) * 640,
  size: 6 + random(i * 5 + 11) * 15,
  rot: random(i * 23 + 5) * 360,
  speed: 1.1 + random(i * 7 + 1) * 2.6,
  drift: (random(i * 11 + 2) - 0.5) * 26,
  phase: random(i * 19 + 3) * 400,
}));

// --- Lluvia determinista ---
const RAIN = Array.from({ length: 42 }, (_, i) => ({
  x: random(i * 29 + 1) * 1080,
  y0: random(i * 31 + 2) * 1920,
  len: 24 + random(i * 17 + 5) * 40,
  speed: 8 + random(i * 23 + 3) * 10,
  opacity: 0.12 + random(i * 13 + 7) * 0.22,
}));

const CrashSubscene: React.FC<{ local: number }> = ({ local }) => {
  const crashFlash = flashEnvelope(local, 50, 30, 0.5);

  // Retrato de Lyra que se agrieta y parte en dos en lyraLostFrame (748).
  const crack = interpolate(local, [136, 156], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const splitShift = crack * 64;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#04060a" }}>
      {/* Fondo: carretera boscosa nocturna */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #05080f 0%, #0a1320 46%, #0b1a15 78%, #050806 100%)",
        }}
      />
      {/* Pinos oscuros */}
      {[40, 170, 300, 780, 900, 1010].map((px, i) => (
        <svg
          key={i}
          width="100%"
          height="100%"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <path
            d={`M ${px - 80} 1180 L ${px} ${620 + (i % 3) * 90} L ${px + 80} 1180 Z`}
            fill="#07130e"
          />
          <path
            d={`M ${px - 46} 1180 L ${px} ${760 + (i % 2) * 70} L ${px + 46} 1180 Z`}
            fill="#0a1c15"
          />
        </svg>
      ))}
      {/* Carretera */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 240,
          right: 240,
          height: 720,
          background:
            "linear-gradient(180deg, #10161f 0%, #0a0e15 60%, #05070b 100%)",
          clipPath: "polygon(34% 0, 66% 0, 100% 100%, 0% 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 320,
          left: 0,
          right: 0,
          height: 4,
          background: "rgba(232,106,23,0.28)",
        }}
      />

      {/* Faros cruzando la lluvia */}
      <div
        style={{
          position: "absolute",
          top: 150,
          left: -60 + (local % 140),
          width: 240,
          height: 780,
          background:
            "linear-gradient(105deg, rgba(254,243,199,0.28), rgba(254,243,199,0.05) 70%, transparent)",
          transform: "rotate(8deg)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 90,
          right: -60 + (local % 120),
          width: 240,
          height: 760,
          background:
            "linear-gradient(255deg, rgba(254,243,199,0.22), rgba(254,243,199,0.04) 70%, transparent)",
          transform: "rotate(-8deg)",
        }}
      />

      {/* Silueta vectorial del auto siniestrado (sin gore) */}
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <g transform="translate(340, 1050) rotate(-9)">
          <ellipse cx="120" cy="300" rx="290" ry="40" fill="#020407" opacity="0.75" />
          <path
            d="M -40 250 L 20 150 L 180 140 L 300 150 L 360 220 L 380 268 L -70 272 Z"
            fill="#0b0e14"
            stroke="#1a212c"
            strokeWidth="4"
          />
          <path d="M 30 168 L 120 158 L 118 218 L 18 228 Z" fill="#0e141c" />
          <path d="M 190 158 L 290 168 L 300 226 L 196 218 Z" fill="#0c121a" />
          {/* Vidrios rotos del parabrisas */}
          <path d="M 20 158 L 70 212 L 40 214 L 12 176 Z" fill="#334155" opacity="0.7" />
          <path d="M 300 168 L 260 214 L 288 216 L 316 182 Z" fill="#334155" opacity="0.7" />
          <circle cx="60" cy="262" r="52" fill="#05070b" />
          <circle cx="60" cy="262" r="24" fill="#39424e" />
          <circle cx="300" cy="262" r="52" fill="#05070b" />
          <circle cx="300" cy="262" r="24" fill="#39424e" />
        </g>
        {/* Humo nocturno del capó */}
        <g fill="#141a22" opacity="0.35">
          <circle cx="420" cy="960" r="46" />
          <circle cx="470" cy="900" r="34" />
          <circle cx="540" cy="930" r="40" />
          <circle cx="360" cy="910" r="30" />
        </g>
      </svg>

      {/* Vidrios cayendo en cámara lenta */}
      {SHARDS.map((s, i) => {
        const y = s.y0 + (local * s.speed + s.phase) % 1100;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: y,
              left: s.x + s.drift,
              width: s.size,
              height: s.size * 1.4,
              background: "rgba(203,213,225,0.7)",
              transform: `rotate(${s.rot + local * 0.4}deg)`,
              clipPath: "polygon(0 0, 100% 12%, 82% 100%, 14% 86%)",
              boxShadow: "0 0 6px rgba(190,220,245,0.4)",
            }}
          />
        );
      })}

      {/* Lluvia */}
      {RAIN.map((r, i) => {
        const y = (r.y0 + local * r.speed) % 1920;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: y,
              left: r.x,
              width: 2,
              height: r.len,
              background: "rgba(190,210,230,0.8)",
              transform: "rotate(16deg)",
              opacity: r.opacity,
            }}
          />
        );
      })}

      {/* Retrato enmarcado grande de Lyra que se parte en dos */}
      <div
        style={{
          position: "absolute",
          left: 330,
          top: 430,
          width: 420,
          height: 540,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            clipPath: "inset(0 50% 0 0)",
            transform: `translateX(${-splitShift}px) rotate(${-2.5 * crack}deg)`,
          }}
        >
          <LyraPortrait />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            clipPath: "inset(0 0 0 50%)",
            transform: `translateX(${splitShift}px) rotate(${2.5 * crack}deg)`,
          }}
        >
          <LyraPortrait />
        </div>
        {/* Línea de grieta luminosa */}
        {crack > 0.01 && (
          <svg
            width="420"
            height="540"
            viewBox="0 0 420 540"
            style={{ position: "absolute", inset: 0, opacity: crack }}
          >
            <path
              d="M 210 -10 L 196 96 L 224 168 L 198 260 L 226 356 L 208 452 L 224 550"
              fill="none"
              stroke="#f1f5f9"
              strokeWidth="3"
            />
            <path d="M 196 96 L 150 130 M 224 168 L 274 196 M 198 260 L 146 302" stroke="#f1f5f9" strokeWidth="2" fill="none" />
          </svg>
        )}
      </div>

      {/* Primer plano: destello ámbar-carmesí contenido */}
      {crashFlash > 0.004 && (
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 50% 70%, rgba(232,106,23,0.5), rgba(158,27,36,0.25) 60%, transparent 85%)",
              opacity: crashFlash,
            }}
          />
        </AbsoluteFill>
      )}
      {/* Viñeta de primer plano */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(2,3,5,0.55) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

const LyraPortrait: React.FC = () => (
  <div style={{ width: 420, height: 540, position: "relative" }}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "#2b211b",
        borderRadius: 12,
        border: "7px solid #4a3624",
        boxShadow: "0 22px 54px rgba(0,0,0,0.62)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: 30,
        left: 30,
        width: 360,
        height: 480,
        overflow: "hidden",
        background: "linear-gradient(180deg, #1b2436, #0f1622)",
        borderRadius: 6,
      }}
    >
      <div style={{ position: "absolute", left: 0, top: -72 }}>
        <svg viewBox={HUMAN_VIEWBOX} width={360} height={620} style={{ overflow: "visible" }}>
          <HumanBase
            preset="lyra_sister"
            emotion="gentle_smile"
            scale={1.05}
            showContactShadow={false}
            rimLightColor="#e86a17"
          />
        </svg>
      </div>
    </div>
  </div>
);

const FacadeSubscene: React.FC<{ local: number }> = ({ local }) => {
  const zoom = interpolate(local, [199, 263], [1, 1.22], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeIn = interpolate(local, [199, 208], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#080e1a", opacity: fadeIn }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "50% 42%",
        }}
      >
        <RogersHouseFacade showPorchLight />
      </div>
    </AbsoluteFill>
  );
};

const DiningSubscene: React.FC<{ local: number }> = ({ local }) => {
  const global = SCENES.scene2.start + local;

  // Padre: cold_scowl -> angry_shout en abusiveFatherFrame (896).
  const fatherEmotion =
    global >= 896 ? "angry_shout" : "cold_scowl";

  // Barrido suave ascendente hacia el techo/ventana del dormitorio (1008–1032).
  const sweepY = interpolate(local, [396, 420], [0, -300], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${sweepY}px)`,
        }}
      >
        <DiningTableEmptyChair />

        {/* Toby cabizbajo (centro-izquierda) con brazo vendado, torso detrás de la mesa */}
        <div style={{ position: "absolute", left: 330, top: 737 }}>
          <svg
            viewBox={TOBY_VIEWBOX}
            width={420}
            height={680}
            style={{ overflow: "visible" }}
          >
            <TicciTobyRig
              stage="hospital_civilian"
              action="room_distress"
              facing="right"
              scale={0.86}
              rimLightColor="#e86a17"
            />
          </svg>
        </div>

        {/* Padre en la derecha, sentado a la mesa con la botella */}
        <div style={{ position: "absolute", left: 610, top: 628 }}>
          <svg
            viewBox={HUMAN_VIEWBOX}
            width={360}
            height={620}
            style={{ overflow: "visible" }}
          >
            <HumanBase
              preset="toby_father"
              pose="sit_bottle_aggressive"
              emotion={fatherEmotion as "cold_scowl" | "angry_shout"}
              facing="left"
              scale={1.28}
              showChair
              rimLightColor="#e86a17"
            />
          </svg>
        </div>

        {/* Tablero / frente de mesa en primer plano sobre los regazos de ambos
            personajes (los ancla sentados A la mesa, no parados encima) */}
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Patas de la mesa */}
          <rect x="235" y="1131" width="28" height="240" fill="#362417" stroke="#07090f" strokeWidth="4" />
          <rect x="815" y="1131" width="28" height="240" fill="#362417" stroke="#07090f" strokeWidth="4" />
          {/* Tablero de la mesa */}
          <rect x="190" y="1095" width="700" height="36" rx="8" fill="#4a3322" stroke="#07090f" strokeWidth="5" />
          <rect x="190" y="1095" width="700" height="9" rx="4.5" fill="#5a3f2a" />
          {/* Plato intacto en primer plano (lado izquierdo) */}
          <ellipse cx="306" cy="1093" rx="58" ry="12" fill="#cbd5e1" stroke="#07090f" strokeWidth="3" />
          <ellipse cx="306" cy="1093" rx="36" ry="6" fill="#94a3b8" />
          {/* Botella y vaso en primer plano (lado del padre, sobre su regazo) */}
          <path d="M 736 998 L 750 998 L 752 1022 L 764 1038 L 764 1094 L 722 1094 L 722 1038 L 734 1022 Z" fill="#1c2a1e" stroke="#07090f" strokeWidth="3.2" />
          <rect x="676" y="1054" width="28" height="40" rx="3" fill="#94a3b8" fillOpacity="0.35" stroke="#cbd5e1" strokeWidth="2.5" />
        </svg>
      </div>

      {/* Oscurecimiento de cierre del barrido */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#040507",
          opacity: interpolate(local, [402, 420], [0, 0.7], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

export const Scene2LyraCrashHome: React.FC = () => {
  const local = useCurrentFrame();

  if (local < 199) {
    return <CrashSubscene local={local} />;
  }
  if (local < 263) {
    return <FacadeSubscene local={local} />;
  }
  return <DiningSubscene local={local} />;
};
