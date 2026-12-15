import React from "react";
import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { TRANSCRIPT_WORDS } from "../data/transcript";
import {
  BEATS,
  FPS,
  NARRATION_DURATION_SEC,
  TOTAL_FRAMES,
} from "../data/episodeConfig";

/**
 * AudioMaster v11 — Mezcla de audio del episodio:
 *  - narracion.mp3 al volumen 1.0 constante,
 *  - musica_terror.mp3 con ducking equilibrado: 0.14 con voz activa,
 *    subida suave a 0.26 en pausas (>= 0.35s), suavizado con media móvil
 *    de 12 frames (-6..+6) y fundido limpio a 0.0 en los últimos 28 frames,
 *  - los 5 SFX de public/sfx/ disparados en los micro-beats (0.22–0.28).
 */

const MUSIC_VOICE = 0.14;
const MUSIC_PAUSE = 0.26;
const MIN_PAUSE_SEC = 0.35;
const RAMP_SEC = 0.25;

const FINAL_FADE_START = TOTAL_FRAMES - 28;
const FINAL_FADE_END = TOTAL_FRAMES;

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

  // Rampas suaves de entrada/salida de la pausa.
  const into = Math.min(1, (t - gapStart) / RAMP_SEC);
  const out = Math.min(1, (gapEnd - t) / RAMP_SEC);
  const k = Math.max(0, Math.min(into, out));
  return MUSIC_VOICE + (MUSIC_PAUSE - MUSIC_VOICE) * k;
}

// Objetivos suavizados (media móvil de 12 frames, -6..+6).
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
 * Ducking 0.14 (voz) ↔ 0.26 (pausas y cierre), fundido final a 0.0.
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
      interpolate(f, [FINAL_FADE_START, FINAL_FADE_END], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  }
  return Math.max(0, vol);
};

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

      {/* SFX suaves sincronizados con BEATS */}
      <Sequence from={BEATS.carCrashFrame - 4}>
        <Audio src={staticFile("sfx/car_crash_impact.mp3")} volume={0.27} />
      </Sequence>
      <Sequence from={BEATS.slendermanStaticFrame - 6}>
        <Audio src={staticFile("sfx/slender_static_drone.mp3")} volume={0.25} />
      </Sequence>
      <Sequence from={BEATS.whiteHandShoulderFrame - 4}>
        <Audio src={staticFile("sfx/slender_static_drone.mp3")} volume={0.26} />
      </Sequence>
      <Sequence from={BEATS.hatchetsGrabFrame - 2}>
        <Audio src={staticFile("sfx/hatchet_grab_metal.mp3")} volume={0.26} />
      </Sequence>
      <Sequence from={BEATS.policeSirensFrame - 4}>
        <Audio src={staticFile("sfx/distant_siren_tv.mp3")} volume={0.23} />
      </Sequence>
      <Sequence from={BEATS.newsBroadcastTvFrame - 4}>
        <Audio src={staticFile("sfx/distant_siren_tv.mp3")} volume={0.22} />
      </Sequence>
      <Sequence from={BEATS.fireIgniteFrame - 4}>
        <Audio src={staticFile("sfx/fire_ignite_roar.mp3")} volume={0.28} />
      </Sequence>
    </>
  );
};
