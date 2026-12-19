/**
 * episodeConfig.ts — Ted el Espeleólogo (Ted the Caver) Lore Short Especial · Estándar v12
 *
 * Metadatos maestros de la composición:
 * duración dinámica exacta (narracion.mp3 + 60 frames), FPS y límites
 * exactos de las 8 escenas sincronizadas con faster-whisper-small.
 */

export const COMP_ID = "TedCaverLoreShort";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const NARRATION_DURATION_SEC = 126.12;
export const MUSIC_DURATION_SEC = 148.0;

/** 60 frames = 2.0 s de cierre atmosférico tras la locución. */
export const OUTRO_HOLD_FRAMES = 60;

/** ceil(126.12 * 30) + 60 = 3784 + 60 = 3844 frames (~128.13 s). */
export const TOTAL_FRAMES =
  Math.ceil(NARRATION_DURATION_SEC * FPS) + OUTRO_HOLD_FRAMES;

/**
 * Límites exactos de las 8 escenas (frames globales @ 30 fps):
 *
 * 1. Marzo 2001 · El Diario Web y el Agujero en la Cueva                 : 0    – 952  (0.00s   – 31.73s)
 * 2. Whip, el Raspado de Roca y el Grito en el Túnel                     : 952  – 1632 (31.73s  – 54.40s)
 * 3. Abril 2001 · Cruzando los 20 cm de La Tumba de Floyd                : 1632 – 1868 (54.40s  – 62.27s)
 * 4. La Sala Virgen, Jeroglíficos, Roca Redonda y Fotos en Blanco        : 1868 – 2242 (62.27s  – 74.73s)
 * 5. El Regreso de Joe                                                   : 2242 – 2480 (74.73s  – 82.67s)
 * 6. El Teléfono de Cable, Oscuridad Total y la Barra Verde              : 2480 – 2872 (82.67s  – 95.73s)
 * 7. La Roca Movida, el Pasaje a 45° y la Cuerda Jalada                  : 2872 – 3328 (95.73s  – 110.93s)
 * 8. El Diario Sin Actualizar + Invitación a YouTube (Anecdo-Pastas)     : 3328 – 3844 (110.93s – 128.13s)
 */
export const SCENES = {
  scene1: { start: 0, end: 952 },
  scene2: { start: 952, end: 1632 },
  scene3: { start: 1632, end: 1868 },
  scene4: { start: 1868, end: 2242 },
  scene5: { start: 2242, end: 2480 },
  scene6: { start: 2480, end: 2872 },
  scene7: { start: 2872, end: 3328 },
  scene8: { start: 3328, end: TOTAL_FRAMES },
} as const;

/** Hitos exactos de audio y micro-beats en frames globales (para AudioMaster y escenas). */
export const BEATS = {
  // Escena 1 (0 - 952)
  hook20cmFrame: 56,              // 1.86s ("20 cm")
  hookScreamFrame: 136,           // 4.54s ("grito salir desde la oscuridad?")
  march2001Frame: 222,            // 7.40s ("marzo de 2001")
  tedDiaryTitleFrame: 392,        // 13.06s ("El diario de Ted el Espeleólogo.")
  dec2000Frame: 490,              // 16.34s ("diciembre del año 2000")
  fistHoleFrame: 636,             // 21.20s ("agujero del tamaño de un puño")
  coldWindFrame: 707,             // 23.58s ("viento helado y un estruendo profundo")
  floydTombLabelFrame: 817,       // 27.22s ("La Tumba de Floyd")
  drillMonthsFrame: 874,          // 29.14s ("meses perforando la roca") -> drill_rock_chip

  // Escena 2 (952 - 1632)
  warningsStartFrame: 962,        // 32.06s ("Pronto empezaron las advertencias.")
  whipFrozenFrame: 1063,          // 35.42s ("Whip, la perra de B... paralizado")
  stoneScrape1Frame: 1244,        // 41.48s ("chirrido de piedra raspando contra piedra") -> stone_scrape_deep
  windStopsDeadFrame: 1342,       // 44.74s ("y el viento calló en seco.")
  excavationScreamFrame: 1474,    // 49.14s ("un grito desgarrador retumbó") -> cave_echo_scream
  blockRocksFrame: 1585,          // 52.84s ("bloquear el paso con rocas.")

  // Escena 3 (1632 - 1868)
  april2001Frame: 1669,           // 55.64s ("abril de 2001")
  crawlExhaleFrame: 1723,         // 57.44s ("arrastrarse exhalando todo el aire")
  squeeze20cmFrame: 1804,         // 60.14s ("cruzar los 20 cm más estrechos.")

  // Escena 4 (1868 - 2242)
  virginChamberFrame: 1922,       // 64.06s ("sala virgen")
  hieroglyphsFrame: 1951,         // 65.04s ("jeroglíficos antiguos")
  roundBoulderFrame: 2017,        // 67.22s ("enorme roca redonda junto a la pared")
  kodakPhotosFrame: 2092,         // 69.72s ("al revelar sus fotos")
  allBlankFrame: 2182,            // 72.72s ("salieron completamente en blanco.")

  // Escena 5 (2242 - 2480)
  joeIntroFrame: 2298,            // 76.60s ("llamado Joe,")
  joeEmergesPaleFrame: 2355,      // 78.50s ("de la oscuridad pálido, arañado")
  joeNoAnswerFrame: 2439,         // 81.30s ("sin volver a responder jamás.")

  // Escena 6 (2480 - 2872)
  fieldPhoneFrame: 2579,          // 85.96s ("teléfono de cable.")
  stoneScrape2Frame: 2663,        // 88.76s ("el raspado volvió a sonar.") -> stone_scrape_deep
  helmetHitDarkFrame: 2734,       // 91.12s ("se golpeó el casco, quedó a oscuras") -> glowstick_crack
  glowStickGreenFrame: 2828,      // 94.26s ("barras luminosas verdes.")

  // Escena 7 (2872 - 3328)
  boulderMovedFrame: 2964,        // 98.80s ("La roca redonda se había movido,")
  crushedCableFrame: 3019,        // 100.62s ("aplastando su cable")
  hiddenPassage45Frame: 3075,     // 102.50s ("revelando un pasaje oculto.")
  stenchEscapeFrame: 3143,        // 104.76s ("hedor a muerte, huyeron")
  ropePulledFrame: 3208,          // 106.92s ("algo jalaba su cuerda hacia el abismo")
  ropeCutOutsideFrame: 3282,      // 109.40s ("B logró cortarla afuera.") -> rope_snap_whip

  // Escena 8 (3328 - 3844)
  diaryClosedFrame: 3371,         // 112.38s ("Ted cerró su diario diciendo que escribiría más")
  neverUpdatedFrame: 3460,        // 115.32s ("jamás volvió a actualizarlo.")
  finalQuestionFrame: 3522,       // 117.40s ("¿Te atreverías a cruzar la grieta?")
  youtubeCtaStartFrame: 3599,     // 119.98s ("Y si te gustan las creepypastas... sígueme en YouTube")
  youtubeMentionFrame: 3692,      // 123.08s ("YouTube")
} as const;
