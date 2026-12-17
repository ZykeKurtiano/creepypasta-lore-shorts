# AGENTS.md — Creepypasta Lore Shorts Template (Estándar v12 — Sobreestimulación Controlada de Terror, 100% Vectorial 2.5D Studio Grade, Física Spring Seca, Rayos X Forenses, Chaos -> Snap, Subtítulos con Marco de Evidencia y Cero Shake Global)

Guía maestra reutilizable para producir **YouTube Shorts verticales (1080×1920, 9:16, 30 fps)** de terror psicológico y creepypasta en **animación 2.5D 100% vectorial Studio Grade (SIN `fal.ai`, SIN imágenes realistas IA, SIN personajes PNG, SIN gore explícito)**, con **Stock Vectorial Reutilizable (`src/components/stock/`)**, **escenarios densos de 3 capas**, **cero frames muertos (`0.8–1.5 s`)**, **física `spring` seca**, **Rayos X forenses**, **`Chaos -> Snap`**, **subtítulos con marco de evidencia de 4 nodos**, **CERO screen shake constante** y **audio balanceado sin agudos molestos**.

---

## 1. División de Roles — Estándar v12

- **Gemini (Director visual, diseñador de rigs base 2.5D, ingeniero de mezcla de audio y auditor):**
  - Prepara la rama `feat/short-redmist` desde `main`, `opencode.json` y `.gitignore` (`.prompts/`, `.preview/`, `public/redmist-music.*`), conservando cualquier audio local del usuario.
  - Genera la narración en ElevenLabs (`eleven_v4`, voz masculina grave, envolvente y dramática en español latinoamericano, `speed: 0.96`), extrae timestamps palabra por palabra con `faster-whisper-small`, genera `src/data/transcript.ts` y `src/data/episodeConfig.ts` (7 escenas alineadas a los timestamps reales).
  - Procesa `public/redmist-music.*` (si existe) o sintetiza en Python + `ffmpeg` una pista submarina tensa + clarinete desafinado grave + pulso rítmico oscuro (`public/musica_terror.mp3` normalizada a **`-21 dBFS` RMS**) y los 5 SFX suaves (`public/sfx/*.mp3`, filtro pasa-bajos estricto `<= 2000 Hz`, **`-16 dBFS` RMS**).
  - Diseña/extiende y audita multimodalmente los 4 módulos base en `src/components/stock/`: `HumanBase.tsx`, `RedMistSquidRig.tsx`, `BikiniHorrorWorldRigs.tsx` y `RedMistProps.tsx` mediante `.preview/redmist_humans_check.png` y `.preview/redmist_vip_check.png`.
  - Audita las 7 capturas PNG finales (una por escena) y los niveles de audio (`ffmpeg -af volumedetect`), dispara pulidos si hicieran falta, limpia temporales, renderiza `redmist_lore_short.mp4` (`--crf=18`) y hace commit/push.
- **OpenCode (`deepseek/deepseek-v4-pro`):**
  - Programa de forma 100% automática las 7 escenas densamente decoradas (`src/scenes/*.tsx`), `KineticSubtitles.tsx` (v12 con marco de evidencia), `AudioMaster.tsx`, `VhsPostProcess.tsx` (SIN SHAKE), `SceneTransitions.tsx` y `MainComposition.tsx` en 3 bloques secuenciales.
  - **RESTRICCIÓN ABSOLUTA:** OpenCode tiene estrictamente **PROHIBIDO** modificar, sobreescribir o redibujar cualquier archivo dentro de `src/components/stock/`.

---

## 2. Estándar Visual v12 — Sobreestimulación Controlada de Terror (100% Vectorial 2.5D Studio Grade)

- **Formato:** `1080 × 1920` px (`9:16`), `30 fps`, duración ~105 s (`durationInFrames` = duración exacta de `narracion.mp3` + 45 frames).
- **100% Vectorial 2.5D Studio Grade (SIN `fal.ai`, SIN PNGs, SIN gore explícito):**
  - Queda estrictamente **PROHIBIDO** usar imágenes generadas por `fal.ai`, fotografías realistas o `<Img>` para fondos o personajes.
  - **Profundidad "Studio Grade":** Todos los personajes y props utilizan degradados suaves (`linearGradient` / `radialGradient`), iluminación de borde y un **halo de contraluz (`Backlight Halo`)** detrás del sujeto principal para separarlo del fondo oscuro.
  - **Escenarios Densos de 3 Capas (Cero fondos vacíos — OBLIGATORIO):** Sala de edición de 2005 (consola con VU meters, cintas Betacam, CRT), teatro marino con telón y público, dormitorio nocturno de la casa Moai con ventana ojo de buey, escenario FNF *Mistful Crimson Morning* y archivo documental de crimen real con mesa de luz.
- **Regla de Cero Frames Muertos (Estímulo cada `0.8–1.5 s`):**
  - Ningún elemento principal puede quedarse quieto mientras avanza la voz.
  - Combina siempre una acción física principal sincronizada a `transcript.ts` + micro-vida constante en el fondo (medidores VU de consola, código de tiempo corriendo, burbujas marinas lentas, ceniza/estática sutil, flechas rítmicas, carretes girando).
- **Interacción Física Tangible de Props (`spring` seco y gravedad):**
  - Los objetos no solo hacen *fade*: la cinta Betacam entra a la bandeja con golpe mecánico seco (`stiffness: 260, damping: 18`), el clarinete cae y rebota con gravedad, una **lupa/cursor forense** recorre la línea de tiempo cuadro por cuadro (`FRAME 0412 -> 0417`), los acetatos robados se deslizan sobre una mesa de luz y los íconos de creepypastas explotan en pantalla antes de encajar en cuadrícula (`Chaos -> Snap`).
