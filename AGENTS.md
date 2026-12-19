# AGENTS.md — Creepypasta Lore Shorts Template (Estándar v12 — Especial ~2:12 min, Sobreestimulación Controlada de Terror, 100% Vectorial 2.5D Studio Grade, Física Spring Seca, Rayos X Subterráneos, Chaos -> Snap, Cambio de Lente a Glow Stick Verde, Subtítulos con Marco de Evidencia y Cero Shake Global)

Guía maestra reutilizable para producir **YouTube Shorts verticales (1080×1920, 9:16, 30 fps)** de terror psicológico y creepypasta en **animación 2.5D 100% vectorial Studio Grade (SIN `fal.ai`, SIN imágenes realistas IA, SIN personajes PNG, SIN gore explícito)**, con **Stock Vectorial Reutilizable (`src/components/stock/`)**, **escenarios densos de 3 capas**, **cero frames muertos (`0.8–1.5 s`)**, **física `spring` seca**, **Rayos X Subterráneos / Blueprint**, **`Chaos -> Snap`**, **cambio de lente a `glow stick` verde**, **subtítulos con marco de evidencia de 4 nodos**, **CERO screen shake constante** y **audio balanceado sin agudos molestos**.

---

## 1. División de Roles — Estándar v12

- **Gemini (Director visual, diseñador de rigs base 2.5D, ingeniero de mezcla de audio y auditor):**
  - Prepara la rama `feat/short-tedcaver` desde `main`, `opencode.json` y `.gitignore` (`.prompts/`, `.preview/`, `public/tedcaver-music.*`), conservando cualquier audio local del usuario.
  - Genera la narración en ElevenLabs (`eleven_v4`, voz masculina grave, envolvente y dramática en español latinoamericano, `speed: 0.96`), extrae timestamps palabra por palabra con `faster-whisper-small`, genera `src/data/transcript.ts` y `src/data/episodeConfig.ts` (8 escenas alineadas a los timestamps reales).
  - Procesa `public/tedcaver-music.*` (si existe) o sintetiza en Python + `ffmpeg` una pista *subterranean dark ambient* con drones minerales graves, eco lento de gotas de agua y brisa subterránea (`public/musica_terror.mp3` normalizada a **`-21 dBFS` RMS**) y los 5 SFX suaves (`public/sfx/*.mp3`, filtro pasa-bajos estricto `<= 2000 Hz`, **`-16 dBFS` RMS**).
  - Diseña/extiende y audita multimodalmente los 4 módulos base en `src/components/stock/`: `HumanBase.tsx`, `CaveCrossSectionRig.tsx`, `FloydTombWorldRigs.tsx` y `TedCaverProps.tsx` mediante `.preview/ted_humans_check.png` y `.preview/ted_cave_check.png`.
  - Audita las 8 capturas PNG finales (una por escena) y los niveles de audio (`ffmpeg -af volumedetect`), dispara pulidos si hicieran falta, limpia temporales, renderiza `tedcaver_lore_short.mp4` (`--crf=18`) y hace commit/push.
- **OpenCode (`deepseek/deepseek-v4-pro`):**
  - Programa de forma 100% automática las 8 escenas densamente decoradas (`src/scenes/*.tsx`), `KineticSubtitles.tsx` (v12 con marco de evidencia), `AudioMaster.tsx`, `VhsPostProcess.tsx` (SIN SHAKE), `SceneTransitions.tsx` y `MainComposition.tsx` en 3 bloques secuenciales.
  - **RESTRICCIÓN ABSOLUTA:** OpenCode tiene estrictamente **PROHIBIDO** modificar, sobreescribir o redibujar cualquier archivo dentro de `src/components/stock/`.

---

## 2. Estándar Visual v12 — Sobreestimulación Controlada de Terror (100% Vectorial 2.5D Studio Grade)

- **Formato:** `1080 × 1920` px (`9:16`), `30 fps`, especial de ~130–140 s (`durationInFrames` = duración exacta de `narracion.mp3` + 60 frames).
- **100% Vectorial 2.5D Studio Grade (SIN `fal.ai`, SIN PNGs, SIN gore explícito):**
  - Queda estrictamente **PROHIBIDO** usar imágenes generadas por `fal.ai`, fotografías realistas o `<Img>` para fondos o personajes.
  - **Profundidad "Studio Grade":** Todos los personajes y props utilizan degradados suaves (`linearGradient` / `radialGradient`), *Backlight Halo* o conos de luz reales (linterna frontal de casco, flash desechable Kodak, *glow stick* verde `#3dff7a`) recortando siluetas contra roca caliza oscura (`#141216`, `#2c2624`, `#5a4d45`) y escenarios densos de 3 capas.
- **Regla de Cero Frames Muertos (Estímulo cada `0.8–1.5 s`):**
  - Ningún elemento principal puede quedarse quieto mientras avanza la voz.
  - Combina siempre una acción física principal sincronizada a `transcript.ts` + micro-vida constante en segundo/primer plano (polvo flotando en el haz del casco, gotas de agua cayendo, corrientes de aire frío, fechas del diario avanzando, brújula/profundímetro moviéndose, chispas de broca y partículas verdosas del *glow stick*).
