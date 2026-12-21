import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * HumanBase v11 — Stock Vectorial 2.5D de Humanos con Variedad Física Real.
 *
 * Constantes matemáticas rígidas de anclaje (CERO extremidades despegadas):
 *   ViewBox: 0 0 360 620 | Centro X: 180 | Piso: FLOOR_Y = 580
 *   Conserva todos los presets existentes (player_96, zach, billy, melissa, cosbydaf)
 *   y añade el elenco de "La Princesa" (narrator_teen, narrator_college, adam,
 *   brian, ellie, mr_carver, dan_tester) con bodyType real (child/slim/average/broad).
 */
export const HUMAN_VIEWBOX = "0 0 360 620";
export const HUMAN_CENTER_X = 180;
export const NECK_Y = 178;
export const SHOULDER_X = 56;
export const SHOULDER_Y = 204;
export const HIP_X = 40;
export const HIP_Y = 365;
export const FLOOR_Y = 580;

export type HumanPreset =
  // Presets previos conservados
  | "player_96"
  | "zach"
  | "billy"
  | "melissa"
  | "cosbydaf"
  // Presets nuevos "La Princesa"
  | "narrator_teen"
  | "narrator_college"
  | "adam"
  | "brian"
  | "ellie"
  | "mr_carver"
  | "dan_tester"
  // Presets nuevos "Sonic.exe"
  | "tom"
  | "lost_media_user"
  // Presets nuevos "Herobrine (2010)"
  | "alpha_player_2010"
  | "streamer_2010"
  // Presets nuevos "Ticci-Toby"
  | "connie_mom"
  | "toby_father"
  | "lyra_sister"
  | "dr_oliver"
  // Presets nuevos "Suicidemouse.avi (1928–2009)"
  | "leonard_maltin"
  | "studio_assistant"
  | "william_gorister"
  | "joseph_elliot"
  // Presets nuevos "Red Mist (Nickelodeon 2005)"
  | "nick_intern_2005"
  | "lead_editor_2005"
  // Presets nuevos "Ted the Caver (2001)"
  | "ted_caver"
  | "b_partner"
  | "joe_caver"
  // Presets nuevos "Abandoned by Disney (2012 & Retake 2007-2012)"
  | "urbex_explorer"
  | "steven_jared"
  | "officer_mclochlainn";

export type BodyType = "child" | "slim" | "average" | "broad";
export type FaceShape = "angular" | "square" | "soft" | "oval";

export type HumanEmotion =
  | "curious"
  | "unease"
  | "horrified"
  | "intense"
  | "sad_empty"
  | "obsessed"
  | "shouting"
  | "nostalgic_smile"
  | "shock_stare"
  | "agony_paralyzed"
  | "melancholy"
  | "friendly_smile"
  | "gentle_smile"
  | "vacant_trance"
  // Emociones "Ticci-Toby"
  | "sad_forced_smile"
  | "worried"
  | "horrified_gasp"
  | "cold_scowl"
  | "angry_shout"
  // Emociones "Suicidemouse.avi"
  | "serious_inspect"
  | "smug_smirk"
  | "panic_sweat";

export type HumanPose =
  | "sit_play_n64"
  | "sit_pc_reading"
  | "sit_shocked_recoil"
  | "hold_knife_tense"
  | "reach_power_off"
  | "hold_notebook"
  | "sit_draw_crayon"
  | "sit_blank_empty"
  | "draw_sketch_obsessed"
  | "sit_stream_webcam"
  | "yell_at_screen"
  | "stand_tense"
  // Poses "Sonic.exe"
  | "hold_cd_note"
  | "sit_pc_shock"
  | "turn_bed_terror"
  // Poses "Herobrine (2010)"
  | "sit_pc_playing"
  | "sit_pc_chilled"
  // Poses "Ticci-Toby"
  | "hands_to_mouth_horror"
  | "sit_dining_table"
  | "sit_bottle_aggressive"
  | "stand_aggressive_bottle"
  | "hold_clipboard_pen"
  | "spectral_reach"
  // Poses "Suicidemouse.avi"
  | "hold_film_reel"
  | "hold_notebook_tremble"
  | "draw_ink_1928"
  | "hold_stolen_sketches"
  | "hooded_swap_reel"
  // Poses "Red Mist (2005)"
  | "watch_casual"
  | "freeze_horror"
  | "operate_console_scrub"
  // Poses "Ted the Caver (2001)"
  | "kneel_drill"
  | "crawl_squeeze"
  | "panic_glowstick"
  | "climb_escape"
  | "cut_rope_knife"
  | "emerge_traumatized"
  // Poses "Abandoned by Disney"
  | "flashlight_scan"
  | "turn_sprint"
  | "film_ruins"
  | "shock_drop"
  | "hold_casefile"
  | "look_phone_horror"
  // Poses legacy conservadas
  | "sit_playing_focused"
  | "sit_play_nes"
  | "hand_cartridge"
  | "stand_moon_trance"
  | "paralyzed_pain"
  | "hold_cartridge_dilemma"
  | "draw_pixelart";

export interface HumanBaseProps {
  preset: HumanPreset;
  pose?: HumanPose;
  emotion?: HumanEmotion;
  facing?: "left" | "right";
  scale?: number;
  x?: number;
  y?: number;
  /** Muestra silla/asiento integrado si la pose es sentada en escritorio */
  showChair?: boolean;
  /** Muestra sombra elíptica de contacto sobre FLOOR_Y */
  showContactShadow?: boolean;
  /** Luz de contorno ambiental (p. ej. azul CRT, rojo sangre, ámbar lámpara) */
  rimLightColor?: string;
  /** Variante espectral sombría de pesadilla (p. ej. para lyra_sister sin gore) */
  spectral?: boolean;
  /** Permite apagar la linterna frontal del casco (p. ej. apagón total en Escena 6) */
  headlampOff?: boolean;
  /** Permite ocultar el casco manualmente (p. ej. al arrastrarse por 20 cm) */
  hideHelmet?: boolean;
  frameOverride?: number;
}

interface PresetSpec {
  bodyType: BodyType;
  faceShape: FaceShape;
  skin: string;
  skinShadow: string;
  hair: string;
  hairHighlight: string;
  hairStyle:
    | "messy_teen"
    | "college_part"
    | "short_spiky"
    | "neat_side"
    | "ponytail_girl"
    | "disheveled_90s"
    | "gaunt_shaggy"
    | "long_female"
    | "cap_short"
    | "mom_mid_tied"
    | "blonde_bob"
    | "vintage_part_gray"
    | "slick_messy_1928"
    | "slick_neat_1928";
  topMain: string;
  topShadow: string;
  topAccent: string;
  sleeveColor: string;
  bottomMain: string;
  bottomShadow: string;
  shoeMain: string;
  shoeSole: string;
  hasHoodieStrings?: boolean;
  hasPocket?: boolean;
  hasCap?: boolean;
  capColor?: string;
  capBrimColor?: string;
  hasHeadphones?: "over_ear" | "neck";
  hasDeskMic?: boolean;
  hasBeanie?: boolean;
  hasGlasses?: boolean;
  glassesGlow?: string;
  hasEyeBags?: boolean;
  hasStubble?: boolean;
  hasCollarShirt?: boolean;
  hasRolledSleeves?: boolean;
  hasJacketZip?: boolean;
  hasRibbon?: boolean;
  isVarsity?: boolean;
  isCardiganSkirt?: boolean;
  isPolkaDotDress?: boolean;
  hasFullBeard?: boolean;
  hasTrimmedBeard?: boolean;
  hasRoundGlasses?: boolean;
  hasLooseTie?: boolean;
  hasVest?: boolean;
  hasInkStains?: boolean;
  hasSuitTie?: boolean;
  hasLanyardBadge?: boolean;
  isHunched?: boolean;
  // Equipamiento espeleología "Ted the Caver (2001)"
  hasHelmet?: boolean;
  helmetColor?: string;
  helmetShadow?: string;
  hasHeadlamp?: boolean;
  headlampBeamColor?: string;
  hasHarness?: boolean;
  hasKneePads?: boolean;
  hasGloves?: boolean;
  gloveColor?: string;
  hasDustStains?: boolean;
  hasScratches?: boolean;
  // Equipamiento "Abandoned by Disney"
  hasBackpack?: boolean;
  backpackColor?: string;
  hasPoliceUniform?: boolean;
  eyeColor?: string;
  defaultEmotion: HumanEmotion;
  defaultPose: HumanPose;
}

