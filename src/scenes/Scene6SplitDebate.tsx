import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { HumanBase } from "../components/stock/HumanBase";
import { RakeRig } from "../components/stock/RakeRig";
import { FONT_MONO, FONT_SANS, SafeCentered } from "../components/SafeZone";

/**
 * Scene6SplitDebate (frames 2078–2375, 69.27–79.17s) — Cierre y Debate.
 *
 * Pantalla dividida diagonal limpia 100% vectorial:
 *  - Izquierda (clip diagonal superior): fondo nocturno azul pizarra abisal
 *    (#0a0e16 → #131e33) con The Rake (perched_bed) agazapado sobre el suelo
 *    izquierdo (floorY = 1520). Etiqueta "LEYENDA ANCESTRAL".
 *  - Derecha (clip diagonal inferior): fondo clínico-carmesí oscuro
 *    (#163033 → #241019) con el paciente mutado (mutationProgress=1, panic)
 *    firmemente parado en el suelo derecho. Etiqueta "PARÁSITO 2010".
 *  - Línea diagonal fina luminosa dividiendo ambos mundos.
 *  - Titular "¿PESADILLA O INFECCIÓN?" y remate "¿REVISARÍAS LOS PIES DE TU
 *    CAMA?" con push-in lentísimo (scale 1.0 → 1.1) y fundido a negro limpio
 *    en los últimos 14 frames. SIN shake.
 */

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Clip diagonal superior casi vertical (leyenda, azul nocturno). */
const CLIP_LEYENDA = "polygon(0% 0%, 58% 0%, 42% 100%, 0% 100%)";
/** Clip diagonal inferior casi vertical (parásito, verde/carmesí). */
const CLIP_PARASITO = "polygon(58% 0%, 100% 0%, 100% 100%, 42% 100%)";

/** Mundo izquierdo: leyenda ancestral nocturna. */
const LeyendaWorld: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, clipPath: CLIP_LEYENDA, overflow: "hidden" }}>
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="s6-left" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0A0E16" />
          <stop offset="100%" stopColor="#131E33" />
        </linearGradient>
        <linearGradient id="s6-leftfloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#131E33" />
          <stop offset="100%" stopColor="#05070C" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="1080" height="1520" fill="url(#s6-left)" />
      {/* Luna fría difusa */}
      <circle cx="280" cy="330" r="150" fill="#7E96B8" opacity="0.16" />
      <circle cx="280" cy="330" r="70" fill="#A8C2E0" opacity="0.35" />
      {/* Suelo */}
      <rect x="0" y="1520" width="1080" height="400" fill="url(#s6-leftfloor)" />
      <line x1="0" y1="1520" x2="1080" y2="1520" stroke="#7E96B8" strokeWidth="2" opacity="0.25" />
    </svg>

    <RakeRig
      mode="perched_bed"
      facing="right"
      rimColor="#7E96B8"
      eyeGlint={0.7}
      idPrefix="s6-rake"
      style={{
        position: "absolute",
        left: 45,
        top: 1080,
        width: 390,
        height: (390 * 460) / 420,
      }}
    />
  </div>
);

/** Mundo derecho: parásito 2010 clínico-carmesí. */
const ParasitoWorld: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, clipPath: CLIP_PARASITO, overflow: "hidden" }}>
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="s6-right" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#163033" />
          <stop offset="100%" stopColor="#241019" />
        </linearGradient>
        <linearGradient id="s6-rightfloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#241019" />
          <stop offset="100%" stopColor="#0A0E14" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="1080" height="1520" fill="url(#s6-right)" />
      {/* Suelo */}
      <rect x="0" y="1520" width="1080" height="400" fill="url(#s6-rightfloor)" />
      <line x1="0" y1="1520" x2="1080" y2="1520" stroke="#A11C2C" strokeWidth="2" opacity="0.3" />
    </svg>

    <HumanBase
      variant="patient"
      mutationProgress={1}
      emotion="panic"
      facing="left"
      rimColor="#A11C2C"
      idPrefix="s6-patient"
      style={{
        position: "absolute",
        left: 655,
        top: 930,
        width: 310,
        height: (310 * 640) / 360,
      }}
    />
  </div>
);

