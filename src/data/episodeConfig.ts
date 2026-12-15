/**
 * episodeConfig.ts — Ticci-Toby (Toby Rogers) Lore Short
 *
 * Metadatos maestros de la composición (Estándar v11):
 * duración dinámica exacta (narracion.mp3 + 45 frames), FPS y límites
 * exactos de las 7 escenas sincronizadas con faster-whisper.
 */

export const COMP_ID = "TicciTobyLoreShort";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const NARRATION_DURATION_SEC = 87.07;
export const MUSIC_DURATION_SEC = 110.0;

/** 45 frames = 1.5 s de cierre atmosférico tras la locución. */
export const OUTRO_HOLD_FRAMES = 45;

/** ceil(87.07 * 30) + 45 = 2658 frames (~88.60 s). */
export const TOTAL_FRAMES =
  Math.ceil(NARRATION_DURATION_SEC * FPS) + OUTRO_HOLD_FRAMES;

/**
 * Límites exactos de las 7 escenas (frames globales @ 30 fps):
 *
 * 1. Toby Rogers · Los Dos Trastornos                         : 0    – 612  (0.00s  – 20.40s)
 * 2. El Accidente de Lyra y el Regreso a Casa                 : 612  – 1032 (20.40s – 34.40s)
 * 3. Slenderman bajo el Farol y el Deterioro Mental           : 1032 – 1542 (34.40s – 51.40s)
 * 4. La Ruptura en la Cocina y las Dos Hachas en el Garaje    : 1542 – 1953 (51.40s – 65.10s)
 * 5. El Muro de Fuego y las Sirenas                           : 1953 – 2100 (65.10s – 70.00s)
 * 6. El Nacimiento de Ticci-Toby                              : 2100 – 2349 (70.00s – 78.30s)
 * 7. El Noticiero y Cierre en el Bosque                       : 2349 – 2658 (78.30s – 88.60s)
 */
export const SCENES = {
  scene1: { start: 0, end: 612 },
  scene2: { start: 612, end: 1032 },
  scene3: { start: 1032, end: 1542 },
  scene4: { start: 1542, end: 1953 },
  scene5: { start: 1953, end: 2100 },
  scene6: { start: 2100, end: 2349 },
  scene7: { start: 2349, end: TOTAL_FRAMES },
} as const;

/** Hitos exactos de audio y micro-beats en frames globales (para AudioMaster y escenas). */
export const BEATS = {
  // Escena 1 (0 - 612)
  mindShattersFrame: 143,       // ~4.78s ("se quiebra por completo")
  ticciTobyIntroFrame: 245,     // ~8.18s ("Ticci-Toby.")
  tobyRogersNameFrame: 316,     // ~10.52s ("Toby Rogers, un chico de 17 años")
  painInsensitivityFrame: 415,  // ~13.82s ("insensibilidad al dolor")
  touretteFrame: 460,           // ~15.34s ("síndrome de Tourette")
  schoolNicknameFrame: 563,     // ~18.78s ("apodo cruel en la escuela")

  // Escena 2 (612 - 1032)
  carCrashFrame: 662,           // ~22.06s ("accidente de auto") -> car_crash_impact
  lyraLostFrame: 748,           // ~24.92s ("perdió a su hermana mayor, Lyra.")
  returnHomeFrame: 811,         // ~27.04s ("Al volver a casa con el brazo vendado")
  abusiveFatherFrame: 896,      // ~29.88s ("padre alcohólico y abusivo")

  // Escena 3 (1032 - 1542)
  lockedInRoomFrame: 1042,      // ~34.74s ("Encerrado en su cuarto")
  streetlightFigureFrame: 1117, // ~37.24s ("bajo el farol de la calle a una figura altísima")
  slendermanStaticFrame: 1233,  // ~41.10s ("zumbido penetrante: Slenderman.") -> slender_static_drone
  slendermanNameFrame: 1290,    // ~43.00s ("Slenderman.")
  blackoutsHandsFrame: 1348,    // ~44.94s ("lagunas mentales, se mordió las manos")
  nightmareChaseFrame: 1453,    // ~48.42s ("pesadillas donde el ente y su hermana lo perseguían")

  // Escena 4 (1542 - 1953)
  voicesDominatedFrame: 1582,   // ~52.72s ("las voces en su cabeza lo dominaron")
  kitchenSnapFrame: 1699,       // ~56.62s ("padre en la cocina ante su madre horrorizada")
  garageRunFrame: 1768,         // ~58.94s ("corrió al garaje")
  hatchetsGrabFrame: 1801,      // ~60.02s ("tomó dos hachas") -> hatchet_grab_metal
  orangeWoodHatchetsFrame: 1860,// ~62.00s ("mango naranja y otra vieja de madera")
  gasolineFrame: 1931,          // ~64.38s ("gasolina.")

  // Escena 5 (1953 - 2100)
  policeSirensFrame: 1968,      // ~65.62s ("oír las sirenas de la policía") -> distant_siren_tv
  fireIgniteFrame: 2015,        // ~67.18s ("incendió la calle y huyó hacia el bosque en llamas") -> fire_ignite_roar

  // Escena 6 (2100 - 2349)
  thoughtTheEndFrame: 2107,     // ~70.24s ("Creyó que era el final...")
  whiteHandShoulderFrame: 2174, // ~72.46s ("una mano blanca se posó en su hombro.") -> slender_static_drone
  tobyDiedProxyBornFrame: 2257, // ~75.22s ("Así murió Toby Rogers y nació Ticci-Toby.")

  // Escena 7 (2349 - 2658)
  weeksLaterNewsFrame: 2360,    // ~78.66s ("Semanas después, su cuerpo jamás fue hallado")
  newsBroadcastTvFrame: 2459,   // ~81.96s ("las noticias reportaron un hacha oxidada") -> distant_siren_tv
  finalQuestionFrame: 2557,     // ~85.22s ("¿Te adentrarías entre los árboles?")
} as const;

/** Zona segura horizontal (YouTube Shorts): x útil [64, 918], centrado 540. */
export const SAFE_LEFT = 64;
export const SAFE_RIGHT = 918;
export const SAFE_CENTER_X = 540;

/** Zona segura vertical: textos/HUD solo entre y=288 y y=1440. */
export const SAFE_TOP = 288;
export const SAFE_BOTTOM = 1440;