const PRESETS: Record<HumanPreset, PresetSpec> = {
  // --- Presets previos conservados ---
  player_96: {
    bodyType: "average",
    faceShape: "oval",
    skin: "#e5c1a4",
    skinShadow: "#c29270",
    hair: "#2d1f18",
    hairHighlight: "#4e362a",
    hairStyle: "messy_teen",
    topMain: "#2b3a4f",
    topShadow: "#1b2636",
    topAccent: "#475569",
    sleeveColor: "#2b3a4f",
    bottomMain: "#1e293b",
    bottomShadow: "#0f172a",
    shoeMain: "#334155",
    shoeSole: "#e2e8f0",
    defaultEmotion: "curious",
    defaultPose: "sit_playing_focused",
  },
  zach: {
    bodyType: "average",
    faceShape: "angular",
    skin: "#e6c2a5",
    skinShadow: "#c49472",
    hair: "#4a3020",
    hairHighlight: "#6d4831",
    hairStyle: "college_part",
    topMain: "#1f2937",
    topShadow: "#111827",
    topAccent: "#374151",
    sleeveColor: "#1f2937",
    bottomMain: "#1e3a5f",
    bottomShadow: "#132640",
    shoeMain: "#2b3445",
    shoeSole: "#e2e8f0",
    hasHoodieStrings: true,
    hasPocket: true,
    defaultEmotion: "unease",
    defaultPose: "sit_play_nes",
  },
  billy: {
    bodyType: "broad",
    faceShape: "square",
    skin: "#d8a27a",
    skinShadow: "#b37b55",
    hair: "#241914",
    hairHighlight: "#3f2c22",
    hairStyle: "cap_short",
    topMain: "#254165",
    topShadow: "#182c47",
    topAccent: "#e7e1d5",
    sleeveColor: "#d9d2c5",
    bottomMain: "#334155",
    bottomShadow: "#1e293b",
    shoeMain: "#7f1d1d",
    shoeSole: "#f1f5f9",
    hasCap: true,
    isVarsity: true,
    defaultEmotion: "friendly_smile",
    defaultPose: "hand_cartridge",
  },
  melissa: {
    bodyType: "slim",
    faceShape: "soft",
    skin: "#f1d5c3",
    skinShadow: "#d4ab93",
    hair: "#231718",
    hairHighlight: "#473034",
    hairStyle: "long_female",
    topMain: "#9aa8d9",
    topShadow: "#7383bd",
    topAccent: "#eef1fa",
    sleeveColor: "#9aa8d9",
    bottomMain: "#1d273b",
    bottomShadow: "#101726",
    shoeMain: "#1e293b",
    shoeSole: "#94a3b8",
    isCardiganSkirt: true,
    defaultEmotion: "vacant_trance",
    defaultPose: "stand_moon_trance",
  },
  cosbydaf: {
    bodyType: "average",
    faceShape: "oval",
    skin: "#e1bd9e",
    skinShadow: "#bd916d",
    hair: "#2b211b",
    hairHighlight: "#4a382e",
    hairStyle: "neat_side",
    topMain: "#1a3c30",
    topShadow: "#0f261e",
    topAccent: "#2e5c4c",
    sleeveColor: "#1a3c30",
    bottomMain: "#27272a",
    bottomShadow: "#18181b",
    shoeMain: "#18181b",
    shoeSole: "#d4d4d8",
    hasBeanie: true,
    hasGlasses: true,
    hasHoodieStrings: true,
    hasPocket: true,
    defaultEmotion: "nostalgic_smile",
    defaultPose: "draw_pixelart",
  },

  // --- Nuevos presets "La Princesa" ---
  narrator_teen: {
    bodyType: "slim",
    faceShape: "oval",
    skin: "#eac6aa",
    skinShadow: "#c99b7a",
    hair: "#4f3422",
    hairHighlight: "#755037",
    hairStyle: "messy_teen",
    topMain: "#2d5a47", // camiseta verde retro
    topShadow: "#1d3d30",
    topAccent: "#94a3b8", // mangas raglán gris retro
    sleeveColor: "#64748b",
    bottomMain: "#253654",
    bottomShadow: "#172338",
    shoeMain: "#1e293b",
    shoeSole: "#e2e8f0",
    defaultEmotion: "curious",
    defaultPose: "sit_play_n64",
  },
  narrator_college: {
    bodyType: "average",
    faceShape: "angular",
    skin: "#e4bf9f",
    skinShadow: "#bf916f",
    hair: "#3c2618",
    hairHighlight: "#5c3c28",
    hairStyle: "college_part",
    topMain: "#1e2430", // hoodie oscuro
    topShadow: "#11151d",
    topAccent: "#334155",
    sleeveColor: "#1e2430",
    bottomMain: "#182234",
    bottomShadow: "#0e1522",
    shoeMain: "#18181b",
    shoeSole: "#cbd5e1",
    hasHoodieStrings: true,
    hasPocket: true,
    defaultEmotion: "unease",
    defaultPose: "sit_pc_reading",
  },
  adam: {
    bodyType: "broad",
    faceShape: "square",
    skin: "#dcb08d",
    skinShadow: "#b58460",
    hair: "#1a1718",
    hairHighlight: "#373134",
    hairStyle: "short_spiky",
    topMain: "#272329", // chamarra oscura
    topShadow: "#141116",
    topAccent: "#7f1d1d", // camiseta interior oscura/carmesí
    sleeveColor: "#201c22",
    bottomMain: "#1f2937",
    bottomShadow: "#111827",
    shoeMain: "#18181b",
    shoeSole: "#64748b",
    hasJacketZip: true,
    hasEyeBags: true,
    defaultEmotion: "intense",
    defaultPose: "hold_knife_tense",
  },
  brian: {
    bodyType: "average",
    faceShape: "oval",
    skin: "#efd0b8",
    skinShadow: "#cc9f80",
    hair: "#6b4c35",
    hairHighlight: "#8f694c",
    hairStyle: "neat_side",
    topMain: "#cbbba0", // suéter claro beige/avena
    topShadow: "#a19074",
    topAccent: "#e2e8f0", // cuello camisa interior
    sleeveColor: "#cbbba0",
    bottomMain: "#334155",
    bottomShadow: "#1e293b",
    shoeMain: "#3f2e24",
    shoeSole: "#d6d3d1",
    hasGlasses: true,
    hasCollarShirt: true,
    defaultEmotion: "unease",
    defaultPose: "hold_notebook",
  },
  ellie: {
    bodyType: "child",
    faceShape: "soft",
    skin: "#f4d6c4",
    skinShadow: "#d4aa92",
    hair: "#4e2f24",
    hairHighlight: "#784c3c",
    hairStyle: "ponytail_girl",
    topMain: "#c96a4b", // suéter cálido terracota/coral
    topShadow: "#9a4a31",
    topAccent: "#fde68a", // puños / detalle cálido
    sleeveColor: "#c96a4b",
    bottomMain: "#2e3d59",
    bottomShadow: "#1c273c",
    shoeMain: "#5c3034",
    shoeSole: "#f8fafc",
    hasRibbon: true,
    defaultEmotion: "curious",
    defaultPose: "sit_draw_crayon",
  },
  mr_carver: {
    bodyType: "average",
    faceShape: "angular",
    skin: "#dfc0a8",
    skinShadow: "#b59177",
    hair: "#363338", // cabello oscuro con mechones grisáceos revueltos
    hairHighlight: "#6b6872",
    hairStyle: "disheveled_90s",
    topMain: "#b8c7d4", // camisa de vestir noventera arremangada
    topShadow: "#8a9cab",
    topAccent: "#475569", // corbata floja
    sleeveColor: "#b8c7d4",
    bottomMain: "#292d38",
    bottomShadow: "#161921",
    shoeMain: "#1c1917",
    shoeSole: "#57534e",
    hasCollarShirt: true,
    hasRolledSleeves: true,
    hasEyeBags: true,
    hasStubble: true,
    defaultEmotion: "obsessed",
    defaultPose: "draw_sketch_obsessed",
  },
  dan_tester: {
    bodyType: "slim",
    faceShape: "angular",
    skin: "#d8bda8",
    skinShadow: "#a98a73",
    hair: "#241d1a",
    hairHighlight: "#413631",
    hairStyle: "gaunt_shaggy",
    topMain: "#373f3a", // sudadera desgastada gris-oliva
    topShadow: "#212724",
    topAccent: "#525c56",
    sleeveColor: "#373f3a",
    bottomMain: "#1f242d",
    bottomShadow: "#11141a",
    shoeMain: "#18181b",
    shoeSole: "#94a3b8",
    hasGlasses: true,
    glassesGlow: "#38bdf8",
    hasEyeBags: true,
    hasStubble: true,
    hasHoodieStrings: true,
    hasPocket: true,
    defaultEmotion: "horrified",
    defaultPose: "sit_stream_webcam",
  },

  // --- Nuevos presets "Sonic.exe" ---
  tom: {
    bodyType: "average",
    faceShape: "oval",
    skin: "#e8c5a8",
    skinShadow: "#c49674",
    hair: "#1e1918",
    hairHighlight: "#3f3430",
    hairStyle: "messy_teen",
    topMain: "#2b4263", // sudadera azul-gris gamer
    topShadow: "#1b2b42",
    topAccent: "#60a5fa",
    sleeveColor: "#243854",
    bottomMain: "#1e293b", // jeans oscuros
    bottomShadow: "#0f172a",
    shoeMain: "#991b1b",
    shoeSole: "#f1f5f9",
    hasHoodieStrings: true,
    hasPocket: true,
    defaultEmotion: "unease",
    defaultPose: "hold_cd_note",
  },
  lost_media_user: {
    bodyType: "slim",
    faceShape: "angular",
    skin: "#dec2ae",
    skinShadow: "#b5937b",
    hair: "#18181f",
    hairHighlight: "#333342",
    hairStyle: "gaunt_shaggy",
    topMain: "#171a24", // hoodie nocturno oscuro
    topShadow: "#0c0e14",
    topAccent: "#38bdf8",
    sleeveColor: "#171a24",
    bottomMain: "#141821",
    bottomShadow: "#090b10",
    shoeMain: "#1e293b",
    shoeSole: "#94a3b8",
    hasGlasses: true,
    glassesGlow: "#60a5fa",
    hasEyeBags: true,
    hasHoodieStrings: true,
    hasPocket: true,
    defaultEmotion: "intense",
    defaultPose: "sit_pc_reading",
  },

  // --- Nuevos presets "Herobrine (2010)" ---
  alpha_player_2010: {
    bodyType: "average",
    faceShape: "oval",
    skin: "#e7c3a6",
    skinShadow: "#c19473",
    hair: "#2a1e17",
    hairHighlight: "#4c3629",
    hairStyle: "messy_teen",
    topMain: "#323844", // hoodie gris-oscuro 2010
    topShadow: "#1d2129",
    topAccent: "#64748b",
    sleeveColor: "#2b313c",
    bottomMain: "#1c2536",
    bottomShadow: "#0f1521",
    shoeMain: "#27272a",
    shoeSole: "#e2e8f0",
    hasHoodieStrings: true,
    hasPocket: true,
    hasHeadphones: "neck",
    hasEyeBags: true,
    defaultEmotion: "curious",
    defaultPose: "sit_pc_playing",
  },
  streamer_2010: {
    bodyType: "broad",
    faceShape: "square",
    skin: "#dfb492",
    skinShadow: "#b58563",
    hair: "#1c1917",
    hairHighlight: "#3a3430",
    hairStyle: "cap_short",
    topMain: "#1e242b", // camiseta oscura gamer 2010
    topShadow: "#101418",
    topAccent: "#d97706",
    sleeveColor: "#181d23",
    bottomMain: "#27272a",
    bottomShadow: "#18181b",
    shoeMain: "#18181b",
    shoeSole: "#a1a1aa",
    hasCap: true,
    capColor: "#292524",
    capBrimColor: "#44403c",
    hasGlasses: true,
    glassesGlow: "#fb923c",
    hasHeadphones: "over_ear",
    hasDeskMic: true,
    hasStubble: true,
    defaultEmotion: "intense",
    defaultPose: "sit_stream_webcam",
  },

  // --- Nuevos presets "Ticci-Toby" ---
  connie_mom: {
    bodyType: "average",
    faceShape: "soft",
    skin: "#e9cab4",
    skinShadow: "#c49c82",
    hair: "#4d3527",
    hairHighlight: "#75533e",
    hairStyle: "mom_mid_tied",
    topMain: "#384e5c", // blusa sobria azul-pizarra apagado
    topShadow: "#22323d",
    topAccent: "#647a87",
    sleeveColor: "#334754",
    bottomMain: "#1f2e42", // jeans oscuros
    bottomShadow: "#121c29",
    shoeMain: "#241e1d",
    shoeSole: "#94a3b8",
    hasEyeBags: true,
    eyeColor: "#2d7a56", // ojos verdes con tristeza
    defaultEmotion: "worried",
    defaultPose: "stand_tense",
  },
  toby_father: {
    bodyType: "broad",
    faceShape: "square",
    skin: "#d5a788",
    skinShadow: "#a6785c",
    hair: "#2a2625",
    hairHighlight: "#54504f",
    hairStyle: "disheveled_90s",
    topMain: "#52524a", // camisa arrugada de casa oliva-gris
    topShadow: "#32322d",
    topAccent: "#292524",
    sleeveColor: "#474740",
    bottomMain: "#24272e",
    bottomShadow: "#14161b",
    shoeMain: "#1c1917",
    shoeSole: "#44403c",
    hasCollarShirt: true,
    hasRolledSleeves: true,
    hasEyeBags: true,
    hasFullBeard: true,
    isHunched: true,
    defaultEmotion: "cold_scowl",
    defaultPose: "sit_bottle_aggressive",
  },
  lyra_sister: {
    bodyType: "slim",
    faceShape: "soft",
    skin: "#f0d3be",
    skinShadow: "#cca58c",
    hair: "#d1ab62", // cabello rubio en coleta
    hairHighlight: "#edd49a",
    hairStyle: "ponytail_girl",
    topMain: "#646d7a", // camiseta gris
    topShadow: "#434b56",
    topAccent: "#94a3b8",
    sleeveColor: "#646d7a",
    bottomMain: "#24344d",
    bottomShadow: "#162133",
    shoeMain: "#1e293b",
    shoeSole: "#e2e8f0",
    eyeColor: "#3b6e5c",
    defaultEmotion: "gentle_smile",
    defaultPose: "stand_tense",
  },
  dr_oliver: {
    bodyType: "slim",
    faceShape: "oval",
    skin: "#f2d6c4",
    skinShadow: "#d1aa92",
    hair: "#dcc386", // cabello rubio claro
    hairHighlight: "#f5e6ba",
    hairStyle: "blonde_bob",
    topMain: "#e7e1d3", // vestido claro con lunares oscuros
    topShadow: "#c8bfae",
    topAccent: "#272e3a",
    sleeveColor: "#e7e1d3",
    bottomMain: "#dfd8c8",
    bottomShadow: "#bdb4a2",
    shoeMain: "#2c2523",
    shoeSole: "#78716c",
    isPolkaDotDress: true,
    eyeColor: "#33587a",
    defaultEmotion: "gentle_smile",
    defaultPose: "hold_clipboard_pen",
  },
  // --- Presets nuevos "Suicidemouse.avi (1928–2009)" ---
  leonard_maltin: {
    bodyType: "broad",
    faceShape: "oval",
    skin: "#e5c3a8",
    skinShadow: "#bf9374",
    hair: "#5a5652", // cabello entrecano de historiador de cine
    hairHighlight: "#9a958e",
    hairStyle: "vintage_part_gray",
    topMain: "#2b2a2d", // saco vintage oscuro
    topShadow: "#17171a",
    topAccent: "#d9d4c7", // camisa clara bajo saco
    sleeveColor: "#2b2a2d",
    bottomMain: "#1c1c20",
    bottomShadow: "#0f0f12",
    shoeMain: "#191512",
    shoeSole: "#4a433d",
    hasRoundGlasses: true,
    hasTrimmedBeard: true,
    hasCollarShirt: true,
    hasJacketZip: true,
    hasSuitTie: true,
    eyeColor: "#3f4a52",
    defaultEmotion: "serious_inspect",
    defaultPose: "hold_film_reel",
  },
  studio_assistant: {
    bodyType: "slim",
    faceShape: "angular",
    skin: "#e9ddd5", // rostro pálido por el trauma
    skinShadow: "#c2b0a6",
    hair: "#2d2622",
    hairHighlight: "#4f433c",
    hairStyle: "messy_teen",
    topMain: "#e8e6e0", // camisa blanca
    topShadow: "#c4c1b8",
    topAccent: "#4a252a", // corbata floja borgoña oscura
    sleeveColor: "#e8e6e0",
    bottomMain: "#26282e",
    bottomShadow: "#14161a",
    shoeMain: "#18181b",
    shoeSole: "#52525b",
    hasCollarShirt: true,
    hasLooseTie: true,
    hasEyeBags: true,
    defaultEmotion: "horrified_gasp",
    defaultPose: "hold_notebook_tremble",
  },
  william_gorister: {
    bodyType: "average",
    faceShape: "angular",
    skin: "#dfbe9f",
    skinShadow: "#b58d6c",
    hair: "#362519", // cabello inglés de 1928 peinado atrás algo revuelto
    hairHighlight: "#5c4230",
    hairStyle: "slick_messy_1928",
    topMain: "#4b3828", // chaleco sepia oscuro sobre camisa arremangada
    topShadow: "#2e2116",
    topAccent: "#e4d7c1", // camisa crema arremangada
    sleeveColor: "#e4d7c1",
    bottomMain: "#2f261e",
    bottomShadow: "#1c1611",
    shoeMain: "#241911",
    shoeSole: "#5c4738",
    hasCollarShirt: true,
    hasVest: true,
    hasRolledSleeves: true,
    hasInkStains: true,
    hasEyeBags: true,
    hasStubble: true,
    eyeColor: "#46584b",
    defaultEmotion: "intense",
    defaultPose: "draw_ink_1928",
  },
  joseph_elliot: {
    bodyType: "average",
    faceShape: "square",
    skin: "#e8c7aa",
    skinShadow: "#c19877",
    hair: "#1d1814", // peinado impecable 1928 engominado
    hairHighlight: "#493e36",
    hairStyle: "slick_neat_1928",
    topMain: "#382c22", // traje elegante impecable de época
    topShadow: "#211912",
    topAccent: "#ede2cf", // camisa impecable + corbata dorada/sepia
    sleeveColor: "#382c22",
    bottomMain: "#292018",
    bottomShadow: "#17110c",
    shoeMain: "#1a130d",
    shoeSole: "#6b5440",
    hasCollarShirt: true,
    hasJacketZip: true,
    hasSuitTie: true,
    eyeColor: "#3b4252",
    defaultEmotion: "smug_smirk",
    defaultPose: "hold_stolen_sketches",
  },
  // --- Presets nuevos "Red Mist (Nickelodeon 2005)" ---
  nick_intern_2005: {
    bodyType: "slim",
    faceShape: "angular",
    skin: "#e9c6aa",
    skinShadow: "#c49675",
    hair: "#362519",
    hairHighlight: "#5c402c",
    hairStyle: "messy_teen",
    topMain: "#2b4257", // camiseta manga larga estilo 2005
    topShadow: "#192938",
    topAccent: "#f97316", // acento naranja del gafete estudio
    sleeveColor: "#24394c",
    bottomMain: "#27303f",
    bottomShadow: "#141a24",
    shoeMain: "#1f2937",
    shoeSole: "#e2e8f0",
    hasLanyardBadge: true,
    eyeColor: "#334155",
    defaultEmotion: "curious",
    defaultPose: "watch_casual",
  },
  lead_editor_2005: {
    bodyType: "broad",
    faceShape: "square",
    skin: "#dfba9c",
    skinShadow: "#b58b6a",
    hair: "#25211e",
    hairHighlight: "#524a44",
    hairStyle: "disheveled_90s",
    topMain: "#4c5664", // camisa de botones arremangada
    topShadow: "#2f3742",
    topAccent: "#cbd5e1",
    sleeveColor: "#4c5664",
    bottomMain: "#1f242c",
    bottomShadow: "#0f1318",
    shoeMain: "#18181b",
    shoeSole: "#475569",
    hasGlasses: true,
    glassesGlow: "#38bdf8",
    hasHeadphones: "neck",
    hasCollarShirt: true,
    hasRolledSleeves: true,
    hasEyeBags: true,
    hasStubble: true,
    eyeColor: "#1e293b",
    defaultEmotion: "intense",
    defaultPose: "operate_console_scrub",
  },
  // --- Presets nuevos "Ted the Caver (2001)" ---
  ted_caver: {
    bodyType: "average",
    faceShape: "oval",
    skin: "#e3be9e",
    skinShadow: "#ba8e6b",
    hair: "#3b281c",
    hairHighlight: "#614431",
    hairStyle: "messy_teen",
    topMain: "#5e574c", // camiseta técnica desgastada sucia de polvo calizo
    topShadow: "#3d3830",
    topAccent: "#a89b87",
    sleeveColor: "#534d43",
    bottomMain: "#2b302a", // pantalones técnicos de cueva con rodilleras
    bottomShadow: "#191c18",
    shoeMain: "#2c221b", // botas de montaña/espeleología
    shoeSole: "#6b5d50",
    hasHelmet: true,
    helmetColor: "#eab308", // casco amarillo de espeleología
    helmetShadow: "#a16207",
    hasHeadlamp: true,
    headlampBeamColor: "#fde68a",
    hasHarness: true,
    hasKneePads: true,
    hasGloves: true,
    gloveColor: "#262320",
    hasDustStains: true,
    hasScratches: true,
    hasStubble: true,
    eyeColor: "#334155",
    defaultEmotion: "intense",
    defaultPose: "kneel_drill",
  },
  b_partner: {
    bodyType: "broad",
    faceShape: "square",
    skin: "#d7a987",
    skinShadow: "#ad7e5c",
    hair: "#211c19",
    hairHighlight: "#473c36",
    hairStyle: "short_spiky",
    topMain: "#2c3a47", // chaqueta técnica robusta azul-pizarra
    topShadow: "#19222b",
    topAccent: "#94a3b8",
    sleeveColor: "#25313d",
    bottomMain: "#23252a",
    bottomShadow: "#131417",
    shoeMain: "#1c1917",
    shoeSole: "#57534e",
    hasHelmet: true,
    helmetColor: "#1d4ed8", // casco azul oscuro
    helmetShadow: "#1e3a8a",
    hasHeadlamp: true,
    headlampBeamColor: "#fef3c7",
    hasHarness: true,
    hasKneePads: true,
    hasGloves: true,
    gloveColor: "#1f2937",
    hasDustStains: true,
    hasFullBeard: false,
    hasStubble: true,
    eyeColor: "#1e293b",
    defaultEmotion: "serious_inspect",
    defaultPose: "stand_tense",
  },
  joe_caver: {
    bodyType: "slim",
    faceShape: "angular",
    skin: "#e6dcd5", // rostro pálido por shock subterráneo
    skinShadow: "#bfb1a8",
    hair: "#302825",
    hairHighlight: "#574b46",
    hairStyle: "gaunt_shaggy",
    topMain: "#4c5459", // camiseta de exploración gris polvorienta
    topShadow: "#31373b",
    topAccent: "#9ca3af",
    sleeveColor: "#444c51",
    bottomMain: "#2b2c30",
    bottomShadow: "#18191c",
    shoeMain: "#262321",
    shoeSole: "#78716c",
    hasHelmet: true,
    helmetColor: "#9ca3af", // casco gris de espeleología
    helmetShadow: "#4b5563",
    hasHeadlamp: true,
    headlampBeamColor: "#e2e8f0",
    hasHarness: true,
    hasKneePads: true,
    hasGloves: true,
    gloveColor: "#374151",
    hasDustStains: true,
    hasScratches: true,
    hasEyeBags: true,
    eyeColor: "#1f2937",
    defaultEmotion: "shock_stare",
    defaultPose: "emerge_traumatized",
  },
  // --- Presets nuevos "Abandoned by Disney (2012 & Retake 2007-2012)" ---
  urbex_explorer: {
    bodyType: "average",
    faceShape: "angular",
    skin: "#dfbaa0",
    skinShadow: "#b58b6c",
    hair: "#231c18",
    hairHighlight: "#473932",
    hairStyle: "messy_teen",
    topMain: "#3f4a3c", // chaqueta utilitaria oliva oscuro
    topShadow: "#252d23",
    topAccent: "#1f2937", // camiseta interior gris carbón
    sleeveColor: "#364033",
    bottomMain: "#263348", // jeans desgastados
    bottomShadow: "#17202e",
    shoeMain: "#29201b",
    shoeSole: "#6b5d52",
    hasJacketZip: true,
    hasBackpack: true,
    backpackColor: "#262b26",
    hasStubble: true,
    hasDustStains: true,
    eyeColor: "#1e293b",
    defaultEmotion: "curious",
    defaultPose: "flashlight_scan",
  },
  steven_jared: {
    bodyType: "slim",
    faceShape: "oval",
    skin: "#e6c6af",
    skinShadow: "#bc967c",
    hair: "#2d2119",
    hairHighlight: "#544032",
    hairStyle: "cap_short",
    topMain: "#23262e", // camiseta oscura de exploración
    topShadow: "#14161c",
    topAccent: "#475569",
    sleeveColor: "#23262e",
    bottomMain: "#1f2937", // pantalón oscuro
    bottomShadow: "#111827",
    shoeMain: "#27272a",
    shoeSole: "#d4d4d8",
    hasCap: true,
    capColor: "#1e293b",
    capBrimColor: "#0f172a",
    hasEyeBags: true,
    eyeColor: "#334155",
    defaultEmotion: "intense",
    defaultPose: "film_ruins",
  },
  officer_mclochlainn: {
    bodyType: "broad",
    faceShape: "square",
    skin: "#ddb496",
    skinShadow: "#b38464",
    hair: "#52525b", // cabello canoso veterano
    hairHighlight: "#94a3b8",
    hairStyle: "vintage_part_gray",
    topMain: "#172542", // uniforme policía azul marino oscuro
    topShadow: "#0d172a",
    topAccent: "#0f172a",
    sleeveColor: "#172542",
    bottomMain: "#111b30",
    bottomShadow: "#090f1d",
    shoeMain: "#141418",
    shoeSole: "#3f3f46",
    hasCollarShirt: true,
    hasPoliceUniform: true,
    hasEyeBags: true,
    hasStubble: true,
    eyeColor: "#1e293b",
    defaultEmotion: "serious_inspect",
    defaultPose: "hold_casefile",
  },
};

function getBodyMetrics(bodyType: BodyType) {
  switch (bodyType) {
    case "child":
      return {
        shoulderHalf: SHOULDER_X * 0.68,
        waistHalf: HIP_X * 0.72,
        hipHalf: HIP_X * 0.8,
        armW: 17,
        legW: 19,
        neckW: 17,
        heightFactor: 0.78,
      };
    case "slim":
      return {
        shoulderHalf: SHOULDER_X * 0.8,
        waistHalf: HIP_X * 0.76,
        hipHalf: HIP_X * 0.9,
        armW: 20,
        legW: 22,
        neckW: 20,
        heightFactor: 0.96,
      };
    case "broad":
      return {
        shoulderHalf: SHOULDER_X * 1.24,
        waistHalf: HIP_X * 1.22,
        hipHalf: HIP_X * 1.16,
        armW: 28,
        legW: 30,
        neckW: 28,
        heightFactor: 1.03,
      };
    case "average":
    default:
      return {
        shoulderHalf: SHOULDER_X,
        waistHalf: HIP_X * 1.02,
        hipHalf: HIP_X,
        armW: 24,
        legW: 26,
        neckW: 24,
        heightFactor: 1.0,
      };
  }
}

const OUTLINE = "#090c12";

