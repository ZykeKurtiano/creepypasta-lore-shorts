import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { HumanBase } from "../components/stock/HumanBase";
import { FestivalCinemaBg } from "../components/stock/SuicidemouseProps";

/**
 * Scene6FestivalRevenge — Escena 6 (frames locales 0..289).
 *
 * La Venganza en el Festival — El Mal Día de Larry.
 * Beat A (0..95): William Gorister encapuchado cambia el carrete 35mm tras
 *   bambalinas (cabina de proyección oscura) frente a la pantalla del festival.
 * Beat B (95..195): zoom suave hacia la gran sala; la pantalla pasa de
 *   "EL MAL DÍA DE LARRY" (title_card) a proyección deformada (distorted_film)
 *   mientras el público se altera.
 * Beat C (195..289): cuadro final "CON AMOR, JOSEPH ELLIOT" (dedication) y
 *   Joseph Elliot en pánico al frente derecho; últimos 16 frames con barrido
 *   diagonal preparando la pantalla dividida de la Escena 7.
 */

const SCENE_LEN = 289; // 2659 - 2370

/** Interpolación con guarda de rango explícita (sin sangrado de valores). */
function clampIn(
  frame: number,
  input: number[],
  output: number[],
  easing?: (t: number) => number
): number {
  if (frame <= input[0]) return output[0];
  if (frame >= input[input.length - 1]) return output[output.length - 1];
  return interpolate(frame, input, output, {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export const Scene6FestivalRevenge: React.FC = () => {
  const frame = useCurrentFrame();

  // --- Transiciones de pantalla del festival ---
  const screenMode: "title_card" | "distorted_film" | "dedication" =
    frame < 140 ? "title_card" : frame < 195 ? "distorted_film" : "dedication";

  const audienceChaos =
    frame < 140
      ? 0
      : frame < 195
        ? interpolate(frame, [140, 195], [0.15, 0.65], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 1;

  // --- Cámara: zooms suaves motivados (CERO shake) ---
  const zoom =
    frame < 140
      ? interpolate(frame, [0, 140], [1.0, 1.2], {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : frame < 195
        ? interpolate(frame, [140, 195], [1.2, 1.3], {
            easing: Easing.inOut(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(frame, [195, 273], [1.3, 1.27], {
            easing: Easing.inOut(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

  // --- Beat A: cabina de proyección tras bambalinas ---
  const backstageOpacity = clampIn(frame, [88, 120], [1, 0]);

  // --- Beat B/C: haz de proyector cruzando desde arriba ---
  const beamOpacity = clampIn(frame, [112, 132, 252, 272], [0, 0.85, 0.85, 0.4]);

  // --- Beat C: Joseph Elliot irrumpe en pánico desde la derecha ---
  const josephOpacity = clampIn(frame, [195, 210], [0, 1]);
  const josephX = interpolate(frame, [195, 216], [720, 585], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Barrido diagonal de cierre (273..289) preparando la pantalla dividida ---
  const sweep = clampIn(frame, [273, SCENE_LEN], [0, 1], Easing.inOut(Easing.cubic));

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0705", overflow: "hidden" }}>
      {/* Contenido con zoom suave (sin shake) */}
      <AbsoluteFill
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: "50% 58%",
        }}
      >
        {/* Capa 1 + 2: sala de cine del festival de 1928 */}
        <FestivalCinemaBg screenMode={screenMode} audienceChaos={audienceChaos} />

        <svg
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        >
          {/* William — Beat A: silueta encapuchada cambiando el carrete */}
          <g opacity={backstageOpacity}>
            <HumanBase
              preset="william_gorister"
              pose="hooded_swap_reel"
              emotion="cold_scowl"
              facing="right"
              scale={1.38}
              x={45}
              y={560}
              rimLightColor="#d9b98b"
            />
          </g>

          {/* Joseph Elliot — Beat C: pánico total mientras su carrera se derrumba */}
          <g opacity={josephOpacity} transform={`translate(${josephX - 585}, 0)`}>
            <HumanBase
              preset="joseph_elliot"
              pose="hands_to_mouth_horror"
              emotion="panic_sweat"
              facing="left"
              scale={1.32}
              x={585}
              y={590}
              rimLightColor="#dc2626"
            />
          </g>
        </svg>
      </AbsoluteFill>

      {/* Capa 3 (Primer plano): cabina de proyección oscura tras bambalinas */}
      <BackstageBooth frame={frame} opacity={backstageOpacity} />

      {/* Haz luminoso de proyector cruzando desde arriba + motas de polvo */}
      <ProjectorBeam frame={frame} opacity={beamOpacity} />

      {/* Barrido diagonal preparando la pantalla dividida de la Escena 7 */}
      <DiagonalSplitPreview progress={sweep} />

      {/* Viñeta vintage + rayas sutiles de celuloide */}
      <SceneVignette frame={frame} />
    </AbsoluteFill>
  );
};

/** Cabina de proyección oscura vista desde atrás (tras bambalinas). */
const BackstageBooth: React.FC<{ frame: number; opacity: number }> = ({
  frame,
  opacity,
}) => {
  if (opacity <= 0.002) {
    return null;
  }
  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 6,
        pointerEvents: "none",
        opacity,
      }}
    >
      <defs>
        <linearGradient id="s6boothDark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050403" />
          <stop offset="100%" stopColor="#0c0806" />
        </linearGradient>
      </defs>

      {/* Marco oscuro de la cabina con abertura rectangular hacia la pantalla */}
      <path
        d="M 0 0 L 1080 0 L 1080 1920 L 0 1920 Z
           M 96 330 L 984 330 L 984 950 L 96 950 Z"
        fill="url(#s6boothDark)"
        fillRule="evenodd"
        opacity="0.82"
      />

      {/* Cortina lateral izquierda desgarrada donde se esconde William */}
      <path
        d="M 0 300 C 60 300, 84 470, 72 640 C 62 790, 92 900, 70 1060 L 0 1060 Z"
        fill="#120c09"
        stroke="#0a0705"
        strokeWidth="4"
      />
      <path
        d="M 0 300 C 60 300, 84 470, 72 640 C 62 790, 92 900, 70 1060"
        stroke="#b89c72"
        strokeWidth="2"
        fill="none"
        opacity="0.3"
      />

      {/* Silueta del proyector en la cabina (abajo a la izquierda) */}
      <g transform="translate(150, 1180)" opacity="0.9">
        <rect x="-46" y="12" width="92" height="96" rx="8" fill="#0a0807" stroke="#2a211a" strokeWidth="3" />
        <rect x="-30" y="28" width="60" height="44" rx="3" fill="#070505" />
        <path d="M 46 34 L 86 26 L 86 68 L 46 60 Z" fill="#070505" stroke="#2a211a" strokeWidth="2.5" />
        <ellipse cx="86" cy="47" rx="5" ry="16" fill="#8d8d94" stroke="#050403" strokeWidth="2" opacity="0.8" />
        <g transform={`rotate(${(frame * 4) % 360})`}>
          <circle cx="-28" cy="-24" r="40" fill="#070505" stroke="#2a211a" strokeWidth="3" />
          <circle cx="-28" cy="-24" r="33" fill="#0a0807" />
          <circle cx="-28" cy="-40" r="7" fill="#050403" />
          <circle cx="-12" cy="-14" r="7" fill="#050403" />
          <circle cx="-44" cy="-14" r="7" fill="#050403" />
          <circle cx="-28" cy="-24" r="7" fill="#8d8d94" />
        </g>
      </g>
    </svg>
  );
};

/** Haz luminoso de proyector cruzando desde arriba + motas de polvo vintage. */
const ProjectorBeam: React.FC<{ frame: number; opacity: number }> = ({
  frame,
  opacity,
}) => {
  if (opacity <= 0.002) {
    return null;
  }
  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 8,
        pointerEvents: "none",
        opacity,
      }}
    >
      <defs>
        <linearGradient id="s6beamGrad" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#efe4cf" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#efe4cf" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {/* Cono de luz del proyector desde la parte superior */}
      <path d="M 180 0 L 300 0 L 760 960 L 160 960 Z" fill="url(#s6beamGrad)" />
      <path d="M 760 0 L 860 0 L 1000 880 L 820 880 Z" fill="url(#s6beamGrad)" opacity="0.55" />

      {/* Motas de polvo flotando en el haz */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const x = 150 + ((i * 89 + frame * 1.3) % 640);
        const y = 120 + ((i * 61 + frame * 0.34) % 700) + Math.sin(frame * 0.05 + i) * 14;
        const r = 2 + (i % 3);
        const o = 0.3 + ((i * 11) % 10) / 38;
        return <circle key={`dust-${i}`} cx={x} cy={y} r={r} fill="#f3f3eb" opacity={o} />;
      })}
    </svg>
  );
};

/** Barrido diagonal monocromático/sepia preparando la pantalla dividida. */
const DiagonalSplitPreview: React.FC<{ progress: number }> = ({ progress }) => {
  if (progress <= 0.002) {
    return null;
  }
  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 14,
        pointerEvents: "none",
      }}
    >
      <defs>
        <clipPath id="s6splitLeft">
          <polygon points="0,0 1080,1920 0,1920" />
        </clipPath>
        <clipPath id="s6splitRight">
          <polygon points="0,0 1080,0 1080,1920" />
        </clipPath>
      </defs>

      {/* Tinte monocromático frío (mitad inferior-izquierda) */}
      <g clipPath="url(#s6splitLeft)" opacity={0.5 * progress}>
        <rect x="0" y="0" width="1080" height="1920" fill="#121218" />
      </g>
      {/* Tinte sepia cálido (mitad superior-derecha) */}
      <g clipPath="url(#s6splitRight)" opacity={0.5 * progress}>
        <rect x="0" y="0" width="1080" height="1920" fill="#2b2015" />
      </g>

      {/* Línea diagonal luminosa */}
      <line
        x1="0"
        y1="0"
        x2="1080"
        y2="1920"
        stroke="#ecece6"
        strokeWidth="4"
        opacity={0.7 * progress}
      />
      <line
        x1="0"
        y1="0"
        x2="1080"
        y2="1920"
        stroke="#b89c72"
        strokeWidth="14"
        opacity={0.22 * progress}
      />
    </svg>
  );
};

/** Viñeta vintage + rayas sutiles de celuloide (defecto de película sin shake). */
const SceneVignette: React.FC<{ frame: number }> = ({ frame }) => (
  <>
    <AbsoluteFill
      style={{
        zIndex: 9,
        pointerEvents: "none",
        background:
          "radial-gradient(ellipse at center, rgba(10,7,5,0) 44%, rgba(10,7,5,0.4) 86%, rgba(4,3,2,0.82) 100%)",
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
            background: "rgba(236,230,214,0.8)",
            opacity: 0.03,
            zIndex: 9,
            pointerEvents: "none",
          }}
        />
      );
    })}
  </>
);
