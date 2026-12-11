import React from "react";
import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { TRANSCRIPT_WORDS } from "../data/transcript";
import { BEATS, FPS, TOTAL_FRAMES } from "../data/episodeConfig";

/**
 * AudioMaster — Mezcla de audio de Sonic.exe (Estándar v11):
 *  - narracion.mp3 al volumen 1.0 constante,
 *  - musica_terror.mp3 con ducking suave basado en TRANSCRIPT_WORDS:
 *      0.14 mientras habla el narrador ↔ 0.26 en pausas,
 *      suavizado determinista en una ventana de 12 frames y fundido
 *      final limpio a 0.0 en los últimos 30 frames,
 *  - 5 SFX suaves (public/sfx/*.mp3) sincronizados con BEATS.
 */

const MUSIC_VOICE = 0.14;
const MUSIC_PAUSE = 0.26;
const VOICE_LEAD_IN = 0.12;
const VOICE_TAIL = 0.18;
const SMOOTH_WINDOW = 12;
const FINAL_FADE_START = TOTAL_FRAMES - 30;

/** ¿Voz activa en el instante `t` (segundos)? */
function rawTargetAt(t: number): number {
  for (const w of TRANSCRIPT_WORDS) {
    if (t >= w.start - VOICE_LEAD_IN && t <= w.end + VOICE_TAIL) {
      return MUSIC_VOICE;
    }
  }
  return MUSIC_PAUSE;
}

// Objetivos suavizados por media móvil centrada de 12 frames.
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
    for (let d = -half; d < SMOOTH_WINDOW - half; d++) {
      const idx = Math.min(TOTAL_FRAMES, Math.max(0, f + d));
      sum += raw[idx];
      n++;
    }
    out.push(sum / n);
  }
  return out;
})();

/** Volumen de la música para un frame dado (ducking + fundido final). */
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
    vol *= interpolate(f, [FINAL_FADE_START, TOTAL_FRAMES], [1, 0], {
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

      {/* Música dark chiptune con ducking suave */}
      <Audio
        src={staticFile("musica_terror.mp3")}
        volume={(f) => computeDuckedMusicVolume(f)}
      />

      {/* SFX 1: inserción del disco (20.40s) */}
      <Sequence from={BEATS.cdInsertFrame}>
        <Audio src={staticFile("sfx/cd_spin_insert.mp3")} volume={0.26} />
      </Sequence>

      {/* SFX 2: risa corrupta + dron (©SEGA 666, 27.80s) */}
      <Sequence from={BEATS.sega666LaughFrame}>
        <Audio src={staticFile("sfx/corrupt_laugh_drone.mp3")} volume={0.24} />
      </Sequence>

      {/* SFX 3a: teletransporte de humo (transición Scene 2 → 3) */}
      <Sequence from={BEATS.smokeTeleport1Frame}>
        <Audio src={staticFile("sfx/smoke_teleport.mp3")} volume={0.25} />
      </Sequence>

      {/* SFX 3b: segundo teletransporte (51.80s) */}
      <Sequence from={BEATS.smokeTeleport2Frame}>
        <Audio src={staticFile("sfx/smoke_teleport.mp3")} volume={0.24} />
      </Sequence>

      {/* SFX 4: golpe subgrave I AM GOD. (59.40s) */}
      <Sequence from={BEATS.iamGodBoomFrame}>
        <Audio src={staticFile("sfx/iamgod_boom.mp3")} volume={0.28} />
      </Sequence>

      {/* SFX 5: cambio de línea temporal (transición Scene 5 → 6) */}
      <Sequence from={BEATS.timelineShiftFrame}>
        <Audio src={staticFile("sfx/timeline_shift.mp3")} volume={0.24} />
      </Sequence>
    </>
  );
};
