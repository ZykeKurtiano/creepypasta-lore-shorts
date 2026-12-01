/**
 * episodeConfig.ts — NES Godzilla Creepypasta (Estándar v11 Especial +2 min)
 *
 * Metadatos maestros de la composición:
 * duración exacta dinámica, FPS y límites de las 8 escenas sincronizadas al guion.
 */

export const COMP_ID = "NesGodzillaLoreShort";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const NARRATION_DURATION_SEC = 124.447;
export const MUSIC_DURATION_SEC = 128.447;

/** 60 frames = 2.0 s de cierre atmosférico tras la locución. */
export const OUTRO_HOLD_FRAMES = 60;

/** ceil(124.447 * 30) + 60 = 3794 frames (~126.47 s). */
export const TOTAL_FRAMES =
  Math.ceil(NARRATION_DURATION_SEC * FPS) + OUTRO_HOLD_FRAMES;

/**
 * Límites exactos de las 8 escenas (frames globales @ 30 fps):
 *   1. Intro, Cosbydaf 2011 y el Cartucho 1988 : 0 - 699 (0.00s - 23.30s)
 *   2. Nostalgia 8-bit y Not-Gezora            : 699 - 1008 (23.30s - 33.60s)
 *   3. Mundos Imposibles, Face y Aliados       : 1008 - 1614 (33.60s - 53.80s)
 *   4. RUN — El Debut de RED y su Mirada       : 1614 - 2392 (53.80s - 79.75s)
 *   5. Tragedia de Melissa y Cementerio        : 2392 - 2769 (79.75s - 92.30s)
 *   6. Zenith — Dolor Real y Parálisis         : 2769 - 3078 (92.30s - 102.60s)
 *   7. Intervención de Melissa y Acacius       : 3078 - 3369 (102.60s - 112.30s)
 *   8. Despedida, Cartucho en Internet y Cierre: 3369 - 3794 (112.30s - 126.47s)
 */
export const SCENES = {
  scene1: { start: 0, end: 699 },
  scene2: { start: 699, end: 1008 },
  scene3: { start: 1008, end: 1614 },
  scene4: { start: 1614, end: 2392 },
  scene5: { start: 2392, end: 2769 },
  scene6: { start: 2769, end: 3078 },
  scene7: { start: 3078, end: 3369 },
  scene8: { start: 3369, end: TOTAL_FRAMES },
} as const;

/** Zona segura horizontal (YouTube Shorts): x útil [64, 918], centrado 540. */
export const SAFE_LEFT = 64;
export const SAFE_RIGHT = 918;
export const SAFE_CENTER_X = 540;

/** Zona segura vertical: textos/HUD solo entre y=288 y y=1440. */
export const SAFE_TOP = 288;
export const SAFE_BOTTOM = 1440;