- **Rayos X Forenses, Cambio de Lente y Macro-Zoom (`clip-path` + cámara continua):**
  - **(a) Escáner forense de Rayos X (`TapeXrayScanner`):** haz escáner atravesando la cinta Betacam de 2005 revelando segmentos de código/metraje inyectado en rojo (`[METRAJE INYECTADO · ORIGEN DESCONOCIDO]`).
  - **(b) Cambio de lente (`lensShift: 0 -> 1`):** transición continua sobre el escenario del teatro marino desde paleta pastel alegre hacia tinte enfermizo desaturado/carmesí (`Red Mist`) con ojos rojos hiperdetallados en el público.
  - **(c) Macro-zoom continuo (`2.6x`):** acercamiento suave sin saltos hacia los ojos inyectados en rojo de Calamardo (`redmist_stare`).
- **Subtítulos Kinéticos con Marco de Evidencia (v12):**
  - Centrados en Zona Segura (`top: 1235 px`, `paddingInline: 90`, `maxWidth: 740`).
  - Las palabras clave de impacto se destacan brevemente dentro de un **recuadro técnico de selección (borde fino con 4 nodos cuadrados en las esquinas en rojo carmesí o blanco CRT)** con `spring` seco sincronizado al milisegundo con `transcript.ts`.
- **Extensión de `HumanBase.tsx` con Variedad Física Real (Sin borrar presets previos):**
  - Conserva todos los presets previos (`player_96`, `zach`, `billy`, `melissa`, `cosbydaf`, `narrator_teen`, `narrator_college`, `adam`, `brian`, `ellie`, `mr_carver`, `dan_tester`, `tom`, `lost_media_user`, `alpha_player_2010`, `streamer_2010`, `connie_mom`, `toby_father`, `lyra_sister`, `dr_oliver`, `leonard_maltin`, `studio_assistant`, `william_gorister`, `joseph_elliot`) y añade `nick_intern_2005` (`slim`) y `lead_editor_2005` (`broad`).
  - Todos comparten constantes rígidas de anclaje (`NECK_Y`, `SHOULDER_X`, `SHOULDER_Y`, `HIP_X`, `HIP_Y`, `FLOOR_Y`) y contacto físico sólido (CERO extremidades despegadas ni personajes flotando).
- **Cero Gore Explícito (Seguro para YouTube):**
  - Los fotogramas ocultos se representan únicamente como **evidencia censurada con barras negras (`[EVIDENCIA CENSURADA]`) y la larga silueta/sombra del fotógrafo** sobre el pavimento.
- **CERO Screen Shake constante (OBLIGATORIO):**
  - **PROHIBIDO** aplicar vibración continua (`translate(sin/cos)` o `rotate(sin)`) a la cámara, a `MainComposition.tsx` ni a `VhsPostProcess.tsx`.
  - `VhsPostProcess.tsx` solo aplica viñeta cinematográfica suave, grano sutil y scanlines al 4% de opacidad.
  - Todo movimiento de cámara ejecuta *zooms* y paneos suaves motivados (`Easing.inOut(Easing.cubic)`).

---

## 3. Reglas de Zonas Seguras para YouTube Shorts (OBLIGATORIO)

Sobre `1080 × 1920` px:
- **Margen superior bloqueado (`15%`):** `y: 0 – 288 px`
- **Margen inferior bloqueado (`25%`):** `y: 1440 – 1920 px`
- **Margen derecho bloqueado (`15%`):** `x: 918 – 1080 px`
- **Respiro izquierdo (`6%`):** `x: 0 – 64 px`
- **Subtítulos Cinéticos (`KineticSubtitles.tsx`):** centrados en `top: 1235 px` (`paddingInline: 90`, `maxWidth: 740`). Ninguna tarjeta, contador, banner ni `ChannelCtaCard` debe invadir `y: 1185 – 1440`.

---

## 4. Audio Seguro, Balanceado y Sin Agudos Molestos

- **`public/narracion.mp3`:** volumen constante `1.0` (ElevenLabs `eleven_v4`, voz masculina grave, envolvente y dramática en español latinoamericano, `speed: 0.96`).
- **`public/musica_terror.mp3`:** `public/redmist-music.*` procesado o pista submarina oscura + notas graves de clarinete desafinado + pulso FNF (~118 s), con hueco vocal (`equalizer=f=2200:t=q:w=1.2:g=-6,highpass=f=60,lowpass=f=5500`) y normalizada a **`-21 dBFS` RMS**.
- **Ducking en `AudioMaster.tsx`:** **`0.14`** mientras habla el narrador ↔ **`0.26`** en pausas (suavizado en 12 frames), con fundido final limpio a `0.0`.
- **SFX suaves (`public/sfx/`):** `tape_deck_insert.mp3`, `clarinet_wrong_note.mp3`, `wind_storm_drone.mp3`, `frame_scrub_click.mp3`, `fnf_crimson_pulse.mp3`. **PROHIBIDO superar `2000 Hz`** (`lowpass=f=2000`), normalizados a **`-16 dBFS` RMS** y disparados en `AudioMaster.tsx` a volumen **`0.22–0.28`**.

---

## 5. Animación Determinista y Verificación

- Todas las animaciones derivan exclusivamente de `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, `spring()`, `Easing` y `random(seed)`. Prohibido `Math.random()`.
- Validar visualmente `.preview/redmist_humans_check.png` y `.preview/redmist_vip_check.png` antes de invocar a OpenCode.
- Validar `npx tsc --noEmit` (0 errores), auditar 7 capturas PNG (una por escena) y niveles de audio (`ffmpeg -af volumedetect`), limpiar `.preview/` y `.prompts/`, y renderizar `redmist_lore_short.mp4` con `--crf=18`.
