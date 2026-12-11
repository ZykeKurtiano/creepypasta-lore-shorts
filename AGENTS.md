# AGENTS.md — Creepypasta Lore Shorts Template (Estándar v11 — Herobrine, 100% Vectorial 2.5D Minecraft Alpha Horror, Escenarios Densos de 3 Capas, Micro-Beats 1.5–2.5s, Humanos Variados, Rigs VIP Volumétricos, Audio Balanceado y Cero Shake)

Guía maestra reutilizable para producir **YouTube Shorts verticales (1080×1920, 9:16, 30 fps)** de terror psicológico y creepypasta en **animación 2.5D 100% vectorial limpia (SIN `fal.ai`, SIN imágenes realistas IA, SIN personajes PNG)**, con **Stock Vectorial Reutilizable (`src/components/stock/`)**, **escenarios densos de 3 capas**, **micro-beats cada 1.5–2.5 s**, **humanos variados con anclajes rígidos**, **entidades cúbicas VIP volumétricas 2.5D (`85–125 <path>`)**, **CERO screen shake constante** y **audio balanceado sin agudos molestos**.

---

## 1. División de Roles — Estándar v11

- **Gemini (Director visual, diseñador de rigs base 2.5D, ingeniero de mezcla de audio y auditor):**
  - Prepara la rama `feat/short-herobrine` desde `main`, `opencode.json` y `.gitignore` (`.prompts/`, `.preview/`, `public/herobrine-music.*`), conservando cualquier audio local del usuario.
  - Genera la narración en ElevenLabs (`eleven_v4`, voz masculina grave en español latinoamericano, `speed: 0.96`), extrae timestamps palabra por palabra con `faster-whisper-small`, genera `src/data/transcript.ts` y `src/data/episodeConfig.ts` (7 escenas alineadas a los timestamps reales).
  - Procesa `public/herobrine-music.*` (si existe) o sintetiza en Python + `ffmpeg` una pista minimalista de piano melancólico/pad *dark ambient* estilo Minecraft nocturno (`public/musica_terror.mp3` normalizada a **`-21 dBFS` RMS**) y los 5 SFX suaves (`public/sfx/*.mp3`, filtro pasa-bajos estricto `<= 2000 Hz`, **`-16 dBFS` RMS**).
  - Diseña/extiende y audita multimodalmente los 4 módulos base en `src/components/stock/`: `HumanBase.tsx`, `HerobrineRig.tsx`, `MinecraftWorldRigs.tsx` y `HerobrineProps.tsx` mediante `.preview/herobrine_humans_check.png` y `.preview/herobrine_world_check.png`.
  - Audita las 7 capturas PNG finales (una por escena) y los niveles de audio (`ffmpeg -af volumedetect`), dispara pulidos si hicieran falta, limpia temporales, renderiza `herobrine_lore_short.mp4` (`--crf=18`) y hace commit/push.
- **OpenCode (`deepseek/deepseek-v4-pro`):**
  - Programa de forma 100% automática las 7 escenas densamente decoradas (`src/scenes/*.tsx`), `AudioMaster.tsx`, `VhsPostProcess.tsx` (SIN SHAKE), `SceneTransitions.tsx` y `MainComposition.tsx` en 3 bloques secuenciales.
  - **RESTRICCIÓN ABSOLUTA:** OpenCode tiene estrictamente **PROHIBIDO** modificar, sobreescribir o redibujar cualquier archivo dentro de `src/components/stock/`.

---

## 2. Identidad Visual Unificada — Estándar v11 (100% Vectorial 2.5D Minecraft Alpha Horror)

- **Formato:** `1080 × 1920` px (`9:16`), `30 fps`, duración ~95 s (`durationInFrames` = duración exacta de `narracion.mp3` + 45 frames).
- **100% Vectorial 2.5D Minecraft Alpha (SIN `fal.ai`, SIN PNGs de personajes):**
  - Queda estrictamente **PROHIBIDO** usar imágenes generadas por `fal.ai`, fotografías realistas o `<Img>` para fondos o personajes.
  - Todos los escenarios, bloques con perspectiva 2.5D (cara frontal + lateral + superior sombreada), niebla volumétrica en capas, interfaces de 2010 y personajes se construyen en SVG/CSS vectorial limpio.
- **Escenarios Densos de 3 Capas (Cero fondos vacíos — OBLIGATORIO):**
  - Cada una de las 7 escenas debe incluir obligatoriamente:
    1. **Fondo:** cuarto nocturno de 2010 con pósters, estantes, ventana y escritorio; colinas verdes retro de Minecraft Alpha con nubes cuadradas y muro de niebla gris espesa; cavernas con vetas de carbón/piedra; océano azul con cielo nublado; bosque sombrío.
    2. **Plano Medio:** PC de 2010 con monitor, teclado y mouse; árboles sin hojas; túneles `2x2` excavados; pirámide de arena escalonada; sala oculta con cuadro y lava.
    3. **Primer Plano:** bancos de niebla en movimiento lento, partículas de ceniza/antorchas de redstone, HUD de Minecraft Alpha y viñeta sutil.
