/**
 * episodeConfig.ts — Herobrine (Minecraft Alpha 2010) Lore, Brocraft Stream, Changelogs, 2021 Seed & Modern Retakes
 *
 * Metadatos maestros de la composición (Estándar v11):
 * duración dinámica, FPS y límites exactos de las 7 escenas sincronizadas con Whisper.
 */

export const COMP_ID = "HerobrineLoreShort";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const NARRATION_DURATION_SEC = 87.92;
export const MUSIC_DURATION_SEC = 108.0;

/** 45 frames = 1.5 s de cierre atmosférico tras la locución. */
export const OUTRO_HOLD_FRAMES = 45;

/** ceil(87.92 * 30) + 45 = 2683 frames (~89.43 s). */
export const TOTAL_FRAMES =
  Math.ceil(NARRATION_DURATION_SEC * FPS) + OUTRO_HOLD_FRAMES;

/**
 * Límites exactos de las 7 escenas (frames globales @ 30 fps):
 *
 * 1. Agosto 2010 · La Captura en la Niebla                 : 0    – 1005 (0.00s  – 33.50s)
 * 2. Las Señales Imposibles (2x2, Pirámides, Sin Hojas)    : 1005 – 1308 (33.50s – 43.60s)
 * 3. Los Foros Borrados y el Mensaje STOP                  : 1308 – 1593 (43.60s – 53.10s)
 * 4. El Hermano de Notch y el Stream Viral                 : 1593 – 1863 (53.10s – 62.10s)
 * 5. - Removed Herobrine y la Semilla de 2021              : 1863 – 2181 (62.10s – 72.70s)
 * 6. Retakes Modernos · Vigilancia desde la Niebla         : 2181 – 2502 (72.70s – 83.40s)
 * 7. Cierre y Pregunta Final — ¿Seguirías Explorando?      : 2502 – 2683 (83.40s – 89.43s)
 */
export const SCENES = {
  scene1: { start: 0, end: 1005 },
  scene2: { start: 1005, end: 1308 },
  scene3: { start: 1308, end: 1593 },
  scene4: { start: 1593, end: 1863 },
  scene5: { start: 1863, end: 2181 },
  scene6: { start: 2181, end: 2502 },
  scene7: { start: 2502, end: TOTAL_FRAMES },
} as const;

/** Hitos exactos de audio y micro-beats en frames globales (para AudioMaster y escenas). */
export const BEATS = {
  // Escena 1
  august2010Frame: 208,         // ~6.94s ("En agosto de 2010...")
  herobrineNameFrame: 404,      // ~13.48s ("Herobrine.") -> cave_ambient_chime
  enterAlphaWorldFrame: 446,    // ~14.86s ("El relato cuenta que un jugador inició...")
  fogSilhouetteFrame: 616,      // ~20.52s ("Entre la espesa niebla gris notó una silueta...")
  whiteEyesZoomFrame: 790,      // ~26.32s ("...hasta que vio a otro personaje... Steve... ojos blancos")

  // Escena 2
  stoneStepsFrame: 1014,        // ~33.80s ("Al recorrer el mapa...") -> stone_step_dig
  tunnel2x2Frame: 1106,         // ~36.88s ("túneles perfectos de 2x2 en las montañas")
  sandPyramidFrame: 1194,       // ~39.80s ("pirámides de arena en el océano")
  leaflessTreesFrame: 1251,     // ~41.70s ("y árboles sin una sola hoja.")

  // Escena 3
  forumDeletedFrame: 1368,      // ~45.60s ("sus publicaciones desaparecían una tras otra")
  forumPmStopFrame: 1554,       // ~51.80s ("un único mensaje: STOP.") -> forum_pm_ping

  // Escena 4
  notchDenialFrame: 1729,       // ~57.64s ("Aunque el creador lo desmintió...")
  lavaDoorRevealFrame: 1795,    // ~59.82s ("...transmisiones virales...") -> lava_door_reveal

  // Escena 5
  removedHerobrineFrame: 1962,  // ~65.40s ("Herobrine fue eliminado.")
  seed2021Frame: 2021,          // ~67.36s ("Incluso en 2021, la comunidad logró hallar la semilla...")

  // Escena 6
  modernRetakesFrame: 2189,     // ~72.98s ("Hoy, los retakes modernos...")
  redstoneTorchFrame: 2300,     // ~76.66s ("Una presencia silenciosa...")
  fogVanishFrame: 2436,         // ~81.20s ("y vigila desde el borde de la niebla.") -> fog_vanish_whoosh

  // Escena 7
  finalQuestionFrame: 2583,     // ~86.10s ("¿seguirías explorando?")
} as const;

/** Zona segura horizontal (YouTube Shorts): x útil [64, 918], centrado 540. */
export const SAFE_LEFT = 64;
export const SAFE_RIGHT = 918;
export const SAFE_CENTER_X = 540;

/** Zona segura vertical: textos/HUD solo entre y=288 y y=1440. */
export const SAFE_TOP = 288;
export const SAFE_BOTTOM = 1440;
