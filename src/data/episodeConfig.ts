/**
 * episodeConfig.ts — Super Mario World: I HATE YOU (Estándar v11)
 *
 * Metadatos maestros de la composición:
 * duración dinámica exacta desde public/narracion.mp3 + 45 frames de cierre,
 * 30 fps y límites exactos de las 7 escenas alineados a Whisper.
 */

export const COMP_ID = "SmwIHateYouShort";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const NARRATION_DURATION_SEC = 83.331;
export const MUSIC_DURATION_SEC = 106.0;

/** 45 frames = 1.5 s de cierre atmosférico tras la locución. */
export const OUTRO_HOLD_FRAMES = 45;

/** ceil(83.331 * 30) + 45 = 2545 frames (~84.83 s). */
export const TOTAL_FRAMES =
  Math.ceil(NARRATION_DURATION_SEC * FPS) + OUTRO_HOLD_FRAMES;

/**
 * Límites exactos de las 7 escenas (frames globales @ 30 fps):
 *
 * 1. 1996 · El PC, los Códigos y el Blind Boo     : 0    – 681  (0.00s – 22.70s)
 * 2. El Mapa OH GOD NO y el Pasillo Estrecho      : 681  – 1037 (22.70s – 34.56s)
 * 3. I HATE YOU y WHY WON'T YOU DIE?!             : 1037 – 1476 (34.56s – 49.20s)
 * 4. La Fortaleza Submarina y la Puerta Roja      : 1476 – 1773 (49.20s – 59.10s)
 * 5. La Traición de Luigi y el Puente de Lava     : 1773 – 2177 (59.10s – 72.57s)
 * 6. La Pantalla Maldita de THE END               : 2177 – 2465 (72.57s – 82.17s)
 * 7. Cierre · El Secreto Borrado                  : 2465 – 2545 (82.17s – 84.83s)
 */
export const SCENES = {
  scene1: { start: 0, end: 681 },
  scene2: { start: 681, end: 1037 },
  scene3: { start: 1037, end: 1476 },
  scene4: { start: 1476, end: 1773 },
  scene5: { start: 1773, end: 2177 },
  scene6: { start: 2177, end: 2465 },
  scene7: { start: 2465, end: TOTAL_FRAMES },
} as const;

/** Disparadores exactos de los 5 SFX suaves (frames globales @ 30 fps). */
export const SFX_CUES = {
  keyholeUnlock: 604, // ~20.13s ("llave y una cerradura imposibles que abrieron un vórtice")
  starSmash: 1166,    // ~38.87s ("Al destruirla con el truco de estrella")
  thwompSlam: 1521,   // ~50.70s ("entre Thwomps ensangrentados")
  lavaBurn: 2004,     // ~66.80s ("Mario arrojó a Luigi a la lava")
  cursedFanfare: 2186 // ~72.87s ("Al terminar el juego, la pantalla de THE END")
} as const;

/** Zona segura horizontal (YouTube Shorts): x útil [64, 918], centrado 540. */
export const SAFE_LEFT = 64;
export const SAFE_RIGHT = 918;
export const SAFE_CENTER_X = 540;

/** Zona segura vertical: textos/HUD solo entre y=288 y y=1440. */
export const SAFE_TOP = 288;
export const SAFE_BOTTOM = 1440;