- **Micro-Beats cada `1.5–2.5 s` + Transiciones Ancladas a Objetos:**
  - Ningún plano puede permanecer estático: cada sustantivo y giro del guion dispara un evento visual sincronizado con `transcript.ts` (*Macro-Zooms* `2.2x–2.6x`, recuadros de foro 2010, alertas de `POST DELETED`, lista de *changelogs* de Mojang, coordenadas de semilla) y transiciones físicas limpias (entrar al monitor, barrido de banco de niebla gris, apertura de puerta tras un cuadro, caída por túnel `2x2`).
- **Extensión de `HumanBase.tsx` con Variedad Física Real (Sin borrar presets previos):**
  - Conserva todos los presets previos (`player_96`, `zach`, `billy`, `melissa`, `cosbydaf`, `narrator_teen`, `narrator_college`, `adam`, `brian`, `ellie`, `mr_carver`, `dan_tester`, `tom`, `lost_media_user`) y añade `alpha_player_2010` (`average`, hoodie gris-oscuro con audífonos, poses `sit_pc_playing` y `sit_pc_chilled`) y `streamer_2010` (`broad`, gorra/lentes frente a micrófono de escritorio).
  - Todos comparten constantes rígidas de anclaje (`NECK_Y`, `SHOULDER_X`, `SHOULDER_Y`, `HIP_X`, `HIP_Y`, `FLOOR_Y`) y se apoyan físicamente en suelo, silla o mueble con sombra de contacto (CERO extremidades despegadas ni personajes flotando).
- **Entidad VIP Volumétrica 2.5D (`85–125 <path>`):**
  - `HerobrineRig` (`90–125 <path>`) y `StevePlayerRig` (`65–100 <path>`) se construyen como figuras cúbicas 2.5D con volumen real (caras frontales + planos laterales sombreados + biseles superiores + textura de píxeles estilizada en cabello/camisa/pantalón, *rim light* frío y resplandor volumétrico en los ojos blancos), nunca rectángulos planos simples.
  - `MinecraftWorldRigs.tsx` incluye además `AlphaFogLandscape` y `HerobrineAnomalies` (`Tunnel2x2`, `OceanSandPyramid`, `LeaflessForest`, `BrocraftLavaRoom`).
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
- **Subtítulos Cinéticos (`KineticSubtitles.tsx`):** centrados en `top: 1235 px` (`paddingInline: 90`, `maxWidth: 740`). Ningún HUD de Minecraft Alpha, banner de foro (`[POST DELETED]`, `STOP`, `404`), changelog ni tarjeta técnica debe invadir `y: 1185 – 1440`.

---

## 4. Audio Seguro, Balanceado y Sin Agudos Molestos

- **`public/narracion.mp3`:** volumen constante `1.0` (ElevenLabs `eleven_v4`, voz masculina grave en español latinoamericano, `speed: 0.96`).
- **`public/musica_terror.mp3`:** `public/herobrine-music.*` procesado o piano melancólico minimalista + pads *dark ambient* sintetizados en Python (~108 s), con hueco vocal (`equalizer=f=2200:t=q:w=1.2:g=-6,highpass=f=60,lowpass=f=5500`) y normalizada a **`-21 dBFS` RMS**.
- **Ducking en `AudioMaster.tsx`:** **`0.14`** mientras habla el narrador ↔ **`0.26`** en pausas (suavizado en 12 frames), con fundido final limpio a `0.0`.
- **SFX suaves (`public/sfx/`):** `cave_ambient_chime.mp3`, `stone_step_dig.mp3`, `forum_pm_ping.mp3`, `lava_door_reveal.mp3`, `fog_vanish_whoosh.mp3`. **PROHIBIDO superar `2000 Hz`** (`lowpass=f=2000`), normalizados a **`-16 dBFS` RMS** y disparados en `AudioMaster.tsx` a volumen **`0.22–0.28`**.

---

## 5. Animación Determinista y Verificación

- Todas las animaciones derivan exclusivamente de `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, `spring()`, `Easing` y `random(seed)`. Prohibido `Math.random()`.
- Validar visualmente `.preview/herobrine_humans_check.png` y `.preview/herobrine_world_check.png` antes de invocar a OpenCode.
- Validar `npx tsc --noEmit` (0 errores), auditar 7 capturas PNG (una por escena) y niveles de audio (`ffmpeg -af volumedetect`), limpiar `.preview/` y `.prompts/`, y renderizar `herobrine_lore_short.mp4` con `--crf=18`.
