import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CharacterPrepRoomBg,
  MowglisPalaceBg,
} from "../components/stock/AbandonedParkWorldRigs";
import { RedactedResortFiles } from "../components/stock/AbandonedDisneyProps";
import { HumanBase } from "../components/stock/HumanBase";
import { FONT_MONO, FONT_SANS, SafeCentered } from "../components/SafeZone";

/**
 * Scene1MowglisPalace (frames globales 0–750, local 0–750).
 *
 * Beat A (0–320): archivo corporativo oscuro con luz cenital, folletos
 *   RedactedResortFiles al centro y placa "ARCHIVO BORRADO · 2012".
 * Beat B (320–555): entrada selvática de Mowgli's Palace con el explorador
 *   urbano barriendo con la linterna.
 * Beat C (555–750): sala de vestuario CHARACTER PREP 1, la puerta metálica se
 *   abre pesadamente revelando el grafiti "ABANDONED BY DISNEY".
 */

const BEAT_B = 320;
const BEAT_C = 555;

// Polvo determinista flotando en el archivo corporativo.
const ARCHIVE_DUST = Array.from({ length: 14 }, (_, i) => ({
  x: 140 + ((i * 167) % 800),
  y0: 500 + ((i * 197) % 1000),
  r: 2 + (i % 3),
  speed: 0.14 + (i % 4) * 0.05,
  phase: i * 37,
}));

