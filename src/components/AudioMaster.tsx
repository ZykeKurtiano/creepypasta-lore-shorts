import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import { FPS, SCENES, TOTAL_FRAMES } from "../data/episodeConfig";
import { TRANSCRIPT_WORDS } from "../data/transcript";

/**
 * AudioMaster v11 — Mezcla Balanceada sin Agudos Molestos.
 *
 * - public/narracion.mp3: volumen constante 1.0
 * - public/musica_terror.mp3 (-21 dBFS RMS): ducking 0.14 bajo voz <-> 0.26 en pausas
 *   suavizado en 12 frames (0.4 s) + fundido final a 0.0.
 * - 5 SFX suaves (<= 2000 Hz, -16 dBFS RMS) disparados en 0.22–0.28.
 */

function computeMusicVolume(frame: number): number {
  const t = frame / FPS;
  const smoothSec = 12 / FPS; // 12 frames = 0.40s suavizado

  // Medir cercanía a cualquier palabra narrada
  let minGap = 999;
  for (let i = 0; i < TRANSCRIPT_WORDS.length; i++) {
    const w = TRANSCRIPT_WORDS[i];
    if (t >= w.start && t <= w.end) {
      minGap = 0;
      break;
    }
    const gap = t < w.start ? w.start - t : t - w.end;
    if (gap < minGap) {
      minGap = gap;
    }
  }

  // 0.14 cuando habla el narrador <-> 0.26 en pausas reales (> 0.40s)
  const ducked = interpolate(minGap, [0.05, smoothSec], [0.14, 0.26], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade in inicial suave (15 frames) y fade out limpio final (40 frames)
  const fadeIn = interpolate(frame, [0, 15], [0.04, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [TOTAL_FRAMES - 42, TOTAL_FRAMES - 4],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return ducked * fadeIn * fadeOut;
}

export const AudioMaster: React.FC = () => {
  return (
    <>
      {/* 1. Narración principal (ElevenLabs eleven_v4) */}
      <Audio src={staticFile("narracion.mp3")} volume={1.0} />

      {/* 2. Música dark ambient 64-bit con ducking suavizado en 12 frames */}
      <Audio
        src={staticFile("musica_terror.mp3")}
        volume={(f) => computeMusicVolume(f)}
      />

      {/* 3. SFX suaves (<= 2000 Hz, -16 dBFS) en beats exactos */}
      {/* Escena 1: Macro-Zoom rostro vacío de La Princesa (f=832) */}
      <Sequence from={832} durationInFrames={45}>
        <Audio src={staticFile("sfx/glitch_polygon.mp3")} volume={0.23} />
      </Sequence>

      {/* Escena 2: Alarido grave-medio / ReDead drone en Bosque Kokiri (f=1145) */}
      <Sequence from={1145} durationInFrames={78}>
        <Audio src={staticFile("sfx/redead_drone.mp3")} volume={0.25} />
      </Sequence>

      {/* Escena 2: Apagado de emergencia N64 (f=1194) */}
      <Sequence from={1194} durationInFrames={28}>
        <Audio src={staticFile("sfx/n64_power_click.mp3")} volume={0.28} />
      </Sequence>

      {/* Escena 4: Batalla corrupta drenando texturas de Link (f=1718) */}
      <Sequence from={1718} durationInFrames={45}>
        <Audio src={staticFile("sfx/glitch_polygon.mp3")} volume={0.26} />
      </Sequence>

      {/* Escena 7: GameCube sobrecargándose / zumbando con TV apagada (f=2608) */}
      <Sequence from={2608} durationInFrames={92}>
        <Audio src={staticFile("sfx/gamecube_whine.mp3")} volume={0.23} />
      </Sequence>

      {/* Transición Escena 7 -> 8: Invasión del foro THE PRINCESS SOCIETY */}
      <Sequence from={SCENES.scene8.start} durationInFrames={70}>
        <Audio src={staticFile("sfx/forum_hijack_boom.mp3")} volume={0.27} />
      </Sequence>

      {/* Escena 8: Cierre final "apaga el juego" (f=3448) */}
      <Sequence from={3448} durationInFrames={28}>
        <Audio src={staticFile("sfx/n64_power_click.mp3")} volume={0.28} />
      </Sequence>
    </>
  );
};
