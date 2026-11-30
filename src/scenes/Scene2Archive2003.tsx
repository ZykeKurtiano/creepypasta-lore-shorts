import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { RakeRig } from "../components/stock/RakeRig";
import {
  AnalyticsMagnifier,
  ArchiveLog1691,
  MediaBlackoutStamp,
  TypewriterLetter1964,
} from "../components/stock/RakeProps";
import { FONT_MONO, FONT_SANS, SafeCentered } from "../components/SafeZone";

/**
 * Scene2Archive2003 (frames 177–853, 5.90–28.43s) — Apagón 2003 y archivos.
 *
 * Mesa de archivo oscura bajo lámpara cálida (100% vectorial). Seis
 * micro-beats: contador 2003 + mapa Noreste, apagón mediático, línea de
 * tiempo, bitácora 1691 + lupa, carta 1964 + lupa, y revelación THE RAKE
 * con Page-Flip limpio hacia Escena 3.
 */

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Pines de radar (sistema de coordenadas del SVG 620x560 del mapa).
const PINS = [
  { x: 470, y: 150 },
  { x: 500, y: 190 },
  { x: 448, y: 214 },
  { x: 330, y: 220 },
  { x: 360, y: 250 },
  { x: 320, y: 282 },
  { x: 260, y: 320 },
  { x: 290, y: 360 },
  { x: 250, y: 392 },
];

const NE_PATH =
  "M 210 70 L 320 60 L 400 50 L 470 70 L 520 110 L 545 165 L 500 205 L 470 200 L 450 240 L 420 280 L 430 330 L 400 370 L 410 420 L 380 460 L 340 470 L 300 440 L 280 390 L 250 340 L 210 300 L 190 250 L 170 190 L 180 130 Z";

