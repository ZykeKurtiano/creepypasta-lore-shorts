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
import {
  CliffTreeRopeBg,
  SecretChamberBg,
} from "../components/stock/FloydTombWorldRigs";
import { HumanBase } from "../components/stock/HumanBase";
import { FONT_MONO } from "../components/SafeZone";

/**
 * Scene7BoulderMovedAndRopeCut — Escena 7 (globales 2872..3328, locales 0..456).
 *
 *  Beat A (global < 3125) : La Roca Movida + Cable Aplastado. SecretChamberBg en
 *                           glowstick_green con boulderMoved deslizándose 0.65->1
 *                           y macro-zoom 2.35x hacia el pasaje liso a 45°.
 *  Beat B (3125..3235)     : Huida por el pozo vertical. Paredes rocosas + neblina
 *                           verde-gris (hedor a muerte) y Ted trepando desesperado
 *                           mientras la cuerda se tensa hacia el abismo (TRACCIÓN
 *                           DESCENDENTE en rojo).
 *  Beat C (>= 3235)        : El Acantilado. B corta la cuerda tensa con su navaja
 *                           (ropeCut 0->1 en ropeCutOutsideFrame) y la cuerda sale
 *                           disparada al vacío con chispas de fibras.
 */

const HUMAN_VIEWBOX = "0 0 1080 1920";

/** 4 nodos cuadrados técnicos en las esquinas (Marco de Evidencia). */
const CornerNodes: React.FC<{ color: string }> = ({ color }) => {
  const pos: React.CSSProperties[] = [
    { top: -5, left: -5 },
    { top: -5, right: -5 },
    { bottom: -5, left: -5 },
    { bottom: -5, right: -5 },
  ];
  return (
    <>
      {pos.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 7,
            height: 7,
            background: color,
            boxShadow: `0 0 10px ${color}`,
            ...p,
          }}
        />
      ))}
    </>
  );
};