export const HumanBase: React.FC<HumanBaseProps> = ({
  preset,
  pose,
  emotion,
  facing = "right",
  scale = 1,
  x = 0,
  y = 0,
  showChair = false,
  showContactShadow = true,
  rimLightColor,
  spectral = false,
  headlampOff = false,
  hideHelmet = false,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const baseSpec = PRESETS[preset];
  const spec: PresetSpec = spectral
    ? {
        ...baseSpec,
        skin: "#232a36",
        skinShadow: "#10141c",
        hair: "#121721",
        hairHighlight: "#2f3a4d",
        topMain: "#181e29",
        topShadow: "#0b0e14",
        topAccent: "#2f394a",
        sleeveColor: "#141922",
        bottomMain: "#11151d",
        bottomShadow: "#080a0f",
        shoeMain: "#0b0d12",
        shoeSole: "#293242",
      }
    : baseSpec;
  const activePose = pose ?? spec.defaultPose;
  const activeEmotion = emotion ?? spec.defaultEmotion;
  const m = getBodyMetrics(spec.bodyType);

  const isFloorSeated =
    activePose === "sit_play_n64" ||
    activePose === "sit_draw_crayon" ||
    activePose === "sit_blank_empty";

  const isDeskSeated =
    activePose === "sit_pc_reading" ||
    activePose === "sit_pc_playing" ||
    activePose === "sit_pc_chilled" ||
    activePose === "sit_pc_shock" ||
    activePose === "turn_bed_terror" ||
    activePose === "sit_shocked_recoil" ||
    activePose === "sit_stream_webcam" ||
    activePose === "yell_at_screen" ||
    activePose === "draw_sketch_obsessed" ||
    activePose === "sit_playing_focused" ||
    activePose === "sit_play_nes" ||
    activePose === "paralyzed_pain" ||
    activePose === "draw_pixelart" ||
    activePose === "sit_dining_table" ||
    activePose === "sit_bottle_aggressive" ||
    activePose === "draw_ink_1928" ||
    activePose === "operate_console_scrub";

  // Respiración determinista (sin jitter ni shake)
  const breathSpeed =
    activeEmotion === "horrified" ||
    activeEmotion === "horrified_gasp" ||
    activeEmotion === "shouting" ||
    activeEmotion === "angry_shout" ||
    activeEmotion === "agony_paralyzed"
      ? 0.22
      : 0.065;
  const breathAmp =
    activeEmotion === "horrified" ||
    activeEmotion === "horrified_gasp" ||
    activeEmotion === "shouting" ||
    activeEmotion === "angry_shout"
      ? 2.4
      : 1.6;
  const breath = Math.sin(frame * breathSpeed) * breathAmp;
  const thumbTap = Math.sin(frame * 0.45) * 2.2;
  const drawX = Math.sin(frame * 0.2) * 7;
  const drawY = Math.cos(frame * 0.28) * 3.5;

  const isKneeling = activePose === "kneel_drill";
  const isCrawling = activePose === "crawl_squeeze";
  const isClimbing = activePose === "climb_escape";

  const isRecoil =
    activePose === "sit_shocked_recoil" ||
    activePose === "sit_pc_shock" ||
    activePose === "freeze_horror" ||
    activePose === "emerge_traumatized";
  const isTurningBack = activePose === "turn_bed_terror";
  const isLeaning =
    activePose === "sit_pc_reading" ||
    activePose === "sit_pc_playing" ||
    activePose === "sit_pc_chilled" ||
    activePose === "draw_sketch_obsessed" ||
    activePose === "sit_draw_crayon" ||
    activePose === "yell_at_screen" ||
    activePose === "sit_bottle_aggressive" ||
    activePose === "stand_aggressive_bottle" ||
    activePose === "draw_ink_1928" ||
    activePose === "operate_console_scrub" ||
    activePose === "kneel_drill" ||
    activePose === "cut_rope_knife" ||
    Boolean(spec.isHunched);

  const torsoShiftX = isRecoil
    ? -12
    : isTurningBack
      ? -10
      : activePose === "sit_pc_chilled"
        ? 14
        : isKneeling
          ? 16
          : isLeaning
            ? 10
            : 0;
  const torsoShiftY =
    (isFloorSeated ? 86 : 0) +
    (isKneeling ? 76 : 0) +
    (isRecoil ? -4 : 0) +
    (spec.isHunched ? 8 : 0) +
    breath;

  // Parpadeo natural determinista (anulado en horror/shock/trance/spectral)
  const blinkCycle = frame % 126;
  const isBlinking =
    !spectral &&
    activeEmotion !== "horrified" &&
    activeEmotion !== "horrified_gasp" &&
    activeEmotion !== "shock_stare" &&
    activeEmotion !== "vacant_trance" &&
    activeEmotion !== "obsessed" &&
    activeEmotion !== "shouting" &&
    activeEmotion !== "angry_shout" &&
    blinkCycle >= 120 &&
    blinkCycle <= 124;

  const cx = HUMAN_CENTER_X;
  const shoulderLeftX = cx - m.shoulderHalf + torsoShiftX;
  const shoulderRightX = cx + m.shoulderHalf + torsoShiftX;
  const shoulderY = SHOULDER_Y + torsoShiftY;
  const hipLeftX = cx - m.hipHalf + torsoShiftX * 0.35;
  const hipRightX = cx + m.hipHalf + torsoShiftX * 0.35;
  const hipY = HIP_Y + (isFloorSeated ? 92 : isKneeling ? 78 : 0) + breath * 0.35;
  const neckY = NECK_Y + torsoShiftY;
  const headCenterX = cx + torsoShiftX * 1.15;
  const headCenterY = neckY - 36;

  // Forma de cabeza según faceShape
  const headPath = (() => {
    switch (spec.faceShape) {
      case "angular":
        return `M ${headCenterX - 37} ${headCenterY - 12}
          C ${headCenterX - 37} ${headCenterY - 46}, ${headCenterX + 37} ${headCenterY - 46}, ${headCenterX + 37} ${headCenterY - 12}
          L ${headCenterX + 33} ${headCenterY + 24}
          L ${headCenterX + 12} ${headCenterY + 46}
          L ${headCenterX - 12} ${headCenterY + 46}
          L ${headCenterX - 33} ${headCenterY + 24} Z`;
      case "square":
        return `M ${headCenterX - 42} ${headCenterY - 14}
          C ${headCenterX - 42} ${headCenterY - 46}, ${headCenterX + 42} ${headCenterY - 46}, ${headCenterX + 42} ${headCenterY - 14}
          L ${headCenterX + 39} ${headCenterY + 32}
          Q ${headCenterX + 35} ${headCenterY + 47}, ${headCenterX + 15} ${headCenterY + 48}
          L ${headCenterX - 15} ${headCenterY + 48}
          Q ${headCenterX - 35} ${headCenterY + 47}, ${headCenterX - 39} ${headCenterY + 32} Z`;
      case "soft":
        return `M ${headCenterX - 35} ${headCenterY - 10}
          C ${headCenterX - 36} ${headCenterY - 44}, ${headCenterX + 36} ${headCenterY - 44}, ${headCenterX + 35} ${headCenterY - 10}
          C ${headCenterX + 34} ${headCenterY + 24}, ${headCenterX + 17} ${headCenterY + 42}, ${headCenterX} ${headCenterY + 43}
          C ${headCenterX - 17} ${headCenterY + 42}, ${headCenterX - 34} ${headCenterY + 24}, ${headCenterX - 35} ${headCenterY - 10} Z`;
      case "oval":
      default:
        return `M ${headCenterX - 36} ${headCenterY - 12}
          C ${headCenterX - 36} ${headCenterY - 46}, ${headCenterX + 36} ${headCenterY - 46}, ${headCenterX + 36} ${headCenterY - 12}
          C ${headCenterX + 36} ${headCenterY + 25}, ${headCenterX + 18} ${headCenterY + 46}, ${headCenterX} ${headCenterY + 46}
          C ${headCenterX - 18} ${headCenterY + 46}, ${headCenterX - 36} ${headCenterY + 25}, ${headCenterX - 36} ${headCenterY - 12} Z`;
    }
  })();

  const renderLegs = () => {
    const lw = m.legW;
    if (isFloorSeated) {
      // Sentado con piernas cruzadas / flexionadas apoyadas firmemente sobre FLOOR_Y
      const kneeLX = cx - 76;
      const kneeRX = cx + 78;
      const kneeY = FLOOR_Y - 38;
      const footLX = cx + 18;
      const footRX = cx - 22;
      return (
        <g>
          {/* Pierna trasera/izquierda doblada al suelo */}
          <path
            d={`M ${hipLeftX + 8} ${hipY} Q ${kneeLX} ${kneeY - 14} ${kneeLX + 12} ${kneeY + 18} L ${footLX} ${FLOOR_Y - 10}`}
            stroke={OUTLINE}
            strokeWidth={lw + 8}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d={`M ${hipLeftX + 8} ${hipY} Q ${kneeLX} ${kneeY - 14} ${kneeLX + 12} ${kneeY + 18} L ${footLX} ${FLOOR_Y - 10}`}
            stroke={spec.bottomShadow}
            strokeWidth={lw}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Pierna delantera/derecha doblada al suelo */}
          <path
            d={`M ${hipRightX - 8} ${hipY} Q ${kneeRX} ${kneeY - 10} ${kneeRX - 10} ${kneeY + 20} L ${footRX} ${FLOOR_Y - 8}`}
            stroke={OUTLINE}
            strokeWidth={lw + 8}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d={`M ${hipRightX - 8} ${hipY} Q ${kneeRX} ${kneeY - 10} ${kneeRX - 10} ${kneeY + 20} L ${footRX} ${FLOOR_Y - 8}`}
            stroke={spec.bottomMain}
            strokeWidth={lw}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Zapatos descansando sobre FLOOR_Y */}
          <ellipse cx={footLX + 8} cy={FLOOR_Y - 9} rx="22" ry="11" fill={spec.shoeMain} stroke={OUTLINE} strokeWidth="3.5" />
          <ellipse cx={footRX - 8} cy={FLOOR_Y - 7} rx="22" ry="11" fill={spec.shoeMain} stroke={OUTLINE} strokeWidth="3.5" />
          <path d={`M ${footRX - 28} ${FLOOR_Y - 2} L ${footRX + 12} ${FLOOR_Y - 2}`} stroke={spec.shoeSole} strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    }

    if (isDeskSeated) {
      // Sentado en silla/sofá con rodillas hacia delante y zapatos firmes sobre FLOOR_Y
      const kneeLX = cx + 48;
      const kneeRX = cx + 74;
      const kneeY = hipY + 34;
      const ankleLX = cx + 52;
      const ankleRX = cx + 80;
      const ankleY = FLOOR_Y - 14;
      return (
        <g>
          {showChair && (
            <g>
              {/* Respaldo y asiento de silla retro anclada a FLOOR_Y */}
              <rect x={cx - 88} y={shoulderY + 2} width="24" height="158" rx="10" fill="#273244" stroke={OUTLINE} strokeWidth="4" />
              <rect x={cx - 84} y={hipY + 14} width="136" height="22" rx="9" fill="#334155" stroke={OUTLINE} strokeWidth="4" />
              <rect x={cx - 24} y={hipY + 36} width="16" height={FLOOR_Y - (hipY + 52)} fill="#475569" stroke={OUTLINE} strokeWidth="3.5" />
              <path d={`M ${cx - 72} ${FLOOR_Y - 8} L ${cx + 44} ${FLOOR_Y - 8}`} stroke="#1e293b" strokeWidth="10" strokeLinecap="round" />
              <circle cx={cx - 64} cy={FLOOR_Y - 4} r="7" fill="#0f172a" />
              <circle cx={cx + 36} cy={FLOOR_Y - 4} r="7" fill="#0f172a" />
            </g>
          )}
          {/* Pierna trasera */}
          <path
            d={`M ${hipLeftX + 12} ${hipY + 4} L ${kneeLX} ${kneeY} L ${ankleLX} ${ankleY}`}
            stroke={OUTLINE}
            strokeWidth={lw + 8}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d={`M ${hipLeftX + 12} ${hipY + 4} L ${kneeLX} ${kneeY} L ${ankleLX} ${ankleY}`}
            stroke={spec.bottomShadow}
            strokeWidth={lw}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Pierna delantera */}
          <path
            d={`M ${hipRightX - 10} ${hipY + 6} L ${kneeRX} ${kneeY + 4} L ${ankleRX} ${ankleY}`}
            stroke={OUTLINE}
            strokeWidth={lw + 8}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d={`M ${hipRightX - 10} ${hipY + 6} L ${kneeRX} ${kneeY + 4} L ${ankleRX} ${ankleY}`}
            stroke={spec.bottomMain}
            strokeWidth={lw}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Zapatos planos sobre FLOOR_Y */}
          <path
            d={`M ${ankleLX - 14} ${FLOOR_Y - 22} L ${ankleLX + 28} ${FLOOR_Y - 14} Q ${ankleLX + 34} ${FLOOR_Y - 2} ${ankleLX + 24} ${FLOOR_Y - 2} L ${ankleLX - 16} ${FLOOR_Y - 2} Z`}
            fill={spec.shoeMain}
            stroke={OUTLINE}
            strokeWidth="3.5"
          />
          <path
            d={`M ${ankleRX - 14} ${FLOOR_Y - 22} L ${ankleRX + 30} ${FLOOR_Y - 14} Q ${ankleRX + 36} ${FLOOR_Y - 2} ${ankleRX + 26} ${FLOOR_Y - 2} L ${ankleRX - 16} ${FLOOR_Y - 2} Z`}
            fill={spec.shoeMain}
            stroke={OUTLINE}
            strokeWidth="3.5"
          />
          <line x1={ankleRX - 14} y1={FLOOR_Y - 4} x2={ankleRX + 28} y2={FLOOR_Y - 4} stroke={spec.shoeSole} strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    }

    if (isKneeling) {
      // Rodilla delantera apoyada con rodillera sobre FLOOR_Y, pierna trasera flexionada con bota firme
      const kneeFrontX = cx + 44;
      const kneeFrontY = FLOOR_Y - 16;
      const footFrontX = cx - 42;
      const kneeBackX = cx - 44;
      const kneeBackY = hipY + 38;
      const footBackX = cx - 72;
      return (
        <g>
          {/* Pierna trasera arrodillada */}
          <path
            d={`M ${hipLeftX + 10} ${hipY + 2} L ${kneeBackX} ${kneeBackY} L ${footBackX} ${FLOOR_Y - 12}`}
            stroke={OUTLINE}
            strokeWidth={lw + 8}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d={`M ${hipLeftX + 10} ${hipY + 2} L ${kneeBackX} ${kneeBackY} L ${footBackX} ${FLOOR_Y - 12}`}
            stroke={spec.bottomShadow}
            strokeWidth={lw}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Pierna delantera con rodilla en FLOOR_Y */}
          <path
            d={`M ${hipRightX - 8} ${hipY + 4} L ${kneeFrontX} ${kneeFrontY} L ${footFrontX} ${FLOOR_Y - 10}`}
            stroke={OUTLINE}
            strokeWidth={lw + 8}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d={`M ${hipRightX - 8} ${hipY + 4} L ${kneeFrontX} ${kneeFrontY} L ${footFrontX} ${FLOOR_Y - 10}`}
            stroke={spec.bottomMain}
            strokeWidth={lw}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Rodillera táctica apoyada en el suelo */}
          {spec.hasKneePads && (
            <g>
              <rect x={kneeFrontX - 14} y={kneeFrontY - 12} width="26" height="22" rx="8" fill="#18181b" stroke={OUTLINE} strokeWidth="3" />
              <line x1={kneeFrontX - 8} y1={kneeFrontY - 2} x2={kneeFrontX + 6} y2={kneeFrontY - 2} stroke="#52525b" strokeWidth="2.4" />
            </g>
          )}
          {/* Botas sobre FLOOR_Y */}
          <ellipse cx={footBackX - 6} cy={FLOOR_Y - 10} rx="22" ry="11" fill={spec.shoeMain} stroke={OUTLINE} strokeWidth="3.5" />
          <ellipse cx={footFrontX - 8} cy={FLOOR_Y - 9} rx="23" ry="11" fill={spec.shoeMain} stroke={OUTLINE} strokeWidth="3.5" />
          <line x1={footFrontX - 28} y1={FLOOR_Y - 3} x2={footFrontX + 10} y2={FLOOR_Y - 3} stroke={spec.shoeSole} strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    }

    if (isClimbing) {
      // Piernas escalando con impulso alternado sobre la cuerda
      const climbCycle = Math.sin(frame * 0.24);
      const kneeLX = cx - 44;
      const kneeLY = hipY + 74 + climbCycle * 14;
      const footLX = cx - 22;
      const footLY = FLOOR_Y - 24 + climbCycle * 18;
      const kneeRX = cx + 48;
      const kneeRY = hipY + 58 - climbCycle * 14;
      const footRX = cx + 20;
      const footRY = FLOOR_Y - 46 - climbCycle * 18;
      return (
        <g>
          <path d={`M ${hipLeftX + 10} ${hipY + 4} L ${kneeLX} ${kneeLY} L ${footLX} ${footLY}`} stroke={OUTLINE} strokeWidth={lw + 8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d={`M ${hipLeftX + 10} ${hipY + 4} L ${kneeLX} ${kneeLY} L ${footLX} ${footLY}`} stroke={spec.bottomShadow} strokeWidth={lw} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d={`M ${hipRightX - 10} ${hipY + 4} L ${kneeRX} ${kneeRY} L ${footRX} ${footRY}`} stroke={OUTLINE} strokeWidth={lw + 8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d={`M ${hipRightX - 10} ${hipY + 4} L ${kneeRX} ${kneeRY} L ${footRX} ${footRY}`} stroke={spec.bottomMain} strokeWidth={lw} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {spec.hasKneePads && (
            <>
              <ellipse cx={kneeLX} cy={kneeLY} rx="12" ry="14" fill="#18181b" stroke={OUTLINE} strokeWidth="2.6" />
              <ellipse cx={kneeRX} cy={kneeRY} rx="12" ry="14" fill="#18181b" stroke={OUTLINE} strokeWidth="2.6" />
            </>
          )}
          <ellipse cx={footLX + 6} cy={footLY + 4} rx="22" ry="11" fill={spec.shoeMain} stroke={OUTLINE} strokeWidth="3.5" />
          <ellipse cx={footRX + 6} cy={footRY + 4} rx="22" ry="11" fill={spec.shoeMain} stroke={OUTLINE} strokeWidth="3.5" />
        </g>
      );
    }

    // De pie firme sobre FLOOR_Y
    const footLX = cx - m.hipHalf * 0.68;
    const footRX = cx + m.hipHalf * 0.72;
    const ankleY = FLOOR_Y - 14;
    return (
      <g>
        <path
          d={`M ${hipLeftX + 12} ${hipY + 4} L ${footLX - 4} ${ankleY}`}
          stroke={OUTLINE}
          strokeWidth={lw + 8}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${hipLeftX + 12} ${hipY + 4} L ${footLX - 4} ${ankleY}`}
          stroke={spec.isPolkaDotDress ? spec.skinShadow : spec.bottomShadow}
          strokeWidth={lw}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${hipRightX - 12} ${hipY + 4} L ${footRX + 4} ${ankleY}`}
          stroke={OUTLINE}
          strokeWidth={lw + 8}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${hipRightX - 12} ${hipY + 4} L ${footRX + 4} ${ankleY}`}
          stroke={spec.isPolkaDotDress ? spec.skin : spec.bottomMain}
          strokeWidth={lw}
          strokeLinecap="round"
          fill="none"
        />
        {spec.isCardiganSkirt || spec.isPolkaDotDress ? (
          <g>
            <path
              d={`M ${hipLeftX - 4} ${hipY - 4} L ${hipRightX + 4} ${hipY - 4} L ${hipRightX + 20} ${hipY + 110} L ${hipLeftX - 20} ${hipY + 110} Z`}
              fill={spec.bottomMain}
              stroke={OUTLINE}
              strokeWidth="4"
            />
            {spec.isPolkaDotDress && (
              <g fill={spec.topAccent} opacity="0.72">
                <circle cx={cx - 24} cy={hipY + 24} r="4.2" />
                <circle cx={cx + 2} cy={hipY + 18} r="4.2" />
                <circle cx={cx + 26} cy={hipY + 30} r="4.2" />
                <circle cx={cx - 32} cy={hipY + 56} r="4.2" />
                <circle cx={cx - 6} cy={hipY + 52} r="4.2" />
                <circle cx={cx + 22} cy={hipY + 62} r="4.2" />
                <circle cx={cx - 18} cy={hipY + 88} r="4.2" />
                <circle cx={cx + 12} cy={hipY + 90} r="4.2" />
              </g>
            )}
          </g>
        ) : null}
        {/* Rodilleras técnicas en posición de pie */}
        {spec.hasKneePads && (
          <g>
            <rect x={(hipLeftX + 12 + footLX - 4) * 0.5 - 12} y={(hipY + ankleY) * 0.5 - 12} width="24" height="24" rx="7" fill="#18181b" stroke={OUTLINE} strokeWidth="2.8" />
            <rect x={(hipRightX - 12 + footRX + 4) * 0.5 - 12} y={(hipY + ankleY) * 0.5 - 12} width="24" height="24" rx="7" fill="#1f2329" stroke={OUTLINE} strokeWidth="2.8" />
            <line x1={(hipRightX - 12 + footRX + 4) * 0.5 - 7} y1={(hipY + ankleY) * 0.5} x2={(hipRightX - 12 + footRX + 4) * 0.5 + 7} y2={(hipY + ankleY) * 0.5} stroke="#52525b" strokeWidth="2.2" />
          </g>
        )}
        {/* Zapatos apoyados firmes en FLOOR_Y */}
        <path
          d={`M ${footLX - 18} ${FLOOR_Y - 22} L ${footLX + 24} ${FLOOR_Y - 14} Q ${footLX + 30} ${FLOOR_Y - 2} ${footLX + 20} ${FLOOR_Y - 2} L ${footLX - 20} ${FLOOR_Y - 2} Z`}
          fill={spec.shoeMain}
          stroke={OUTLINE}
          strokeWidth="3.5"
        />
        <path
          d={`M ${footRX - 14} ${FLOOR_Y - 22} L ${footRX + 28} ${FLOOR_Y - 14} Q ${footRX + 34} ${FLOOR_Y - 2} ${footRX + 24} ${FLOOR_Y - 2} L ${footRX - 16} ${FLOOR_Y - 2} Z`}
          fill={spec.shoeMain}
          stroke={OUTLINE}
          strokeWidth="3.5"
        />
        <line x1={footRX - 14} y1={FLOOR_Y - 4} x2={footRX + 26} y2={FLOOR_Y - 4} stroke={spec.shoeSole} strokeWidth="4" strokeLinecap="round" />
      </g>
    );
  };

  const renderTorso = () => {
    const wTopL = shoulderLeftX;
    const wTopR = shoulderRightX;
    const wWaistL = cx - m.waistHalf + torsoShiftX * 0.5;
    const wWaistR = cx + m.waistHalf + torsoShiftX * 0.5;
    const hemY = hipY + 18;

    return (
      <g>
        {/* Mochila táctica detrás del torso (urbex_explorer) */}
        {spec.hasBackpack && !spectral && (
          <g>
            <rect
              x={wTopL - 26}
              y={shoulderY + 4}
              width="34"
              height="128"
              rx="12"
              fill={spec.backpackColor ?? "#262b26"}
              stroke={OUTLINE}
              strokeWidth="3.8"
            />
            <rect
              x={wTopL - 24}
              y={shoulderY + 58}
              width="24"
              height="44"
              rx="6"
              fill="#1c211d"
              stroke={OUTLINE}
              strokeWidth="2.4"
            />
            <line x1={wTopL - 22} y1={shoulderY + 44} x2={wTopL + 2} y2={shoulderY + 44} stroke="#525b50" strokeWidth="3.2" />
            <rect x={wTopL - 18} y={shoulderY + 12} width="12" height="16" rx="3" fill="#475569" stroke={OUTLINE} strokeWidth="2" />
          </g>
        )}
        {/* Silueta principal del torso */}
        <path
          d={`M ${wTopL + 10} ${shoulderY - 8}
             Q ${cx + torsoShiftX} ${shoulderY - 20} ${wTopR - 10} ${shoulderY - 8}
             L ${wTopR + 4} ${shoulderY + 14}
             L ${wWaistR + 4} ${hemY}
             Q ${cx + torsoShiftX * 0.4} ${hemY + 10} ${wWaistL - 4} ${hemY}
             L ${wTopL - 4} ${shoulderY + 14} Z`}
          fill={spec.topMain}
          stroke={OUTLINE}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        {/* Sombra lateral 2.5D */}
        <path
          d={`M ${wTopL + 10} ${shoulderY - 6}
             L ${wTopL + 30} ${shoulderY - 2}
             L ${wWaistL + 22} ${hemY + 3}
             L ${wWaistL - 2} ${hemY}
             L ${wTopL - 2} ${shoulderY + 14} Z`}
          fill={spec.topShadow}
          opacity="0.72"
        />
        {/* Detalle camiseta interior / chamarra abierta (Adam) */}
        {spec.hasJacketZip && (
          <g>
            <path
              d={`M ${cx + torsoShiftX - 16} ${shoulderY - 12} L ${cx + torsoShiftX + 16} ${shoulderY - 12} L ${cx + torsoShiftX * 0.5 + 10} ${hemY + 2} L ${cx + torsoShiftX * 0.5 - 10} ${hemY + 2} Z`}
              fill={spec.topAccent}
              stroke={OUTLINE}
              strokeWidth="2.5"
            />
            {/* Solapas */}
            <path
              d={`M ${cx + torsoShiftX - 24} ${shoulderY - 10} L ${cx + torsoShiftX - 10} ${shoulderY + 34} L ${cx + torsoShiftX - 30} ${shoulderY + 24} Z`}
              fill={spec.topShadow}
              stroke={OUTLINE}
              strokeWidth="2.2"
            />
            <path
              d={`M ${cx + torsoShiftX + 24} ${shoulderY - 10} L ${cx + torsoShiftX + 10} ${shoulderY + 34} L ${cx + torsoShiftX + 30} ${shoulderY + 24} Z`}
              fill={spec.topShadow}
              stroke={OUTLINE}
              strokeWidth="2.2"
            />
          </g>
        )}
        {/* Cuello de camisa / corbata (Brian, Mr. Carver, Leonard, Asistente, William, Joseph) */}
        {spec.hasCollarShirt && (
          <g>
            <path
              d={`M ${cx + torsoShiftX - 22} ${shoulderY - 12} L ${cx + torsoShiftX} ${shoulderY + 18} L ${cx + torsoShiftX + 22} ${shoulderY - 12} Z`}
              fill={spec.hasVest ? spec.topAccent : "#f1f5f9"}
              stroke={OUTLINE}
              strokeWidth="2.5"
            />
            {preset === "mr_carver" && (
              <path
                d={`M ${cx + torsoShiftX - 6} ${shoulderY + 6} L ${cx + torsoShiftX + 6} ${shoulderY + 6} L ${cx + torsoShiftX + 10} ${hemY - 22} L ${cx + torsoShiftX} ${hemY - 6} L ${cx + torsoShiftX - 9} ${hemY - 22} Z`}
                fill={spec.topAccent}
                stroke={OUTLINE}
                strokeWidth="2"
              />
            )}
            {spec.hasSuitTie && (
              <g>
                <path
                  d={`M ${cx + torsoShiftX - 5} ${shoulderY + 6} L ${cx + torsoShiftX + 5} ${shoulderY + 6} L ${cx + torsoShiftX + 8} ${hemY - 24} L ${cx + torsoShiftX} ${hemY - 8} L ${cx + torsoShiftX - 8} ${hemY - 24} Z`}
                  fill={preset === "joseph_elliot" ? "#9a6b32" : "#5e2429"}
                  stroke={OUTLINE}
                  strokeWidth="2"
                />
                <circle cx={cx + torsoShiftX} cy={shoulderY + 10} r="4.5" fill={preset === "joseph_elliot" ? "#b88240" : "#782f36"} stroke={OUTLINE} strokeWidth="1.8" />
              </g>
            )}
            {spec.hasLooseTie && (
              <g>
                <path
                  d={`M ${cx + torsoShiftX - 4} ${shoulderY + 10} L ${cx + torsoShiftX + 7} ${shoulderY + 12} L ${cx + torsoShiftX + 16} ${hemY - 24} L ${cx + torsoShiftX + 7} ${hemY - 10} L ${cx + torsoShiftX - 3} ${hemY - 26} Z`}
                  fill={spec.topAccent}
                  stroke={OUTLINE}
                  strokeWidth="2"
                />
                <ellipse cx={cx + torsoShiftX + 1} cy={shoulderY + 13} rx="5.5" ry="4" fill={spec.topAccent} stroke={OUTLINE} strokeWidth="1.8" />
              </g>
            )}
            {spec.hasVest && (
              <g>
                {/* Botones de chaleco vintage 1928 y reloj de bolsillo */}
                <line x1={cx + torsoShiftX} y1={shoulderY + 18} x2={cx + torsoShiftX * 0.5} y2={hemY - 6} stroke={OUTLINE} strokeWidth="2.4" />
                <circle cx={cx + torsoShiftX - 5} cy={shoulderY + 42} r="3" fill="#c7b290" stroke={OUTLINE} strokeWidth="1.4" />
                <circle cx={cx + torsoShiftX - 5} cy={shoulderY + 68} r="3" fill="#c7b290" stroke={OUTLINE} strokeWidth="1.4" />
                <circle cx={cx + torsoShiftX - 5} cy={shoulderY + 94} r="3" fill="#c7b290" stroke={OUTLINE} strokeWidth="1.4" />
                <path d={`M ${cx + torsoShiftX - 4} ${shoulderY + 96} Q ${cx + torsoShiftX + 16} ${shoulderY + 114} ${wWaistR - 10} ${shoulderY + 102}`} stroke="#b89456" strokeWidth="2.2" fill="none" />
              </g>
            )}
            {spec.hasInkStains && (
              <g fill="#0c0b0d" opacity="0.72">
                <circle cx={cx + torsoShiftX + 18} cy={shoulderY + 54} r="5.5" />
                <circle cx={cx + torsoShiftX + 25} cy={shoulderY + 62} r="2.8" />
                <ellipse cx={cx + torsoShiftX - 20} cy={shoulderY + 88} rx="7" ry="4.5" transform={`rotate(-18 ${cx + torsoShiftX - 20} ${shoulderY + 88})`} />
                <circle cx={cx + torsoShiftX - 10} cy={shoulderY + 96} r="2.4" />
              </g>
            )}
          </g>
        )}
        {/* Gafete de estudio colgando del cuello (nick_intern_2005) */}
        {spec.hasLanyardBadge && !spectral && (
          <g>
            {/* Cinta naranja del gafete alrededor del cuello */}
            <path
              d={`M ${cx + torsoShiftX - 16} ${shoulderY - 10} L ${cx + torsoShiftX - 3} ${shoulderY + 54} L ${cx + torsoShiftX + 16} ${shoulderY - 10}`}
              stroke="#ea580c"
              strokeWidth="4.5"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d={`M ${cx + torsoShiftX - 16} ${shoulderY - 10} L ${cx + torsoShiftX - 3} ${shoulderY + 54} L ${cx + torsoShiftX + 16} ${shoulderY - 10}`}
              stroke="#fb923c"
              strokeWidth="1.6"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Clip metálico y credencial */}
            <rect
              x={cx + torsoShiftX - 17}
              y={shoulderY + 54}
              width="28"
              height="38"
              rx="4"
              fill="#f1f5f9"
              stroke={OUTLINE}
              strokeWidth="2.4"
            />
            <rect
              x={cx + torsoShiftX - 17}
              y={shoulderY + 54}
              width="28"
              height="9"
              rx="2"
              fill="#ea580c"
            />
            <circle cx={cx + torsoShiftX - 8} cy={shoulderY + 73} r="5" fill="#94a3b8" />
            <line x1={cx + torsoShiftX} y1={shoulderY + 71} x2={cx + torsoShiftX + 7} y2={shoulderY + 71} stroke="#334155" strokeWidth="2" />
            <line x1={cx + torsoShiftX} y1={shoulderY + 77} x2={cx + torsoShiftX + 6} y2={shoulderY + 77} stroke="#64748b" strokeWidth="1.8" />
            <line x1={cx + torsoShiftX - 12} y1={shoulderY + 85} x2={cx + torsoShiftX + 6} y2={shoulderY + 85} stroke="#0f172a" strokeWidth="2.2" />
          </g>
        )}
        {/* Cordones y bolsillo de hoodie */}
        {spec.hasBackpack && !spectral && (
          <g>
            {/* Correas frontales de la mochila táctica */}
            <path
              d={`M ${wTopL + 16} ${shoulderY - 8} L ${wWaistL + 12} ${hemY - 4}`}
              stroke="#181c18"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d={`M ${wTopR - 16} ${shoulderY - 8} L ${wWaistR - 12} ${hemY - 4}`}
              stroke="#181c18"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <line
              x1={wTopL + 16}
              y1={shoulderY + 42}
              x2={wTopR - 16}
              y2={shoulderY + 42}
              stroke="#2d332d"
              strokeWidth="6"
            />
            <rect
              x={cx + torsoShiftX - 8}
              y={shoulderY + 35}
              width="16"
              height="14"
              rx="3"
              fill="#52525b"
              stroke={OUTLINE}
              strokeWidth="2"
            />
          </g>
        )}
        {spec.hasPoliceUniform && !spectral && (
          <g>
            {/* Corbata azul marino reglamentaria */}
            <path
              d={`M ${cx + torsoShiftX - 5} ${shoulderY + 6} L ${cx + torsoShiftX + 5} ${shoulderY + 6} L ${cx + torsoShiftX + 8} ${hemY - 26} L ${cx + torsoShiftX} ${hemY - 10} L ${cx + torsoShiftX - 8} ${hemY - 26} Z`}
              fill="#0b1324"
              stroke={OUTLINE}
              strokeWidth="2.2"
            />
            {/* Hombreras de oficial */}
            <rect x={wTopL + 6} y={shoulderY - 12} width="26" height="9" rx="3" fill="#0f172a" stroke={OUTLINE} strokeWidth="2" />
            <rect x={wTopR - 32} y={shoulderY - 12} width="26" height="9" rx="3" fill="#0f172a" stroke={OUTLINE} strokeWidth="2" />
            {/* Bolsillos de pecho y placa dorada de policía de Florida */}
            <rect x={cx + torsoShiftX - 42} y={shoulderY + 40} width="28" height="28" rx="3" fill="#13203b" stroke={OUTLINE} strokeWidth="2.2" />
            <rect x={cx + torsoShiftX + 14} y={shoulderY + 40} width="28" height="28" rx="3" fill="#13203b" stroke={OUTLINE} strokeWidth="2.2" />
            {/* Placa metálica dorada (escudo) */}
            <path
              d={`M ${cx + torsoShiftX + 28} ${shoulderY + 18} L ${cx + torsoShiftX + 40} ${shoulderY + 23} L ${cx + torsoShiftX + 38} ${shoulderY + 38} L ${cx + torsoShiftX + 28} ${shoulderY + 45} L ${cx + torsoShiftX + 18} ${shoulderY + 38} L ${cx + torsoShiftX + 16} ${shoulderY + 23} Z`}
              fill="#eab308"
              stroke={OUTLINE}
              strokeWidth="2.2"
            />
            <circle cx={cx + torsoShiftX + 28} cy={shoulderY + 30} r="4.5" fill="#fef08a" />
            {/* Cinturón táctico policial */}
            <rect x={wWaistL - 4} y={hemY - 16} width={wWaistR - wWaistL + 8} height="16" rx="3" fill="#0f1117" stroke={OUTLINE} strokeWidth="2.6" />
            <rect x={cx + torsoShiftX * 0.45 - 10} y={hemY - 15} width="20" height="14" rx="2" fill="#94a3b8" stroke={OUTLINE} strokeWidth="2" />
            <rect x={wWaistL + 4} y={hemY - 18} width="16" height="20" rx="3" fill="#1e293b" stroke={OUTLINE} strokeWidth="2" />
          </g>
        )}
        {spec.hasHoodieStrings && (
          <g>
            <path
              d={`M ${cx + torsoShiftX - 12} ${shoulderY - 4} Q ${cx + torsoShiftX - 15} ${shoulderY + 28} ${cx + torsoShiftX - 10} ${shoulderY + 46}`}
              stroke="#cbd5e1"
              strokeWidth="3.2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M ${cx + torsoShiftX + 12} ${shoulderY - 4} Q ${cx + torsoShiftX + 15} ${shoulderY + 28} ${cx + torsoShiftX + 10} ${shoulderY + 44}`}
              stroke="#cbd5e1"
              strokeWidth="3.2"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}
        {spec.hasPocket && (
          <path
            d={`M ${cx + torsoShiftX * 0.5 - 30} ${hemY - 44} L ${cx + torsoShiftX * 0.5 + 30} ${hemY - 44} L ${cx + torsoShiftX * 0.5 + 38} ${hemY - 8} L ${cx + torsoShiftX * 0.5 - 38} ${hemY - 8} Z`}
            fill={spec.topShadow}
            stroke={OUTLINE}
            strokeWidth="2.5"
            opacity="0.85"
          />
        )}
        {/* Arnés de espeleología y manchas de polvo calizo (Ted, B, Joe) */}
        {spec.hasHarness && !spectral && (
          <g>
            {/* Correas cruzadas en pecho + cinturón pélvico con mosquetón */}
            <path d={`M ${wTopL + 16} ${shoulderY - 6} L ${wWaistL + 14} ${hemY - 4}`} stroke="#18181b" strokeWidth="8.5" strokeLinecap="round" fill="none" />
            <path d={`M ${wTopL + 16} ${shoulderY - 6} L ${wWaistL + 14} ${hemY - 4}`} stroke="#d97706" strokeWidth="2.4" strokeDasharray="8 6" strokeLinecap="round" fill="none" />
            <path d={`M ${wTopR - 16} ${shoulderY - 6} L ${wWaistR - 14} ${hemY - 4}`} stroke="#18181b" strokeWidth="8.5" strokeLinecap="round" fill="none" />
            <path d={`M ${wTopR - 16} ${shoulderY - 6} L ${wWaistR - 14} ${hemY - 4}`} stroke="#d97706" strokeWidth="2.4" strokeDasharray="8 6" strokeLinecap="round" fill="none" />
            <line x1={wWaistL - 4} y1={hemY - 14} x2={wWaistR + 4} y2={hemY - 14} stroke="#111827" strokeWidth="13" strokeLinecap="round" />
            <line x1={wWaistL - 2} y1={hemY - 14} x2={wWaistR + 2} y2={hemY - 14} stroke="#475569" strokeWidth="3" />
            {/* Hebilla central + mosquetón metálico */}
            <rect x={cx + torsoShiftX * 0.5 - 11} y={hemY - 22} width="22" height="16" rx="3" fill="#94a3b8" stroke={OUTLINE} strokeWidth="2.4" />
            <ellipse cx={wWaistR - 10} cy={hemY - 2} rx="7" ry="11" fill="none" stroke="#cbd5e1" strokeWidth="3.5" />
          </g>
        )}
        {spec.hasDustStains && !spectral && (
          <g opacity="0.34" fill="#d6ccc0">
            <ellipse cx={cx + torsoShiftX - 16} cy={shoulderY + 44} rx="14" ry="8" transform={`rotate(-14 ${cx + torsoShiftX - 16} ${shoulderY + 44})`} />
            <ellipse cx={cx + torsoShiftX + 20} cy={shoulderY + 86} rx="16" ry="9" transform={`rotate(12 ${cx + torsoShiftX + 20} ${shoulderY + 86})`} />
            <ellipse cx={cx + torsoShiftX - 6} cy={hemY - 34} rx="18" ry="6" />
          </g>
        )}
        {/* Pliegues de ropa y lunares si aplica */}
        {spec.isPolkaDotDress && (
          <g fill={spec.topAccent} opacity="0.74">
            <circle cx={cx + torsoShiftX - 18} cy={shoulderY + 26} r="4" />
            <circle cx={cx + torsoShiftX + 14} cy={shoulderY + 24} r="4" />
            <circle cx={cx + torsoShiftX - 26} cy={shoulderY + 64} r="4" />
            <circle cx={cx + torsoShiftX + 2} cy={shoulderY + 58} r="4" />
            <circle cx={cx + torsoShiftX + 24} cy={shoulderY + 68} r="4" />
            <circle cx={cx + torsoShiftX - 14} cy={shoulderY + 104} r="4" />
            <circle cx={cx + torsoShiftX + 14} cy={shoulderY + 106} r="4" />
            <circle cx={cx + torsoShiftX - 2} cy={hemY - 22} r="4" />
          </g>
        )}
        <path
          d={`M ${cx + torsoShiftX + 14} ${shoulderY + 42} Q ${cx + torsoShiftX + 26} ${shoulderY + 72} ${cx + torsoShiftX + 16} ${hemY - 16}`}
          stroke={OUTLINE}
          strokeWidth="2.4"
          opacity="0.35"
          fill="none"
        />
        {/* Rim light lateral si está activo */}
        {rimLightColor && (
          <path
            d={`M ${wTopR - 6} ${shoulderY - 4} L ${wTopR + 3} ${shoulderY + 14} L ${wWaistR + 3} ${hemY - 4}`}
            stroke={rimLightColor}
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.72"
            fill="none"
          />
        )}
      </g>
    );
  };

  const renderArms = () => {
    const sw = m.armW;
    const sleeveDrawColor = spec.hasRolledSleeves ? spec.skin : spec.sleeveColor;

    const drawArmPath = (
      sx: number,
      sy: number,
      ex: number,
      ey: number,
      hx: number,
      hy: number
    ) => (
      <g>
        <path
          d={`M ${sx} ${sy} Q ${ex} ${ey} ${hx} ${hy}`}
          stroke={OUTLINE}
          strokeWidth={sw + 7}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${sx} ${sy} Q ${ex} ${ey} ${hx} ${hy}`}
          stroke={sleeveDrawColor}
          strokeWidth={sw}
          strokeLinecap="round"
          fill="none"
        />
        {spec.hasRolledSleeves && (
          <g>
            <path
              d={`M ${sx} ${sy} L ${(sx + ex) * 0.55} ${(sy + ey) * 0.55}`}
              stroke={OUTLINE}
              strokeWidth={sw + 8}
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M ${sx} ${sy} L ${(sx + ex) * 0.55} ${(sy + ey) * 0.55}`}
              stroke={spec.sleeveColor}
              strokeWidth={sw + 2}
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}
      </g>
    );

    if (
      activePose === "sit_play_n64" ||
      activePose === "sit_play_nes" ||
      activePose === "sit_playing_focused" ||
      activePose === "paralyzed_pain"
    ) {
      const ctrlX = cx + torsoShiftX + 36;
      const ctrlY = hipY - 34 + breath * 0.4;
      const handLX = ctrlX - 28;
      const handLY = ctrlY + 6;
      const handRX = ctrlX + 26;
      const handRY = ctrlY + 6;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 8, shoulderY + 76, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 18, shoulderY + 70, handRX, handRY)}
          {/* Control Tridentado N64 */}
          <g transform={`translate(${ctrlX - 36}, ${ctrlY - 18})`}>
            <path
              d="M 6 6 Q 36 -4 66 6 L 72 34 Q 64 42 56 32 L 48 22 L 42 42 Q 36 48 30 42 L 24 22 L 16 32 Q 8 42 0 34 Z"
              fill="#64748b"
              stroke={OUTLINE}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <circle cx="36" cy="24" r="5" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="1.5" />
            <circle cx="52" cy="14" r="3.5" fill="#2563eb" />
            <circle cx="58" cy="19" r="3.5" fill="#16a34a" />
            <circle cx="48" cy="20" r="2.8" fill="#eab308" />
            <path d="M 36 2 C 36 -18, 78 -24, 114 -10" stroke="#0f172a" strokeWidth="3.2" fill="none" />
          </g>
          <circle cx={handLX} cy={handLY + thumbTap * 0.4} r={11} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY - thumbTap * 0.4} r={11} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "hold_knife_tense") {
      // Adam sosteniendo control/cuchillo tenso
      const handLX = cx + torsoShiftX - 34;
      const handLY = hipY - 26;
      const handRX = cx + torsoShiftX + 86;
      const handRY = shoulderY + 62 + breath * 0.5;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 18, shoulderY + 80, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 34, shoulderY + 68, handRX, handRY)}
          {/* Cuchillo de cocina / defensa tenso en mano derecha */}
          <g transform={`translate(${handRX - 4}, ${handRY - 6}) rotate(-28)`}>
            <rect x="-12" y="-5" width="22" height="10" rx="2" fill="#1c1917" stroke={OUTLINE} strokeWidth="2.5" />
            <path d="M 10 -6 L 62 -3 L 52 7 L 10 5 Z" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="2.5" />
            <path d="M 12 -3 L 54 -1" stroke="#f8fafc" strokeWidth="2" opacity="0.8" />
          </g>
          <circle cx={handLX} cy={handLY} r={12} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={13} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "hold_notebook" || activePose === "reach_power_off") {
      const reaching = activePose === "reach_power_off";
      const handLX = cx + torsoShiftX - 18;
      const handLY = hipY - 38;
      const handRX = reaching ? cx + torsoShiftX + 112 : cx + torsoShiftX + 38;
      const handRY = reaching ? shoulderY + 44 : hipY - 36;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 14, shoulderY + 74, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + (reaching ? 46 : 16), shoulderY + (reaching ? 46 : 74), handRX, handRY)}
          {/* Cuaderno de notas */}
          {!reaching && (
            <g transform={`translate(${handLX - 8}, ${handLY - 36}) rotate(-6)`}>
              <rect x="0" y="0" width="52" height="62" rx="3" fill="#e7e5e4" stroke={OUTLINE} strokeWidth="3" />
              <rect x="0" y="0" width="9" height="62" fill="#1e293b" />
              <line x1="15" y1="16" x2="44" y2="16" stroke="#64748b" strokeWidth="2.5" />
              <line x1="15" y1="26" x2="40" y2="26" stroke="#64748b" strokeWidth="2.5" />
              <line x1="15" y1="36" x2="45" y2="36" stroke="#dc2626" strokeWidth="2.5" />
              <line x1="15" y1="46" x2="36" y2="46" stroke="#64748b" strokeWidth="2.5" />
            </g>
          )}
          <circle cx={handLX} cy={handLY} r={11} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={12} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "sit_draw_crayon" || activePose === "draw_sketch_obsessed" || activePose === "draw_pixelart") {
      const handLX = cx + torsoShiftX - 24;
      const handLY = hipY - 12;
      const handRX = cx + torsoShiftX + 54 + drawX;
      const handRY = hipY - 16 + drawY;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 16, shoulderY + 72, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 24, shoulderY + 66, handRX, handRY)}
          {/* Hoja de boceto / cuaderno sobre regazo/piso */}
          <g transform={`translate(${cx + torsoShiftX - 30}, ${hipY - 24})`}>
            <rect x="0" y="0" width="88" height="54" rx="2" fill="#f8fafc" stroke={OUTLINE} strokeWidth="2.8" />
            {/* Silueta sin rostro dibujada en la hoja */}
            <circle cx="44" cy="14" r="6" fill="none" stroke="#dc2626" strokeWidth="2" />
            <path d="M 32 22 L 56 22 M 44 20 L 36 46 L 52 46 Z" fill="#e2e8f0" stroke="#0f172a" strokeWidth="1.8" />
          </g>
          {/* Crayón / Lápiz en mano derecha */}
          <g transform={`translate(${handRX - 4}, ${handRY - 8}) rotate(-38)`}>
            <rect x="-14" y="-3.5" width="32" height="7" rx="1.5" fill={preset === "ellie" ? "#dc2626" : "#f59e0b"} stroke={OUTLINE} strokeWidth="2" />
            <polygon points="18,-3.5 26,0 18,3.5" fill="#1e293b" />
          </g>
          <circle cx={handLX} cy={handLY} r={10} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={10} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (
      activePose === "sit_pc_reading" ||
      activePose === "sit_stream_webcam" ||
      activePose === "sit_pc_playing" ||
      activePose === "sit_pc_chilled"
    ) {
      const isPlaying = activePose === "sit_pc_playing";
      const isChilled = activePose === "sit_pc_chilled";
      const handLX = cx + torsoShiftX + (isPlaying ? 34 : isChilled ? 24 : 26);
      const handLY = hipY - (isChilled ? 50 : 40) + (isPlaying ? Math.sin(frame * 0.55) * 1.8 : 0);
      const handRX = cx + torsoShiftX + (isPlaying ? 82 : isChilled ? 68 : 76);
      const handRY = hipY - (isChilled ? 48 : 38) + (isPlaying ? Math.cos(frame * 0.4) * 2.2 : thumbTap * 0.5);
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX + (isChilled ? -6 : 2), shoulderY + 72, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + (isChilled ? 24 : 18), shoulderY + 68, handRX, handRY)}
          <circle cx={handLX} cy={handLY} r={11} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={11} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          {spec.hasDeskMic && (
            <g transform={`translate(${cx + torsoShiftX + 76}, ${shoulderY + 12})`}>
              {/* Brazo y micrófono condensador de escritorio 2010 */}
              <path d="M 38 148 L 16 74 L 0 18" stroke="#18181b" strokeWidth="7" strokeLinecap="round" fill="none" />
              <path d="M 38 148 L 16 74 L 0 18" stroke="#52525b" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <rect x="-12" y="-14" width="24" height="36" rx="11" fill="#27272a" stroke={OUTLINE} strokeWidth="3" />
              <line x1="-8" y1="-4" x2="8" y2="-4" stroke="#71717a" strokeWidth="2" />
              <line x1="-8" y1="2" x2="8" y2="2" stroke="#71717a" strokeWidth="2" />
              <line x1="-8" y1="8" x2="8" y2="8" stroke="#71717a" strokeWidth="2" />
              <circle cx="0" cy="18" r="3" fill="#ef4444" />
            </g>
          )}
        </g>
      );
    }

    if (activePose === "hold_cd_note") {
      // Tom sosteniendo el CD rotulado SONIC.EXE en mano derecha y la nota arrugada de Kyle en mano izquierda
      const handLX = cx + torsoShiftX - 66;
      const handLY = shoulderY + 66 + breath * 0.4;
      const handRX = cx + torsoShiftX + 74;
      const handRY = shoulderY + 56 - breath * 0.4;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 28, shoulderY + 78, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 34, shoulderY + 72, handRX, handRY)}
          {/* Nota arrugada de Kyle en mano izquierda */}
          <g transform={`translate(${handLX - 34}, ${handLY - 50}) rotate(-10)`}>
            <path
              d="M 4 2 L 54 0 L 58 24 L 53 60 L 2 64 L 0 34 Z"
              fill="#f5ecd6"
              stroke={OUTLINE}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path d="M 8 14 L 46 12 M 8 24 L 49 22 M 8 34 L 42 33 M 8 44 L 48 43" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 10 52 L 44 50" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* Disco CD-R plateado rotulado SONIC.EXE en mano derecha */}
          <g transform={`translate(${handRX + 6}, ${handRY - 26}) rotate(12)`}>
            <circle cx="0" cy="0" r="30" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="3" />
            <path d="M -24 -12 A 27 27 0 0 1 18 -20 L 0 0 Z" fill="#93c5fd" opacity="0.48" />
            <path d="M 22 14 A 27 27 0 0 1 -14 23 L 0 0 Z" fill="#fda4af" opacity="0.4" />
            <circle cx="0" cy="0" r="10" fill="#94a3b8" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="0" cy="0" r="5" fill="#0f172a" />
            <text x="0" y="-13" textAnchor="middle" fontSize="6.5" fontWeight="900" fill="#090c12" fontFamily="monospace">
              SONIC.EXE
            </text>
          </g>
          <circle cx={handLX} cy={handLY} r={11.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={11.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "sit_pc_shock") {
      // Sentado frente al monitor, retrocediendo helado con manos alzadas del teclado
      const handLX = cx + torsoShiftX + 12;
      const handLY = shoulderY + 52 + breath * 0.5;
      const handRX = cx + torsoShiftX + 68;
      const handRY = shoulderY + 46 + breath * 0.5;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 18, shoulderY + 74, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 26, shoulderY + 70, handRX, handRY)}
          <circle cx={handLX} cy={handLY} r={11.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={11.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "turn_bed_terror") {
      // Girando lentamente sobre la silla hacia atrás mirando la cama con terror
      const handLX = cx + torsoShiftX - 48;
      const handLY = hipY - 22;
      const handRX = cx + torsoShiftX + 32;
      const handRY = hipY - 30;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 32, shoulderY + 68, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 18, shoulderY + 72, handRX, handRY)}
          <circle cx={handLX} cy={handLY} r={11.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={11.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "hands_to_mouth_horror") {
      // Connie horrorizada llevándose las manos a la boca
      const handLX = headCenterX - 20;
      const handLY = headCenterY + 34 + breath * 0.4;
      const handRX = headCenterX + 24;
      const handRY = headCenterY + 34 + breath * 0.4;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 32, shoulderY + 76, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 34, shoulderY + 74, handRX, handRY)}
          <circle cx={handLX} cy={handLY} r={11.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={11.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "hold_clipboard_pen") {
      // Dra. Oliver sosteniendo libreta clínica y bolígrafo en consulta
      const handLX = cx + torsoShiftX - 8;
      const handLY = hipY - 46 + breath * 0.3;
      const handRX = cx + torsoShiftX + 44 + Math.sin(frame * 0.14) * 3;
      const handRY = hipY - 52 + Math.cos(frame * 0.18) * 2;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 18, shoulderY + 74, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 24, shoulderY + 70, handRX, handRY)}
          {/* Tabla / libreta de psiquiatría */}
          <g transform={`translate(${handLX - 18}, ${handLY - 44}) rotate(-8)`}>
            <rect x="0" y="0" width="58" height="72" rx="4" fill="#7c5c3e" stroke={OUTLINE} strokeWidth="3" />
            <rect x="6" y="8" width="46" height="58" rx="1.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="18" y="-3" width="22" height="10" rx="2" fill="#94a3b8" stroke={OUTLINE} strokeWidth="2.2" />
            <line x1="12" y1="20" x2="46" y2="20" stroke="#475569" strokeWidth="2.2" />
            <line x1="12" y1="30" x2="42" y2="30" stroke="#475569" strokeWidth="2.2" />
            <line x1="12" y1="40" x2="46" y2="40" stroke="#9e1b24" strokeWidth="2.4" />
            <line x1="12" y1="50" x2="36" y2="50" stroke="#64748b" strokeWidth="2.2" />
          </g>
          {/* Bolígrafo en mano derecha */}
          <g transform={`translate(${handRX - 4}, ${handRY - 6}) rotate(-32)`}>
            <rect x="-14" y="-3" width="34" height="6" rx="2" fill="#1e293b" stroke={OUTLINE} strokeWidth="1.8" />
            <polygon points="-14,-3 -22,0 -14,3" fill="#94a3b8" />
          </g>
          <circle cx={handLX} cy={handLY} r={10.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={10.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "sit_bottle_aggressive" || activePose === "stand_aggressive_bottle") {
      // Padre de Toby con postura agresiva sosteniendo botella/vaso
      const isSit = activePose === "sit_bottle_aggressive";
      const handLX = cx + torsoShiftX - 28;
      const handLY = isSit ? hipY - 22 : hipY - 8;
      const handRX = cx + torsoShiftX + (isSit ? 66 : 78);
      const handRY = isSit ? hipY - 28 : shoulderY + 86 + breath * 0.4;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 22, shoulderY + 80, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 26, shoulderY + 74, handRX, handRY)}
          {/* Botella oscura de licor sostenida claramente por el cuello en mano derecha */}
          <g transform={`translate(${handRX + 14}, ${handRY - 22}) rotate(16)`}>
            <path d="M -5 0 L 5 0 L 6 18 L 15 28 L 15 70 L -15 70 L -15 28 L -6 18 Z" fill="#1e3322" stroke={OUTLINE} strokeWidth="3.2" />
            <rect x="-12" y="36" width="24" height="18" fill="#d6c8a8" opacity="0.88" />
            <line x1="-8" y1="45" x2="8" y2="45" stroke="#524535" strokeWidth="2.5" />
          </g>
          <circle cx={handLX} cy={handLY} r={13} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={13} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "sit_dining_table") {
      const handLX = cx + torsoShiftX + 24;
      const handLY = hipY - 30;
      const handRX = cx + torsoShiftX + 64;
      const handRY = hipY - 30;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 4, shoulderY + 72, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 18, shoulderY + 70, handRX, handRY)}
          <circle cx={handLX} cy={handLY} r={11} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={11} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "spectral_reach") {
      // Lyra espectral extendiendo brazos en pesadilla
      const reachWave = Math.sin(frame * 0.1) * 5;
      const handLX = cx + torsoShiftX + 78;
      const handLY = shoulderY + 18 + reachWave;
      const handRX = cx + torsoShiftX + 108;
      const handRY = shoulderY + 34 - reachWave;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX + 36, shoulderY + 38, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 44, shoulderY + 46, handRX, handRY)}
          <circle cx={handLX} cy={handLY} r={10} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={10} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "hold_film_reel" || activePose === "hooded_swap_reel") {
      // Sosteniendo un carrete metálico de película 35mm con ambas manos ancladas
      const reelX = cx + torsoShiftX + 34;
      const reelY = hipY - 58 + breath * 0.4;
      const handLX = reelX - 30;
      const handLY = reelY + 10;
      const handRX = reelX + 30;
      const handRY = reelY + 10;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 10, shoulderY + 74, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 28, shoulderY + 68, handRX, handRY)}
          {/* Carrete metálico de 35mm */}
          <g transform={`translate(${reelX}, ${reelY})`}>
            <circle cx="0" cy="0" r="36" fill="#2c3038" stroke={OUTLINE} strokeWidth="3.5" />
            <circle cx="0" cy="0" r="30" fill="#181a1f" stroke="#717885" strokeWidth="2" />
            <circle cx="0" cy="-16" r="7" fill="#090a0d" stroke="#525866" strokeWidth="1.5" />
            <circle cx="15" cy="9" r="7" fill="#090a0d" stroke="#525866" strokeWidth="1.5" />
            <circle cx="-15" cy="9" r="7" fill="#090a0d" stroke="#525866" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="8" fill="#9ca3af" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="0" cy="0" r="3" fill="#090a0d" />
            {/* Cinta 35mm colgando ligeramente */}
            <path d="M 32 10 Q 42 30 34 52" stroke="#111215" strokeWidth="6" fill="none" />
            <path d="M 32 10 Q 42 30 34 52" stroke="#52525b" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
          </g>
          <circle cx={handLX} cy={handLY} r={11.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={11.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "hold_notebook_tremble") {
      // Asistente del estudio sosteniendo su libreta de notas con leve tensión
      const shiver = Math.sin(frame * 0.45) * 1.4;
      const handLX = cx + torsoShiftX + 6 + shiver;
      const handLY = hipY - 56 + breath * 0.4;
      const handRX = cx + torsoShiftX + 44 + shiver;
      const handRY = hipY - 50 + breath * 0.4;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 10, shoulderY + 74, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 24, shoulderY + 68, handRX, handRY)}
          {/* Libreta de notas vintage abierta */}
          <g transform={`translate(${handLX - 8}, ${handLY - 36}) rotate(-6)`}>
            <rect x="0" y="0" width="54" height="64" rx="3" fill="#1e222b" stroke={OUTLINE} strokeWidth="3" />
            <rect x="5" y="6" width="44" height="52" rx="1" fill="#ece8dc" stroke="#9ca3af" strokeWidth="1.4" />
            <line x1="10" y1="16" x2="44" y2="16" stroke="#374151" strokeWidth="2.2" />
            <line x1="10" y1="25" x2="40" y2="25" stroke="#374151" strokeWidth="2.2" />
            <line x1="10" y1="34" x2="44" y2="34" stroke="#991b1b" strokeWidth="2.4" />
            <line x1="10" y1="43" x2="36" y2="43" stroke="#991b1b" strokeWidth="2.2" />
          </g>
          <circle cx={handLX} cy={handLY} r={10.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={10.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "draw_ink_1928") {
      // William Gorister dibujando con pluma estilográfica sobre mesa de animación 1928
      const handLX = cx + torsoShiftX + 18;
      const handLY = hipY - 26;
      const handRX = cx + torsoShiftX + 66 + drawX;
      const handRY = hipY - 24 + drawY;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 4, shoulderY + 72, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 26, shoulderY + 66, handRX, handRY)}
          {/* Pluma de tinta 1928 */}
          <g transform={`translate(${handRX}, ${handRY}) rotate(-38)`}>
            <rect x="-24" y="-3.5" width="46" height="7" rx="3" fill="#1c1917" stroke={OUTLINE} strokeWidth="2" />
            <polygon points="-24,-3 -35,0 -24,3" fill="#d4af37" stroke={OUTLINE} strokeWidth="1.5" />
            <circle cx="-35" cy="0" r="2.2" fill="#09090b" />
          </g>
          <circle cx={handLX} cy={handLY} r={11} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={11} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "hold_stolen_sketches") {
      // Joseph Elliot sosteniendo con arrogancia los bocetos robados de Larry el Ratón
      const handLX = cx + torsoShiftX - 18;
      const handLY = hipY - 22;
      const handRX = cx + torsoShiftX + 64;
      const handRY = hipY - 56 + breath * 0.4;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 24, shoulderY + 76, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 34, shoulderY + 66, handRX, handRY)}
          {/* Hojas de boceto robadas */}
          <g transform={`translate(${handRX - 14}, ${handRY - 52}) rotate(9)`}>
            <rect x="-4" y="4" width="60" height="76" rx="2" fill="#d7c5a5" stroke={OUTLINE} strokeWidth="2.6" />
            <rect x="0" y="0" width="60" height="76" rx="2" fill="#efe2c9" stroke={OUTLINE} strokeWidth="2.8" />
            {/* Mini silueta de ratón dibujado en tinta */}
            <circle cx="24" cy="24" r="7" fill="#1c1917" />
            <circle cx="38" cy="24" r="7" fill="#1c1917" />
            <circle cx="31" cy="34" r="10" fill="#1c1917" />
            <ellipse cx="31" cy="36" rx="7" ry="6" fill="#efe2c9" />
            <line x1="12" y1="62" x2="48" y2="62" stroke="#7f1d1d" strokeWidth="2.4" />
            <line x1="14" y1="68" x2="44" y2="68" stroke="#1c1917" strokeWidth="2" />
          </g>
          <circle cx={handLX} cy={handLY} r={11.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={11.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "watch_casual") {
      // Becario 2005 mirando el monitor relajado / con leve risa nerviosa sosteniendo café
      const sipBob = Math.sin(frame * 0.09) * 3;
      const handLX = shoulderLeftX - 8;
      const handLY = hipY - 16;
      const handRX = cx + torsoShiftX + 42;
      const handRY = shoulderY + 62 + sipBob;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 24, shoulderY + 72, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 26, shoulderY + 68, handRX, handRY)}
          {/* Vaso de café de estudio */}
          <g transform={`translate(${handRX - 4}, ${handRY - 26}) rotate(5)`}>
            <polygon points="0,4 24,4 20,34 4,34" fill="#e2e8f0" stroke={OUTLINE} strokeWidth="2.6" />
            <rect x="-2" y="0" width="28" height="6" rx="2" fill="#f8fafc" stroke={OUTLINE} strokeWidth="2.4" />
            <rect x="2" y="13" width="20" height="10" rx="1" fill="#ea580c" opacity="0.88" />
          </g>
          <circle cx={handLX} cy={handLY} r={10.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={10.5} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "freeze_horror") {
      // Becario 2005 congelado por el horror, manos cubriendo boca / rostro con rigidez
      const handLX = headCenterX - 18;
      const handLY = headCenterY + 30;
      const handRX = headCenterX + 18;
      const handRY = headCenterY + 28;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 24, shoulderY + 66, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 24, shoulderY + 64, handRX, handRY)}
          <ellipse cx={handLX} cy={handLY} rx={11} ry={13} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <ellipse cx={handRX} cy={handRY} rx={11} ry={13} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    const handFill = spec.hasGloves && !spectral ? (spec.gloveColor ?? "#262320") : spec.skin;

    if (activePose === "kneel_drill") {
      // Ted arrodillado operando taladro percutor contra la pared con vibración controlada de la broca
      const drillPulse = Math.sin(frame * 1.45) * 2.2;
      const handLX = cx + torsoShiftX + 54 + drillPulse * 0.6;
      const handLY = shoulderY + 62;
      const handRX = cx + torsoShiftX + 94 + drillPulse;
      const handRY = shoulderY + 56;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX + 8, shoulderY + 68, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 36, shoulderY + 64, handRX, handRY)}
          {/* Taladro percutor industrial 2.5D */}
          <g transform={`translate(${handRX - 24 + drillPulse}, ${handRY - 28})`}>
            <rect x="0" y="6" width="54" height="24" rx="5" fill="#b45309" stroke={OUTLINE} strokeWidth="3" />
            <rect x="6" y="10" width="24" height="8" rx="2" fill="#f59e0b" opacity="0.7" />
            <rect x="52" y="10" width="16" height="16" rx="2" fill="#475569" stroke={OUTLINE} strokeWidth="2.5" />
            <rect x="8" y="30" width="14" height="24" rx="3" fill="#1c1917" stroke={OUTLINE} strokeWidth="2.6" />
            <rect x="34" y="28" width="10" height="20" rx="2" fill="#27272a" stroke={OUTLINE} strokeWidth="2.4" />
            {/* Broca de acero vibrando */}
            <line x1="68" y1="18" x2="114" y2="18" stroke="#cbd5e1" strokeWidth="5.5" strokeLinecap="round" />
            <line x1="72" y1="18" x2="112" y2="18" stroke="#475569" strokeWidth="2.5" strokeDasharray="4 4" />
            {/* Chispas de perforación deterministas */}
            <g opacity={0.55 + 0.45 * Math.abs(Math.sin(frame * 0.9))}>
              <line x1="114" y1="18" x2="124" y2="8" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="114" y1="18" x2="126" y2="24" stroke="#fb923c" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="120" cy="14" r="2.2" fill="#fef08a" />
            </g>
          </g>
          <circle cx={handLX} cy={handLY} r={12} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={12.5} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "panic_glowstick") {
      // Ted en pánico sosteniendo barra luminosa verde química (#3dff7a) con rasguños visibles
      const glowPulse = 0.85 + 0.15 * Math.sin(frame * 0.25);
      const handLX = cx + torsoShiftX - 38;
      const handLY = shoulderY + 42 + breath * 0.5;
      const handRX = cx + torsoShiftX + 86;
      const handRY = shoulderY + 26 + breath * 0.4;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 30, shoulderY + 62, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 36, shoulderY + 54, handRX, handRY)}
          {/* Rasguños en antebrazo derecho */}
          {spec.hasScratches && !spectral && (
            <g stroke="#991b1b" strokeWidth="2.2" strokeLinecap="round" opacity="0.82">
              <line x1={shoulderRightX + 18} y1={shoulderY + 34} x2={shoulderRightX + 34} y2={shoulderY + 42} />
              <line x1={shoulderRightX + 22} y1={shoulderY + 40} x2={shoulderRightX + 38} y2={shoulderY + 48} />
            </g>
          )}
          {/* Halo de luz química verde del glow stick */}
          <circle cx={handRX + 8} cy={handRY - 28} r={74 * glowPulse} fill="#3dff7a" opacity={0.18 * glowPulse} />
          <circle cx={handRX + 8} cy={handRY - 28} r={34 * glowPulse} fill="#3dff7a" opacity={0.34 * glowPulse} />
          {/* Barra luminosa verde (glow stick) */}
          <g transform={`translate(${handRX + 4}, ${handRY - 34}) rotate(14)`}>
            <rect x="-5.5" y="-22" width="11" height="50" rx="5.5" fill="#3dff7a" stroke="#bbf7d0" strokeWidth="2.2" />
            <rect x="-2.5" y="-16" width="4" height="36" rx="2" fill="#ecfdf5" opacity="0.85" />
            <rect x="-6.5" y="22" width="13" height="8" rx="2" fill="#18181b" stroke={OUTLINE} strokeWidth="2" />
          </g>
          <circle cx={handLX} cy={handLY} r={11.5} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={12} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "climb_escape") {
      // Trepando desesperado por la cuerda vertical
      const reachShift = Math.sin(frame * 0.24) * 14;
      const handLX = cx + torsoShiftX + 10;
      const handLY = headCenterY - 46 + reachShift;
      const handRX = cx + torsoShiftX + 24;
      const handRY = headCenterY - 12 - reachShift;
      return (
        <g>
          {/* Cuerda tensa vertical entre las manos */}
          <line x1={cx + torsoShiftX + 18} y1={headCenterY - 140} x2={cx + torsoShiftX + 18} y2={FLOOR_Y + 30} stroke="#090c12" strokeWidth="11" />
          <line x1={cx + torsoShiftX + 18} y1={headCenterY - 140} x2={cx + torsoShiftX + 18} y2={FLOOR_Y + 30} stroke="#d6c5a3" strokeWidth="6.5" />
          <line x1={cx + torsoShiftX + 18} y1={headCenterY - 140} x2={cx + torsoShiftX + 18} y2={FLOOR_Y + 30} stroke="#8c7855" strokeWidth="2.5" strokeDasharray="6 6" />
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 18, shoulderY - 34, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 26, shoulderY - 18, handRX, handRY)}
          <circle cx={handLX} cy={handLY} r={12} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={12} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "cut_rope_knife") {
      // B cortando desesperadamente la cuerda tensa con su navaja
      const sliceMotion = Math.sin(frame * 0.36) * 8;
      const handLX = cx + torsoShiftX + 36;
      const handLY = shoulderY + 52;
      const handRX = cx + torsoShiftX + 88 + sliceMotion;
      const handRY = shoulderY + 40 - sliceMotion * 0.4;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX + 4, shoulderY + 68, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 38, shoulderY + 58, handRX, handRY)}
          <circle cx={handLX} cy={handLY} r={13} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
          {/* Navaja metálica de bolsillo cortando con empuñadura visible */}
          <g transform={`translate(${handRX + 8}, ${handRY - 2}) rotate(-22)`}>
            <rect x="-18" y="-6" width="32" height="12" rx="3" fill="#991b1b" stroke={OUTLINE} strokeWidth="2.6" />
            <rect x="11" y="-8" width="5" height="16" rx="1.5" fill="#94a3b8" stroke={OUTLINE} strokeWidth="2" />
            <path d="M 16 -5 L 68 -2 L 56 7 L 16 5 Z" fill="#e2e8f0" stroke={OUTLINE} strokeWidth="2.5" />
            <line x1="18" y1="-1" x2="58" y2="0" stroke="#ffffff" strokeWidth="2" />
          </g>
          <circle cx={handRX} cy={handRY} r={12.5} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "emerge_traumatized") {
      // Joe emergiendo pálido de la grieta, brazos rígidos encogidos, polvo y rasguños
      const handLX = cx + torsoShiftX - 28;
      const handLY = shoulderY + 74 + breath * 0.5;
      const handRX = cx + torsoShiftX + 44;
      const handRY = shoulderY + 68 + breath * 0.5;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 26, shoulderY + 66, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 24, shoulderY + 62, handRX, handRY)}
          <circle cx={handLX} cy={handLY} r={10.5} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={10.5} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "operate_console_scrub") {
      // Editor senior 2005 inclinado sobre consola de edición, mano derecha girando control de fotogramas
      const scrubJog = Math.sin(frame * 0.32) * 5;
      const handLX = cx + torsoShiftX + 20;
      const handLY = hipY - 26;
      const handRX = cx + torsoShiftX + 78 + scrubJog;
      const handRY = hipY - 32;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 4, shoulderY + 72, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 32, shoulderY + 60, handRX, handRY)}
          <circle cx={handLX} cy={handLY} r={12} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={12} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "flashlight_scan") {
      // Explorador urbano sosteniendo linterna táctica con haz volumétrico real
      const scanAngle = Math.sin(frame * 0.08) * 6;
      const handLX = cx + torsoShiftX - 18;
      const handLY = shoulderY + 78;
      const handRX = cx + torsoShiftX + 86;
      const handRY = shoulderY + 34 + Math.sin(frame * 0.08) * 5;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 24, shoulderY + 66, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 34, shoulderY + 56, handRX, handRY)}
          {/* Linterna táctica + haz volumétrico Studio Grade */}
          <g transform={`translate(${handRX}, ${handRY}) rotate(${scanAngle})`}>
            {!headlampOff && !spectral && (
              <g opacity="0.86">
                <defs>
                  <linearGradient id={`handBeam-${preset}`} x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.52" />
                    <stop offset="45%" stopColor="#fde68a" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polygon points="24,-7 340,-120 340,104 24,7" fill={`url(#handBeam-${preset})`} />
              </g>
            )}
            <rect x="-18" y="-8" width="38" height="16" rx="4" fill="#1f2937" stroke={OUTLINE} strokeWidth="2.8" />
            <path d="M 16 -10 L 28 -13 L 28 13 L 16 10 Z" fill="#334155" stroke={OUTLINE} strokeWidth="2.6" />
            <ellipse cx="28" cy="0" rx="3.5" ry="11" fill={headlampOff ? "#475569" : "#fef9c3"} stroke={OUTLINE} strokeWidth="2" />
            <rect x="-4" y="-10" width="8" height="4" rx="1" fill="#eab308" />
          </g>
          <circle cx={handLX} cy={handLY} r={11.5} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={12} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "turn_sprint") {
      // Explorador urbano girando en huida acelerada con linterna agitándose
      const stride = Math.sin(frame * 0.42) * 14;
      const handLX = cx + torsoShiftX - 48 - stride * 0.6;
      const handLY = shoulderY + 34 - stride * 0.3;
      const handRX = cx + torsoShiftX + 74 + stride * 0.7;
      const handRY = shoulderY + 46 + stride * 0.4;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 38, shoulderY + 48, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 32, shoulderY + 58, handRX, handRY)}
          <g transform={`translate(${handRX}, ${handRY}) rotate(22)`}>
            <rect x="-14" y="-7" width="34" height="14" rx="4" fill="#1f2937" stroke={OUTLINE} strokeWidth="2.6" />
            <ellipse cx="21" cy="0" rx="3" ry="8" fill="#fef08a" stroke={OUTLINE} strokeWidth="1.8" />
          </g>
          <circle cx={handLX} cy={handLY} r={11.5} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={12} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "film_ruins") {
      // Steven Jared (2007) grabando con cámara de video manual (REC) + palanca metálica
      const recBlink = Math.floor(frame / 14) % 2 === 0;
      const handLX = cx + torsoShiftX - 24;
      const handLY = shoulderY + 84;
      const handRX = cx + torsoShiftX + 76;
      const handRY = shoulderY + 18 + breath * 0.4;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 24, shoulderY + 62, handLX, handLY)}
          {/* Palanca metálica pesada (crowbar) en mano izquierda */}
          <g transform={`translate(${handLX - 4}, ${handLY + 4}) rotate(26)`}>
            <path
              d="M -6 -62 L 4 -62 L 4 56 Q 4 74 -16 74 L -16 64 Q -6 64 -6 52 Z"
              fill="#475569"
              stroke={OUTLINE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M -8 -62 L -18 -76 L -8 -74 L 4 -62 Z" fill="#b91c1c" stroke={OUTLINE} strokeWidth="2.4" />
            <line x1="-1" y1="-54" x2="-1" y2="48" stroke="#94a3b8" strokeWidth="2" opacity="0.6" />
          </g>
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 34, shoulderY + 52, handRX, handRY)}
          {/* Cámara de video miniDV 2007 */}
          <g transform={`translate(${handRX - 10}, ${handRY - 22})`}>
            <rect x="0" y="0" width="52" height="32" rx="5" fill="#18181b" stroke={OUTLINE} strokeWidth="3" />
            <rect x="48" y="6" width="16" height="20" rx="3" fill="#334155" stroke={OUTLINE} strokeWidth="2.5" />
            <ellipse cx="64" cy="16" rx="3" ry="8" fill="#0ea5e9" opacity="0.7" />
            {/* Pantalla abatible encendida */}
            <rect x="-18" y="4" width="22" height="18" rx="2" fill="#0f172a" stroke="#475569" strokeWidth="2" />
            <rect x="-15" y="7" width="16" height="12" fill="#22c55e" opacity="0.35" />
            {/* LED REC rojo */}
            <circle cx="42" cy="8" r="3.4" fill={recBlink ? "#ef4444" : "#450a0a"} />
          </g>
          <circle cx={handLX} cy={handLY} r={11} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={11.5} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "shock_drop") {
      // Steven retrocediendo en pánico al ver la botarga pálida de boca negra
      const handLX = cx + torsoShiftX - 44;
      const handLY = shoulderY + 26;
      const handRX = cx + torsoShiftX + 62;
      const handRY = shoulderY + 52;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 36, shoulderY + 54, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 26, shoulderY + 58, handRX, handRY)}
          {/* Palanca levantada defensivamente */}
          <g transform={`translate(${handLX - 4}, ${handLY}) rotate(-32)`}>
            <path d="M -5 -54 L 4 -54 L 4 44 L -5 44 Z" fill="#475569" stroke={OUTLINE} strokeWidth="2.8" />
            <path d="M -6 -54 L -16 -68 L 4 -54 Z" fill="#b91c1c" stroke={OUTLINE} strokeWidth="2.2" />
          </g>
          {/* Cámara colgando inclinada */}
          <g transform={`translate(${handRX + 4}, ${handRY + 2}) rotate(34)`}>
            <rect x="-6" y="-4" width="42" height="26" rx="4" fill="#18181b" stroke={OUTLINE} strokeWidth="2.6" />
            <circle cx="28" cy="4" r="3" fill="#ef4444" />
          </g>
          <circle cx={handLX} cy={handLY} r={11} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={11} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "hold_casefile") {
      // Oficial veterano sosteniendo carpeta de expediente policial de Florida
      const handLX = cx + torsoShiftX + 12;
      const handLY = shoulderY + 66;
      const handRX = cx + torsoShiftX + 72;
      const handRY = shoulderY + 60;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 10, shoulderY + 72, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 34, shoulderY + 64, handRX, handRY)}
          {/* Expediente policial manila */}
          <g transform={`translate(${handLX + 4}, ${handLY - 32}) rotate(-6)`}>
            <path d="M 0 6 L 22 6 L 28 0 L 66 0 L 66 56 L 0 56 Z" fill="#d6be8a" stroke={OUTLINE} strokeWidth="3" />
            <rect x="8" y="14" width="44" height="6" rx="1" fill="#991b1b" opacity="0.85" />
            <line x1="8" y1="28" x2="54" y2="28" stroke="#44403c" strokeWidth="2.6" />
            <line x1="8" y1="36" x2="48" y2="36" stroke="#44403c" strokeWidth="2.6" />
            <line x1="8" y1="44" x2="36" y2="44" stroke="#44403c" strokeWidth="2.6" />
          </g>
          <circle cx={handLX} cy={handLY} r={13} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={13} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "look_phone_horror") {
      // Oficial mirando su smartphone 2012 helado de terror con luz fría azul en el rostro
      const handLX = cx + torsoShiftX + 36;
      const handLY = shoulderY + 34;
      const handRX = cx + torsoShiftX + 68;
      const handRY = shoulderY + 26;
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 6, shoulderY + 66, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 34, shoulderY + 56, handRX, handRY)}
          {/* Resplandor frío de pantalla de celular */}
          <ellipse cx={handRX + 8} cy={handRY - 18} rx="52" ry="44" fill="#38bdf8" opacity="0.22" />
          {/* Smartphone 2012 */}
          <g transform={`translate(${handRX - 2}, ${handRY - 44}) rotate(-12)`}>
            <rect x="0" y="0" width="28" height="52" rx="5" fill="#0f172a" stroke={OUTLINE} strokeWidth="3" />
            <rect x="3.5" y="6" width="21" height="36" rx="2" fill="#7dd3fc" />
            <circle cx="14" cy="46.5" r="2.2" fill="#64748b" />
          </g>
          <circle cx={handLX} cy={handLY} r={13} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={13} fill={handFill} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    if (activePose === "yell_at_screen" || activePose === "sit_shocked_recoil") {
      const raise = activePose === "yell_at_screen";
      const handLX = cx + torsoShiftX - 44;
      const handLY = shoulderY + (raise ? 22 : 44);
      const handRX = cx + torsoShiftX + (raise ? 96 : 64);
      const handRY = shoulderY + (raise ? 10 : 40);
      return (
        <g>
          {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 30, shoulderY + 64, handLX, handLY)}
          {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 36, shoulderY + 56, handRX, handRY)}
          <circle cx={handLX} cy={handLY} r={12} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
          <circle cx={handRX} cy={handRY} r={12} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        </g>
      );
    }

    // Pose por defecto (stand_tense / sit_blank_empty / legacy)
    const handLX = shoulderLeftX - 10;
    const handLY = hipY + 12;
    const handRX = shoulderRightX + 10;
    const handRY = hipY + 12;
    return (
      <g>
        {drawArmPath(shoulderLeftX + 6, shoulderY + 10, shoulderLeftX - 18, shoulderY + 78, handLX, handLY)}
        {drawArmPath(shoulderRightX - 6, shoulderY + 10, shoulderRightX + 18, shoulderY + 78, handRX, handRY)}
        <circle cx={handLX} cy={handLY} r={11} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
        <circle cx={handRX} cy={handRY} r={11} fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />
      </g>
    );
  };

  const renderHair = () => {
    const hx = headCenterX;
    const hy = headCenterY;

    switch (spec.hairStyle) {
      case "ponytail_girl":
        return (
          <g>
            {/* Coleta lateral cayendo */}
            <path
              d={`M ${hx - 32} ${hy - 12} C ${hx - 62} ${hy - 4}, ${hx - 64} ${hy + 38}, ${hx - 44} ${hy + 56} C ${hx - 38} ${hy + 34}, ${hx - 34} ${hy + 12}, ${hx - 24} ${hy + 4} Z`}
              fill={spec.hair}
              stroke={OUTLINE}
              strokeWidth="3.5"
            />
            {spec.hasRibbon && (
              <circle cx={hx - 36} cy={hy - 4} r="7" fill="#eab308" stroke={OUTLINE} strokeWidth="2.5" />
            )}
            {/* Flequillo y corona */}
            <path
              d={`M ${hx - 38} ${hy - 4} C ${hx - 40} ${hy - 50}, ${hx + 40} ${hy - 50}, ${hx + 38} ${hy - 6}
                 L ${hx + 28} ${hy - 18} L ${hx + 16} ${hy - 10} L ${hx} ${hy - 20} L ${hx - 14} ${hy - 10} L ${hx - 28} ${hy - 18} Z`}
              fill={spec.hair}
              stroke={OUTLINE}
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            <path d={`M ${hx - 18} ${hy - 34} Q ${hx + 4} ${hy - 42} ${hx + 22} ${hy - 30}`} stroke={spec.hairHighlight} strokeWidth="4" strokeLinecap="round" fill="none" />
          </g>
        );
      case "short_spiky":
        return (
          <g>
            <path
              d={`M ${hx - 42} ${hy - 8} L ${hx - 44} ${hy - 34} L ${hx - 28} ${hy - 54} L ${hx - 10} ${hy - 44} L ${hx + 6} ${hy - 58} L ${hx + 24} ${hy - 44} L ${hx + 42} ${hy - 36} L ${hx + 42} ${hy - 8}
                 L ${hx + 32} ${hy - 22} L ${hx + 8} ${hy - 20} L ${hx - 14} ${hy - 26} L ${hx - 34} ${hy - 18} Z`}
              fill={spec.hair}
              stroke={OUTLINE}
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            <path d={`M ${hx - 16} ${hy - 40} L ${hx + 14} ${hy - 44}`} stroke={spec.hairHighlight} strokeWidth="3.5" strokeLinecap="round" />
          </g>
        );
      case "neat_side":
        return (
          <g>
            <path
              d={`M ${hx - 38} ${hy - 4} C ${hx - 40} ${hy - 50}, ${hx + 40} ${hy - 52}, ${hx + 39} ${hy - 8}
                 C ${hx + 24} ${hy - 24}, ${hx - 4} ${hy - 24}, ${hx - 24} ${hy - 16} L ${hx - 34} ${hy - 2} Z`}
              fill={spec.hair}
              stroke={OUTLINE}
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            {spec.hasBeanie && (
              <path
                d={`M ${hx - 38} ${hy - 18} C ${hx - 36} ${hy - 58}, ${hx + 36} ${hy - 58}, ${hx + 38} ${hy - 18} Z`}
                fill="#1e293b"
                stroke={OUTLINE}
                strokeWidth="3.8"
              />
            )}
            <path d={`M ${hx - 18} ${hy - 34} Q ${hx + 8} ${hy - 42} ${hx + 26} ${hy - 28}`} stroke={spec.hairHighlight} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </g>
        );
      case "disheveled_90s":
        return (
          <g>
            <path
              d={`M ${hx - 42} ${hy + 2} L ${hx - 46} ${hy - 24} L ${hx - 34} ${hy - 48} L ${hx - 16} ${hy - 42} L ${hx + 4} ${hy - 54} L ${hx + 26} ${hy - 46} L ${hx + 44} ${hy - 28} L ${hx + 40} ${hy + 2}
                 L ${hx + 30} ${hy - 16} L ${hx + 16} ${hy - 26} L ${hx + 4} ${hy - 10} L ${hx - 10} ${hy - 24} L ${hx - 28} ${hy - 12} Z`}
              fill={spec.hair}
              stroke={OUTLINE}
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            {/* Mechones grises de estrés */}
            <path d={`M ${hx - 24} ${hy - 32} L ${hx - 12} ${hy - 22} M ${hx + 16} ${hy - 36} L ${hx + 28} ${hy - 24}`} stroke={spec.hairHighlight} strokeWidth="3.5" strokeLinecap="round" />
          </g>
        );
      case "gaunt_shaggy":
        return (
          <g>
            <path
              d={`M ${hx - 42} ${hy + 12} C ${hx - 46} ${hy - 46}, ${hx + 44} ${hy - 52}, ${hx + 42} ${hy + 8}
                 L ${hx + 32} ${hy - 12} L ${hx + 18} ${hy - 4} L ${hx + 6} ${hy - 18} L ${hx - 10} ${hy - 6} L ${hx - 28} ${hy - 14} Z`}
              fill={spec.hair}
              stroke={OUTLINE}
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            <path d={`M ${hx - 16} ${hy - 32} Q ${hx + 6} ${hy - 40} ${hx + 24} ${hy - 26}`} stroke={spec.hairHighlight} strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
        );
      case "mom_mid_tied":
        return (
          <g>
            {/* Mechones laterales y media melena rodeando el rostro (SIN tapar la cara) */}
            <path
              d={`M ${hx - 42} ${hy - 6} C ${hx - 48} ${hy - 50}, ${hx + 48} ${hy - 50}, ${hx + 42} ${hy - 6}
                 L ${hx + 46} ${hy + 50} Q ${hx + 34} ${hy + 56} ${hx + 28} ${hy + 42} L ${hx + 32} ${hy - 12}
                 Q ${hx + 8} ${hy - 26} ${hx - 14} ${hy - 18} L ${hx - 32} ${hy - 8} L ${hx - 28} ${hy + 42} Q ${hx - 34} ${hy + 56} ${hx - 46} ${hy + 50} Z`}
              fill={spec.hair}
              stroke={OUTLINE}
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            {/* Pequeño recogido/moño bajo detrás de las sienes */}
            <ellipse cx={hx - 38} cy={hy + 32} rx="8" ry="12" fill={spec.hair} stroke={OUTLINE} strokeWidth="3" />
            <ellipse cx={hx + 38} cy={hy + 32} rx="8" ry="12" fill={spec.hair} stroke={OUTLINE} strokeWidth="3" />
            <path d={`M ${hx - 18} ${hy - 34} Q ${hx + 6} ${hy - 42} ${hx + 24} ${hy - 28}`} stroke={spec.hairHighlight} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </g>
        );
      case "blonde_bob":
        return (
          <g>
            {/* Melena rubia clara hasta los hombros */}
            <path
              d={`M ${hx - 42} ${hy - 6} C ${hx - 46} ${hy - 52}, ${hx + 46} ${hy - 52}, ${hx + 42} ${hy - 6}
                 L ${hx + 44} ${hy + 48} Q ${hx + 32} ${hy + 54} ${hx + 26} ${hy + 42} L ${hx + 30} ${hy - 14}
                 Q ${hx + 6} ${hy - 24} ${hx - 20} ${hy - 14} L ${hx - 30} ${hy + 42} Q ${hx - 36} ${hy + 54} ${hx - 44} ${hy + 48} Z`}
              fill={spec.hair}
              stroke={OUTLINE}
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            <path d={`M ${hx - 20} ${hy - 34} Q ${hx + 4} ${hy - 44} ${hx + 24} ${hy - 30}`} stroke={spec.hairHighlight} strokeWidth="4" strokeLinecap="round" fill="none" />
          </g>
        );
      case "long_female":
        return (
          <g>
            <path
              d={`M ${hx - 42} ${hy - 10} C ${hx - 46} ${hy - 52}, ${hx + 46} ${hy - 52}, ${hx + 42} ${hy - 10}
                 L ${hx + 48} ${hy + 74} L ${hx + 28} ${hy + 66} L ${hx + 32} ${hy - 12} L ${hx - 32} ${hy - 12} L ${hx - 28} ${hy + 66} L ${hx - 48} ${hy + 74} Z`}
              fill={spec.hair}
              stroke={OUTLINE}
              strokeWidth="3.8"
            />
          </g>
        );
      case "vintage_part_gray":
        return (
          <g>
            {/* Cabello clásico entrecano de historiador de cine */}
            <path
              d={`M ${hx - 40} ${hy - 4} C ${hx - 42} ${hy - 46}, ${hx + 42} ${hy - 48}, ${hx + 40} ${hy - 6}
                 C ${hx + 26} ${hy - 26}, ${hx - 14} ${hy - 28}, ${hx - 34} ${hy - 12} Z`}
              fill={spec.hair}
              stroke={OUTLINE}
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            <path d={`M ${hx - 24} ${hy - 30} Q ${hx} ${hy - 42} ${hx + 28} ${hy - 28}`} stroke={spec.hairHighlight} strokeWidth="4.2" strokeLinecap="round" fill="none" />
            <path d={`M ${hx - 36} ${hy - 10} L ${hx - 32} ${hy + 6}`} stroke={spec.hairHighlight} strokeWidth="4" strokeLinecap="round" />
            <path d={`M ${hx + 36} ${hy - 10} L ${hx + 32} ${hy + 6}`} stroke={spec.hairHighlight} strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case "slick_messy_1928":
        return (
          <g>
            {/* Peinado atrás inglés de 1928 algo revuelto por el desvelo */}
            <path
              d={`M ${hx - 42} ${hy - 2} C ${hx - 46} ${hy - 50}, ${hx + 44} ${hy - 54}, ${hx + 42} ${hy - 6}
                 L ${hx + 32} ${hy - 22} L ${hx + 16} ${hy - 12} L ${hx + 6} ${hy - 28} L ${hx - 10} ${hy - 16} L ${hx - 24} ${hy - 24} L ${hx - 34} ${hy - 8} Z`}
              fill={spec.hair}
              stroke={OUTLINE}
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            {/* Mechón caído en la frente */}
            <path d={`M ${hx + 2} ${hy - 28} Q ${hx + 16} ${hy - 14} ${hx + 8} ${hy - 4}`} stroke={spec.hair} strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d={`M ${hx - 22} ${hy - 36} Q ${hx} ${hy - 46} ${hx + 22} ${hy - 34}`} stroke={spec.hairHighlight} strokeWidth="3.2" strokeLinecap="round" fill="none" />
          </g>
        );
      case "slick_neat_1928":
        return (
          <g>
            {/* Peinado engominado impecable de 1928 con raya lateral perfecta */}
            <path
              d={`M ${hx - 39} ${hy - 6} C ${hx - 42} ${hy - 50}, ${hx + 42} ${hy - 52}, ${hx + 39} ${hy - 8}
                 C ${hx + 22} ${hy - 26}, ${hx - 8} ${hy - 28}, ${hx - 32} ${hy - 18} Z`}
              fill={spec.hair}
              stroke={OUTLINE}
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            <path d={`M ${hx - 16} ${hy - 38} L ${hx + 20} ${hy - 34}`} stroke={spec.hairHighlight} strokeWidth="4" strokeLinecap="round" opacity="0.85" />
            <path d={`M ${hx - 22} ${hy - 28} L ${hx - 10} ${hy - 38}`} stroke="#e7d7bf" strokeWidth="1.8" opacity="0.65" />
          </g>
        );
      case "college_part":
      case "messy_teen":
      case "cap_short":
      default:
        return (
          <g>
            <path
              d={`M ${hx - 40} ${hy - 2} C ${hx - 44} ${hy - 48}, ${hx + 44} ${hy - 52}, ${hx + 40} ${hy - 4}
                 L ${hx + 28} ${hy - 18} L ${hx + 14} ${hy - 8} L ${hx - 2} ${hy - 20} L ${hx - 18} ${hy - 8} L ${hx - 30} ${hy - 16} Z`}
              fill={spec.hair}
              stroke={OUTLINE}
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            {spec.hasCap && (
              <g>
                <path d={`M ${hx - 38} ${hy - 22} C ${hx - 36} ${hy - 56}, ${hx + 36} ${hy - 56}, ${hx + 38} ${hy - 22} Z`} fill={spec.capColor ?? "#1d4ed8"} stroke={OUTLINE} strokeWidth="3.5" />
                <path d={`M ${hx - 22} ${hy - 22} L ${hx + 54} ${hy - 18} L ${hx + 36} ${hy - 26} Z`} fill={spec.capBrimColor ?? "#1e3a8a"} stroke={OUTLINE} strokeWidth="3" />
              </g>
            )}
            <path d={`M ${hx - 18} ${hy - 34} Q ${hx + 6} ${hy - 44} ${hx + 24} ${hy - 30}`} stroke={spec.hairHighlight} strokeWidth="3.8" strokeLinecap="round" fill="none" />
          </g>
        );
    }
  };

  const renderFace = () => {
    const hx = headCenterX;
    const hy = headCenterY;
    const eyeY = hy + 2;
    const eyeLX = hx - 12;
    const eyeRX = hx + 16;

    const isWide =
      activeEmotion === "horrified" ||
      activeEmotion === "horrified_gasp" ||
      activeEmotion === "shock_stare" ||
      activeEmotion === "obsessed" ||
      activeEmotion === "shouting" ||
      activeEmotion === "angry_shout" ||
      activeEmotion === "panic_sweat";

    const browTilt =
      activeEmotion === "intense" ||
      activeEmotion === "shouting" ||
      activeEmotion === "cold_scowl" ||
      activeEmotion === "angry_shout" ||
      activeEmotion === "serious_inspect"
        ? 5
        : activeEmotion === "unease" ||
            activeEmotion === "horrified" ||
            activeEmotion === "horrified_gasp" ||
            activeEmotion === "sad_empty" ||
            activeEmotion === "sad_forced_smile" ||
            activeEmotion === "worried" ||
            activeEmotion === "panic_sweat"
          ? -5
          : 0;

    return (
      <g>
        {/* Ojeras profundas si corresponde */}
        {spec.hasEyeBags && !spectral && (
          <g opacity="0.5">
            <path d={`M ${eyeLX - 8} ${eyeY + 9} Q ${eyeLX} ${eyeY + 14} ${eyeLX + 8} ${eyeY + 9}`} stroke="#473345" strokeWidth="3" fill="none" />
            <path d={`M ${eyeRX - 8} ${eyeY + 9} Q ${eyeRX} ${eyeY + 14} ${eyeRX + 8} ${eyeY + 9}`} stroke="#473345" strokeWidth="3" fill="none" />
          </g>
        )}

        {/* Ojos */}
        {spectral ? (
          <g>
            {/* Ojos pálidos vacíos de pesadilla (sin gore) */}
            <ellipse cx={eyeLX} cy={eyeY} rx={7} ry={5.5} fill="#07090e" stroke="#020305" strokeWidth="2" />
            <ellipse cx={eyeRX} cy={eyeY} rx={7} ry={5.5} fill="#07090e" stroke="#020305" strokeWidth="2" />
            <circle cx={eyeLX} cy={eyeY} r={2.8} fill="#d8e2f0" opacity="0.92" />
            <circle cx={eyeRX} cy={eyeY} r={2.8} fill="#d8e2f0" opacity="0.92" />
          </g>
        ) : isBlinking ? (
          <g>
            <path d={`M ${eyeLX - 7} ${eyeY + 1} Q ${eyeLX} ${eyeY + 4} ${eyeLX + 7} ${eyeY + 1}`} stroke={OUTLINE} strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d={`M ${eyeRX - 7} ${eyeY + 1} Q ${eyeRX} ${eyeY + 4} ${eyeRX + 7} ${eyeY + 1}`} stroke={OUTLINE} strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <ellipse cx={eyeLX} cy={eyeY} rx={isWide ? 7.5 : 6.2} ry={isWide ? 8 : 5.5} fill="#f8fafc" stroke={OUTLINE} strokeWidth="2.5" />
            <ellipse cx={eyeRX} cy={eyeY} rx={isWide ? 7.5 : 6.2} ry={isWide ? 8 : 5.5} fill="#f8fafc" stroke={OUTLINE} strokeWidth="2.5" />
            {spec.eyeColor && (
              <>
                <circle cx={eyeLX + 1.2} cy={eyeY} r={isWide ? 3.8 : 4.2} fill={spec.eyeColor} />
                <circle cx={eyeRX + 1.2} cy={eyeY} r={isWide ? 3.8 : 4.2} fill={spec.eyeColor} />
              </>
            )}
            <circle cx={eyeLX + 1.5} cy={eyeY} r={isWide ? 2.3 : 2.8} fill={activeEmotion === "sad_empty" || activeEmotion === "vacant_trance" ? "#475569" : "#090c12"} />
            <circle cx={eyeRX + 1.5} cy={eyeY} r={isWide ? 2.3 : 2.8} fill={activeEmotion === "sad_empty" || activeEmotion === "vacant_trance" ? "#475569" : "#090c12"} />
            {activeEmotion !== "sad_empty" && activeEmotion !== "vacant_trance" && (
              <>
                <circle cx={eyeLX + 0.5} cy={eyeY - 1.5} r="1.2" fill="#ffffff" />
                <circle cx={eyeRX + 0.5} cy={eyeY - 1.5} r="1.2" fill="#ffffff" />
              </>
            )}
          </g>
        )}

        {/* Cejas */}
        <path
          d={`M ${eyeLX - 9} ${eyeY - 11 - browTilt} L ${eyeLX + 8} ${eyeY - 11 + browTilt * 0.6}`}
          stroke={spec.hair}
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <path
          d={`M ${eyeRX - 8} ${eyeY - 11 + browTilt * 0.6} L ${eyeRX + 9} ${eyeY - 11 - browTilt}`}
          stroke={spec.hair}
          strokeWidth="3.6"
          strokeLinecap="round"
        />

        {/* Lentes (Brian, Dan, Cosbydaf) */}
        {spec.hasGlasses && (
          <g>
            <rect
              x={eyeLX - 12}
              y={eyeY - 9}
              width="24"
              height="18"
              rx="3"
              fill={spec.glassesGlow ? spec.glassesGlow : "#bae6fd"}
              fillOpacity={spec.glassesGlow ? 0.55 : 0.22}
              stroke="#111827"
              strokeWidth="3.2"
            />
            <rect
              x={eyeRX - 12}
              y={eyeY - 9}
              width="24"
              height="18"
              rx="3"
              fill={spec.glassesGlow ? spec.glassesGlow : "#bae6fd"}
              fillOpacity={spec.glassesGlow ? 0.55 : 0.22}
              stroke="#111827"
              strokeWidth="3.2"
            />
            <line x1={eyeLX + 12} y1={eyeY - 2} x2={eyeRX - 12} y2={eyeY - 2} stroke="#111827" strokeWidth="3" />
            {/* Reflejo diagonal en lentes */}
            <line x1={eyeLX - 8} y1={eyeY + 5} x2={eyeLX + 2} y2={eyeY - 5} stroke="#ffffff" strokeWidth="2.5" opacity={spec.glassesGlow ? 0.88 : 0.5} />
            <line x1={eyeRX - 8} y1={eyeY + 5} x2={eyeRX + 2} y2={eyeY - 5} stroke="#ffffff" strokeWidth="2.5" opacity={spec.glassesGlow ? 0.88 : 0.5} />
          </g>
        )}

        {/* Lentes redondos vintage (Leonard Maltin) */}
        {spec.hasRoundGlasses && (
          <g>
            <circle cx={eyeLX} cy={eyeY} r="12.5" fill="#e2e8f0" fillOpacity="0.18" stroke="#18181b" strokeWidth="3.2" />
            <circle cx={eyeRX} cy={eyeY} r="12.5" fill="#e2e8f0" fillOpacity="0.18" stroke="#18181b" strokeWidth="3.2" />
            <path d={`M ${eyeLX + 12.5} ${eyeY - 1} Q ${hx + 2} ${eyeY - 5} ${eyeRX - 12.5} ${eyeY - 1}`} stroke="#18181b" strokeWidth="3" fill="none" />
            <line x1={eyeLX - 6} y1={eyeY + 5} x2={eyeLX + 2} y2={eyeY - 5} stroke="#ffffff" strokeWidth="2.2" opacity="0.55" />
            <line x1={eyeRX - 6} y1={eyeY + 5} x2={eyeRX + 2} y2={eyeY - 5} stroke="#ffffff" strokeWidth="2.2" opacity="0.55" />
          </g>
        )}

        {/* Gotas de sudor de pánico (Joseph Elliot descubierto) */}
        {activeEmotion === "panic_sweat" && !spectral && (
          <g>
            <path d={`M ${hx - 28} ${hy - 14} Q ${hx - 32} ${hy - 4} ${hx - 28} ${hy - 2} Q ${hx - 24} ${hy - 4} ${hx - 28} ${hy - 14} Z`} fill="#cbd5e1" stroke={OUTLINE} strokeWidth="1.6" />
            <path d={`M ${hx + 28} ${hy - 6} Q ${hx + 25} ${hy + 2} ${hx + 28} ${hy + 4} Q ${hx + 31} ${hy + 2} ${hx + 28} ${hy - 6} Z`} fill="#cbd5e1" stroke={OUTLINE} strokeWidth="1.6" />
          </g>
        )}

        {/* Nariz */}
        <path d={`M ${hx + 3} ${eyeY + 4} L ${hx + 6} ${eyeY + 15} L ${hx + 1} ${eyeY + 16}`} stroke={spec.skinShadow} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Barba incipiente */}
        {spec.hasStubble && (
          <path
            d={`M ${hx - 24} ${hy + 22} Q ${hx} ${hy + 44} ${hx + 24} ${hy + 22} L ${hx + 20} ${hy + 38} Q ${hx} ${hy + 48} ${hx - 20} ${hy + 38} Z`}
            fill="#1e293b"
            opacity="0.24"
          />
        )}

        {/* Barba descuidada (padre de Toby) */}
        {spec.hasFullBeard && !spectral && (
          <path
            d={`M ${hx - 35} ${hy + 12} C ${hx - 32} ${hy + 38}, ${hx - 14} ${hy + 50}, ${hx} ${hy + 51} C ${hx + 14} ${hy + 50}, ${hx + 32} ${hy + 38}, ${hx + 35} ${hy + 12} L ${hx + 27} ${hy + 18} Q ${hx} ${hy + 22} ${hx - 27} ${hy + 18} Z`}
            fill="#272424"
            opacity="0.72"
            stroke={OUTLINE}
            strokeWidth="2"
          />
        )}

        {/* Barba y bigote cuidados (Leonard Maltin) */}
        {spec.hasTrimmedBeard && !spectral && (
          <g>
            <path
              d={`M ${hx - 26} ${hy + 20} C ${hx - 24} ${hy + 42}, ${hx - 10} ${hy + 49}, ${hx} ${hy + 50} C ${hx + 12} ${hy + 49}, ${hx + 25} ${hy + 42}, ${hx + 27} ${hy + 20} L ${hx + 20} ${hy + 26} Q ${hx} ${hy + 32} ${hx - 20} ${hy + 26} Z`}
              fill="#4b4744"
              stroke={OUTLINE}
              strokeWidth="2.2"
            />
            {/* Bigote */}
            <path
              d={`M ${hx - 14} ${hy + 24} Q ${hx + 2} ${hy + 17} ${hx + 16} ${hy + 24} Q ${hx + 2} ${hy + 26} ${hx - 14} ${hy + 24} Z`}
              fill="#57534e"
              stroke={OUTLINE}
              strokeWidth="1.8"
            />
          </g>
        )}

        {/* Rasguños faciales y polvo de roca (Joe / Ted) */}
        {spec.hasScratches && !spectral && (
          <g stroke="#991b1b" strokeWidth="2.1" strokeLinecap="round" opacity="0.78">
            <line x1={hx + 14} y1={hy + 12} x2={hx + 26} y2={hy + 19} />
            <line x1={hx + 17} y1={hy + 18} x2={hx + 27} y2={hy + 23} />
          </g>
        )}
        {spec.hasDustStains && !spectral && (
          <ellipse cx={hx - 18} cy={hy + 18} rx="9" ry="5" fill="#d6ccc0" opacity="0.32" />
        )}

        {/* Boca expresiva */}
        {spectral ? (
          <ellipse
            cx={hx + 1}
            cy={hy + 29}
            rx={6.5}
            ry={8.5}
            fill="#070a10"
            stroke="#334155"
            strokeWidth="2"
          />
        ) : activeEmotion === "shouting" || activeEmotion === "angry_shout" || activeEmotion === "horrified" || activeEmotion === "horrified_gasp" || activeEmotion === "panic_sweat" ? (
          <ellipse
            cx={hx + 2}
            cy={hy + 29}
            rx={activeEmotion === "shouting" || activeEmotion === "angry_shout" ? 12 : 8.5}
            ry={activeEmotion === "shouting" || activeEmotion === "angry_shout" ? 10 : 10.5}
            fill="#450a0a"
            stroke={OUTLINE}
            strokeWidth="2.8"
          />
        ) : activeEmotion === "smug_smirk" ? (
          <path d={`M ${hx - 8} ${hy + 29} Q ${hx + 4} ${hy + 33} ${hx + 15} ${hy + 23}`} stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" fill="none" />
        ) : activeEmotion === "serious_inspect" ? (
          <path d={`M ${hx - 9} ${hy + 29} L ${hx + 11} ${hy + 29}`} stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
        ) : activeEmotion === "sad_forced_smile" ? (
          <path d={`M ${hx - 9} ${hy + 29} Q ${hx + 2} ${hy + 32} ${hx + 11} ${hy + 28}`} stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" fill="none" />
        ) : activeEmotion === "cold_scowl" || activeEmotion === "worried" ? (
          <path d={`M ${hx - 11} ${hy + 31} Q ${hx + 2} ${hy + 25} ${hx + 13} ${hy + 31}`} stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" fill="none" />
        ) : activeEmotion === "curious" || activeEmotion === "friendly_smile" || activeEmotion === "nostalgic_smile" || activeEmotion === "gentle_smile" ? (
          <path d={`M ${hx - 8} ${hy + 27} Q ${hx + 2} ${hy + 33} ${hx + 12} ${hy + 26}`} stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" fill="none" />
        ) : activeEmotion === "intense" || activeEmotion === "obsessed" ? (
          <path d={`M ${hx - 10} ${hy + 29} L ${hx + 12} ${hy + 27}`} stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
        ) : (
          <path d={`M ${hx - 9} ${hy + 30} Q ${hx + 2} ${hy + 26} ${hx + 11} ${hy + 30}`} stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" fill="none" />
        )}
      </g>
    );
  };

  const flipScaleX = facing === "left" ? -1 : 1;
  // Escalado de altura anclado a FLOOR_Y para child/broad sin flotar jamás
  const childAnchorY = FLOOR_Y * (1 - m.heightFactor);

  if (isCrawling) {
    // Pose horizontal arrastrándose de costado / boca abajo dentro de la grieta de 20 cm (sin casco)
    const exhaleCompress = Math.sin(frame * 0.14) * 4;
    const crawlShift = Math.sin(frame * 0.18) * 6;
    const handFill = spec.hasGloves && !spectral ? (spec.gloveColor ?? "#262320") : spec.skin;
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        <g transform={`translate(${HUMAN_CENTER_X}, 0) scale(${flipScaleX}, 1) translate(${-HUMAN_CENTER_X}, 0)`}>
          {/* Piernas extendidas empujando atrás */}
          <path d={`M 36 332 L 106 318 L 154 328`} stroke={OUTLINE} strokeWidth={m.legW + 8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d={`M 36 332 L 106 318 L 154 328`} stroke={spec.bottomShadow} strokeWidth={m.legW} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d={`M 48 346 L 116 344 L 160 338`} stroke={OUTLINE} strokeWidth={m.legW + 8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d={`M 48 346 L 116 344 L 160 338`} stroke={spec.bottomMain} strokeWidth={m.legW} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <ellipse cx="32" cy="336" rx="18" ry="11" fill={spec.shoeMain} stroke={OUTLINE} strokeWidth="3.2" />
          <ellipse cx="44" cy="348" rx="18" ry="11" fill={spec.shoeMain} stroke={OUTLINE} strokeWidth="3.2" />
          {/* Torso comprimido exhalando aire */}
          <path
            d={`M 148 ${312 + exhaleCompress * 0.5} Q 204 ${302 + exhaleCompress} 252 ${314 + exhaleCompress * 0.4} L 254 ${356 - exhaleCompress * 0.3} Q 202 ${364 - exhaleCompress * 0.5} 148 352 Z`}
            fill={spec.topMain}
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <path
            d={`M 152 ${336} L 250 ${340} L 252 ${354} L 150 350 Z`}
            fill={spec.topShadow}
            opacity="0.7"
          />
          {/* Brazo adelantado tirando hacia delante */}
          <path d={`M 234 324 Q 282 312 ${330 + crawlShift} 326`} stroke={OUTLINE} strokeWidth={m.armW + 6} strokeLinecap="round" fill="none" />
          <path d={`M 234 324 Q 282 312 ${330 + crawlShift} 326`} stroke={spec.sleeveColor} strokeWidth={m.armW - 2} strokeLinecap="round" fill="none" />
          <circle cx={330 + crawlShift} cy={326} r="11" fill={handFill} stroke={OUTLINE} strokeWidth="3" />
          {/* Cuello y cabeza tensa mirando al frente (sin casco) */}
          <rect x="246" y="320" width="24" height="22" rx="6" fill={spec.skinShadow} stroke={OUTLINE} strokeWidth="3" />
          <ellipse cx="286" cy="328" rx="30" ry="25" fill={spec.skin} stroke={OUTLINE} strokeWidth="3.8" />
          <path d="M 260 318 C 266 298, 304 298, 312 316 L 298 314 L 284 308 L 270 316 Z" fill={spec.hair} stroke={OUTLINE} strokeWidth="3.2" />
          {/* Ojo tenso y boca exhalando */}
          <ellipse cx="302" cy="324" rx="5.5" ry="6" fill="#f8fafc" stroke={OUTLINE} strokeWidth="2.2" />
          <circle cx="304" cy="324" r="2.3" fill="#090c12" />
          <ellipse cx="304" cy="340" rx="5" ry="4" fill="#450a0a" stroke={OUTLINE} strokeWidth="2" />
          {/* Gota de sudor */}
          <path d="M 284 316 Q 281 324 284 326 Q 287 324 284 316 Z" fill="#cbd5e1" stroke={OUTLINE} strokeWidth="1.4" />
        </g>
      </g>
    );
  }

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g
        transform={`translate(${HUMAN_CENTER_X}, 0) scale(${flipScaleX}, 1) translate(${-HUMAN_CENTER_X}, 0)`}
      >
        <g transform={`translate(${HUMAN_CENTER_X * (1 - m.heightFactor)}, ${childAnchorY}) scale(${m.heightFactor})`}>
          {/* Sombra de contacto firme en FLOOR_Y */}
          {showContactShadow && (
            <ellipse
              cx={cx + (isDeskSeated ? 36 : 0)}
              cy={FLOOR_Y + 3}
              rx={isFloorSeated ? 98 : isDeskSeated ? 96 : 68}
              ry={14}
              fill="#02040a"
              opacity="0.58"
            />
          )}

          {/* Piernas */}
          {renderLegs()}

          {/* Torso */}
          {renderTorso()}

          {/* Cuello firmemente insertado entre torso y cabeza */}
          <rect
            x={headCenterX - m.neckW / 2}
            y={neckY - 12}
            width={m.neckW}
            height={32}
            rx={6}
            fill={spec.skinShadow}
            stroke={OUTLINE}
            strokeWidth="3.4"
          />

          {/* Orejas */}
          <ellipse cx={headCenterX - 36} cy={headCenterY + 4} rx="7" ry="11" fill={spec.skinShadow} stroke={OUTLINE} strokeWidth="3" />
          <ellipse cx={headCenterX + 36} cy={headCenterY + 4} rx="7" ry="11" fill={spec.skin} stroke={OUTLINE} strokeWidth="3" />

          {/* Cabeza */}
          <path d={headPath} fill={spec.skin} stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
          {/* Sombra mejilla 2.5D */}
          <path
            d={`M ${headCenterX - 34} ${headCenterY - 8} L ${headCenterX - 18} ${headCenterY - 8} L ${headCenterX - 20} ${headCenterY + 36} L ${headCenterX - 32} ${headCenterY + 20} Z`}
            fill={spec.skinShadow}
            opacity="0.55"
          />
          {rimLightColor && (
            <path
              d={`M ${headCenterX + 33} ${headCenterY - 16} L ${headCenterX + 33} ${headCenterY + 20}`}
              stroke={rimLightColor}
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.78"
            />
          )}

          {/* Rostro y cabello */}
          {renderFace()}
          {renderHair()}

          {/* Casco de espeleología con linterna frontal y cono de luz real (Ted, B, Joe) */}
          {spec.hasHelmet && !hideHelmet && !isCrawling && (
            <g>
              {/* Cono de luz real de la linterna frontal con degradado suave Studio Grade */}
              {spec.hasHeadlamp && !headlampOff && !spectral && (
                <g opacity="0.88">
                  <defs>
                    <linearGradient id={`beamGrad-${preset}`} x1="0%" y1="50%" x2="100%" y2="50%">
                      <stop offset="0%" stopColor={spec.headlampBeamColor ?? "#fde68a"} stopOpacity="0.46" />
                      <stop offset="55%" stopColor={spec.headlampBeamColor ?? "#fde68a"} stopOpacity="0.18" />
                      <stop offset="100%" stopColor={spec.headlampBeamColor ?? "#fde68a"} stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points={`${headCenterX + 40},${headCenterY - 30} ${headCenterX + 340},${headCenterY - 128} ${headCenterX + 340},${headCenterY + 96}`}
                    fill={`url(#beamGrad-${preset})`}
                  />
                </g>
              )}
              {/* Carcasa 2.5D del casco */}
              <path
                d={`M ${headCenterX - 44} ${headCenterY - 16} C ${headCenterX - 44} ${headCenterY - 68}, ${headCenterX + 44} ${headCenterY - 68}, ${headCenterX + 44} ${headCenterY - 16} L ${headCenterX + 50} ${headCenterY - 12} Q ${headCenterX} ${headCenterY - 22} ${headCenterX - 48} ${headCenterY - 12} Z`}
                fill={spec.helmetColor ?? "#eab308"}
                stroke={OUTLINE}
                strokeWidth="3.8"
                strokeLinejoin="round"
              />
              {/* Sombra lateral del casco */}
              <path
                d={`M ${headCenterX - 42} ${headCenterY - 16} C ${headCenterX - 42} ${headCenterY - 58}, ${headCenterX - 8} ${headCenterY - 62}, ${headCenterX - 6} ${headCenterY - 20} Z`}
                fill={spec.helmetShadow ?? "#a16207"}
                opacity="0.52"
              />
              {/* Brillo superior del casco */}
              <path
                d={`M ${headCenterX - 18} ${headCenterY - 48} Q ${headCenterX + 6} ${headCenterY - 58} ${headCenterX + 26} ${headCenterY - 42}`}
                stroke="#ffffff"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity="0.45"
                fill="none"
              />
              {/* Correa negra de la linterna */}
              <path
                d={`M ${headCenterX - 43} ${headCenterY - 26} Q ${headCenterX} ${headCenterY - 32} ${headCenterX + 43} ${headCenterY - 26}`}
                stroke="#18181b"
                strokeWidth="6.5"
                fill="none"
              />
              {/* Correa bajo barbilla */}
              <path
                d={`M ${headCenterX - 36} ${headCenterY - 12} Q ${headCenterX - 24} ${headCenterY + 46} ${headCenterX + 4} ${headCenterY + 48}`}
                stroke="#18181b"
                strokeWidth="3.2"
                fill="none"
              />
              {/* Módulo linterna frontal */}
              {spec.hasHeadlamp && (
                <g>
                  <rect x={headCenterX + 26} y={headCenterY - 41} width="18" height="22" rx="4" fill="#27272a" stroke={OUTLINE} strokeWidth="2.8" />
                  <ellipse
                    cx={headCenterX + 42}
                    cy={headCenterY - 30}
                    rx="4.5"
                    ry="8"
                    fill={headlampOff || spectral ? "#475569" : "#fef9c3"}
                    stroke={OUTLINE}
                    strokeWidth="2"
                  />
                  {!headlampOff && !spectral && (
                    <circle cx={headCenterX + 43} cy={headCenterY - 30} r="10" fill={spec.headlampBeamColor ?? "#fde68a"} opacity="0.48" />
                  )}
                </g>
              )}
            </g>
          )}

          {/* Capucha oscura en pose de sabotaje backstage (Scene 6) */}
          {activePose === "hooded_swap_reel" && (
            <g>
              <path
                d={`M ${headCenterX - 48} ${headCenterY + 34} C ${headCenterX - 58} ${headCenterY - 62}, ${headCenterX + 58} ${headCenterY - 62}, ${headCenterX + 48} ${headCenterY + 34} L ${headCenterX + 36} ${headCenterY + 46} L ${headCenterX + 34} ${headCenterY - 12} Q ${headCenterX} ${headCenterY - 34} ${headCenterX - 34} ${headCenterY - 12} L ${headCenterX - 36} ${headCenterY + 46} Z`}
                fill="#14110f"
                stroke={OUTLINE}
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {/* Sombra proyectada sobre frente */}
              <path
                d={`M ${headCenterX - 34} ${headCenterY - 12} Q ${headCenterX} ${headCenterY - 34} ${headCenterX + 34} ${headCenterY - 12} Q ${headCenterX} ${headCenterY - 2} ${headCenterX - 34} ${headCenterY - 12} Z`}
                fill="#070605"
                opacity="0.72"
              />
            </g>
          )}

          {/* Audífonos (en cuello o sobre orejas para presets 2010) */}
          {spec.hasHeadphones === "neck" && (
            <g>
              <path
                d={`M ${headCenterX - 24} ${neckY + 6} Q ${headCenterX} ${neckY + 28} ${headCenterX + 26} ${neckY + 6}`}
                stroke="#18181b"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M ${headCenterX - 24} ${neckY + 6} Q ${headCenterX} ${neckY + 28} ${headCenterX + 26} ${neckY + 6}`}
                stroke="#475569"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
              <rect x={headCenterX - 34} y={neckY - 4} width="16" height="24" rx="7" fill="#1e293b" stroke={OUTLINE} strokeWidth="3" />
              <rect x={headCenterX - 31} y={neckY} width="6" height="16" rx="3" fill="#64748b" />
              <rect x={headCenterX + 18} y={neckY - 4} width="16" height="24" rx="7" fill="#1e293b" stroke={OUTLINE} strokeWidth="3" />
              <rect x={headCenterX + 25} y={neckY} width="6" height="16" rx="3" fill="#64748b" />
            </g>
          )}
          {spec.hasHeadphones === "over_ear" && (
            <g>
              <path
                d={`M ${headCenterX - 42} ${headCenterY + 2} C ${headCenterX - 48} ${headCenterY - 62}, ${headCenterX + 48} ${headCenterY - 62}, ${headCenterX + 42} ${headCenterY + 2}`}
                stroke="#18181b"
                strokeWidth="9"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M ${headCenterX - 42} ${headCenterY + 2} C ${headCenterX - 48} ${headCenterY - 62}, ${headCenterX + 48} ${headCenterY - 62}, ${headCenterX + 42} ${headCenterY + 2}`}
                stroke="#52525b"
                strokeWidth="3.2"
                strokeLinecap="round"
                fill="none"
              />
              <rect x={headCenterX - 50} y={headCenterY - 12} width="16" height="30" rx="7" fill="#27272a" stroke={OUTLINE} strokeWidth="3.2" />
              <rect x={headCenterX - 46} y={headCenterY - 6} width="5" height="18" rx="2.5" fill="#f97316" />
              <rect x={headCenterX + 34} y={headCenterY - 12} width="16" height="30" rx="7" fill="#27272a" stroke={OUTLINE} strokeWidth="3.2" />
              <rect x={headCenterX + 41} y={headCenterY - 6} width="5" height="18" rx="2.5" fill="#f97316" />
            </g>
          )}

          {/* Brazos y props en mano */}
          {renderArms()}
        </g>
      </g>
    </g>
  );
};
