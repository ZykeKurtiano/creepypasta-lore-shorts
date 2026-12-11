/**
 * episodeConfig.ts — Sonic.exe (2011) Lore, Spirits of Hell & 2010 Flash Lost Media Retake
 *
 * Metadatos maestros de la composición (Estándar v11):
 * duración dinámica, FPS y límites exactos de las 7 escenas sincronizadas con Whisper.
 */

export const COMP_ID = "SonicExeLoreShort";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const NARRATION_DURATION_SEC = 87.327;
export const MUSIC_DURATION_SEC = 110.0;

/** 45 frames = 1.5 s de cierre atmosférico tras la locución. */
export const OUTRO_HOLD_FRAMES = 45;

/** ceil(87.327 * 30) + 45 = 2665 frames (~88.83 s). */
export const TOTAL_FRAMES =
  Math.ceil(NARRATION_DURATION_SEC * FPS) + OUTRO_HOLD_FRAMES;

/**
 * Límites exactos de las 7 escenas (frames globales @ 30 fps):
 *
 * 1. 2011 · El Disco de Kyle y el Título ©SEGA 666      : 0      – 975   (0.00s  – 32.50s)
 * 2. Selección de Víctimas y Hill Act 1 (Tails)         : 975   – 1352  (32.50s – 45.07s)
 * 3. YOU CAN'T RUN — Knuckles sobre el Suelo Metálico   : 1352  – 1598  (45.07s – 53.27s)
 * 4. El Pasillo de Robotnik y I AM GOD.                 : 1598  – 1845  (53.27s – 61.50s)
 * 5. READY FOR ROUND 2, TOM? y el Peluche en la Cama    : 1845  – 2064  (61.50s – 68.80s)
 * 6. Evolución — Spirits of Hell y Retake Flash 2010    : 2064  – 2546  (68.80s – 84.87s)
 * 7. Cierre y Debate — ¿Jugarías la Ronda 2?            : 2546  – 2665  (84.87s – 88.83s)
 */
export const SCENES = {
  scene1: { start: 0, end: 975 },
  scene2: { start: 975, end: 1352 },
  scene3: { start: 1352, end: 1598 },
  scene4: { start: 1598, end: 1845 },
  scene5: { start: 1845, end: 2064 },
  scene6: { start: 2064, end: 2546 },
  scene7: { start: 2546, end: TOTAL_FRAMES },
} as const;

/** Hitos exactos de audio y micro-beats en frames globales (para AudioMaster y escenas). */
export const BEATS = {
  cdInsertFrame: 612,          // ~20.40s ("Al instalarlo...")
  sega666LaughFrame: 834,      // ~27.80s ("aparece ©SEGA 666...")
  tailsTooSlowFrame: 1306,     // ~43.52s ("YOU'RE TOO SLOW.")
  smokeTeleport1Frame: 1352,   // ~45.05s (transición Scene 2 -> 3)
  smokeTeleport2Frame: 1554,   // ~51.80s ("antes de caer ante el erizo entre humo negro")
  iamGodBoomFrame: 1782,       // ~59.40s ("mensaje: I AM GOD.")
  round2ScreenFrame: 1860,     // ~62.00s ("Cuando el juego pregunta si Tom está listo...")
  plushieZoomFrame: 1956,      // ~65.20s ("un peluche de Sonic con ojos sangrantes...")
  timelineShiftFrame: 2064,    // ~68.80s (transición Scene 5 -> 6)
  retakeFlash2010Frame: 2263,  // ~75.44s ("hasta retakes modernos...")
} as const;

/** Zona segura horizontal (YouTube Shorts): x útil [64, 918], centrado 540. */
export const SAFE_LEFT = 64;
export const SAFE_RIGHT = 918;
export const SAFE_CENTER_X = 540;

/** Zona segura vertical: textos/HUD solo entre y=288 y y=1440. */
export const SAFE_TOP = 288;
export const SAFE_BOTTOM = 1440;
