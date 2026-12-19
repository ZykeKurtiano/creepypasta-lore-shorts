import React from "react";
import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { BEATS, FPS, TOTAL_FRAMES } from "../data/episodeConfig";
import { TRANSCRIPT_WORDS } from "../data/transcript";

/**
 * AudioMaster — Mezcla de audio v12 (Ted el Espeleólogo):
 *  - narracion.mp3 a volumen constante 1.0 desde el frame 0.
 *  - musica_terror.mp3 con ducking equilibrado: 0.14 mientras habla el
 *    narrador, 0.26 en pausas, suavizado en 12 frames y con fundido
 *    final limpio hacia 0.0 en los últimos 45 frames.
 *  - 5 SFX suaves (<= 2000 Hz, -16 dBFS RMS) disparados en los frames
 *    exactos de BEATS.
 */

const MUSIC_VOICE = 0.14;
const MUSIC_PAUSE = 0.26;
const FINAL_FADE_FRAMES = 45;

/** ¿Hay voz activa en el instante t? (1 voz / 0 pausa). */
function rawTargetAt(t: number): number {
  for (const w of TRANSCRIPT_WORDS) {
    if (t >= w.start && t < w.end) {
      return MUSIC_VOICE;
    }
  }
  return MUSIC_PAUSE;
}

/** Ducking suavizado en 12 frames (ventana ±6 frames) para evitar saltos. */
const SMOOTHED: number[] = (() => {
  const half = 6;
  const raw: number[] = [];
  for (let f = 0; f <= TOTAL_FRAMES; f++) {
    raw.push(rawTargetAt(f / FPS));
  }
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

/** Volumen de la música para un frame dado (ducking + fundido final). */
export const computeDuckedMusicVolume = (frame: number): number => {
  const f = Math.round(frame);
  let vol = SMOOTHED[Math.min(TOTAL_FRAMES, Math.max(0, f))];
  if (f >= TOTAL_FRAMES - FINAL_FADE_FRAMES) {
    vol *= interpolate(
      f,
      [TOTAL_FRAMES - FINAL_FADE_FRAMES, TOTAL_FRAMES],
      [1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
  }
  return Math.max(0, vol);
};

export const AudioMaster: React.FC = () => {
  return (
    <>
      {/* Locución principal (ElevenLabs eleven_v4, volumen constante) */}
      <Audio src={staticFile("narracion.mp3")} volume={1.0} />

      {/* Dark ambient subterráneo con ducking equilibrado */}
      <Audio
        src={staticFile("musica_terror.mp3")}
        volume={(f) => computeDuckedMusicVolume(f)}
      />

      {/* SFX: perforación de roca (meses perforando) */}
      <Sequence from={BEATS.drillMonthsFrame - 8} durationInFrames={90}>
        <Audio src={staticFile("sfx/drill_rock_chip.mp3")} volume={0.26} />
      </Sequence>

      {/* SFX: piedra raspando contra piedra (Escena 2) */}
      <Sequence from={BEATS.stoneScrape1Frame - 6} durationInFrames={105}>
        <Audio src={staticFile("sfx/stone_scrape_deep.mp3")} volume={0.26} />
      </Sequence>

      {/* SFX: el raspado vuelve a sonar (Escena 6) */}
      <Sequence from={BEATS.stoneScrape2Frame - 6} durationInFrames={105}>
        <Audio src={staticFile("sfx/stone_scrape_deep.mp3")} volume={0.26} />
      </Sequence>

      {/* SFX: grito desgarrador retumbando en el túnel */}
      <Sequence from={BEATS.excavationScreamFrame - 4} durationInFrames={105}>
        <Audio src={staticFile("sfx/cave_echo_scream.mp3")} volume={0.24} />
      </Sequence>

      {/* SFX: quiebre de la barra luminosa verde (glow stick) */}
      <Sequence from={BEATS.helmetHitDarkFrame - 4} durationInFrames={75}>
        <Audio src={staticFile("sfx/glowstick_crack.mp3")} volume={0.28} />
      </Sequence>

      {/* SFX: la cuerda cortada sale disparada al vacío */}
      <Sequence from={BEATS.ropeCutOutsideFrame - 18} durationInFrames={75}>
        <Audio src={staticFile("sfx/rope_snap_whip.mp3")} volume={0.27} />
      </Sequence>
    </>
  );
};
