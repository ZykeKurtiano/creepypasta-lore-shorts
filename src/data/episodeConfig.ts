/**
 * episodeConfig.ts — Red Mist (El Suicidio de Calamardo) Lore Short · Estándar v12
 *
 * Metadatos maestros de la composición:
 * duración dinámica exacta (narracion.mp3 + 45 frames), FPS y límites
 * exactos de las 7 escenas sincronizadas con faster-whisper-small.
 */

export const COMP_ID = "RedMistLoreShort";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const NARRATION_DURATION_SEC = 94.75;
export const MUSIC_DURATION_SEC = 118.0;

/** 45 frames = 1.5 s de cierre atmosférico tras la locución. */
export const OUTRO_HOLD_FRAMES = 45;

/** ceil(94.75 * 30) + 45 = 2843 + 45 = 2888 frames (~96.27 s). */
export const TOTAL_FRAMES =
  Math.ceil(NARRATION_DURATION_SEC * FPS) + OUTRO_HOLD_FRAMES;

/**
 * Límites exactos de las 7 escenas (frames globales @ 30 fps):
 *
 * 1. 2005 · La Sala de Edición y el Título Macabro                  : 0    – 632  (0.00s  – 21.07s)
 * 2. El Concierto y el Cambio de Lente del Público                  : 632  – 980  (21.07s – 32.67s)
 * 3. Silencio en el Dormitorio y el Acercamiento Lento              : 980  – 1298 (32.67s – 43.27s)
 * 4. Cuadro por Cuadro · Fotogramas Censurados y Escáner Rayos X    : 1298 – 1875 (43.27s – 62.50s)
 * 5. El Renacimiento en Friday Night Funkin' (Mistful Crimson)      : 1875 – 2225 (62.50s – 74.17s)
 * 6. El Retake Documental de Raroy — Crimen Real sin Paranormal     : 2225 – 2573 (74.17s – 85.77s)
 * 7. Pregunta Final + Invitación a YouTube (Anecdo-Pastas)          : 2573 – 2888 (85.77s – 96.27s)
 */
export const SCENES = {
  scene1: { start: 0, end: 632 },
  scene2: { start: 632, end: 980 },
  scene3: { start: 980, end: 1298 },
  scene4: { start: 1298, end: 1875 },
  scene5: { start: 1875, end: 2225 },
  scene6: { start: 2225, end: 2573 },
  scene7: { start: 2573, end: TOTAL_FRAMES },
} as const;

/** Hitos exactos de audio y micro-beats en frames globales (para AudioMaster y escenas). */
export const BEATS = {
  // Escena 1 (0 - 632)
  bobEsponjaFrame: 46,           // 1.52s ("Bob Esponja")
  lostEpisodesHookFrame: 162,    // 5.40s ("episodios perdidos?")
  year2010Frame: 226,            // 7.54s ("2010")
  redMistTitleFrame: 257,        // 8.56s ("Red Mist,")
  suicidioCalamardoFrame: 320,   // 10.66s ("El Suicidio de Calamardo.")
  interns2005Frame: 410,         // 13.68s ("becarios de Nickelodeon en 2005") -> tape_deck_insert
  unreleasedEpFrame: 503,        // 16.76s ("capítulo sin estrenar,")
  macabreTitleFrame: 561,        // 18.70s ("título que creyeron una broma macabra.")

  // Escena 2 (632 - 980)
  clarinetPlayFrame: 665,        // 22.16s ("Calamardo tocando su clarinete")
  clarinetFailFrame: 788,        // 26.28s ("animación falla") -> clarinet_wrong_note
  audienceLensShiftFrame: 829,   // 27.62s ("público,")
  spongeBobBooFrame: 863,        // 28.76s ("Bob Esponja, lo abuchea")
  hyperEyesFrame: 937,           // 31.24s ("ojos hiperrealistas.")

  // Escena 3 (980 - 1298)
  silenceAbsoluteFrame: 1021,    // 34.02s ("silencio absoluto.")
  bedWeepingFrame: 1069,         // 35.64s ("Calamardo llora sentado en su cama")
  cameraSlowZoomFrame: 1139,     // 37.98s ("cámara se acerca lentamente")
  windStormFrame: 1219,          // 40.62s ("viento furioso") -> wind_storm_drone
  deepLaughFrame: 1270,          // 42.34s ("risa grave.")

  // Escena 4 (1298 - 1875)
  imageFlickerFrame: 1335,       // 44.50s ("imagen parpadea.")
  frameScrubStartFrame: 1383,    // 46.10s ("retroceder cuadro por cuadro") -> frame_scrub_click
  hiddenFramesFrame: 1461,       // 48.70s ("fotogramas ocultos de crímenes reales")
  photographerShadowFrame: 1573, // 52.42s ("sombra de quien los grabó.")
  redTearsStareFrame: 1634,      // 54.48s ("ojos llorando rojo,")
  doItVoiceFrame: 1681,          // 56.02s ("voz profunda le ordena acabar")
  studioFrozenXrayFrame: 1775,   // 59.18s ("estudio congelado")
  tapeAlteredInsideFrame: 1817,  // 60.56s ("cinta alterada desde adentro.")

  // Escena 5 (1875 - 2225)
  chaosSnapStartFrame: 1897,     // 63.22s ("Sonic.exe y Suicidemouse.avi")
  fnfRevivalFrame: 2014,         // 67.14s ("Friday Night Funkin'") -> fnf_crimson_pulse
  mistfulCrimsonFrame: 2078,     // 69.28s ("Mistful Crimson Morning,")
  rhythmBattlesFrame: 2170,      // 72.34s ("batallas rítmicas icónicas.")

  // Escena 6 (2225 - 2573)
  raroyDocStartFrame: 2251,      // 75.04s ("retakes modernos estilo documental")
  raroyNameFrame: 2316,          // 77.20s ("Raroy elevan el horror.")
  noParanormalFrame: 2370,       // 79.00s ("Descartan lo paranormal")
  stolenCelFrame: 2437,          // 81.22s ("metraje artesanal robado")
  realCriminalImpuneFrame: 2507, // 83.56s ("criminal real que aún sigue impune.")

  // Escena 7 (2573 - 2888)
  finalQuestionFrame: 2579,      // 85.95s ("¿Crees que existió una cinta perdida así?")
  youtubeCtaStartFrame: 2663,    // 88.78s ("Y si te gustan las creepypastas...")
  youtubeFollowFrame: 2746,      // 91.52s ("sígueme en YouTube;")
} as const;

/** Zona segura horizontal (YouTube Shorts): x útil [64, 918], centrado 540. */
export const SAFE_LEFT = 64;
export const SAFE_RIGHT = 918;
export const SAFE_CENTER_X = 540;

/** Zona segura vertical: textos/HUD solo entre y=288 y y=1440. */
export const SAFE_TOP = 288;
export const SAFE_BOTTOM = 1440;
