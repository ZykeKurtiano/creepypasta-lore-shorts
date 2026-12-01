import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { flashEnvelope } from "./Camera25D";
import { SCENES } from "../data/episodeConfig";

/**
 * SceneTransitions — Transiciones suaves y limpias entre las 8 escenas
 * (SIN shake, SIN parpadeos agresivos).
 *
 * Cada frontera usa un destello cromático suave con envolvente 0→1→0,
 * apoyado por división cromática (barras cian/rojo) o un barrido luminoso
 * direccional cuando el guion lo pide. Los instantes se derivan de `SCENES`.
 */

const ChromaSplit: React.FC<{
  opacity: number;
  left: string;
  right: string;
}> = ({ opacity, left, right }) => {
  if (opacity <= 0.004) {
    return null;
  }
  return (
    <AbsoluteFill style={{ mixBlendMode: "screen" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: 48,
          background: left,
          opacity,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          right: 0,
          width: 48,
          background: right,
          opacity,
        }}
      />
    </AbsoluteFill>
  );
};

const Sweep: React.FC<{
  from: number;
  dur: number;
  color: string;
  opacity: number;
}> = ({ from, dur, color, opacity }) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [from, from + dur], [-80, 1120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (opacity <= 0.004) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: x,
        width: 90,
        height: "100%",
        background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
        filter: "blur(4px)",
        opacity,
      }}
    />
  );
};

export const SceneTransitions: React.FC = () => {
  const frame = useCurrentFrame();

  // Destello CRT azul-blanco limpio entrando a la pantalla.
  const crt = flashEnvelope(frame, SCENES.scene2.start, 20, 0.9);
  // Destello glitch cian-rojo corto hacia el tablero planetario.
  const glitch = flashEnvelope(frame, SCENES.scene3.start, 14, 0.85);
  // Transición carmesí de la máscara roja hacia RUN.
  const run = flashEnvelope(frame, SCENES.scene4.start, 18, 0.9);
  // Fundido suave de luz lunar plateada.
  const moon = flashEnvelope(frame, SCENES.scene5.start, 26, 0.7);
  // Barrido carmesí hacia Zenith.
  const zenith = flashEnvelope(frame, SCENES.scene6.start, 18, 0.9);
  // Destello azul-dorado rompiendo la parálisis.
  const brk = flashEnvelope(frame, SCENES.scene7.start, 20, 0.9);
  // Resplandor dorado suave abriendo el cementerio en paz.
  const gold = flashEnvelope(frame, SCENES.scene8.start, 26, 0.7);

  return (
    <AbsoluteFill style={{ zIndex: 20, pointerEvents: "none" }}>
      {/* S1 → S2: CRT azul-blanco */}
      {crt > 0.004 ? (
        <AbsoluteFill style={{ background: "#DBEAFF", opacity: crt }} />
      ) : null}
      <ChromaSplit
        opacity={crt * 0.6}
        left="rgba(125,211,252,0.5)"
        right="rgba(255,255,255,0.6)"
      />

      {/* S2 → S3: glitch cian-rojo corto */}
      {glitch > 0.004 ? (
        <AbsoluteFill style={{ background: "#0a0a0f", opacity: glitch * 0.6 }} />
      ) : null}
      <ChromaSplit
        opacity={glitch}
        left="rgba(34,211,238,0.7)"
        right="rgba(244,63,94,0.7)"
      />

      {/* S3 → S4: carmesí hacia RUN */}
      {run > 0.004 ? (
        <AbsoluteFill style={{ background: "#7F1D1D", opacity: run }} />
      ) : null}

      {/* S4 → S5: luz lunar plateada */}
      {moon > 0.004 ? (
        <AbsoluteFill style={{ background: "#D7E4F2", opacity: moon }} />
      ) : null}

      {/* S5 → S6: barrido carmesí hacia Zenith */}
      {zenith > 0.004 ? (
        <AbsoluteFill style={{ background: "#450a0a", opacity: zenith * 0.5 }} />
      ) : null}
      <Sweep
        from={SCENES.scene6.start}
        dur={16}
        color="rgba(220,38,38,0.9)"
        opacity={zenith}
      />

      {/* S6 → S7: azul-dorado rompiendo la parálisis */}
      {brk > 0.004 ? (
        <AbsoluteFill style={{ background: "#6aa7d9", opacity: brk * 0.55 }} />
      ) : null}
      <ChromaSplit
        opacity={brk * 0.8}
        left="rgba(56,189,248,0.7)"
        right="rgba(250,204,21,0.7)"
      />

      {/* S7 → S8: resplandor dorado suave */}
      {gold > 0.004 ? (
        <AbsoluteFill style={{ background: "#FDE68A", opacity: gold * 0.8 }} />
      ) : null}
    </AbsoluteFill>
  );
};
