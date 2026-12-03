# AGENTS.md — Creepypasta Lore Shorts Template (Estándar v11 — Especial +2 min "La Princesa", 100% Vectorial 2.5D, Escenarios Densos de 3 Capas, Micro-Beats 1.5–2.5s, Humanos Variados, Entidad VIP Low-Poly, Audio Balanceado y Cero Shake)

Guía maestra reutilizable para producir **YouTube Shorts verticales (1080×1920, 9:16, 30 fps)** de terror psicológico y creepypasta en **animación 2.5D 100% vectorial limpia (SIN `fal.ai`, SIN imágenes realistas IA, SIN personajes PNG)**, con **Stock Vectorial Reutilizable (`src/components/stock/`)**, **escenarios densos de 3 capas**, **micro-beats cada 1.5–2.5 s**, **humanos variados con anclajes rígidos**, **entidad VIP low-poly hiperdetallada (`85–125 <path>`)**, **CERO screen shake constante** y **audio balanceado sin agudos molestos**.

---

## 1. División de Roles — Estándar v11

- **Gemini (Director visual, diseñador de rigs base 2.5D, ingeniero de mezcla de audio y auditor):**
  - Prepara la rama `feat/short-laprincesa` desde `main`, `opencode.json` y `.gitignore` (`.prompts/`, `.preview/`, `public/princesa-music.*`), conservando cualquier audio local del usuario.
  - Genera la narración en ElevenLabs (`eleven_v4`, voz masculina grave en español latinoamericano, `speed: 0.96`), extrae timestamps palabra por palabra con `faster-whisper-small`, genera `src/data/transcript.ts` y `src/data/episodeConfig.ts` (8 escenas alineadas a los timestamps reales).
  - Procesa `public/princesa-music.*` (si existe) o sintetiza en Python + `ffmpeg` una pista *dark ambient* melancólica de 64 bits (`public/musica_terror.mp3` normalizada a **`-21 dBFS` RMS**) y los 5 SFX suaves (`public/sfx/*.mp3`, filtro pasa-bajos estricto `<= 2000 Hz`, **`-16 dBFS` RMS**).
  - Diseña/extiende y audita multimodalmente los 4 módulos base en `src/components/stock/`: `HumanBase.tsx`, `ThePrincessRig.tsx`, `PrincessWorldRigs.tsx` y `PrincessHorrorProps.tsx` mediante `.preview/princess_humans_check.png` y `.preview/princess_entity_check.png`.
  - Audita las 8 capturas PNG finales (una por escena) y los niveles de audio (`ffmpeg -af volumedetect`), dispara pulidos si hicieran falta, limpia temporales, renderiza `laprincesa_lore_short.mp4` (`--crf=18`) y hace commit/push.
- **OpenCode (`deepseek/deepseek-v4-pro`):**
  - Programa de forma 100% automática las 8 escenas densamente decoradas (`src/scenes/*.tsx`), `AudioMaster.tsx`, `VhsPostProcess.tsx` (SIN SHAKE), `SceneTransitions.tsx` y `MainComposition.tsx` en 3 bloques secuenciales.
  - **RESTRICCIÓN ABSOLUTA:** OpenCode tiene estrictamente **PROHIBIDO** modificar, sobreescribir o redibujar cualquier archivo dentro de `src/components/stock/`.

---

## 2. Identidad Visual Unificada — Estándar v11 (100% Vectorial 2.5D N64 Horror)

- **Formato:** `1080 × 1920` px (`9:16`), `30 fps`, duración especial ~130–140 s (`durationInFrames` = duración exacta de `narracion.mp3` + 60 frames).
- **100% Vectorial 2.5D (SIN `fal.ai`, SIN PNGs de personajes):**
  - Queda estrictamente **PROHIBIDO** usar imágenes generadas por `fal.ai`, fotografías realistas o `<Img>` para fondos o personajes.
  - Todos los escenarios, interfaces retro (N64, foro dosmilero `THE PRINCESS SOCIETY`, livestream de los 2000), props y personajes se construyen en SVG/CSS vectorial limpio con contornos definidos y sombreado 2.5D (*cel-shaded* / *low-poly* estilizado).
- **Escenarios Densos de 3 Capas (Cero fondos vacíos — OBLIGATORIO):**
  - Cada una de las 8 escenas debe incluir obligatoriamente:
    1. **Fondo:** sala nocturna con lluvia en la ventana, pósters y repisas; Llanura de Hyrule / Bosque Kokiri estilo N64; sótano con pila de cartuchos; cuarto infantil tapizado de dibujos; estudio de desarrollo de los 90 cubierto de bocetos; cuarto de transmisión oscura.
    2. **Plano Medio:** TV CRT, consola N64/GameCube con cables y LED, PC retro con monitor CRT, sofá/cama/piso con cuadernos y crayones, Fuente de las Hadas o cueva roja.
    3. **Primer Plano:** partículas carmesí, aristas de *wireframe* / polígonos rotos, lluvia, polvo, reflejos CRT y viñeta cinematográfica.
