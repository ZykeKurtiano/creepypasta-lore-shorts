import React from "react";
import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { TRANSCRIPT_WORDS } from "../data/transcript";
import { FPS, NARRATION_DURATION_SEC, TOTAL_FRAMES } from "../data/episodeConfig";

/**
 * AudioMaster — Mezcla de audio del episodio (Estándar v10):
 *  - narracion.mp3 a volumen constante 1.0.
 *  - musica_terror.mp3 (piano de Pueblo Lavanda, ya normalizado a -22 dBFS RMS
 *    con EQ de voz) con ducking muy respetuoso 0.12 (voz) ↔ 0.26 (pausas
 *    >= 0.36 s), suavizado con media móvil de 12 frames (-6..+6) y fundido
 *    limpio a 0.0 en los últimos 30 frames (TOTAL_FRAMES - 30 → TOTAL_FRAMES).
 *  - 4 SFX suaves (volumen máximo 0.15–0.20) con <Sequence> + <Audio>:
 *      gb_blip, lavender_swell, cartridge_glitch, deep_boom.
 */

const MUSIC_VOICE = 0.12;
const MUSIC_PAUSE = 0.26;
const MIN_PAUSE_SEC = 0.36;
const RAMP_SEC = 0.35;
const FINAL_FADE_FRAMES = 30;
const FINAL_FADE_START = TOTAL_FRAMES - FINAL_FADE_FRAMES;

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
  const into = Math.min(1, (t - gapStart) / RAMP_SEC);
  const out = Math.min(1, (gapEnd - t) / RAMP_SEC);
  const k = Math.max(0, Math.min(into, out));
  return MUSIC_VOICE + (MUSIC_PAUSE - MUSIC_VOICE) * k;
}

// Objetivos suavizados (media móvil ±6 frames → ventana de 12 frames).
const SMOOTHED_TARGETS: number[] = (() => {
  const raw: number[] = [];
  for (let f = 0; f <= TOTAL_FRAMES; f++) {
    raw.push(rawTargetAt(f / FPS));
  }
  const out: number[] = [];
  for (let f = 0; f <= TOTAL_FRAMES; f++) {
    let sum = 0;
    let n = 0;
    for (let d = -6; d <= 6; d++) {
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
 * Ducking 0.12 (voz) ↔ 0.26 (pausas y cierre), fundido final a 0.0.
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
    vol *=
      interpolate(f, [FINAL_FADE_START, TOTAL_FRAMES], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  }
  return Math.max(0, vol);
};

/** SFX suaves con sus puntos de disparo exactos (frames globales @ 30 fps). */
const SFX: Array<{ file: string; at: number; volume: number }> = [
  // gb_blip.mp3 — arranque, mención 1996/Game Boy, ventana partida guardada,
  // cierre pantalla apagada.
  { file: "sfx/gb_blip.mp3", at: 14, volume: 0.17 },
  { file: "sfx/gb_blip.mp3", at: 230, volume: 0.16 },
  { file: "sfx/gb_blip.mp3", at: 966, volume: 0.16 },
  { file: "sfx/gb_blip.mp3", at: 2090, volume: 0.15 },

  // lavender_swell.mp3 — entrada Escena 2 y Escena 5.
  { file: "sfx/lavender_swell.mp3", at: 556, volume: 0.18 },
  { file: "sfx/lavender_swell.mp3", at: 1919, volume: 0.18 },

  // cartridge_glitch.mp3 — corte Código 731 en Escena 3.
  { file: "sfx/cartridge_glitch.mp3", at: 1320, volume: 0.18 },

  // deep_boom.mp3 — golpes de revelación y cortes.
  { file: "sfx/deep_boom.mp3", at: 516, volume: 0.2 },
  { file: "sfx/deep_boom.mp3", at: 942, volume: 0.18 },
  { file: "sfx/deep_boom.mp3", at: 1512, volume: 0.18 },
  { file: "sfx/deep_boom.mp3", at: 2145, volume: 0.2 },
];

export const AudioMaster: React.FC = () => {
  return (
    <>
      {/* Locución principal */}
      <Audio src={staticFile("narracion.mp3")} volume={1.0} />

      {/* Música dark ambient con ducking */}
      <Audio
        src={staticFile("musica_terror.mp3")}
        volume={(f) => computeDuckedMusicVolume(f)}
      />

      {/* SFX diegéticos anclados a cortes e impactos */}
      {SFX.map((sfx, i) => (
        <Sequence key={i} from={sfx.at}>
          <Audio src={staticFile(sfx.file)} volume={sfx.volume} />
        </Sequence>
      ))}
    </>
  );
};
