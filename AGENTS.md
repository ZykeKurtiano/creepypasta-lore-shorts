# AGENTS.md — Creepypasta Lore Shorts Template (Estándar v12 — Abandoned by Disney, ~105s, Sobreestimulación Controlada de Terror, 100% Vectorial 2.5D Studio Grade, Física Spring Seca, Cambio de Lente Foto-Negativo, Escáner Forense de Evidencia, Chaos -> Snap, Subtítulos con Marco de Evidencia y Cero Shake Global)

Guía maestra reutilizable para producir **YouTube Shorts verticales (1080×1920, 9:16, 30 fps)** de terror psicológico y creepypasta en **animación 2.5D 100% vectorial Studio Grade (SIN `fal.ai`, SIN imágenes realistas IA, SIN personajes PNG, SIN gore explícito)**, con **Stock Vectorial Reutilizable (`src/components/stock/`)**, **escenarios densos de 3 capas**, **cero frames muertos (`0.8–1.5 s`)**, **física `spring` seca**, **cambio de lente Foto-Negativo**, **escáner forense de evidencia**, **`Chaos -> Snap`**, **subtítulos con marco de evidencia de 4 nodos**, **CERO screen shake constante** y **audio balanceado sin agudos molestos**.

---

## 1. División de Roles — Estándar v12

- **Gemini (Director visual, diseñador de rigs base 2.5D, ingeniero de mezcla de audio y auditor):**
  - Prepara la rama `feat/short-abandoned-disney` desde `main`, `opencode.json` y `.gitignore` (`.prompts/`, `.preview/`, `public/abandoned-music.*`), conservando cualquier audio local del usuario.
  - Genera la narración en ElevenLabs (`eleven_v4`, voz masculina grave, envolvente y dramática en español latinoamericano, `speed: 0.96`), extrae timestamps palabra por palabra con `faster-whisper-small`, genera `src/data/transcript.ts` y `src/data/episodeConfig.ts` (7 escenas alineadas a los timestamps reales).
  - Procesa `public/abandoned-music.*` (si existe) o sintetiza en Python + `ffmpeg` una pista sombría de carrusel/vinilo antiguo desafinado + eco de edificio vacío que evoluciona a pulso de suspenso policial (`public/musica_terror.mp3` normalizada a **`-21 dBFS` RMS**) y los 5 SFX suaves (`public/sfx/*.mp3`, filtro pasa-bajos estricto `<= 2000 Hz`, **`-16 dBFS` RMS**).
  - Diseña/extiende y audita multimodalmente los 4 módulos base en `src/components/stock/`: `HumanBase.tsx`, `PhotoNegativeMickeyRig.tsx`, `AbandonedParkWorldRigs.tsx` y `AbandonedDisneyProps.tsx` mediante `.preview/abd_humans_check.png` y `.preview/abd_vip_check.png`.
  - Audita las 7 capturas PNG finales (una por escena) y los niveles de audio (`ffmpeg -af volumedetect`), dispara pulidos si hicieran falta, limpia temporales, renderiza `abandoned_disney_lore_short.mp4` (`--crf=18`) y hace commit/push.
- **OpenCode (`deepseek/deepseek-v4-pro`):**
  - Programa de forma 100% automática las 7 escenas densamente decoradas (`src/scenes/*.tsx`), `KineticSubtitles.tsx` (v12 con marco de evidencia), `AudioMaster.tsx`, `VhsPostProcess.tsx` (SIN SHAKE), `SceneTransitions.tsx` y `MainComposition.tsx` en 3 bloques secuenciales.
  - **RESTRICCIÓN ABSOLUTA:** OpenCode tiene estrictamente **PROHIBIDO** modificar, sobreescribir o redibujar cualquier archivo dentro de `src/components/stock/`.

---

## 2. Estándar Visual v12 — Sobreestimulación Controlada de Terror (100% Vectorial 2.5D Studio Grade)

