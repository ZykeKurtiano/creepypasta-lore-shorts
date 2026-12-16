import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { FONT_SANS } from "../components/SafeZone";
import { HumanBase } from "../components/stock/HumanBase";
import { BrokenMusicBoxCard } from "../components/stock/VintageToonWorldRigs";
import { BEATS, SCENES } from "../data/episodeConfig";

/**
 * Scene3MusicBoxAssistant — Escena 3 (frames locales 0..315).
 *
 * La Caja Musical Rota, la Frase en Ruso y el Asistente.
 * Beat A: caja musical rota + frase en ruso. Beat B: pasillo nocturno del
 * estudio, el asistente perdiendo la razón y el eco tipográfico.
 */

const S3 = SCENES.scene3.start;

const REAL_SUFFERING = BEATS.realSufferingEchoFrame - S3; // 239
const ASSISTANT_CUT = BEATS.assistantCutFrame - S3; // 140

export const Scene3MusicBoxAssistant: React.FC = () => {
  const frame = useCurrentFrame();

  // --- Beat A: zoom lento suave (1.0 -> 1.08) ---
  const boxZoom = interpolate(frame, [0, 135], [1.0, 1.08], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Aparición de la tarjeta de caja musical en 16 frames ---
  const reveal = interpolate(frame, [0, 16], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Eco tipográfico inquietante (aparece en el frame local ~239) ---
  const echoOpacity = interpolate(frame, [REAL_SUFFERING, REAL_SUFFERING + 16], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Barrido horizontal limpio final (299..315) ---
  const wipeX = interpolate(frame, [299, 315], [-1080, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const inMusicBox = frame < ASSISTANT_CUT;

  return (
    <AbsoluteFill style={{ backgroundColor: "#050507", overflow: "hidden" }}>
      {inMusicBox ? (
        <AbsoluteFill
          style={{
            transform: `scale(${boxZoom})`,
            transformOrigin: "50% 50%",
          }}
        >
          <BrokenMusicBoxCard revealProgress={reveal} />
          {/* Notas musicales vintage flotando en primer plano */}
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0, zIndex: 5, pointerEvents: "none" }}
          >
            {[0, 1, 2, 3, 4].map((i) => {
              const x = 140 + i * 200;
              const y = 400 + Math.sin(frame * 0.09 + i * 1.7) * 26 + i * 130;
              const o = 0.3 + ((i * 17) % 10) / 45;
              return (
                <g key={`note-${i}`} opacity={o}>
                  <ellipse cx={x} cy={y} rx="9" ry="7" fill="#d4d4dc" />
                  <path
                    d={`M ${x + 8} ${y} L ${x + 8} ${y - 34} L ${x + 24} ${y - 28}`}
                    stroke="#d4d4dc"
                    strokeWidth="3.4"
                    fill="none"
                  />
                </g>
              );
            })}
          </svg>
        </AbsoluteFill>
      ) : (
        <>
          {/* Pasillo nocturno de estudio densamente decorado (SVG 3 capas) */}
          <NightCorridor frame={frame} />
          {/* El asistente encargado de revisarlo */}
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 6 }}
          >
            <HumanBase
              preset="studio_assistant"
              pose="hold_notebook_tremble"
              emotion="horrified_gasp"
              facing="right"
              scale={1.48}
              x={275}
              y={660}
              rimLightColor="#e8e6da"
            />
          </svg>
        </>
      )}

      {/* Eco tipográfico inquietante (Zona Segura superior y=315..520) */}
      {!inMusicBox && (
        <div
          style={{
            position: "absolute",
            top: 330,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            zIndex: 12,
            pointerEvents: "none",
            opacity: echoOpacity,
            paddingInline: 90,
          }}
        >
          {[
            { text: "EL SUFRIMIENTO REAL", o: 0.22, dx: -8, dy: 2 },
            { text: "EL SUFRIMIENTO REAL", o: 0.5, dx: 6, dy: -2 },
            { text: "EL SUFRIMIENTO REAL", o: 1, dx: 0, dy: 0 },
          ].map((layer, i) => (
            <div
              key={`e1-${i}`}
              style={{
                fontFamily: FONT_SANS,
                fontSize: 44,
                fontWeight: 900,
                letterSpacing: 3,
                color: i === 2 ? "#f2efe9" : i === 1 ? "#8f1d2c" : "#5c287a",
                textShadow: "0 0 24px rgba(0,0,0,0.9)",
                transform: `translate(${layer.dx}px, ${layer.dy}px)`,
                opacity: layer.o,
                lineHeight: 1.15,
                whiteSpace: "nowrap",
              }}
            >
              {layer.text}
            </div>
          ))}
          {[
            { o: 0.22, dx: 7, dy: 2 },
            { o: 0.5, dx: -6, dy: -2 },
            { o: 1, dx: 0, dy: 0 },
          ].map((layer, i) => (
            <div
              key={`e2-${i}`}
              style={{
                fontFamily: FONT_SANS,
                fontSize: 44,
                fontWeight: 900,
                letterSpacing: 3,
                color: i === 2 ? "#dc2626" : i === 1 ? "#5c287a" : "#8f1d2c",
                textShadow: "0 0 24px rgba(0,0,0,0.9)",
                transform: `translate(${layer.dx}px, ${layer.dy}px)`,
                opacity: layer.o,
                lineHeight: 1.15,
                whiteSpace: "nowrap",
              }}
            >
              NO SE HA CONOCIDO
            </div>
          ))}
        </div>
      )}

      {/* Viñeta oscura de primer plano + rayas de celuloide (Beat B) */}
      {!inMusicBox && (
        <>
          <AbsoluteFill
            style={{
              zIndex: 8,
              pointerEvents: "none",
              background:
                "radial-gradient(ellipse at center, rgba(0,0,0,0) 46%, rgba(0,0,0,0.5) 88%, rgba(0,0,0,0.9) 100%)",
            }}
          />
          {[0, 1, 2].map((i) => {
            const drift = (frame * (0.1 + i * 0.04) + i * 320) % 1080;
            return (
              <div
                key={`scr-${i}`}
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: drift,
                  width: 2,
                  background: "rgba(210,218,232,0.8)",
                  opacity: 0.035,
                  zIndex: 8,
                  pointerEvents: "none",
                }}
              />
            );
          })}
        </>
      )}

      {/* Barrido horizontal limpio hacia la ventana de YouTube 2009 */}
      {frame >= 299 && (
        <AbsoluteFill style={{ zIndex: 40, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: wipeX,
              width: 1080,
              background: "#000000",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: wipeX,
              width: 3,
              background: "rgba(236,230,230,0.35)",
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** Pasillo nocturno de estudio: fondo + plano medio denso (3 capas). */
const NightCorridor: React.FC<{ frame: number }> = ({ frame }) => {
  // Parpadeo tenue determinista de los fluorescentes (sin shake).
  const flicker = 0.9 + Math.sin(frame * 0.05) * 0.06;

  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="corrWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a0b10" />
          <stop offset="100%" stopColor="#13151d" />
        </linearGradient>
        <linearGradient id="doorLight" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#f0efe6" stopOpacity={0.5 * flicker} />
          <stop offset="100%" stopColor="#f0efe6" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {/* === CAPA 1 (Fondo): muros, techo, piso y luces en perspectiva === */}
      {/* Techo */}
      <polygon points="0,0 1080,0 860,430 220,430" fill="#08090d" />
      {/* Pared del fondo */}
      <rect x="220" y="430" width="640" height="330" fill="url(#corrWall)" />
      {/* Muro izquierdo */}
      <polygon points="0,0 220,430 220,760 0,1920" fill="#0e1017" />
      {/* Muro derecho */}
      <polygon points="1080,0 860,430 860,760 1080,1920" fill="#0c0e15" />
      {/* Piso */}
      <polygon points="220,760 860,760 1080,1920 0,1920" fill="#14161f" />
      {/* Juntas de piso en perspectiva */}
      {[880, 1040, 1240, 1480, 1720].map((y, i) => {
        const inset = (i + 1) * 26;
        return (
          <line
            key={`fl-${i}`}
            x1={220 + inset}
            y1={y}
            x2={860 - inset}
            y2={y}
            stroke="#1b1e28"
            strokeWidth="3"
          />
        );
      })}
      {[0, 1, 2, 3, 4].map((i) => {
        const nearX = i * 216;
        return (
          <line
            key={`flv-${i}`}
            x1={nearX}
            y1="1920"
            x2={540 + (nearX - 540) * 0.28}
            y2="760"
            stroke="#1b1e28"
            strokeWidth="2.5"
          />
        );
      })}

      {/* Tubos fluorescentes tenues en el techo */}
      {[
        { x1: 330, x2: 750, y: 250 },
        { x1: 380, x2: 700, y: 370 },
      ].map((tube, i) => (
        <g key={`tube-${i}`}>
          <rect
            x={tube.x1}
            y={tube.y - 14}
            width={tube.x2 - tube.x1}
            height="12"
            rx="6"
            fill="#e8e8ec"
            opacity={0.16 * flicker}
          />
          <rect
            x={tube.x1 - 18}
            y={tube.y - 26}
            width={tube.x2 - tube.x1 + 36}
            height="36"
            rx="8"
            fill="#e8e8ec"
            opacity={0.05 * flicker}
          />
        </g>
      ))}

      {/* Puertas de salas de montaje en perspectiva (izquierda) */}
      <g>
        <polygon points="50,1060 50,1500 160,1410 160,1000" fill="#161a24" stroke="#05060a" strokeWidth="4" />
        <polygon points="60,1080 60,1490 150,1404 150,1016" fill="#0b0d14" stroke="#05060a" strokeWidth="2" />
        <rect x="98" y="1130" width="18" height="34" rx="3" fill="#8d8d94" opacity="0.4" />
        <polygon points="185,650 185,830 235,800 235,628" fill="#161a24" stroke="#05060a" strokeWidth="4" />
        <polygon points="192,662 192,820 228,793 228,638" fill="#0b0d14" stroke="#05060a" strokeWidth="2" />
        <rect x="203" y="690" width="12" height="24" rx="2" fill="#8d8d94" opacity="0.35" />
      </g>

      {/* Puertas de salas de montaje en perspectiva (derecha) */}
      <g>
        <polygon points="1030,1060 1030,1500 920,1410 920,1000" fill="#161a24" stroke="#05060a" strokeWidth="4" />
        <polygon points="1020,1080 1020,1490 930,1404 930,1016" fill="#0b0d14" stroke="#05060a" strokeWidth="2" />
        <rect x="965" y="1130" width="18" height="34" rx="3" fill="#8d8d94" opacity="0.4" />
        <polygon points="895,650 895,830 845,800 845,628" fill="#161a24" stroke="#05060a" strokeWidth="4" />
        <polygon points="888,662 888,820 852,793 852,638" fill="#0b0d14" stroke="#05060a" strokeWidth="2" />
        <rect x="868" y="690" width="12" height="24" rx="2" fill="#8d8d94" opacity="0.35" />
      </g>

      {/* === CAPA 2 (Plano medio): reloj, archivador y puerta entreabierta === */}
      {/* Reloj de pared */}
      <g transform="translate(315, 545)">
        <circle cx="0" cy="0" r="44" fill="#1c1f29" stroke="#05060a" strokeWidth="4" />
        <circle cx="0" cy="0" r="38" fill="#e8e8e2" opacity="0.12" />
        <line x1="0" y1="0" x2="0" y2="-26" stroke="#c4c4be" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="0" y1="0" x2="16" y2="6" stroke="#c4c4be" strokeWidth="3" strokeLinecap="round" />
        <circle cx="0" cy="0" r="3" fill="#8f1d2c" />
      </g>

      {/* Tablón de avisos */}
      <rect x="640" y="470" width="150" height="150" rx="4" fill="#241d12" stroke="#05060a" strokeWidth="4" />
      <rect x="652" y="482" width="60" height="72" fill="#e6d6bc" opacity="0.8" />
      <rect x="720" y="482" width="56" height="66" fill="#e6d6bc" opacity="0.7" />
      <line x1="652" y1="520" x2="706" y2="520" stroke="#5a4532" strokeWidth="2" />
      <line x1="720" y1="518" x2="770" y2="518" stroke="#5a4532" strokeWidth="2" />

      {/* Archivador metálico */}
      <g transform="translate(880, 800)">
        <rect x="0" y="0" width="150" height="360" rx="4" fill="#232a36" stroke="#05060a" strokeWidth="4" />
        {[0, 1, 2, 3].map((d) => (
          <g key={`draw-${d}`}>
            <rect x="8" y={14 + d * 86} width="134" height="74" rx="3" fill="#2b3444" stroke="#05060a" strokeWidth="3" />
            <rect x="62" y={30 + d * 86} width="26" height="12" rx="2" fill="#8d8d94" opacity="0.55" />
          </g>
        ))}
      </g>

      {/* Puerta entreabierta proyectando luz blanca de sala de proyección */}
      <g>
        <rect x="500" y="520" width="84" height="240" fill="#0b0d14" stroke="#05060a" strokeWidth="4" />
        {/* Cuña de luz blanca escapando */}
        <path d="M 584 524 L 760 560 L 740 760 L 584 760 Z" fill="url(#doorLight)" />
        <path d="M 584 524 L 700 556 L 700 752 L 584 760 Z" fill="#f0efe6" opacity={0.14 * flicker} />
        {/* Hoja de la puerta entreabierta */}
        <polygon points="584,520 640,514 640,754 584,760" fill="#1a1e28" stroke="#05060a" strokeWidth="3" />
        <rect x="620" y="626" width="9" height="18" rx="2" fill="#c4c4be" opacity="0.6" />
      </g>
    </svg>
  );
};
