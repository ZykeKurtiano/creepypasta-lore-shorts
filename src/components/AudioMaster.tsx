import React from "react";
import { Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BEATS, TOTAL_FRAMES } from "../data/episodeConfig";
import { TRANSCRIPT_WORDS } from "../data/transcript";

const MUSIC_ON = 0.26;
const MUSIC_DUCK = 0.14;
const DUCK_WINDOW = 12;
const FADE_IN = 18;
const FADE_OUT = 30;

const isVoiceAt = (frame: number, fps: number): boolean => {
  const t = frame / fps;
  return TRANSCRIPT_WORDS.some((w) => t >= w.start && t <= w.end);
};

export const AudioMaster: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Ducking suavizado en ventana de 12 frames.
  let sum = 0;
  for (let k = 0; k < DUCK_WINDOW; k += 1) {
    if (isVoiceAt(frame - k, fps)) {
      sum += 1;
    }
  }
  const smoothed = sum / DUCK_WINDOW;
  const ducked = MUSIC_ON - smoothed * (MUSIC_ON - MUSIC_DUCK);

  const fadeIn = interpolate(frame, [0, FADE_IN], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [TOTAL_FRAMES - FADE_OUT, TOTAL_FRAMES], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const musicVolume = ducked * fadeIn * fadeOut;

  return (
    <>
      <Audio src={staticFile("narracion.mp3")} volume={1.0} />
      <Audio src={staticFile("musica_terror.mp3")} volume={musicVolume} />

      <Sequence from={BEATS.interns2005Frame}>
        <Audio src={staticFile("sfx/tape_deck_insert.mp3")} volume={0.26} />
      </Sequence>
      <Sequence from={BEATS.clarinetFailFrame}>
        <Audio src={staticFile("sfx/clarinet_wrong_note.mp3")} volume={0.25} />
      </Sequence>
      <Sequence from={BEATS.windStormFrame}>
        <Audio src={staticFile("sfx/wind_storm_drone.mp3")} volume={0.24} />
      </Sequence>
      <Sequence from={BEATS.frameScrubStartFrame}>
        <Audio src={staticFile("sfx/frame_scrub_click.mp3")} volume={0.26} />
      </Sequence>
      <Sequence from={BEATS.fnfRevivalFrame}>
        <Audio src={staticFile("sfx/fnf_crimson_pulse.mp3")} volume={0.27} />
      </Sequence>
      <Sequence from={BEATS.raroyDocStartFrame}>
        <Audio src={staticFile("sfx/fnf_crimson_pulse.mp3")} volume={0.22} />
      </Sequence>
    </>
  );
};