export const Scene6SplitDebate: React.FC = () => {
  const frame = useCurrentFrame();

  // Push-in lentísimo (170–297) y fundido a negro limpio (últimos 14 frames).
  const push = interpolate(frame, [170, 297], [1, 1.1], {
    easing: Easing.inOut(Easing.cubic),
    ...CLAMP,
  });
  const fade = interpolate(frame, [283, 297], [0, 1], { ...CLAMP });

  // Apariciones.
  const titleOp = interpolate(frame, [0, 20], [0, 1], { ...CLAMP });
  const remateOp = interpolate(frame, [170, 190], [0, 1], { ...CLAMP });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${push.toFixed(4)})`,
          transformOrigin: "50% 50%",
        }}
      >
        <LeyendaWorld />
        <ParasitoWorld />

        {/* Línea diagonal fina luminosa */}
        <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <line x1="626" y1="0" x2="454" y2="1920" stroke="#7E96B8" strokeWidth="16" opacity="0.35" style={{ filter: "blur(10px)" }} />
          <line x1="626" y1="0" x2="454" y2="1920" stroke="#F2EFE9" strokeWidth="3" opacity="0.9" />
        </svg>
      </div>

      {/* Etiquetas de cada mundo (zona segura superior) */}
      <div style={{ position: "absolute", top: 350, left: 64, textAlign: "left", pointerEvents: "none" }}>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontWeight: 800,
            fontSize: 24,
            letterSpacing: 3,
            color: "#A8C2E0",
            textShadow: "0 2px 10px rgba(0,0,0,0.9)",
          }}
        >
          LEYENDA ANCESTRAL
        </div>
      </div>
      <div style={{ position: "absolute", top: 350, right: 162, textAlign: "right", pointerEvents: "none" }}>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontWeight: 800,
            fontSize: 24,
            letterSpacing: 3,
            color: "#F87171",
            textShadow: "0 2px 10px rgba(0,0,0,0.9)",
          }}
        >
          PARÁSITO 2010
        </div>
      </div>

      {/* Titular centrado */}
      <div style={{ opacity: titleOp, pointerEvents: "none" }}>
        <SafeCentered top={495} zIndex={6}>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontWeight: 900,
              fontSize: 56,
              letterSpacing: 1,
              lineHeight: 1.1,
              whiteSpace: "nowrap",
              textShadow: "0 4px 30px rgba(0,0,0,0.9)",
            }}
          >
            <span style={{ color: "#F2EFE9" }}>¿</span>
            <span style={{ color: "#F2EFE9", textShadow: "0 0 26px rgba(126,150,184,0.5)" }}>PESADILLA</span>
            <span style={{ color: "#7E96B8" }}> O </span>
            <span style={{ color: "#DC2626", textShadow: "0 0 26px rgba(220,38,38,0.55)" }}>INFECCIÓN</span>
            <span style={{ color: "#F2EFE9" }}>?</span>
          </div>
        </SafeCentered>
      </div>

      {/* Remate final centrado */}
      <div style={{ opacity: remateOp, pointerEvents: "none" }}>
        <SafeCentered top={1085} zIndex={6}>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontWeight: 900,
              fontSize: 42,
              letterSpacing: 1,
              color: "#F2EFE9",
              textShadow: "0 0 30px rgba(220,38,38,0.45), 0 4px 26px rgba(0,0,0,0.9)",
              lineHeight: 1.1,
              whiteSpace: "nowrap",
            }}
          >
            ¿REVISARÍAS LOS PIES DE TU CAMA?
          </div>
        </SafeCentered>
      </div>

      {/* Fundido limpio a negro */}
      <AbsoluteFill style={{ background: "#000000", opacity: fade }} />
    </AbsoluteFill>
  );
};
