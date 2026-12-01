import React from "react";
import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { TRANSCRIPT_WORDS } from "../data/transcript";
import { FPS, NARRATION_DURATION_SEC, TOTAL_FRAMES } from "../data/episodeConfig";

/**
 * AudioMaster — Mezcla de audio del episodio (Estándar v11):
 *  - narracion.mp3 al volumen constante 1.0,
 *  - musica_terror.mp3 muy sutil con ducking: 0.08 con voz activa ↔ 0.18
 *    en pausas (suavizado en ~12 frames usando TRANSCRIPT_WORDS), con fundido
 *    limpio a 0.0 en los últimos 45 frames,
 *  - 5 SFX suaves de public/sfx/ disparados en los frames exactos del guion.
 */

const MUSIC_VOICE = 0.08;
const MUSIC_PAUSE = 0.18;
const MIN_PAUSE_SEC = 0.4;
const FINAL_FADE_START = TOTAL_FRAMES - 45;
const FINAL_FADE_END = TOTAL_FRAMES;
const SMOOTH_HALF = 6; // ventana de suavizado ±6 frames (~12 frames)

const LAST_WORD_END = TRANSCRIPT_WORDS.reduce(
  (max, w) => Math.max(max, w.end),
  0
);

function rawTargetAt(t: number): number {
  // ¿Voz activa en este instante?
  for (const w of TRANSCRIPT_WORDS) {
    if (t >= w.start && t < w.end) {
      return MUSIC_VOICE;
    }
  }

  // Cierre final: tras la última palabra, sostener el nivel de pausa.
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

  // Rampas suaves de entrada/salida de la pausa (0.35 s cada una).
  const into = Math.min(1, (t - gapStart) / 0.35);
  const out = Math.min(1, (gapEnd - t) / 0.35);
  const k = Math.max(0, Math.min(into, out));
  return MUSIC_VOICE + (MUSIC_PAUSE - MUSIC_VOICE) * k;
}

// Objetivos suavizados (media móvil ±6 frames → ataque/relajación ~0.4 s).
const SMOOTHED_TARGETS: number[] = (() => {
  const raw: number[] = [];
  for (let f = 0; f <= TOTAL_FRAMES; f++) {
    raw.push(rawTargetAt(f / FPS));
  }
  const out: number[] = [];
  for (let f = 0; f <= TOTAL_FRAMES; f++) {
    let sum = 0;
    let n = 0;
    for (let d = -SMOOTH_HALF; d <= SMOOTH_HALF; d++) {
      const idx = Math.min(TOTAL_FRAMES, Math.max(0, f + d));
      sum += raw[idx];
      n++;
    }
    out.push(sum / n);
  }
  return out;
})();

/**
 * Volumen de la música para un frame dado.
 * Ducking 0.08 (voz) ↔ 0.18 (pausas y cierre), fundido final a 0.0.
 */
export const computeDuckedMusicVolume = (
  frame: number,
  fps: number = FPS
): number => {
  const f = Math.round(frame);
  let vol: number;
  if (fps === FPS) {
    vol = SMOOTHED_TARGETS[Math.min(TOTAL_FRAMES, Math.max(0, f))];
  } else {
    vol = rawTargetAt(f / fps);
  }
  if (f >= FINAL_FADE_START) {
    vol *= interpolate(f, [FINAL_FADE_START, FINAL_FADE_END], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }
  return Math.max(0, vol);
};

/** SFX suaves (lowpass <= 2000 Hz, -16 dBFS) en los frames exactos del guion. */
const SFX: Array<{ file: string; at: number; volume: number }> = [
  // Escena 1: Zach recibe/inserta el cartucho.
  { file: "sfx/nes_insert.mp3", at: 625, volume: 0.26 },
  // Escena 2: Gezora se corrompe.
  { file: "sfx/glitch_corrupt.mp3", at: 845, volume: 0.25 },
  // Escena 6: Face se derrite (toque sutil).
  { file: "sfx/glitch_corrupt.mp3", at: 2825, volume: 0.22 },
  // Escena 4: aparece RUN.
  { file: "sfx/heartbeat_run.mp3", at: 1845, volume: 0.26 },
  // Escena 6: dolor real.
  { file: "sfx/heartbeat_run.mp3", at: 2880, volume: 0.24 },
  // Escena 4: RED emerge entre llamas.
  { file: "sfx/red_roar_boom.mp3", at: 1920, volume: 0.28 },
  // Escena 5: RED ataca al ángel.
  { file: "sfx/red_roar_boom.mp3", at: 2675, volume: 0.25 },
  // Escena 7: Acacius libera el rayo dorado.
  { file: "sfx/holy_beam.mp3", at: 3240, volume: 0.28 },
];

export const AudioMaster: React.FC = () => {
  return (
    <>
      {/* Locución principal */}
      <Audio src={staticFile("narracion.mp3")} volume={1.0} />

      {/* Música dark ambient con ducking suave */}
      <Audio
        src={staticFile("musica_terror.mp3")}
        volume={(f) => computeDuckedMusicVolume(f)}
      />

      {/* SFX suaves en los frames exactos del guion */}
      {SFX.map((s, i) => (
        <Sequence key={i} from={s.at}>
          <Audio src={staticFile(s.file)} volume={s.volume} />
        </Sequence>
      ))}
    </>
  );
};
