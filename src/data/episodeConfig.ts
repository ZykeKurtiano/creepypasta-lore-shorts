/**
 * episodeConfig.ts — Suicidemouse.avi Lore Short (Estándar v11)
 *
 * Metadatos maestros de la composición:
 * duración dinámica exacta (narracion.mp3 + 45 frames), FPS y límites
 * exactos de las 7 escenas sincronizadas con faster-whisper-small.
 */

export const COMP_ID = "SuicidemouseLoreShort";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const NARRATION_DURATION_SEC = 98.04;
export const MUSIC_DURATION_SEC = 118.0;

/** 45 frames = 1.5 s de cierre atmosférico tras la locución. */
export const OUTRO_HOLD_FRAMES = 45;

/** ceil(98.04 * 30) + 45 = 2942 + 45 = 2987 frames (~99.57 s). */
export const TOTAL_FRAMES =
  Math.ceil(NARRATION_DURATION_SEC * FPS) + OUTRO_HOLD_FRAMES;

/**
 * Límites exactos de las 7 escenas (frames globales @ 30 fps):
 *
 * 1. 2009 · La Bóveda, Leonard Maltin y el Archivo 09:04           : 0    – 828  (0.00s  – 27.60s)
 * 2. Minuto 6 y 7 · La Deformación y la Sonrisa                    : 828  – 1107 (27.60s – 36.90s)
 * 3. La Caja Musical Rota, la Frase en Ruso y el Asistente         : 1107 – 1422 (36.90s – 47.40s)
 * 4. Fenómeno en YouTube, Juegos Indie y Mods de FNF               : 1422 – 1958 (47.40s – 65.27s)
 * 5. El Retake — 1928 · William Gorister, Larry el Ratón y el Robo : 1958 – 2370 (65.27s – 79.00s)
 * 6. La Venganza en el Festival — El Mal Día de Larry              : 2370 – 2659 (79.00s – 88.63s)
 * 7. Cierre, Pregunta Final e Invitación a YouTube                 : 2659 – 2987 (88.63s – 99.57s)
 */
export const SCENES = {
  scene1: { start: 0, end: 828 },
  scene2: { start: 828, end: 1107 },
  scene3: { start: 1107, end: 1422 },
  scene4: { start: 1422, end: 1958 },
  scene5: { start: 1958, end: 2370 },
  scene6: { start: 2370, end: 2659 },
  scene7: { start: 2659, end: TOTAL_FRAMES },
} as const;

/** Hitos exactos de audio y micro-beats en frames globales (para AudioMaster y escenas). */
export const BEATS = {
  // Escena 1 (0 - 828)
  vaultHookFrame: 148,            // ~4.94s ("bóveda?")
  year2009Frame: 193,             // ~6.44s ("2009")
  suicidemouseTitleFrame: 316,    // ~10.52s ("Suicidemouse.avi.")
  leonardMaltinFrame: 425,        // ~14.18s ("Leonard Maltin") -> projector_reel_click
  projectorStartFrame: 454,       // ~15.14s ("digitalizó un viejo carrete")
  mickeySadWalkFrame: 529,        // ~17.62s ("Mickey caminaba triste")
  sixBuildingsFrame: 584,         // ~19.48s ("seis edificios")
  detunedPianoIntroFrame: 620,    // ~20.66s ("piano desafinado.")
  twoMinutesFrame: 700,           // ~23.32s ("dos minutos,")
  nineOhFourRevealFrame: 751,     // ~25.04s ("9:04.")

  // Escena 2 (828 - 1107)
  minuteSixFrame: 845,            // ~28.18s ("minuto seis,")
  wallsTwistFrame: 888,           // ~29.60s ("se retorcían,") -> detuned_piano_chord
  screamsBurstFrame: 929,         // ~30.98s ("gritos desgarradores")
  twistedGrinZoomFrame: 1019,     // ~33.98s ("sonrisa perturbadora")
  collapseFrame: 1077,            // ~35.90s ("desmoronarse.")

  // Escena 3 (1107 - 1422)
  musicBoxBrokenFrame: 1144,      // ~38.12s ("caja musical rota") -> musicbox_broken
  russianQuoteFrame: 1198,        // ~39.92s ("ruso sobre el infierno,")
  assistantCutFrame: 1247,        // ~41.56s ("asistente encargado")
  lostMindFrame: 1292,            // ~43.08s ("perdió la razón,")
  realSufferingEchoFrame: 1346,   // ~44.88s ("sufrimiento real aún no se conocía.")

  // Escena 4 (1422 - 1958)
  legendExplodedFrame: 1452,      // ~48.40s ("leyenda explotó")
  youtubeMillionsFrame: 1515,     // ~50.50s ("Millones creyeron reales... YouTube")
  indieGamesFrame: 1619,          // ~53.98s ("juegos indie")
  fnfCutFrame: 1695,              // ~56.50s ("Friday Night Funkin'") -> fnf_beat_glitch
  sundayNightSuicideFrame: 1739,  // ~57.96s ("Sunday Night Suicide")
  wednesdaysInfidelityFrame: 1789,// ~59.64s ("Wednesday's Infidelity,")
  rhythmHorrorIconFrame: 1903,    // ~63.44s ("ícono del terror rítmico.")

  // Escena 5 (1958 - 2370)
  larryRetakeIntroFrame: 2015,    // ~67.18s ("Larry el Ratón")
  year1928Frame: 2114,            // ~70.48s ("1928,")
  williamGoristerFrame: 2168,     // ~72.26s ("William Gorister")
  josephElliotStealFrame: 2276,   // ~75.86s ("Joseph Elliot, le robó el diseño")
  firedDeskFrame: 2340,           // ~78.00s ("dejó sin trabajo.")

  // Escena 6 (2370 - 2659)
  revengeSwapFrame: 2384,         // ~79.46s ("venganza, William") -> reel_swap_boom
  twistedShortFrame: 2439,        // ~81.30s ("retorcido imitando su estilo")
  festivalWaltDisneyFrame: 2521,  // ~84.04s ("festival frente a Walt Disney,")
  careerRuinedFrame: 2576,        // ~85.86s ("arruinando su carrera")

  // Escena 7 (2659 - 2987)
  finalQuestionFrame: 2672,       // ~89.06s ("¿Verías los 9 minutos completos?")
  youtubeCtaStartFrame: 2753,     // ~91.78s ("Y si te gustan las creepypastas...")
  youtubeFollowFrame: 2837,       // ~94.58s ("sígueme en YouTube;")
} as const;

/** Zona segura horizontal (YouTube Shorts): x útil [64, 918], centrado 540. */
export const SAFE_LEFT = 64;
export const SAFE_RIGHT = 918;
export const SAFE_CENTER_X = 540;

/** Zona segura vertical: textos/HUD solo entre y=288 y y=1440. */
export const SAFE_TOP = 288;
export const SAFE_BOTTOM = 1440;
