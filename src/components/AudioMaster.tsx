import React from "react";
import {
  Audio,
  Sequence,
  staticFile,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TRANSCRIPT_WORDS } from "../data/transcript";
import { BEATS, FPS, TOTAL_FRAMES } from "../data/episodeConfig";

/**
 * AudioMaster v11 — Mezcla de audio del episodio Herobrine (2010):
 *  - narracion.mp3 al volumen 1.0 constante.
 *  - musica_terror.mp3 con ducking equilibrado suavizado en ventana de
 *    12 frames: 0.14 con voz activa ↔ 0.26 en pausas, y fundido limpio a
 *    0.0 en los últimos 45 frames.
 *  - 5 SFX suaves (<= 2000 Hz) disparados en los hitos de BEATS.
 */

const MUSIC_VOICE = 0.14;
const MUSIC_PAUSE = 0.26;
const SMOOTH_WINDOW = 12;
const FINAL_FADE_START = TOTAL_FRAMES - 45;

/** ¿Hay voz activa del narrador en el instante t (segundos)? */
function voiceActiveAt(t: number): boolean {
  for (const w of TRANSCRIPT_WORDS) {
    if (t >= w.start && t < w.end) {
      return true;
    }
  }
  return false;
}

/** Objetivos suavizados (media móvil de 12 frames → ataque/relajación suaves). */
const SMOOTHED_TARGETS: number[] = (() => {
  const raw: number[] = [];
  for (let f = 0; f <= TOTAL_FRAMES; f++) {
    raw.push(voiceActiveAt(f / FPS) ? MUSIC_VOICE : MUSIC_PAUSE);
  }
  const half = Math.floor(SMOOTH_WINDOW / 2);
  const out: number[] = [];
  for (let f = 0; f <= TOTAL_FRAMES; f++) {
    let sum = 0;
    for (let d = 0; d < SMOOTH_WINDOW; d++) {
      const idx = Math.min(TOTAL_FRAMES, Math.max(0, f - half + d));
      sum += raw[idx];
    }
    out.push(sum / SMOOTH_WINDOW);
  }
  return out;
})();

/**
 * Volumen de la música para un frame dado.
 * Ducking 0.14 (voz) ↔ 0.26 (pausas) suavizado, fundido final a 0.0.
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
    vol = voiceActiveAt(f / fps) ? MUSIC_VOICE : MUSIC_PAUSE;
  }
  if (f >= FINAL_FADE_START) {
    vol *= interpolate(f, [FINAL_FADE_START, TOTAL_FRAMES], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }
  return Math.max(0, vol);
};

export const AudioMaster: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const musicVolume = computeDuckedMusicVolume(frame, fps);

  return (
    <>
      {/* Locución principal */}
      <Audio src={staticFile("narracion.mp3")} volume={1.0} />

      {/* Música dark ambient con ducking */}
      <Audio src={staticFile("musica_terror.mp3")} volume={musicVolume} />

      {/* SFX suaves (filtrados <= 2000 Hz, RMS -16 dBFS) */}
      <Sequence from={BEATS.herobrineNameFrame}>
        <Audio src={staticFile("sfx/cave_ambient_chime.mp3")} volume={0.25} />
      </Sequence>
      <Sequence from={BEATS.whiteEyesZoomFrame}>
        <Audio src={staticFile("sfx/cave_ambient_chime.mp3")} volume={0.22} />
      </Sequence>
      <Sequence from={BEATS.stoneStepsFrame}>
        <Audio src={staticFile("sfx/stone_step_dig.mp3")} volume={0.26} />
      </Sequence>
      <Sequence from={BEATS.forumPmStopFrame}>
        <Audio src={staticFile("sfx/forum_pm_ping.mp3")} volume={0.26} />
      </Sequence>
      <Sequence from={BEATS.lavaDoorRevealFrame}>
        <Audio src={staticFile("sfx/lava_door_reveal.mp3")} volume={0.27} />
      </Sequence>
      <Sequence from={BEATS.fogVanishFrame}>
        <Audio src={staticFile("sfx/fog_vanish_whoosh.mp3")} volume={0.25} />
      </Sequence>
    </>
  );
};
