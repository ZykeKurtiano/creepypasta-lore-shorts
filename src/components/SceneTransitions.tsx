import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SCENES } from "../data/episodeConfig";

/**
 * SceneTransitions — Transiciones Narrativas Temáticas v12 (SIN SHAKE).
 *
 * Dispara transiciones limpias de 12–16 frames en cada frontera de escena,
 * sin vibración continua (solo interpolate determinista):
 *  - scene1.end (750)  : Haz de linterna cálido barriendo horizontalmente a la oscuridad.
 *  - scene2.end (1378) : Estática cian-verde CRT abriendo el muro de cámaras FNaTI.
 *  - scene3.end (1658) : Carpeta policial manila cerrándose en barrido vertical rápido.
 *  - scene4.end (1962) : Cortina oscura metálica deslizándose (puerta del sótano).
 *  - scene5.end (2314) : Flash limpio de calendario girando 2007 → 2012 (sin shake).
 *  - scene6.end (2640) : Barrido diagonal cian invertido vs. pálido forense.
 */

const B1 = SCENES.scene1.end; // 750
const B2 = SCENES.scene2.end; // 1378
const B3 = SCENES.scene3.end; // 1658
const B4 = SCENES.scene4.end; // 1962
const B5 = SCENES.scene5.end; // 2314
const B6 = SCENES.scene6.end; // 2640

const L1 = 14;
const L2 = 14;
const L3 = 12;
const L4 = 14;
const L5 = 14;
const L6 = 14;

const clamp = (v: number) => Math.max(0, Math.min(1, v));

