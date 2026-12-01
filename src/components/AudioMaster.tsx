import React from "react";
import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { TRANSCRIPT_WORDS } from "../data/transcript";
import { FPS, SFX_CUES, TOTAL_FRAMES } from "../data/episodeConfig";

/**
 * AudioMaster — Mezcla de audio del episodio (Estándar v11):
 *  - narracion.mp3: volumen constante 1.0.
 *  - musica_terror.mp3: ducking suave en 12 frames derivado del transcript:
 *      0.14 mientras habla el narrador, 0.26 en pausas entre frases,
 *      fade-in en los primeros 15 frames y fade-out limpio a 0.0 en los
 *      últimos 30 frames.
 *  - 5 SFX suaves disparados con <Sequence from={SFX_CUES.*}>.
 */

const MUSIC_VOICE = 0.14;
const MUSIC_PAUSE = 0.26;
const SMOOTH_HALF = 6; // ventana total de 12 frames (±6)

/** Nivel objetivo crudo (sin suavizar) para un instante `t` en segundos. */
function rawTargetAt(t: number): number {
  for (const w of TRANSCRIPT_WORDS) {
    if (t >= w.start - 0.12 && t <= w.end + 0.18) {
      return MUSIC_VOICE;
    }
  }
  return MUSIC_PAUSE;
}

/** Objetivos suavizados con media móvil de 12 frames (evita saltos bruscos). */
const SMOOTHED: number[] = (() => {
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
 * Volumen de la música para un frame dado (frames globales @ 30 fps).
 * Ducking 0.14 (voz) ↔ 0.26 (pausas), suavizado 12 frames + fades.
 */
export const computeDuckedMusicVolume = (frame: number): number => {
  const f = Math.round(frame);
  let vol = SMOOTHED[Math.min(TOTAL_FRAMES, Math.max(0, f))];

  // Fade-in en los primeros 15 frames.
  vol *= interpolate(f, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade-out limpio a 0.0 en los últimos 30 frames.
  vol *= interpolate(f, [TOTAL_FRAMES - 30, TOTAL_FRAMES], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return Math.max(0, vol);
};

export const AudioMaster: React.FC = () => {
  return (
    <>
      {/* Locución principal */}
      <Audio src={staticFile("narracion.mp3")} volume={1.0} />

      {/* Música 16-bit sombría con ducking */}
      <Audio
        src={staticFile("musica_terror.mp3")}
        volume={(f) => computeDuckedMusicVolume(f)}
      />

      {/* SFX suaves (filtro <= 2000 Hz, -16 dBFS RMS) */}
      <Sequence from={SFX_CUES.keyholeUnlock}>
        <Audio src={staticFile("sfx/keyhole_unlock.mp3")} volume={0.26} />
      </Sequence>
      <Sequence from={SFX_CUES.starSmash}>
        <Audio src={staticFile("sfx/star_smash.mp3")} volume={0.25} />
      </Sequence>
      <Sequence from={SFX_CUES.thwompSlam}>
        <Audio src={staticFile("sfx/thwomp_slam.mp3")} volume={0.28} />
      </Sequence>
      <Sequence from={SFX_CUES.lavaBurn}>
        <Audio src={staticFile("sfx/lava_burn.mp3")} volume={0.26} />
      </Sequence>
      <Sequence from={SFX_CUES.cursedFanfare}>
        <Audio src={staticFile("sfx/cursed_fanfare.mp3")} volume={0.24} />
      </Sequence>
    </>
  );
};
