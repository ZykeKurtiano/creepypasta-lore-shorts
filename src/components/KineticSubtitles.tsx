import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TRANSCRIPT_WORDS, WordTiming } from "../data/transcript";
import { FONT_SANS } from "./SafeZone";

/**
 * KineticSubtitles — Subtítulos cinéticos palabra por palabra (Estándar v12)
 * con Marco de Evidencia de 4 Nodos.
 *
 * - Anclados a top: 1235px, centrado estricto (left 0, right 0, width 100%,
 *   flex center, textAlign center, paddingInline 90) y píldora maxWidth 740.
 * - TODAS las palabras visibles en hueso brillante #F2EFE9.
 * - Cuando una palabra tiene evidenceBox:true y está activa, se envuelve en
 *   un recuadro técnico de selección de 4 nodos en las esquinas (4 cuadraditos
 *   de 6x6 px + borde fino de 2 px en cian #38BDF8 / amarillo #FDE047 / rojo
 *   #EF4444 según w.emphasis), animado con spring seco {damping:15,
 *   stiffness:260} sincronizado al milisegundo con transcript.ts.
 * - Fraseado anti-huérfanas limpio (2–4 palabras, nunca huérfanas sueltas).
 */

interface Phrase {
  words: WordTiming[];
  start: number;
  end: number;
  runId: number;
}

const PHRASE_MAX_WORDS = 4;
const PHRASE_MAX_CHARS = 24;
const PAUSE_SPLIT_SEC = 0.35;
const HOLD_AFTER_SEC = 0.55;

const CONNECTOR_WORDS = new Set([
  "y", "a", "de", "en", "el", "la", "los", "las", "al", "un", "una",
  "que", "con", "sin", "por", "para", "desde", "su", "se", "no", "o",
  "si", "del", "lo", "mi", "es", "te", "tus",
]);

function endsWithPunctuation(w: string): boolean {
  return /[.,:;…?]$/.test(w);
}

function buildPhrases(): Phrase[] {
  // 1. Dividir en ráfagas por pausas >= 0.35 s (cada ráfaga = runId).
  const runs: WordTiming[][] = [];
  let current: WordTiming[] = [];
  for (let i = 0; i < TRANSCRIPT_WORDS.length; i++) {
    const w = TRANSCRIPT_WORDS[i];
    const prev = current[current.length - 1];
    if (prev && w.start - prev.end >= PAUSE_SPLIT_SEC) {
      runs.push(current);
      current = [];
    }
    current.push(w);
  }
  if (current.length > 0) {
    runs.push(current);
  }

  // 2. Dentro de cada ráfaga, cortar por presupuesto/palabras/puntuación.
  const phrases: Phrase[] = [];
  runs.forEach((run, runId) => {
    let seg: WordTiming[] = [];
    let chars = 0;
    for (const w of run) {
      const wLen = w.word.length + 1;
      const closeNow =
        (seg.length > 0 && chars + wLen > PHRASE_MAX_CHARS) ||
        seg.length >= PHRASE_MAX_WORDS ||
        (seg.length >= 2 && endsWithPunctuation(seg[seg.length - 1].word));
      if (closeNow) {
        phrases.push({
          words: seg,
          start: seg[0].start,
          end: seg[seg.length - 1].end,
          runId,
        });
        seg = [];
        chars = 0;
      }
      seg.push(w);
      chars += wLen;
    }
    if (seg.length > 0) {
      phrases.push({
        words: seg,
        start: seg[0].start,
        end: seg[seg.length - 1].end,
        runId,
      });
    }
  });

  // 3. Mover conectores finales ("y", "en", "un"...) a la siguiente frase.
  for (let i = 0; i < phrases.length; i++) {
    const p = phrases[i];
    if (p.words.length < 2) {
      continue;
    }
    const last = p.words[p.words.length - 1];
    if (CONNECTOR_WORDS.has(last.word.toLowerCase())) {
      const moved = p.words.pop() as WordTiming;
      p.end = p.words[p.words.length - 1].end;
      const next = phrases[i + 1];
      if (next) {
        next.words.unshift(moved);
        next.start = moved.start;
      }
    }
  }

  // 4. ANTI-HUÉRFANAS ESTRICTO: ninguna frase de una sola palabra.
  const merged: Phrase[] = [];
  for (const p of phrases) {
    const prev = merged[merged.length - 1];
    if (p.words.length === 1 && prev && prev.runId === p.runId) {
      prev.words.push(p.words[0]);
      prev.end = p.end;
    } else {
      merged.push(p);
    }
  }

  // 5. Revisión final de huérfanas sueltas cortas.
  const final: Phrase[] = [];
  for (const p of merged) {
    const prev = final[final.length - 1];
    if (
      p.words.length === 1 &&
      prev &&
      p.words[0].word.length <= 8 &&
      prev.words.length < PHRASE_MAX_WORDS + 1
    ) {
      prev.words.push(p.words[0]);
      prev.end = p.end;
    } else {
      final.push(p);
    }
  }

  return final;
}