- **Interacción Física Tangible de Props (`spring` seco y gravedad):**
  - Los objetos no solo hacen *fade*: el taladro vibra y suelta esquirlas de piedra que caen con gravedad en un montón creciente; unas **cotas técnicas animadas (`20 cm`)** comprimen la silueta de Ted exhalando en *La Tumba de Floyd*; piedras caen formando una barricada en el túnel; un rollo/cámara Kodak de 2001 explota en cuadrícula (`Chaos -> Snap`) dejando en blanco las fotos de la cámara secreta; una **barra luminosa verde (`glow stick`)** se quiebra, se ilumina y vuela en arco parabólico tras la roca redonda; la navaja de B corta una cuerda tensada que sale disparada al vacío.
- **Rayos X Subterráneos, Cambio de Lente y Macro-Zoom (`clip-path` + cámara continua):**
  - **(a) Corte transversal estilo Blueprint / Rayos X (`MysteryCaveBlueprint`):** desciende desde el árbol de anclaje por el pozo de `15m` hasta el agujero del tamaño de un puño, el estrechamiento de `20 cm`, la Sala Grande y el pasaje a `45°`.
  - **(b) Cambio de lente dramático (`lightMode`):** transición continua pasando de luz cálida de linterna frontal (`headlamp`) -> **apagón total (`pitch_black`)** -> **iluminación verde química de `glow stick` (`glowstick_green`)** sobre la misma cámara subterránea.
  - **(c) Macro-zoom inmersivo (`2.5–2.6x`):** acercamiento suave sin saltos saliendo de la grieta de `20 cm` y hacia la fisura recién abierta de `45°` bajo la roca movida.
- **Subtítulos Kinéticos con Marco de Evidencia (v12):**
  - Centrados en Zona Segura (`top: 1235 px`, `paddingInline: 90`, `maxWidth: 740`).
  - Las palabras clave de impacto (`20 CM`, `2001`, `TUMBA DE FLOYD`, `GRITO`, `EN BLANCO`, `SE MOVIÓ`, `45°`, `LA CUERDA`) se encuadran brevemente con un **recuadro técnico de selección (borde fino con 4 nodos cuadrados en las esquinas en ámbar/verde/rojo)** con `spring` seco sincronizado al milisegundo con `transcript.ts`.
- **Extensión de `HumanBase.tsx` con Variedad Física Real (Sin borrar presets previos):**
  - Conserva todos los presets previos en `main`/`stock` y añade `ted_caver` (`average`), `b_partner` (`broad`) y `joe_caver` (`slim`).
  - Todos comparten constantes rígidas de anclaje (`NECK_Y`, `SHOULDER_X`, `SHOULDER_Y`, `HIP_X`, `HIP_Y`, `FLOOR_Y`) y contacto físico sólido (CERO extremidades despegadas ni personajes flotando).
- **CERO Screen Shake constante (OBLIGATORIO):**
  - **PROHIBIDO** aplicar vibración continua (`translate(sin/cos)` o `rotate(sin)`) a la cámara, a `MainComposition.tsx` ni a `VhsPostProcess.tsx`.
  - `VhsPostProcess.tsx` solo aplica viñeta cavernosa profunda, grano sutil y scanlines mínimas al 3% de opacidad.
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
- **`public/musica_terror.mp3`:** `public/tedcaver-music.*` procesado o pista *subterranean dark ambient* (~148 s, drones minerales graves, eco lento de gotas de agua en caverna y brisa subterránea filtrada), con hueco vocal (`equalizer=f=2200:t=q:w=1.2:g=-6,highpass=f=60,lowpass=f=5500`) y normalizada a **`-21 dBFS` RMS**.
- **Ducking en `AudioMaster.tsx`:** **`0.14`** mientras habla el narrador ↔ **`0.26`** en pausas (suavizado en 12 frames), con fundido final limpio a `0.0`.
- **SFX suaves (`public/sfx/`):** `drill_rock_chip.mp3`, `stone_scrape_deep.mp3`, `cave_echo_scream.mp3`, `glowstick_crack.mp3`, `rope_snap_whip.mp3`. **PROHIBIDO superar `2000 Hz`** (`lowpass=f=2000`), normalizados a **`-16 dBFS` RMS** y disparados en `AudioMaster.tsx` a volumen **`0.22–0.28`**.

---

## 5. Animación Determinista y Verificación

- Todas las animaciones derivan exclusivamente de `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, `spring()`, `Easing` y `random(seed)`. Prohibido `Math.random()`.
- Validar visualmente `.preview/ted_humans_check.png` y `.preview/ted_cave_check.png` antes de invocar a OpenCode.
- Validar `npx tsc --noEmit` (0 errores), auditar 8 capturas PNG (una por escena) y niveles de audio (`ffmpeg -af volumedetect`), limpiar `.preview/` y `.prompts/`, y renderizar `tedcaver_lore_short.mp4` con `--crf=18`.