export const Scene1MowglisPalace: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- Beat A ---
  const plateOpacity = interpolate(frame, [16, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleVisible = frame >= 295;
  const titlePop = spring({
    frame: frame - 295,
    fps,
    config: { damping: 15, stiffness: 200, mass: 0.7 },
  });
  const zenithGlow = 0.55 + 0.1 * Math.sin(frame * 0.05);

  // --- Beat B ---
  const beatBProgress = interpolate(frame, [BEAT_B, BEAT_B + 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camZoom = 1 + beatBProgress * 0.06;
  const beamSweep = 0.5 + 0.5 * Math.sin(frame * 0.04);
  const explorerX = interpolate(frame, [BEAT_B, BEAT_B + 170], [500, 300], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Beat C ---
  const doorOpen = interpolate(frame, [560, 645], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const explorerX2 = interpolate(frame, [BEAT_C, BEAT_C + 95], [-130, 250], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beamSway = Math.sin(frame * 0.05) * 46;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, overflow: "hidden" }}
      >
        <defs>
          {/* Archivo corporativo Beat A */}
          <linearGradient id="s1-archiveBg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0a0e14" />
            <stop offset="50%" stopColor="#0c1119" />
            <stop offset="100%" stopColor="#05070c" />
          </linearGradient>
          <radialGradient id="s1-zenith" cx="50%" cy="0%" r="70%">
            <stop offset="0%" stopColor="#dbe7f3" stopOpacity="0.28" />
            <stop offset="45%" stopColor="#93b4cf" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#05070c" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="s1-beam" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#fef3c7" stopOpacity="0" />
          </radialGradient>
        </defs>

        {frame < BEAT_B ? (
          /* ------------------------- BEAT A: archivo corporativo ------------------------- */
          <g>
            <rect x="0" y="0" width="1080" height="1920" fill="url(#s1-archiveBg)" />
            {/* Luz cenital cayendo sobre el archivo */}
            <rect x="0" y="0" width="1080" height="1500" fill="url(#s1-zenith)" opacity={zenithGlow} />
            <polygon points="430,0 650,0 720,1200 360,1200" fill="#dbe7f3" opacity="0.04" />

            {/* Estanterías de archivo corporativo (siluetas laterales) */}
            <g fill="#10151d" stroke="#1b232e" strokeWidth="3" opacity="0.7">
              <rect x="40" y="300" width="210" height="1150" rx="6" />
              <rect x="830" y="300" width="210" height="1150" rx="6" />
              {[0, 1, 2, 3, 4, 5].map((r) => (
                <g key={`sh-${r}`}>
                  <line x1="52" y1={360 + r * 190} x2="238" y2={360 + r * 190} stroke="#1b232e" strokeWidth="4" />
                  <line x1="842" y1={360 + r * 190} x2="1028" y2={360 + r * 190} stroke="#1b232e" strokeWidth="4" />
                </g>
              ))}
              {/* Carpetas apiladas */}
              {[0, 1, 2, 3, 4].map((f) => (
                <g key={`fl-${f}`}>
                  <rect x={60 + f * 36} y={390 + (f % 3) * 6} width="30" height="150" rx="2" fill={f % 2 ? "#16212c" : "#1a2836"} />
                  <rect x={850 + f * 36} y={395 + (f % 3) * 6} width="30" height="150" rx="2" fill={f % 2 ? "#1a2836" : "#16212c"} />
                </g>
              ))}
            </g>

            {/* Folletos del resort golpeados por sellos rojos */}
            <RedactedResortFiles
              stamp1Frame={108}
              stamp2Frame={178}
              x={540}
              y={770}
              scale={1}
            />

            {/* Polvo flotando en el haz cenital */}
            {ARCHIVE_DUST.map((d, i) => {
              const y = d.y0 - ((frame * d.speed + d.phase) % 420);
              const op = 0.1 + 0.2 * Math.abs(Math.sin(frame * 0.05 + i * 1.1));
              return (
                <circle
                  key={`ad-${i}`}
                  cx={d.x}
                  cy={y}
                  r={d.r}
                  fill="#cfe3f5"
                  opacity={op}
                />
              );
            })}
          </g>
        ) : frame < BEAT_C ? (
          /* ------------------------- BEAT B: Mowgli's Palace ------------------------- */
          <g transform={`translate(540, 960) scale(${camZoom}) translate(-540, -960)`}>
            <MowglisPalaceBg wallSignMode="none" beamSweep={beamSweep} />
            <HumanBase
              preset="urbex_explorer"
              pose="flashlight_scan"
              x={explorerX}
              y={915}
              scale={0.95}
              showContactShadow
              rimLightColor="#fde68a"
            />
          </g>
        ) : (
          /* ------------------------- BEAT C: CHARACTER PREP 1 ------------------------- */
          <g>
            <CharacterPrepRoomBg
              doorOpenProgress={doorOpen}
              negativeInvert={0}
              showWallGraffiti
            />
            {/* Cono de linterna del explorador barriendo el vestuario */}
            <g opacity={0.16}>
              <polygon
                points={`${explorerX2 + 120 + beamSway},1080 ${540 + beamSway * 2.2},600 ${760 + beamSway * 2.2},600`}
                fill="url(#s1-beam)"
              />
            </g>
            {/* Polvo flotando en el haz de la linterna */}
            {ARCHIVE_DUST.map((d, i) => {
              const y = 620 + ((i * 173 + frame * 0.4) % 620);
              const x = 360 + ((i * 131 + Math.sin(frame * 0.05 + i) * 40) % 520);
              return (
                <circle
                  key={`pd-${i}`}
                  cx={x}
                  cy={y}
                  r={d.r}
                  fill="#fef3c7"
                  opacity={0.16 + 0.2 * Math.abs(Math.sin(frame * 0.1 + i))}
                />
              );
            })}
            <HumanBase
              preset="urbex_explorer"
              pose="flashlight_scan"
              x={explorerX2}
              y={900}
              scale={0.95}
              showContactShadow
              rimLightColor="#fde68a"
            />
          </g>
        )}
      </svg>

      {/* Placas y títulos HTML en zona segura */}
      {frame < BEAT_B && (
        <>
          <SafeCentered top={325} zIndex={5}>
            <div
              style={{
                display: "inline-block",
                opacity: plateOpacity,
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: 4,
                color: "#7dd3fc",
                textShadow: "0 2px 14px rgba(0,0,0,0.9)",
                border: "1px solid rgba(56,189,248,0.4)",
                borderRadius: 6,
                padding: "8px 22px",
                background: "rgba(4,6,10,0.6)",
              }}
            >
              ARCHIVO BORRADO · 2012
            </div>
          </SafeCentered>

          {titleVisible && (
            <SafeCentered top={430} zIndex={6}>
              <div
                style={{
                  opacity: Math.min(1, titlePop * 1.3),
                  transform: `scale(${0.9 + 0.1 * titlePop})`,
                  fontFamily: FONT_SANS,
                  fontWeight: 900,
                  fontSize: 76,
                  letterSpacing: 3,
                  lineHeight: 0.98,
                  color: "#F2EFE9",
                  textShadow:
                    "0 3px 0 #7f1d1d, 0 6px 30px rgba(0,0,0,0.85), 0 0 40px rgba(220,38,38,0.35)",
                }}
              >
                ABANDONADO
                <br />
                <span style={{ color: "#ef4444" }}>POR DISNEY</span>
              </div>
            </SafeCentered>
          )}
        </>
      )}
    </AbsoluteFill>
  );
};