- **Formato:** `1080 × 1920` px (`9:16`), `30 fps`, ~105 s (`durationInFrames` = duración exacta de `narracion.mp3` + 45 frames).
- **100% Vectorial 2.5D Studio Grade (SIN `fal.ai`, SIN PNGs, SIN gore explícito):**
  - Queda estrictamente **PROHIBIDO** usar imágenes generadas por `fal.ai`, fotografías realistas o `<Img>` para fondos o personajes.
  - **Profundidad "Studio Grade":** Todos los personajes y props utilizan degradados suaves (`linearGradient` / `radialGradient`), **halo de contraluz (`Backlight Halo`)** detrás de las botargas para despegarlas de la penumbra y escenarios densos de 3 capas (entrada selvática de *Mowgli's Palace*, pasillo y camerino *Character Prep 1*, sala de cámaras *FNaTI*, sótano con tocadiscos de *Treasure Island*, comisaría y foto de fiesta infantil).
- **Regla de Cero Frames Muertos (Estímulo cada `0.8–1.5 s`):**
  - Ningún elemento principal puede quedarse quieto mientras avanza la voz.
  - Combina siempre una acción física principal sincronizada a `transcript.ts` + micro-vida constante en el fondo (enredaderas balanceándose, motas de polvo en el haz de la linterna, aguja y disco girando en el tocadiscos, indicador `REC 2007` parpadeando, hojas cayendo, luces policiales lejanas).
- **Interacción Física Tangible de Props (`spring` seco y gravedad):**
  - Los objetos no solo hacen *fade*: sellos rojos de **`[REGISTRO BORRADO]`** / **`[ARCHIVO ELIMINADO]`** caen golpeando folletos del resort; la puerta metálica de **`CHARACTER PREP 1`** se abre pesadamente revelando la pared pintada; la **palanca metálica** rompe físicamente un candado oxidado que cae por gravedad; la aguja del **tocadiscos** aterriza soltando ondas sonoras visibles; un calendario salta **`2007 -> 2012`** y un **smartphone** vibra en primer plano abriendo una notificación con la foto del cumpleaños.
- **Cambio de Lente Foto-Negativo, Rayos X y Macro-Zoom (`clip-path` + cámara continua):**
  - **(a) Barrido de inversión Foto-Negativa:** transforma la sala oscura en una paleta invertida cian/azul/amarillo ácido al revelar a `Photo-Negative Mickey`.
  - **(b) Escáner de cámara de vigilancia (`FNaTI`):** múltiples monitores CRT en cuadrícula **`Chaos -> Snap`** (`CAM 01` a `CAM 04`).
  - **(c) Macro-zoom forense (`2.5–2.6x`):** lupa forense sobre la foto del cumpleaños enfocando la boca completamente negra de la botarga pálida al fondo.
- **Subtítulos Kinéticos con Marco de Evidencia (v12):**
  - Centrados en Zona Segura (`top: 1235 px`, `paddingInline: 90`, `maxWidth: 740`).
  - Las palabras clave de impacto (`MOWGLI'S PALACE`, `CHARACTER PREP 1`, `PHOTO-NEGATIVE`, `AMARILLO`, `POR DIOS`, `2007`, `BOCA NEGRA`, `2012`) se destacan brevemente dentro de un **recuadro técnico de selección de 4 nodos en las esquinas** (cian negativo, amarillo o rojo) con `spring` seco sincronizado al milisegundo con `transcript.ts`.
- **Extensión de `HumanBase.tsx`, Cero Gore Explícito y Cero Shake:**
  - Conserva todos los presets previos en `stock` y añade `urbex_explorer` (`average`), `steven_jared` (`slim`) y `officer_mclochlainn` (`broad`) con anclajes rígidos (`NECK_Y`, `SHOULDER_X`, `SHOULDER_Y`, `HIP_X`, `HIP_Y`, `FLOOR_Y`) y contacto físico sólido.
  - Cualquier hallazgo del *retake* policial se representa únicamente con sombras forenses y cinta policial amarilla (seguro para YouTube, CERO gore explícito).
  - **CERO Screen Shake constante (OBLIGATORIO):** **PROHIBIDO** aplicar vibración continua (`translate(sin/cos)` o `rotate(sin)`) a la cámara, a `MainComposition.tsx` ni a `VhsPostProcess.tsx`. `VhsPostProcess.tsx` solo aplica viñeta cinematográfica suave, grano sutil y scanlines al 4%.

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
- **`public/musica_terror.mp3`:** `public/abandoned-music.*` procesado o pista sombría de vinilo/carrusel abandonado desafinado + pads graves y pulso policial, con hueco vocal (`equalizer=f=2200:t=q:w=1.2:g=-6,highpass=f=60,lowpass=f=5500`) y normalizada a **`-21 dBFS` RMS**.
- **Ducking en `AudioMaster.tsx`:** **`0.14`** mientras habla el narrador ↔ **`0.26`** en pausas (suavizado en 12 frames), con fundido final limpio a `0.0`.
- **SFX suaves (`public/sfx/`):** `heavy_door_creak.mp3`, `negative_invert_boom.mp3`, `padlock_crowbar_snap.mp3`, `vinyl_needle_crackle.mp3`, `phone_photo_ping.mp3`. **PROHIBIDO superar `2000 Hz`** (`lowpass=f=2000`), normalizados a **`-16 dBFS` RMS** y disparados en `AudioMaster.tsx` a volumen **`0.22–0.28`**.

---

## 5. Animación Determinista y Verificación

- Todas las animaciones derivan exclusivamente de `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, `spring()`, `Easing` y `random(seed)`. Prohibido `Math.random()`.
- Validar visualmente `.preview/abd_humans_check.png` y `.preview/abd_vip_check.png` antes de invocar a OpenCode.
- Validar `npx tsc --noEmit` (0 errores), auditar 7 capturas PNG (una por escena, verificando `ChannelCtaCard` en Escena 7) y niveles de audio (`ffmpeg -af volumedetect`), limpiar `.preview/` y `.prompts/`, y renderizar `abandoned_disney_lore_short.mp4` con `--crf=18`.