export const SceneTransitions: React.FC = () => {
  const frame = useCurrentFrame();

  const t1 = interpolate(frame, [B1, B1 + L1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const t2 = interpolate(frame, [B2, B2 + L2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const t3 = interpolate(frame, [B3, B3 + L3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const t4 = interpolate(frame, [B4, B4 + L4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const t5 = interpolate(frame, [B5, B5 + L5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const t6 = interpolate(frame, [B6, B6 + L6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const on1 = frame >= B1 && frame <= B1 + L1;
  const on2 = frame >= B2 && frame <= B2 + L2;
  const on3 = frame >= B3 && frame <= B3 + L3;
  const on4 = frame >= B4 && frame <= B4 + L4;
  const on5 = frame >= B5 && frame <= B5 + L5;
  const on6 = frame >= B6 && frame <= B6 + L6;

  // T1: haz de linterna cálido barriendo hacia la oscuridad.
  const beamX = interpolate(t1, [0, 1], [-360, 1220]);
  const beamOpacity = Math.sin(clamp(t1) * Math.PI);
  const dark1 = interpolate(t1, [0.5, 1], [0, 0.9]);

  // T2: estática CRT cian-verde.
  const staticOp = Math.sin(clamp(t2) * Math.PI);
  const scanY = (frame * 22) % 1920;

  // T3: carpeta manila cerrándose (barrido vertical).
  const manilaY = interpolate(t3, [0, 1], [-120, 2040]);

  // T4: cortina metálica deslizándose desde ambos lados.
  const doorL = interpolate(t4, [0, 1], [-560, 0]);
  const doorR = interpolate(t4, [0, 1], [560, 0]);

  // T5: flash de calendario 2007 → 2012.
  const flash5 = Math.sin(clamp(t5) * Math.PI);
  const yearFlip = interpolate(t5, [0.35, 0.85], [0, 1]);
  const yearFlash = Math.sin(clamp(yearFlip) * Math.PI);

  // T6: barrido diagonal cian vs pálido forense.
  const diag = interpolate(t6, [0, 1], [-1.2, 1.2]);

  return (
    <AbsoluteFill style={{ zIndex: 20, pointerEvents: "none" }}>
      {/* ---------- T1: haz de linterna cálido ---------- */}
      {on1 ? (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              top: -100,
              left: beamX,
              width: 620,
              height: 2140,
              background:
                "linear-gradient(90deg, transparent, rgba(254,243,199,0.85), rgba(253,224,71,0.4), transparent)",
              filter: "blur(10px)",
              opacity: beamOpacity,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse at center, transparent 40%, rgba(2,3,5,0.85) 100%)",
              opacity: dark1,
            }}
          />
        </AbsoluteFill>
      ) : null}

      {/* ---------- T2: estática CRT cian-verde ---------- */}
      {on2 ? (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(34,211,238,0.06), rgba(22,101,52,0.1))",
              opacity: staticOp,
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "repeating-linear-gradient(to bottom, rgba(34,211,238,0.28) 0px, rgba(34,211,238,0.28) 2px, transparent 2px, transparent 6px)",
              opacity: staticOp * 0.5,
              transform: `translateY(${scanY}px)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: interpolate(t2, [0, 1], [300, 1500]),
              height: 4,
              background: "rgba(153,246,228,0.9)",
              boxShadow: "0 0 26px rgba(34,211,238,0.9)",
              opacity: staticOp,
            }}
          />
        </AbsoluteFill>
      ) : null}

      {/* ---------- T3: carpeta manila cerrándose ---------- */}
      {on3 ? (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              top: manilaY,
              left: -40,
              right: -40,
              height: 360,
              background:
                "linear-gradient(180deg, rgba(199,176,123,0.95), rgba(223,208,168,0.98), rgba(150,129,83,0.95))",
              boxShadow: "0 30px 60px rgba(0,0,0,0.6)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: manilaY + 300,
              left: -40,
              right: -40,
              height: 60,
              background:
                "linear-gradient(180deg, rgba(50,40,20,0.7), rgba(10,8,5,0.95))",
            }}
          />
        </AbsoluteFill>
      ) : null}

      {/* ---------- T4: cortina metálica deslizándose ---------- */}
      {on4 ? (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 0,
              width: 560,
              transform: `translateX(${doorL}px)`,
              background:
                "linear-gradient(90deg, #0b0d11, #1c2128 55%, #2a3038 100%)",
              borderRight: "6px solid #05070a",
              boxShadow: "12px 0 40px rgba(0,0,0,0.7)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              right: 0,
              width: 560,
              transform: `translateX(${doorR}px)`,
              background:
                "linear-gradient(270deg, #0b0d11, #1c2128 55%, #2a3038 100%)",
              borderLeft: "6px solid #05070a",
              boxShadow: "-12px 0 40px rgba(0,0,0,0.7)",
            }}
          />
        </AbsoluteFill>
      ) : null}

      {/* ---------- T5: flash de calendario 2007 → 2012 ---------- */}
      {on5 ? (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <AbsoluteFill style={{ background: "#F8FAFC", opacity: flash5 * 0.92 }} />
          <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
            <g transform="translate(540, 960)">
              {/* Tarjeta 2007 */}
              <g transform={`scale(1, ${1 - yearFlip})`} opacity={1 - yearFlip}>
                <rect x="-240" y="-90" width="480" height="180" rx="16" fill="#0b1220" stroke="#475569" strokeWidth="5" />
                <text x="0" y="36" textAnchor="middle" fill="#94a3b8" fontFamily="Consolas, monospace" fontSize="96" fontWeight="700">
                  2007
                </text>
              </g>
              {/* Tarjeta 2012 */}
              <g transform={`scale(1, ${yearFlip})`} opacity={yearFlip}>
                <rect x="-240" y="-90" width="480" height="180" rx="16" fill="#450a0a" stroke="#ef4444" strokeWidth="5" />
                <text x="0" y="36" textAnchor="middle" fill="#fca5a5" fontFamily="Consolas, monospace" fontSize="96" fontWeight="700">
                  2012
                </text>
              </g>
              {/* Destello del cambio */}
              <rect x="-260" y="-110" width="520" height="220" rx="20" fill="none" stroke="#ffffff" strokeWidth="8" opacity={yearFlash} />
            </g>
          </svg>
        </AbsoluteFill>
      ) : null}

      {/* ---------- T6: barrido diagonal cian vs pálido forense ---------- */}
      {on6 ? (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(135deg, rgba(56,189,248,0.95) 0%, rgba(56,189,248,0.95) 48%, rgba(203,213,225,0.95) 52%, rgba(203,213,225,0.95) 100%)",
              transform: `translateX(${diag * 540}px) rotate(0.001deg)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(135deg, transparent 48%, rgba(5,7,10,0.95) 50%, transparent 52%)",
            }}
          />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
