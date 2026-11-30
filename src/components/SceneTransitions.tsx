import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { FONT_MONO } from "./SafeZone";

/**
 * SceneTransitions — Transiciones limpias ancladas a objetos (Estándar v10, SIN SHAKE),
 * exactamente en las 5 fronteras de `SCENES` (frames globales):
 *
 *  - 556  (Escena 1 → 2) Zoom limpio entrando en la pantalla verde Game Boy
 *         (#8BAC0F / #0F380F, 14 frames).
 *  - 1082 (Escena 2 → 3) Barrido limpio de líneas verdes de Game Boy
 *         (#8BAC0F / #306230, 14 frames).
 *  - 1512 (Escena 3 → 4) Deslizamiento limpio tipo carpeta/expediente hacia
 *         el Archivo 047 (14 frames).
 *  - 1919 (Escena 4 → 5) Apagado limpio de pantalla de Game Boy: línea
 *         horizontal verde-blanca contrayéndose suavemente al centro (14 frames).
 *  - 2145 (Escena 5 → 6) Divisor diagonal limpio morado/verde retro
 *         (#A78BFA / #8BAC0F, 16 frames).
 */

/** Progreso 0→1 de una transición de `dur` frames centrada en `center`. */
const windowProgress = (
  frame: number,
  center: number,
  dur: number
): number =>
  interpolate(frame, [center - dur / 2, center + dur / 2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

const ScreenDive: React.FC<{ p: number }> = ({ p }) => {
  // El marco de la pantalla verde crece hasta tragarse la cámara.
  const scale = interpolate(p, [0, 1], [0.22, 3.4], {
    easing: Easing.in(Easing.cubic),
  });
  const black = interpolate(p, [0.05, 0.6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "#040507", opacity: black }} />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 420,
          height: 320,
          transform: `translate(-50%, -50%) scale(${scale})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "#0F380F",
            border: "12px solid #8BAC0F",
            borderRadius: 18,
            boxShadow:
              "0 0 120px rgba(139,172,15,0.65), inset 0 0 80px rgba(139,172,15,0.25)",
          }}
        />
        {/* Rejilla retro 8-bit del interior */}
        <div
          style={{
            position: "absolute",
            inset: 24,
            background:
              "repeating-linear-gradient(to bottom, rgba(139,172,15,0.16) 0 2px, transparent 2px 12px), repeating-linear-gradient(to right, rgba(139,172,15,0.12) 0 2px, transparent 2px 12px)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

const GbLineSweep: React.FC<{ p: number }> = ({ p }) => {
  // Barrido limpio de líneas verdes de Game Boy (horizontal, de arriba a abajo).
  const leadY = interpolate(p, [0, 1], [-140, 2060], {
    easing: Easing.inOut(Easing.quad),
  });
  const trails = [0, 1, 2, 3];
  return (
    <AbsoluteFill style={{ overflow: "hidden", mixBlendMode: "screen" }}>
      {trails.map((k) => {
        const y = interpolate(p, [0, 1], [-220 + k * 110, 2060 + k * 70], {
          easing: Easing.inOut(Easing.quad),
        });
        return (
          <div
            key={k}
            style={{
              position: "absolute",
              top: y,
              left: 0,
              right: 0,
              height: 30,
              background:
                "linear-gradient(180deg, transparent, #306230, transparent)",
              opacity: 0.5,
              filter: "blur(3px)",
            }}
          />
        );
      })}
      {/* Línea verde brillante principal */}
      <div
        style={{
          position: "absolute",
          top: leadY,
          left: 0,
          right: 0,
          height: 8,
          background:
            "linear-gradient(90deg, transparent, #8BAC0F, #9BBC0F, #8BAC0F, transparent)",
          boxShadow: "0 0 50px rgba(139,172,15,0.95)",
        }}
      />
    </AbsoluteFill>
  );
};

const FileSlide: React.FC<{ p: number }> = ({ p }) => {
  // Deslizamiento limpio tipo carpeta/expediente + sello Archivo 047.
  const x = interpolate(p, [0, 1], [-420, 1120], {
    easing: Easing.inOut(Easing.cubic),
  });
  const stamp = interpolate(p, [0.42, 0.7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Carpeta rígida del expediente */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: x,
          width: 420,
          height: 1920,
          background: "linear-gradient(90deg, #0B0A18, #171426 60%, #0B0A18)",
          boxShadow: "0 0 80px rgba(0,0,0,0.85)",
        }}
      />
      {/* Borde iluminado */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: x + 412,
          width: 12,
          height: 1920,
          background: "linear-gradient(180deg, transparent, #A78BFA, transparent)",
          boxShadow: "0 0 46px rgba(167,139,250,0.9)",
        }}
      />
      {/* Sello cinético ARCHIVO 047 */}
      {stamp > 0.01 ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            paddingTop: 640,
            opacity: stamp,
            transform: `scale(${0.9 + stamp * 0.1})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 44,
              fontWeight: 800,
              letterSpacing: 8,
              color: "#F2EFE9",
              border: "3px solid #DC2626",
              padding: "14px 34px",
              transform: "rotate(-3deg)",
              background: "rgba(4,5,7,0.72)",
              boxShadow: "0 0 40px rgba(220,38,38,0.35)",
            }}
          >
            ARCHIVO 047
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const ConsoleOff: React.FC<{ p: number }> = ({ p }) => {
  // Línea horizontal verde-blanca contrayéndose suavemente al centro + fundido.
  const converge = interpolate(p, [0, 0.55], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineW = interpolate(p, [0, 0.55], [1, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const blackout = interpolate(p, [0.6, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const barH = converge * 905;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#020306" }}>
      {/* Barras oscuras que convergen al centro (apagado CRT) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: barH,
          background: "#020306",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: barH,
          background: "#020306",
        }}
      />
      {/* Línea horizontal verde-blanca contrayéndose al centro */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 958,
          width: lineW * 1080,
          height: 6,
          transform: "translateX(-50%)",
          background:
            "linear-gradient(90deg, #8BAC0F, #F2EFE9, #9BBC0F, #8BAC0F)",
          boxShadow: "0 0 70px rgba(155,188,15,0.95)",
        }}
      />
      {/* Fundido al cuarto oscuro */}
      <AbsoluteFill style={{ background: "#040507", opacity: blackout }} />
    </AbsoluteFill>
  );
};

const DiagonalDivider: React.FC<{ p: number }> = ({ p }) => {
  // Haz diagonal morado/verde retro que corta el encuadre.
  const t = interpolate(p, [0, 1], [-0.5, 1.5], {
    easing: Easing.inOut(Easing.quad),
  });
  const x0 = -300;
  const y0 = 1620;
  const x1 = 1380;
  const y1 = 300;
  const bx = x0 + (x1 - x0) * t;
  const by = y0 + (y1 - y0) * t;
  return (
    <AbsoluteFill style={{ overflow: "hidden", mixBlendMode: "screen" }}>
      {/* Estela diagonal morado/verde */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          background:
            "linear-gradient(115deg, transparent 42%, rgba(167,139,250,0.28) 50%, rgba(139,172,15,0.28) 58%, transparent 66%)",
          opacity: interpolate(p, [0, 1], [0, 1]),
        }}
      />
      {/* Haz principal móvil */}
      <div
        style={{
          position: "absolute",
          width: 30,
          height: 2600,
          left: bx - 15,
          top: by - 1300,
          background:
            "linear-gradient(180deg, transparent, #A78BFA, #8BAC0F, transparent)",
          transform: "rotate(45deg)",
          transformOrigin: "center",
          boxShadow: "0 0 70px rgba(167,139,250,0.9)",
          filter: "blur(1px)",
        }}
      />
    </AbsoluteFill>
  );
};

export const SceneTransitions: React.FC = () => {
  const frame = useCurrentFrame();

  const p556 = windowProgress(frame, 556, 14);
  const p1082 = windowProgress(frame, 1082, 14);
  const p1512 = windowProgress(frame, 1512, 14);
  const p1919 = windowProgress(frame, 1919, 14);
  const p2145 = windowProgress(frame, 2145, 16);

  return (
    <AbsoluteFill style={{ zIndex: 20, pointerEvents: "none" }}>
      {p556 > 0 && p556 < 1 ? <ScreenDive p={p556} /> : null}
      {p1082 > 0 && p1082 < 1 ? <GbLineSweep p={p1082} /> : null}
      {p1512 > 0 && p1512 < 1 ? <FileSlide p={p1512} /> : null}
      {p1919 > 0 && p1919 < 1 ? <ConsoleOff p={p1919} /> : null}
      {p2145 > 0 && p2145 < 1 ? <DiagonalDivider p={p2145} /> : null}
    </AbsoluteFill>
  );
};