const PHRASES: Phrase[] = buildPhrases();

const EVIDENCE_COLORS = {
  cyan: "#38BDF8",
  yellow: "#FDE047",
  blood: "#EF4444",
} as const;

export const KineticSubtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Localizar la frase activa o el estado de pausa breve posterior.
  let phrase: Phrase | null = null;
  let opacity = 0;
  let holdPause = false;

  for (const p of PHRASES) {
    if (t >= p.start - 0.1 && t <= p.end + 0.14) {
      phrase = p;
      break;
    }
  }

  if (phrase) {
    const fadeIn = interpolate(t, [phrase.start - 0.1, phrase.start - 0.02], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const fadeOut = interpolate(t, [phrase.end + 0.04, phrase.end + 0.14], [1, 0.88], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    opacity = Math.min(fadeIn, fadeOut);
  } else {
    // Pausa breve: mantener la última frase visible con opacity 0.88.
    let last: Phrase | null = null;
    for (const p of PHRASES) {
      if (p.end <= t) {
        last = p;
      }
    }
    if (last && t - last.end <= HOLD_AFTER_SEC) {
      phrase = last;
      opacity = 0.88;
      holdPause = true;
    }
  }

  if (!phrase || opacity <= 0.01) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 1235,
        left: 0,
        right: 0,
        width: "100%",
        display: "flex",
        justifyContent: "center",
        textAlign: "center",
        paddingInline: 90,
        boxSizing: "border-box",
        zIndex: 40,
        opacity,
      }}
    >
      <div
        style={{
          maxWidth: 740,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          columnGap: 24,
          rowGap: 10,
          padding: "14px 28px",
          background: "rgba(4,5,7,0.82)",
          borderRadius: 16,
          border: "1px solid rgba(242,239,233,0.18)",
          boxShadow: "0 10px 40px rgba(0,0,0,0.55)",
          fontFamily: FONT_SANS,
          fontSize: 50,
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: 0.5,
        }}
      >
        {phrase.words.map((w, i) => {
          const active = !holdPause && t >= w.start && t < w.end;
          const pop = active
            ? spring({
                frame: frame - Math.round(w.start * fps),
                fps,
                config: { damping: 200, mass: 0.6, stiffness: 150 },
              })
            : 0;

          // Marco de evidencia: recuadro de 4 nodos cuando la palabra está
          // activa (o recién activada) y tiene evidenceBox:true.
          const boxActive =
            w.evidenceBox && !holdPause && t >= w.start - 0.02 && t < w.end + 0.3;
          const boxSpring = boxActive
            ? spring({
                frame: frame - Math.round(w.start * fps),
                fps,
                config: { damping: 15, stiffness: 260 },
              })
            : 0;
          const boxColor =
            EVIDENCE_COLORS[w.emphasis ?? "cyan"];

          const wordNode = <>{w.word}</>;

          // TODAS las palabras en hueso brillante #F2EFE9.
          const textStyle: React.CSSProperties = {
            display: "inline-block",
            color: "#F2EFE9",
            opacity: active ? 1 : 0.92,
            transform: `scale(${1 + pop * 0.06}) translateY(${-pop * 3}px)`,
            textShadow: "0 2px 10px rgba(0,0,0,0.7)",
            whiteSpace: "pre",
          };

          if (!boxActive) {
            return (
              <span key={i} style={textStyle}>
                {wordNode}
              </span>
            );
          }

          // Recuadro técnico de selección con 4 nodos en las esquinas.
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                position: "relative",
                color: "#F2EFE9",
                padding: "2px 12px",
                border: `2px solid ${boxColor}`,
                borderRadius: 8,
                boxShadow: `0 0 18px ${boxColor}55`,
                transform: `scale(${0.94 + 0.06 * boxSpring})`,
                whiteSpace: "pre",
              }}
            >
              {wordNode}
              {(
                [
                  { left: -6, top: -6 },
                  { right: -6, top: -6 },
                  { left: -6, bottom: -6 },
                  { right: -6, bottom: -6 },
                ] as const
              ).map((pos, n) => (
                <span
                  key={n}
                  style={{
                    position: "absolute",
                    width: 6,
                    height: 6,
                    background: boxColor,
                    borderRadius: 1,
                    ...pos,
                  }}
                />
              ))}
            </span>
          );
        })}
      </div>
    </div>
  );
};
