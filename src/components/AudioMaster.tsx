import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import { TRANSCRIPT_WORDS } from "../data/transcript";
import {
  BEATS,
  FPS,
  NARRATION_DURATION_SEC,
  TOTAL_FRAMES,
} from "../data/episodeConfig";

/**
 * AudioMaster v11 — Mezcla de audio del corto Suicidemouse.avi (Estándar v11).
 *
 *  - `public/narracion.mp3` a volumen constante 1.0.
 *  - `public/musica_terror.mp3` con ducking automático basado en
 *    `TRANSCRIPT_WORDS`: 0.14 mientras habla el narrador ↔ 0.26 en pausas
 *    (>= 0.28 s sin palabra activa), suavizado en ventana de 12 frames, y
 *    fundido limpio a 0.0 en los últimos 35 frames de TOTAL_FRAMES.
 *  - Los 5 SFX suaves de `public/sfx/` disparados en los frames exactos de
 *    `BEATS` con volúmenes 0.22–0.28.
 */

const MUSIC_VOICE = 0.14;
const MUSIC_PAUSE = 0.26;
const MIN_PAUSE_SEC = 0.28;
const SMOOTH_WINDOW = 12;
const FINAL_FADE_FRAMES = 35;

const LAST_WORD_END = TRANSCRIPT_WORDS.reduce(
  (max, w) => Math.max(max, w.end),
  0
);

/**
 * Nivel objetivo "en bruto" de la música en un instante dado (segundos).
 */
function rawTargetAt(t: number): number {
  // ¿Voz activa en este instante?
  for (const w of TRANSCRIPT_WORDS) {
    if (t >= w.start && t < w.end) {
      return MUSIC_VOICE;
    }
  }

  // Tras la última palabra: la música recupera nivel de pausa.
  if (t >= LAST_WORD_END) {
    return MUSIC_PAUSE;
  }

  // Localizar el hueco de silencio actual.
  let gapStart = 0;
  let gapEnd = NARRATION_DURATION_SEC;
  for (const w of TRANSCRIPT_WORDS) {
    if (w.end <= t && w.end > gapStart) {
      gapStart = w.end;
    }
    if (w.start > t && w.start < gapEnd) {
      gapEnd = w.start;
    }
  }

  const gapLen = gapEnd - gapStart;
  if (gapLen < MIN_PAUSE_SEC) {
    return MUSIC_VOICE;
  }

  // Rampas suaves de entrada/salida de la pausa (0.3 s cada una).
  const into = Math.min(1, (t - gapStart) / 0.3);
  const out = Math.min(1, (gapEnd - t) / 0.3);
  const k = Math.max(0, Math.min(into, out));
  return MUSIC_VOICE + (MUSIC_PAUSE - MUSIC_VOICE) * k;
}

// Objetivos suavizados con media móvil de ventana de 12 frames.
const SMOOTHED_TARGETS: number[] = (() => {
  const raw: number[] = [];
  for (let f = 0; f <= TOTAL_FRAMES; f++) {
    raw.push(rawTargetAt(f / FPS));
  }
  const half = Math.floor(SMOOTH_WINDOW / 2);
  const out: number[] = [];
  for (let f = 0; f <= TOTAL_FRAMES; f++) {
    let sum = 0;
    let n = 0;
    for (let d = -half; d <= half; d++) {
      const idx = Math.min(TOTAL_FRAMES, Math.max(0, f + d));
      sum += raw[idx];
      n++;
    }
    out.push(sum / n);
  }
  return out;
})();

/**
 * Volumen de la música para un frame global dado.
 * Ducking 0.14 (voz) ↔ 0.26 (pausas), fundido final limpio a 0.0.
 */
export const computeDuckedMusicVolume = (frame: number): number => {
  const f = Math.round(frame);
  let vol = SMOOTHED_TARGETS[Math.min(TOTAL_FRAMES, Math.max(0, f))];
  if (f >= TOTAL_FRAMES - FINAL_FADE_FRAMES) {
    vol *= interpolate(
      f,
      [TOTAL_FRAMES - FINAL_FADE_FRAMES, TOTAL_FRAMES],
      [1, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );
  }
  return Math.max(0, vol);
};

export const AudioMaster: React.FC = () => {
  return (
    <>
      {/* Locución principal */}
      <Audio src={staticFile("narracion.mp3")} volume={1.0} />

      {/* Música dark vintage con ducking automático */}
      <Audio
        src={staticFile("musica_terror.mp3")}
        volume={(f) => computeDuckedMusicVolume(f)}
      />

      {/* SFX 1: clic de carrete del proyector al mencionar a Leonard Maltin */}
      <Sequence from={BEATS.leonardMaltinFrame}>
        <Audio src={staticFile("sfx/projector_reel_click.mp3")} volume={0.26} />
      </Sequence>

      {/* SFX 2: acorde de piano desafinado al retorcerse los muros */}
      <Sequence from={BEATS.wallsTwistFrame}>
        <Audio src={staticFile("sfx/detuned_piano_chord.mp3")} volume={0.25} />
      </Sequence>

      {/* SFX 3: caja musical rota */}
      <Sequence from={BEATS.musicBoxBrokenFrame}>
        <Audio src={staticFile("sfx/musicbox_broken.mp3")} volume={0.24} />
      </Sequence>

      {/* SFX 4: glitch de beat FNF */}
      <Sequence from={BEATS.fnfCutFrame}>
        <Audio src={staticFile("sfx/fnf_beat_glitch.mp3")} volume={0.26} />
      </Sequence>

      {/* SFX 5: golpe de cambio de carrete en la venganza */}
      <Sequence from={BEATS.revengeSwapFrame}>
        <Audio src={staticFile("sfx/reel_swap_boom.mp3")} volume={0.27} />
      </Sequence>
    </>
  );
};
