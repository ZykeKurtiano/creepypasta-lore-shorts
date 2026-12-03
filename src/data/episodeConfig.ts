/**
 * episodeConfig.ts — La Princesa (The Princess / Ocarina of Time Creepypasta)
 *
 * Metadatos maestros de la composición especial (~2 min):
 * duración dinámica exacta de narracion.mp3 + 60 frames, FPS y límites de las 8 escenas.
 */

export const COMP_ID = "LaPrincesaLoreShort";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const NARRATION_DURATION_SEC = 116.036;
export const MUSIC_DURATION_SEC = 132.0;

/** 60 frames = 2.0 s de cierre atmosférico tras la locución. */
export const OUTRO_HOLD_FRAMES = 60;

/** ceil(116.036 * 30) + 60 = 3542 frames (~118.07 s). */
export const TOTAL_FRAMES =
  Math.ceil(NARRATION_DURATION_SEC * FPS) + OUTRO_HOLD_FRAMES;

/**
 * Límites exactos de las 8 escenas (frames globales @ 30 fps):
 * 1. 2011 · Noche de Lluvia y el Encuentro en Hyrule       :    0 –  911 ( 0.00s – 30.37s)
 * 2. Bosque Kokiri Congelado y Apagado de Emergencia       :  911 – 1272 (30.37s – 42.40s)
 * 3. La Sociedad de la Princesa y Múltiples Juegos         : 1272 – 1515 (42.40s – 50.50s)
 * 4. La Tragedia de Adam y Brian                           : 1515 – 1889 (50.50s – 62.97s)
 * 5. Ellie y el Reino Roto                                 : 1889 – 2090 (62.97s – 69.67s)
 * 6. El Origen — Hero and Princess y el Sr. Carver         : 2090 – 2554 (69.67s – 85.13s)
 * 7. El Directo de Daniel y la Trampa de GameCube          : 2554 – 2987 (85.13s – 99.57s)
 * 8. La Invasión del Foro y la Verdad Final                : 2987 – 3542 (99.57s – 118.07s)
 */
export const SCENES = {
  scene1: { start: 0, end: 911 },
  scene2: { start: 911, end: 1272 },
  scene3: { start: 1272, end: 1515 },
  scene4: { start: 1515, end: 1889 },
  scene5: { start: 1889, end: 2090 },
  scene6: { start: 2090, end: 2554 },
  scene7: { start: 2554, end: 2987 },
  scene8: { start: 2987, end: TOTAL_FRAMES },
} as const;

/** Zona segura horizontal (YouTube Shorts): x útil [64, 918], centrado 540. */
export const SAFE_LEFT = 64;
export const SAFE_RIGHT = 918;
export const SAFE_CENTER_X = 540;

/** Zona segura vertical: textos/HUD solo entre y=288 y y=1440. */
export const SAFE_TOP = 288;
export const SAFE_BOTTOM = 1440;
