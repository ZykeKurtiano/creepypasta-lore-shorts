import React from "react";
import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { TRANSCRIPT_WORDS } from "../data/transcript";
import { BEATS, FPS, TOTAL_FRAMES } from "../data/episodeConfig";

/**
 * AudioMaster — Mezcla de audio del episodio (Estándar v12):
 *  - narracion.mp3 al volumen 1.0 constante,
 *  - musica_terror.mp3 con ducking: 0.14 mientras habla el narrador ↔ 0.26
 *    en pausas (suavizado en 12 frames), con fundido limpio a 0 en los
 *    últimos 30 frames (TOTAL_FRAMES - 30 → TOTAL_FRAMES),
 *  - 5 SFX suaves disparados con <Sequence> sincronizados a BEATS:
 *      · characterPrepDoorFrame → sfx/heavy_door_creak.mp3     (0.26)
 *      · negativeInvertFrame    → sfx/negative_invert_boom.mp3 (0.28)
 *      · vinylPlayingFrame      → sfx/vinyl_needle_crackle.mp3 (0.24)
 *      · padlockBreakFrame      → sfx/padlock_crowbar_snap.mp3 (0.26)
 *      · officerPhotoPingFrame  → sfx/phone_photo_ping.mp3     (0.26)
 */

const MUSIC_VOICE = 0.14;
const MUSIC_PAUSE = 0.26;
const SMOOTH_WINDOW = 12; // frames de suavizado
const FINAL_FADE_START = TOTAL_FRAMES - 30;

function rawTargetAt(t: number): number {
  // ¿Voz activa en este instante?
  for (const w of TRANSCRIPT_WORDS) {
    if (t >= w.start && t < w.end) {
      return MUSIC_VOICE;
    }
  }
  return MUSIC_PAUSE;
}

// Objetivos suavizados (media móvil ±6 frames → ataque/relajación ~0.4 s).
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
 * Volumen de la música para un frame dado.
 * Ducking 0.14 (voz) ↔ 0.26 (pausas), fundido final limpio a 0.0.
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

      {/* SFX 1: puerta metálica pesada CHARACTER PREP 1 */}
      <Sequence from={BEATS.characterPrepDoorFrame}>
        <Audio src={staticFile("sfx/heavy_door_creak.mp3")} volume={0.26} />
      </Sequence>

      {/* SFX 2: barrido de inversión Foto-Negativa */}
      <Sequence from={BEATS.negativeInvertFrame}>
        <Audio src={staticFile("sfx/negative_invert_boom.mp3")} volume={0.28} />
      </Sequence>

      {/* SFX 3: aguja del tocadiscos (vinilo que suena solo) */}
      <Sequence from={BEATS.vinylPlayingFrame}>
        <Audio src={staticFile("sfx/vinyl_needle_crackle.mp3")} volume={0.24} />
      </Sequence>

      {/* SFX 4: candado roto por la palanca */}
      <Sequence from={BEATS.padlockBreakFrame}>
        <Audio src={staticFile("sfx/padlock_crowbar_snap.mp3")} volume={0.26} />
      </Sequence>

      {/* SFX 5: foto recibida en el celular del oficial */}
      <Sequence from={BEATS.officerPhotoPingFrame}>
        <Audio src={staticFile("sfx/phone_photo_ping.mp3")} volume={0.26} />
      </Sequence>
    </>
  );
};