export const Scene2Archive2003: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- Ventanas de visibilidad de cada micro-beat --------------------
  const mb1 = interpolate(frame, [0, 10, 138, 150], [0, 1, 1, 0], { ...CLAMP });
  const mb2 = interpolate(frame, [140, 150, 245, 255], [0, 1, 1, 0], { ...CLAMP });
  const mb3 = interpolate(frame, [245, 255, 355, 365], [0, 1, 1, 0], { ...CLAMP });
  const mb4 = interpolate(frame, [355, 365, 440, 450], [0, 1, 1, 0], { ...CLAMP });
  const mb5 = interpolate(frame, [440, 450, 530, 540], [0, 1, 1, 0], { ...CLAMP });
  const mb6 = interpolate(frame, [530, 540], [0, 1], { ...CLAMP });

  // --- Micro-beat 1: contador 2003 + mapa Noreste --------------------
  const count = Math.round(
    interpolate(frame, [12, 44], [1990, 2003], {
      easing: Easing.out(Easing.cubic),
      ...CLAMP,
    })
  );

  // --- Micro-beat 2: sello MEDIA BLACKOUT ----------------------------
  const stampScale = spring({
    frame: frame - 168,
    fps,
    config: { damping: 13, stiffness: 160, mass: 0.7 },
  });
  const blackoutDim = interpolate(frame, [145, 175, 240, 255], [0, 0.6, 0.6, 0], {
    ...CLAMP,
  });

  // --- Micro-beat 3: línea de tiempo ---------------------------------
  const timelineDraw = interpolate(frame, [255, 330], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    ...CLAMP,
  });

  // --- Micro-beat 4: bitácora 1691 + lupa ----------------------------
  const logRot = interpolate(frame, [360, 400], [8, -2], {
    easing: Easing.inOut(Easing.cubic),
    ...CLAMP,
  });
  const logY = interpolate(frame, [360, 400], [120, 0], {
    easing: Easing.out(Easing.cubic),
    ...CLAMP,
  });
  const loupe1x = interpolate(frame, [380, 430], [-120, 540], {
    easing: Easing.inOut(Easing.cubic),
    ...CLAMP,
  });

  // --- Micro-beat 5: carta 1964 + lupa -------------------------------
  const noteX = interpolate(frame, [445, 485], [620, 320], {
    easing: Easing.inOut(Easing.cubic),
    ...CLAMP,
  });
  const noteRot = interpolate(frame, [445, 485], [-10, -4], {
    easing: Easing.inOut(Easing.cubic),
    ...CLAMP,
  });
  const loupe2x = interpolate(frame, [470, 515], [-120, 540], {
    easing: Easing.inOut(Easing.cubic),
    ...CLAMP,
  });

  // --- Micro-beat 6: THE RAKE ----------------------------------------
  const rakeOpacity = interpolate(frame, [535, 600], [0, 0.42], {
    easing: Easing.inOut(Easing.cubic),
    ...CLAMP,
  });
  const titlePop = spring({
    frame: frame - 605,
    fps,
    config: { damping: 14, stiffness: 140, mass: 0.8 },
  });
  const docsDim = interpolate(frame, [535, 600], [0, 0.92], { ...CLAMP });

  // --- Salida Page-Flip limpio (654–676) -----------------------------
  const flipDeg = interpolate(frame, [654, 676], [0, 88], {
    easing: Easing.inOut(Easing.cubic),
    ...CLAMP,
  });
  const flipProg = interpolate(frame, [654, 676], [0, 1], { ...CLAMP });

  // --- Parpadeo cálido del cono de lámpara ---------------------------
  const lampFlicker = 0.82 + 0.14 * Math.sin(frame * 0.4);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      {/* Página (contenido de la escena) que gira al salir */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformOrigin: "left center",
          transform: `perspective(1400px) rotateY(${(-flipDeg).toFixed(2)}deg)`,
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        {/* 1. Escritorio nocturno 100% vectorial */}
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient id="s2-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0A0E16" />
              <stop offset="70%" stopColor="#0D1320" />
              <stop offset="100%" stopColor="#0A0E16" />
            </linearGradient>
            <linearGradient id="s2-desk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B130E" />
              <stop offset="100%" stopColor="#0A0E16" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="1080" height="1200" fill="url(#s2-wall)" />
          {/* Estantería oscura de archivo al fondo */}
          <rect x="60" y="300" width="960" height="12" fill="#131C2E" opacity="0.7" />
          <rect x="60" y="420" width="960" height="12" fill="#131C2E" opacity="0.7" />
          <rect x="60" y="540" width="960" height="12" fill="#131C2E" opacity="0.7" />
          {/* Mesa de madera */}
          <rect x="0" y="1200" width="1080" height="720" fill="url(#s2-desk)" />
          <line x1="0" y1="1200" x2="1080" y2="1200" stroke="#C99B63" strokeWidth="2" opacity="0.35" />
          {/* Vetas de madera */}
          {[0, 1, 2, 3].map((i) => (
            <line
              key={i}
              x1="0"
              y1={1320 + i * 120}
              x2="1080"
              y2={1320 + i * 120}
              stroke="#0A0705"
              strokeWidth="2.5"
              opacity="0.5"
            />
          ))}
        </svg>

        {/* 2. Lámpara de escritorio (brazo + pantalla) */}
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <g transform="translate(860, 660)">
            <rect x="-16" y="0" width="32" height="180" rx="8" fill="#0E1726" stroke="#05070C" strokeWidth="3" />
            <rect x="-40" y="176" width="80" height="14" rx="6" fill="#1B2434" stroke="#05070C" strokeWidth="2.6" />
            <path d="M -30 176 L -10 60 L 10 60 L 30 176 Z" fill="#C99B63" opacity="0.35" />
            <path d="M -46 176 L 46 176 L 60 120 L -60 120 Z" fill="#1B2434" stroke="#05070C" strokeWidth="3" />
            <ellipse cx="0" cy="122" rx="60" ry="10" fill="#C99B63" opacity="0.5" />
          </g>
        </svg>

        {/* 3. Cono cálido de la lámpara (sepia) */}
        <div
          style={{
            position: "absolute",
            top: 320,
            left: 300,
            width: 760,
            height: 900,
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(201,155,99,0.18), rgba(201,155,99,0.05) 55%, transparent 78%)",
            mixBlendMode: "screen",
            opacity: lampFlicker,
            pointerEvents: "none",
          }}
        />

        {/* --- Micro-Beat 1: 2003 + mapa Noreste --- */}
        <div style={{ opacity: mb1, pointerEvents: "none" }}>
          <SafeCentered top={340} zIndex={6}>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 800,
                fontSize: 96,
                letterSpacing: 2,
                color: "#FDE047",
                textShadow: "0 0 30px rgba(253,224,71,0.4), 0 2px 18px rgba(0,0,0,0.9)",
                lineHeight: 1,
              }}
            >
              {count}
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: FONT_MONO,
                fontWeight: 600,
                fontSize: 22,
                letterSpacing: 4,
                color: "#F2EFE9",
                opacity: 0.9,
              }}
            >
              NORESTE EE.UU. <span style={{ color: "#DC2626" }}>—</span> OLEADA DE AVISTAMIENTOS
            </div>
          </SafeCentered>

          <div
            style={{
              position: "absolute",
              top: 720,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <svg viewBox="0 0 620 560" width="620" style={{ overflow: "visible" }}>
              <defs>
                <radialGradient id="s2-radar" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#A11C2C" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#A11C2C" stopOpacity="0" />
                </radialGradient>
              </defs>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <line key={`v${i}`} x1={i * 124} y1="0" x2={i * 124} y2="560" stroke="rgba(148,197,255,0.1)" strokeWidth="1" />
              ))}
              {[0, 1, 2, 3, 4].map((i) => (
                <line key={`h${i}`} x1="0" y1={i * 112} x2="620" y2={i * 112} stroke="rgba(148,197,255,0.1)" strokeWidth="1" />
              ))}
              <path d={NE_PATH} fill="rgba(43,58,66,0.22)" stroke="rgba(148,197,255,0.35)" strokeWidth="2" />
              {PINS.map((p, i) => {
                const sp = spring({
                  frame: frame - (20 + i * 9),
                  fps,
                  config: { damping: 12, stiffness: 170, mass: 0.6 },
                });
                const ring = ((frame * 1.1 + i * 13) % 60) / 60;
                return (
                  <g key={i}>
                    <circle cx={p.x} cy={p.y} r={12 + ring * 26} fill="none" stroke="#A11C2C" strokeWidth="1.5" opacity={(1 - ring) * 0.6} />
                    <circle cx={p.x} cy={p.y} r={14} fill="url(#s2-radar)" opacity={0.5 + ring * 0.5} />
                    <circle cx={p.x} cy={p.y} r={4 * sp} fill="#A11C2C" style={{ filter: "drop-shadow(0 0 6px #A11C2C)" }} />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* --- Micro-Beat 2: apagón mediático --- */}
        <div style={{ opacity: mb2, pointerEvents: "none" }}>
          <AbsoluteFill style={{ background: "rgba(2,3,5,0.9)", opacity: blackoutDim }} />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <div
              key={k}
              style={{
                position: "absolute",
                top: 340 + k * 130,
                left: 0,
                right: 0,
                height: 34 + (k % 2) * 18,
                background: "#000000",
                boxShadow: "0 0 20px rgba(0,0,0,0.7)",
                transform: `rotate(${k % 2 === 0 ? 0.6 : -0.5}deg)`,
              }}
            />
          ))}
          <SafeCentered top={620} zIndex={7}>
            <div
              style={{
                display: "inline-block",
                transform: `scale(${stampScale})`,
                width: 460,
              }}
            >
              <MediaBlackoutStamp style={{ width: "100%", height: 120 }} />
            </div>
          </SafeCentered>
        </div>

        {/* --- Micro-Beat 3: línea de tiempo --- */}
        <div style={{ opacity: mb3, pointerEvents: "none" }}>
          <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
            <line
              x1="150"
              y1="560"
              x2="930"
              y2="560"
              stroke="#F2EFE9"
              strokeWidth="3"
              strokeDasharray="780"
              strokeDashoffset={780 * (1 - timelineDraw)}
            />
            <circle cx="150" cy="560" r="10" fill="#F2EFE9" />
            <circle cx="930" cy="560" r="10" fill="#FDE047" />
            <text x="150" y="530" textAnchor="middle" fontFamily={FONT_MONO} fontSize="30" fill="#F2EFE9" fontWeight="700">
              2003
            </text>
            <text x="930" y="530" textAnchor="middle" fontFamily={FONT_MONO} fontSize="30" fill="#FDE047" fontWeight="700">
              2006
            </text>
            <path d="M 300 560 C 300 700, 260 800, 320 900" fill="none" stroke="#A11C2C" strokeWidth="2.5" strokeDasharray="6 6" opacity={timelineDraw} />
            <path d="M 720 560 C 720 720, 760 840, 700 960" fill="none" stroke="#A11C2C" strokeWidth="2.5" strokeDasharray="6 6" opacity={timelineDraw} />
            <text x="320" y="950" textAnchor="middle" fontFamily={FONT_MONO} fontSize="34" fill="#FDE047" fontWeight="700">
              1691
            </text>
            <text x="700" y="1010" textAnchor="middle" fontFamily={FONT_MONO} fontSize="34" fill="#FDE047" fontWeight="700">
              1964
            </text>
          </svg>
          <SafeCentered top={1080} zIndex={6}>
            <div
              style={{
                display: "inline-block",
                fontFamily: FONT_MONO,
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: 3,
                color: "#FDE047",
                border: "2px solid #FDE047",
                borderRadius: 8,
                padding: "12px 24px",
                background: "rgba(4,5,7,0.45)",
              }}
            >
              ARCHIVO DE SOBREVIVIENTES // 2006
            </div>
          </SafeCentered>
        </div>

        {/* --- Micro-Beat 4: bitácora 1691 + lupa --- */}
        <div style={{ opacity: mb4, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              left: 320,
              top: 560 + logY,
              width: 440,
              height: 535,
              transform: `rotate(${logRot}deg)`,
              transformOrigin: "50% 50%",
            }}
          >
            <ArchiveLog1691 style={{ width: "100%", height: "100%" }} />
          </div>
          <div style={{ position: "absolute", left: loupe1x - 105, top: 757 }}>
            <AnalyticsMagnifier accentColor="#C99B63" size={210} />
          </div>
          <div
            style={{
              position: "absolute",
              left: loupe1x - 105,
              top: 972,
              width: 210,
              textAlign: "center",
            }}
          >
            <span
              style={{
                display: "inline-block",
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: 2,
                color: "#C99B63",
                textShadow: "0 2px 8px rgba(0,0,0,0.9)",
                background: "rgba(5,7,12,0.6)",
                padding: "6px 12px",
                borderRadius: 8,
                border: "1px solid rgba(201,155,99,0.4)",
              }}
            >
              CUENCAS NEGRAS
            </span>
          </div>
        </div>

        {/* --- Micro-Beat 5: carta 1964 + lupa --- */}
        <div style={{ opacity: mb5, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              left: noteX,
              top: 580,
              width: 440,
              height: 535,
              transform: `rotate(${noteRot}deg)`,
              transformOrigin: "50% 50%",
            }}
          >
            <TypewriterLetter1964 style={{ width: "100%", height: "100%" }} />
          </div>
          <div style={{ position: "absolute", left: loupe2x - 105, top: 762 }}>
            <AnalyticsMagnifier accentColor="#C99B63" size={210} />
          </div>
          <div
            style={{
              position: "absolute",
              left: loupe2x - 105,
              top: 977,
              width: 210,
              textAlign: "center",
            }}
          >
            <span
              style={{
                display: "inline-block",
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: 2,
                color: "#C99B63",
                textShadow: "0 2px 8px rgba(0,0,0,0.9)",
                background: "rgba(5,7,12,0.6)",
                padding: "6px 12px",
                borderRadius: 8,
                border: "1px solid rgba(201,155,99,0.4)",
              }}
            >
              EL RASTRILLO
            </span>
          </div>
        </div>

        {/* --- Micro-Beat 6: THE RAKE --- */}
        <div style={{ opacity: mb6, pointerEvents: "none" }}>
          <AbsoluteFill style={{ background: "rgba(2,3,5,0.9)", opacity: docsDim * mb6 }} />

          {/* Silueta alargada de The Rake proyectada en la pared oscura */}
          <RakeRig
            mode="shadow_closeup"
            facing="right"
            eyeGlint={0.55}
            rimColor="#A11C2C"
            idPrefix="s2-rake"
            style={{
              position: "absolute",
              left: 190,
              top: 220,
              width: 700,
              height: 766,
              opacity: rakeOpacity,
            }}
          />

          <SafeCentered top={410} zIndex={8}>
            <div
              style={{
                display: "inline-block",
                transform: `scale(${titlePop})`,
                fontFamily: FONT_SANS,
                fontWeight: 900,
                fontSize: 96,
                letterSpacing: 2,
                color: "#F2EFE9",
                textShadow: "0 0 34px rgba(220,38,38,0.55), 0 4px 30px rgba(0,0,0,0.9)",
                lineHeight: 1,
              }}
            >
              THE RAKE
              <div
                style={{
                  margin: "14px auto 0",
                  width: 260,
                  height: 3,
                  background: "linear-gradient(90deg, transparent, rgba(220,38,38,0.9), transparent)",
                }}
              />
              <div
                style={{
                  marginTop: 16,
                  fontFamily: FONT_MONO,
                  fontWeight: 700,
                  fontSize: 34,
                  letterSpacing: 6,
                  color: "#FDE047",
                  textShadow: "0 0 22px rgba(253,224,71,0.4)",
                }}
              >
                EL RASTRILLO
              </div>
            </div>
          </SafeCentered>
        </div>

        {/* Sombreado dinámico del pliegue al girar la página */}
        <AbsoluteFill
          style={{
            background: "linear-gradient(90deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.6) 100%)",
            opacity: flipProg,
            pointerEvents: "none",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