- **Micro-Beats cada `1.5–2.5 s` + Transiciones Ancladas a Objetos:**
  - Ningún plano puede permanecer estático: cada sustantivo y giro del guion dispara un evento visual sincronizado con `transcript.ts` (*Macro-Zooms* `2.2x–2.6x`, recuadros de diálogo N64, cambios de expresión, alertas del foro, cameos de distintos juegos) y transiciones limpias ancladas a objetos (entrar al CRT, línea de apagado CRT abriendo monitor PC, hoja de crayón, carpeta de 1998, luz azul de webcam, colapso del foro).
- **Extensión de `HumanBase.tsx` con Variedad Física Real:**
  - Conserva todos los presets previos (`player_96`, `zach`, `billy`, `melissa`, `cosbydaf`) y añade `narrator_teen`, `narrator_college`, `adam`, `brian`, `ellie`, `mr_carver` y `dan_tester` con distinto `bodyType` (`child`, `slim`, `average`, `broad`), `faceShape`, cabello y vestuario.
  - Todos comparten constantes rígidas de anclaje (`NECK_Y`, `SHOULDER_X`, `SHOULDER_Y`, `HIP_X`, `HIP_Y`, `FLOOR_Y`) y se apoyan físicamente en suelo, silla o sofá con sombra de contacto (CERO extremidades despegadas ni personajes flotando).
- **Entidad VIP Compleja (`85–125 <path>`):**
  - `ThePrincessRig`: figura femenina *low-poly* de N64 sin terminar, cabello rojo facetado, vestido largo blanco sin texturas con sutiles aristas *wireframe*, polígonos inferiores translúcidos y cabeza en blanco sin ojos ni boca, con modos `tpose_float`, `glitch_vibrate`, `boss_red_particles` y `camera_stare`.
  - `PrincessWorldRigs`: `HeroLinkRig` (con `textureDrain` `0 -> 1`), `KokiriNpcRow`, `MultiGameCameos` (Mega Man Legends, Pokémon `000`, torreta de Portal `"TE VEO"`) y `CaveAmalgamRig`.
- **CERO Screen Shake constante (OBLIGATORIO):**
  - **PROHIBIDO** aplicar vibración continua (`translate(sin/cos)` o `rotate(sin)`) a la cámara, a `MainComposition.tsx` ni a `VhsPostProcess.tsx`.
  - Todo movimiento de cámara ejecuta *zooms* y paneos suaves motivados (`Easing.inOut(Easing.cubic)`).

---

## 3. Reglas de Zonas Seguras para YouTube Shorts (OBLIGATORIO)

Sobre `1080 × 1920` px:
- **Margen superior bloqueado (`15%`):** `y: 0 – 288 px`
- **Margen inferior bloqueado (`25%`):** `y: 1440 – 1920 px`
- **Margen derecho bloqueado (`15%`):** `x: 918 – 1080 px`
- **Respiro izquierdo (`6%`):** `x: 0 – 64 px`
- **Subtítulos Cinéticos (`KineticSubtitles.tsx`):** centrados en `top: 1235 px` (`paddingInline: 90`, `maxWidth: 740`). Ningún diálogo N64, banner del foro, chat de livestream ni texto clave debe invadir `y: 1185 – 1440`.

---

## 4. Audio Seguro, Balanceado y Sin Agudos Molestos

- **`public/narracion.mp3`:** volumen constante `1.0` (ElevenLabs `eleven_v4`, voz masculina grave en español latinoamericano, `speed: 0.96`).
- **`public/musica_terror.mp3`:** `public/princesa-music.*` procesado o *dark ambient* melancólico de 64 bits sintetizado en Python (~145 s), con hueco vocal (`equalizer=f=2200:t=q:w=1.2:g=-6,highpass=f=60,lowpass=f=5500`) y normalizada a **`-21 dBFS` RMS**.
- **Ducking en `AudioMaster.tsx`:** **`0.14`** mientras habla el narrador ↔ **`0.26`** en pausas (suavizado en 12 frames), con fundido final limpio a `0.0`.
- **SFX suaves (`public/sfx/`):** `n64_power_click.mp3`, `redead_drone.mp3`, `glitch_polygon.mp3`, `gamecube_whine.mp3`, `forum_hijack_boom.mp3`. **PROHIBIDO superar `2000 Hz`** (`lowpass=f=2000`), normalizados a **`-16 dBFS` RMS** y disparados en `AudioMaster.tsx` a volumen **`0.22–0.28`**.

---

## 5. Animación Determinista y Verificación

- Todas las animaciones derivan exclusivamente de `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, `spring()`, `Easing` y `random(seed)`. Prohibido `Math.random()`.
- Validar visualmente `.preview/princess_humans_check.png` y `.preview/princess_entity_check.png` antes de invocar a OpenCode.
- Validar `npx tsc --noEmit` (0 errores), auditar 8 capturas PNG (una por escena) y niveles de audio (`ffmpeg -af volumedetect`), limpiar `.preview/` y `.prompts/`, y renderizar `laprincesa_lore_short.mp4` con `--crf=18`.