export const Scene7BoulderMovedAndRopeCut: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = SCENES.scene7.start + frame;

  // --- Beat A: La Roca Movida + Macro-zoom al pasaje 45° ---
  const boulderMoved = interpolate(
    globalFrame,
    [SCENES.scene7.start, SCENES.scene7.start + 30],
    [0.65, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const macroZoom = interpolate(
    globalFrame,
    [BEATS.hiddenPassage45Frame, 3125],
    [1, 2.35],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const beatAOpacity = interpolate(globalFrame, [3118, 3132], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const anomalyBadgeSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 160 },
  });

  // --- Beat B: Huida por el pozo + cuerda jalada ---
  const beatBOpacity = interpolate(
    globalFrame,
    [3120, 3132, 3228, 3242],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  // Vaho de muerte denso subiendo (determinista, sin Math.random).
  const fogDrift = (globalFrame * 2.2) % 900;

  // --- Beat C: El acantilado + B cortando la cuerda ---
  const ropeCut = interpolate(
    globalFrame,
    [BEATS.ropeCutOutsideFrame, BEATS.ropeCutOutsideFrame + 14],
    [0, 1],
    {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const beatCOpacity = interpolate(globalFrame, [3230, 3244], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#030406", overflow: "hidden" }}>
      {/* ================= BEAT A — La Roca Movida + Cable Aplastado ================= */}
      <AbsoluteFill style={{ opacity: beatAOpacity }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${macroZoom})`,
            transformOrigin: "78% 54%",
          }}
        >
          <SecretChamberBg
            lightMode="glowstick_green"
            boulderMoved={boulderMoved}
            showPhoneCable={true}
            glowStickPos={{ x: 860, y: 1120, visible: true }}
          />

          {/* Ted en pánico con la barra verde, mirando la escena imposible */}
          <svg
            viewBox={HUMAN_VIEWBOX}
            width="1080"
            height="1920"
            style={{ position: "absolute", inset: 0, overflow: "visible" }}
          >
            <HumanBase
              preset="ted_caver"
              pose="panic_glowstick"
              emotion="horrified"
              facing="right"
              headlampOff={true}
              rimLightColor="#3dff7a"
              x={120}
              y={360}
              scale={1.2}
            />
          </svg>
        </div>

        {/* Badge técnico verde en zona superior segura */}
        <div
          style={{
            position: "absolute",
            top: 296,
            left: 330,
            right: 90,
            display: "flex",
            justifyContent: "center",
            paddingInline: 90,
            boxSizing: "border-box",
            opacity: anomalyBadgeSpring,
            transform: `scale(${0.9 + 0.1 * Math.min(1, anomalyBadgeSpring)})`,
          }}
        >
          <div
            style={{
              position: "relative",
              display: "inline-block",
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: 2.5,
              color: "#86efac",
              background: "rgba(5,30,20,0.92)",
              border: "2px solid #3dff7a",
              borderRadius: 4,
              padding: "8px 24px",
              textShadow: "0 0 18px rgba(61,255,122,0.5)",
              whiteSpace: "nowrap",
            }}
          >
            ANOMALÍA · ROCA DESPLAZADA · PASAJE 45°
            <CornerNodes color="#3dff7a" />
          </div>
        </div>
      </AbsoluteFill>

      {/* ================= BEAT B — Huida por el pozo + Cuerda jalada ================= */}
      <AbsoluteFill style={{ opacity: beatBOpacity }}>
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient id="shaftVoidGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06070a" />
              <stop offset="55%" stopColor="#0c1210" />
              <stop offset="100%" stopColor="#030406" />
            </linearGradient>
            <linearGradient id="shaftWallL" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0a090c" />
              <stop offset="55%" stopColor="#2a2322" />
              <stop offset="100%" stopColor="#121012" />
            </linearGradient>
            <linearGradient id="shaftWallR" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#121012" />
              <stop offset="45%" stopColor="#2a2322" />
              <stop offset="100%" stopColor="#0a090c" />
            </linearGradient>
          </defs>

          {/* Vacío del pozo */}
          <rect width="1080" height="1920" fill="url(#shaftVoidGrad)" />

          {/* Pared izquierda dentada del pozo */}
          <path
            d="M 0 0 L 318 0 L 268 300 L 306 640 L 236 980 L 284 1320 L 246 1660 L 312 1920 L 0 1920 Z"
            fill="url(#shaftWallL)"
            stroke="#050407"
            strokeWidth="5"
          />
          <g stroke="#0b090d" strokeWidth="3.5" fill="none" opacity="0.7">
            <path d="M 60 240 L 210 420 L 150 690 L 250 940" />
            <path d="M 40 720 L 190 1010 L 130 1340" />
            <path d="M 90 1180 L 210 1520" />
          </g>

          {/* Pared derecha dentada del pozo */}
          <path
            d="M 1080 0 L 762 0 L 816 330 L 772 670 L 836 1010 L 792 1360 L 846 1680 L 796 1920 L 1080 1920 Z"
            fill="url(#shaftWallR)"
            stroke="#050407"
            strokeWidth="5"
          />
          <g stroke="#0b090d" strokeWidth="3.5" fill="none" opacity="0.7">
            <path d="M 1020 250 L 860 440 L 920 700 L 850 970" />
            <path d="M 1040 730 L 900 1030 L 960 1360" />
            <path d="M 990 1190 L 890 1540" />
          </g>

          {/* Neblina densa verde-gris (hedor a muerte) flotando hacia arriba */}
          <g fill="#7f9788" opacity="0.34">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const cx = 380 + (i * 61) % 320;
              const cy = 1680 - ((fogDrift + i * 240) % 900);
              const rx = 90 + (i % 3) * 46;
              const ry = 42 + (i % 2) * 22;
              return (
                <ellipse
                  key={i}
                  cx={cx}
                  cy={cy}
                  rx={rx}
                  ry={ry}
                  fill="#7f9788"
                  opacity={0.16 + (i % 3) * 0.08}
                />
              );
            })}
          </g>

          {/* Cuerda tensada descendiendo hacia el abismo */}
          <path
            d="M 560 720 L 552 1560"
            stroke="#090c12"
            strokeWidth="13"
            fill="none"
          />
          <path
            d="M 560 720 L 552 1560"
            stroke="#d6c5a3"
            strokeWidth="7"
            fill="none"
          />
          <path
            d="M 560 720 L 552 1560"
            stroke="#8c7855"
            strokeWidth="2.5"
            strokeDasharray="7 7"
            fill="none"
          />
        </svg>

        {/* Ted trepando desesperadamente */}
        <svg
          viewBox={HUMAN_VIEWBOX}
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0, overflow: "visible" }}
        >
          <HumanBase
            preset="ted_caver"
            pose="climb_escape"
            emotion="panic_sweat"
            facing="right"
            headlampOff={true}
            rimLightColor="#3dff7a"
            x={360}
            y={180}
            scale={1.22}
          />
        </svg>

        {/* Flechas rojas de TRACCIÓN DESCENDENTE junto a la cuerda */}
        <svg
          viewBox={HUMAN_VIEWBOX}
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0, overflow: "visible" }}
        >
          <g fill="none" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
            {[0, 1, 2].map((i) => {
              const yy = 880 + i * 130;
              const pulse = 0.6 + 0.4 * Math.sin(globalFrame * 0.5 + i);
              return (
                <g key={i} opacity={pulse}>
                  <path d={`M 556 ${yy} L 552 ${yy + 26} L 566 ${yy + 26}`} />
                  <path d={`M 556 ${yy + 32} L 552 ${yy + 58} L 566 ${yy + 58}`} />
                </g>
              );
            })}
          </g>
        </svg>

        {/* Placa "TRACCIÓN DESCENDENTE" con 4 nodos rojos */}
        <div
          style={{
            position: "absolute",
            top: 1010,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            paddingInline: 90,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              position: "relative",
              display: "inline-block",
              fontFamily: FONT_MONO,
              fontSize: 26,
              fontWeight: 900,
              letterSpacing: 3,
              color: "#fca5a5",
              background: "rgba(24,4,7,0.9)",
              border: "2.5px solid #ef4444",
              borderRadius: 4,
              padding: "9px 26px",
              textShadow: "0 0 20px rgba(239,68,68,0.5)",
              whiteSpace: "nowrap",
            }}
          >
            ⬇ TRACCIÓN DESCENDENTE
            <CornerNodes color="#ef4444" />
          </div>
        </div>
      </AbsoluteFill>

      {/* ================= BEAT C — El Acantilado + B cortando la cuerda ================= */}
      <AbsoluteFill style={{ opacity: beatCOpacity }}>
        <CliffTreeRopeBg ropeTension={1} ropeCut={ropeCut} />

        {/* B junto al tronco cortando la cuerda tensa con su navaja */}
        <svg
          viewBox={HUMAN_VIEWBOX}
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0, overflow: "visible" }}
        >
          <HumanBase
            preset="b_partner"
            pose="cut_rope_knife"
            emotion="horrified_gasp"
            facing="right"
            x={240}
            y={520}
            scale={0.92}
          />
        </svg>

        {/* Badge "B CORTA LA CUERDA" (aparece al cortar) */}
        <div
          style={{
            position: "absolute",
            top: 315,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            paddingInline: 90,
            boxSizing: "border-box",
            opacity: interpolate(
              globalFrame,
              [BEATS.ropeCutOutsideFrame - 4, BEATS.ropeCutOutsideFrame + 6],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            ),
          }}
        >
          <div
            style={{
              position: "relative",
              display: "inline-block",
              fontFamily: FONT_MONO,
              fontSize: 26,
              fontWeight: 900,
              letterSpacing: 3,
              color: "#e5d5b3",
              background: "rgba(14,10,6,0.9)",
              border: "2px solid #d6c5a3",
              borderRadius: 4,
              padding: "9px 26px",
              textShadow: "0 3px 14px rgba(0,0,0,0.95)",
              whiteSpace: "nowrap",
            }}
          >
            B CORTA LA CUERDA · FUERA DEL POZO
            <CornerNodes color="#d6c5a3" />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
