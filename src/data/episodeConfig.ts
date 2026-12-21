/**
 * episodeConfig.ts — Abandoned by Disney (Abandonado por Disney) Lore Short · Estándar v12
 *
 * Metadatos maestros de la composición:
 * duración dinámica exacta (narracion.mp3 + 45 frames), FPS y límites
 * exactos de las 7 escenas sincronizadas con faster-whisper-small.
 */

export const COMP_ID = "AbandonedDisneyLoreShort";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const NARRATION_DURATION_SEC = 96.76;
export const MUSIC_DURATION_SEC = 106.0;

/** 45 frames = 1.5 s de cierre atmosférico tras la locución. */
export const OUTRO_HOLD_FRAMES = 45;

/** ceil(96.76 * 30) + 45 = 2903 + 45 = 2948 frames (~98.27 s). */
export const TOTAL_FRAMES =
  Math.ceil(NARRATION_DURATION_SEC * FPS) + OUTRO_HOLD_FRAMES;

/**
 * Límites exactos de las 7 escenas (frames globales @ 30 fps):
 *
 * 1. 2012 · Mowgli's Palace y CHARACTER PREP 1                   : 0    – 750  (0.00s  – 25.00s)
 * 2. Photo-Negative Mickey y el Líquido Amarillo                 : 750  – 1378 (25.00s – 45.93s)
 * 3. Legado Five Nights at Treasure Island                       : 1378 – 1658 (45.93s – 55.27s)
 * 4. Retake Policial · Florida 2007 y el Tocadiscos en la Ruina  : 1658 – 1962 (55.27s – 65.40s)
 * 5. El Hallazgo Forense y la Botarga Pálida de Boca Negra       : 1962 – 2314 (65.40s – 77.13s)
 * 6. 2012 · La Foto en el Celular del Oficial                    : 2314 – 2640 (77.13s – 88.00s)
 * 7. Pregunta Final + Invitación a YouTube (Anecdo-Pastas)       : 2640 – 2948 (88.00s – 98.27s)
 */
export const SCENES = {
  scene1: { start: 0, end: 750 },
  scene2: { start: 750, end: 1378 },
  scene3: { start: 1378, end: 1658 },
  scene4: { start: 1658, end: 1962 },
  scene5: { start: 1962, end: 2314 },
  scene6: { start: 2314, end: 2640 },
  scene7: { start: 2640, end: TOTAL_FRAMES },
} as const;

/** Hitos exactos de audio y micro-beats en frames globales (para AudioMaster y escenas). */
export const BEATS = {
  // Escena 1 (0 - 750)
  hookDisneyFrame: 52,              // 1.74s ("Disney…")
  erasedHistoryFrame: 111,          // 3.70s ("borró de la historia?")
  year2012IntroFrame: 178,          // 5.94s ("En 2012 nació...")
  abandonedTitleFrame: 304,         // 10.12s ("Abandonado por Disney.")
  mowglisPalaceFrame: 417,          // 13.90s ("Mowgli's Palace")
  characterPrepDoorFrame: 563,      // 18.76s ("abrir la sala de vestuario Character Prep 1") -> heavy_door_creak
  wallNoticeDisneyFrame: 694,       // 23.14s ("Abandonado por Disney.")

  // Escena 2 (750 - 1378)
  mickeyRisesFrame: 799,            // 26.66s ("se levanta una botarga de Mickey")
  negativeInvertFrame: 886,         // 29.54s ("invertidos: Photo-Negative Mickey") -> negative_invert_boom
  headQuoteFrame: 988,              // 32.96s ("pregunta si quiere ver cómo se quita la cabeza…")
  headPullYellowFrame: 1098,        // 36.60s ("al arrancársela... líquido amarillo espeso.")
  fleeAbandonedGodFrame: 1228,      // 40.92s ("Cuando huye, el letrero...")
  abandonedByGodFrame: 1310,        // 43.68s ("Abandonado por Dios.")

  // Escena 3 (1378 - 1658)
  fangamesFrame: 1444,              // 48.12s ("fangames clásicos")
  fnatiSnapFrame: 1485,             // 49.50s ("Five Nights at Treasure Island.")
  policeRetakesFrame: 1567,         // 52.22s ("retakes modernos... terror policial crudo.")

  // Escena 4 (1658 - 1962)
  floridaCaseFrame: 1705,           // 56.82s ("Treasure Island, Florida")
  steven2007Frame: 1766,            // 58.86s ("Steven Jared entra en 2007")
  vinylPlayingFrame: 1846,          // 61.52s ("tocadiscos que suena solo") -> vinyl_needle_crackle
  padlockBreakFrame: 1922,          // 64.08s ("romper el candado del sótano") -> padlock_crowbar_snap

  // Escena 5 (1962 - 2314)
  liftMaskFrame: 1966,              // 65.54s ("levantar la cabeza de una botarga")
  missingGirlFrame: 2021,           // 67.38s ("halla a una joven desaparecida años atrás…")
  paleSuitEmergeFrame: 2144,        // 71.46s ("un sujeto delgado con un traje pálido de Mickey")
  blackMouthFrame: 2225,            // 74.18s ("y la boca completamente negra salga a perseguirlo.")

  // Escena 6 (2314 - 2640)
  vanished2012Frame: 2378,          // 79.28s ("hasta 2012")
  officerPhotoPingFrame: 2441,      // 81.36s ("recibe una foto en su celular:") -> phone_photo_ping
  birthdayPhotoZoomFrame: 2502,     // 83.40s ("esa misma botarga pálida en la fiesta...")

  // Escena 7 (2640 - 2948)
  finalQuestionFrame: 2653,         // 88.42s ("¿Explorarías un parque abandonado?")
  youtubeCtaStartFrame: 2722,       // 90.72s ("Y si te gustan las creepypastas...")
  youtubeMentionFrame: 2811,        // 93.70s ("YouTube;")
} as const;
