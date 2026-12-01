# AGENTS.md — Creepypasta Lore Shorts Template (Estándar v11 — Estética 100% Vectorial 2.5D SNES Horror, Escenarios Densos de 3 Capas, Audio Balanceado y Cero Shake)

Guía maestra reutilizable para producir **YouTube Shorts verticales (1080×1920, 9:16, 30 fps)** de terror psicológico y creepypasta en **animación 2.5D 100% vectorial limpia (SIN `fal.ai`, SIN imágenes realistas IA, SIN personajes PNG)**, con **Stock Vectorial Reutilizable (`src/components/stock/`)**, **escenarios densos de 3 capas**, **rigs detallados de personajes y criaturas (`75–120 <path>`)**, **CERO screen shake constante** y **audio balanceado sin agudos molestos**.

---

## 1. División de Roles — Estándar v11

- **Gemini (Director visual, diseñador de rigs 2.5D base, ingeniero de mezcla de audio y auditor):**
  - Prepara la rama `feat/short-smw-ihateyou`, `opencode.json` y `.gitignore` (`.prompts/`, `.preview/`).
  - Genera la narración en ElevenLabs (`eleven_v4`, voz masculina grave en español latinoamericano, `speed: 0.96`), extrae timestamps palabra por palabra con `faster-whisper-small`, genera `src/data/transcript.ts` y `src/data/episodeConfig.ts`.
  - Sintetiza localmente en Python + `ffmpeg` la música retro 16-bit sombría (`public/musica_terror.mp3` normalizada a **`-21 dBFS` RMS**) y los 5 SFX suaves (`public/sfx/*.mp3`, filtro pasa-bajos estricto `<= 2000 Hz`, **`-16 dBFS` RMS**).
  - Diseña, implementa y audita multimodalmente los 4 módulos base en `src/components/stock/`: `HumanBase.tsx`, `MarioLuigiHorrorRigs.tsx`, `SmwCursedEnemiesRigs.tsx` y `SmwHorrorProps.tsx` mediante `.preview/smw_chars_check.png` y `.preview/smw_enemies_check.png`.
  - Audita las 7 capturas PNG finales (una por escena) y los niveles de audio, dispara pulidos si hicieran falta, limpia temporales, renderiza `smw_ihateyou_short.mp4` (`--crf=18`) y hace commit/push.
- **OpenCode (`deepseek/deepseek-v4-pro`):**
  - Programa de forma 100% automática las 7 escenas densamente decoradas (`src/scenes/*.tsx`), `AudioMaster.tsx`, `VhsPostProcess.tsx` (SIN SHAKE), `SceneTransitions.tsx` y `MainComposition.tsx` en 3 bloques secuenciales.
  - **RESTRICCIÓN ABSOLUTA:** OpenCode tiene estrictamente **PROHIBIDO** modificar, sobreescribir o redibujar cualquier archivo dentro de `src/components/stock/`.

---

## 2. Identidad Visual Unificada — Estándar v11 (2.5D SNES Horror)

- **Formato:** `1080 × 1920` px (`9:16`), `30 fps`, duración ~94 s (`durationInFrames` = duración exacta de `narracion.mp3` + 45 frames).
- **100% Vectorial 2.5D SNES Horror (SIN `fal.ai` ni PNGs):**
  - Queda estrictamente **PROHIBIDO** usar imágenes generadas por `fal.ai`, fotografías realistas o `<Img>` para fondos o personajes.
  - Todos los escenarios, HUDs de Super Mario World, props retro de 1996, personajes y enemigos se construyen en SVG/CSS vectorial limpio con contornos definidos, sombreado 2.5D (*cel-shaded*) y paleta nocturna/retro SNES coherente.
- **Escenarios Densos de 3 Capas (Cero fondos vacíos — OBLIGATORIO):**
  - Cada escena debe incluir obligatoriamente:
    1. **Fondo:** habitación retro de 1996 con pósters, ventana nocturna y estantes; o arquitectura de castillo/barco fantasma/mapa de Valley of Bowser/fortaleza azul/cámara infernal.
    2. **Plano Medio:** PC beige de 1996, monitor CRT, teclado, mouse, control, tuberías verdes, puertas rojas con remaches dorados, bloques de piedra ensangrentados, puente sobre lava o `SmwHudBar`.
    3. **Primer Plano:** llamas de lava animadas, chispas de estrella, gotas de sangre escurriendo, burbujas submarinas, reflejos CRT y viñeta cinematográfica.
- **Personajes y Criaturas con Rigs Detallados (`75–120 <path>`):**
  - `HumanBase.tsx`: anclajes rígidos por constantes (`NECK_Y`, `SHOULDER_X`, `SHOULDER_Y`, `HIP_X`, `HIP_Y`, `FLOOR_Y`), siempre apoyado físicamente en sillas, muebles o suelo con sombra de contacto (CERO extremidades despegadas ni personajes flotando).
  - `MarioLuigiHorrorRigs.tsx`: `MarioRig`, `LuigiRig` y `PeachRig` con 75–115 `<path>` cada uno, sombreado 2.5D fiel a las referencias y animación fluida.
  - `SmwCursedEnemiesRigs.tsx`: `BlindBooRig`, `FuriousGiantBooRig`, `BleedingBanzaiBillRig`, `BloodyThwompRig`, `DrownedMarioRig` y `CreepyMushroomRig` con 70–100 `<path>` cada uno.
- **CERO Screen Shake constante (OBLIGATORIO):**
  - **PROHIBIDO** aplicar `translate(sin/cos)` o `rotate(sin)` de temblor continuo tipo handheld a la cámara, a `MainComposition.tsx` ni a `VhsPostProcess.tsx`.
  - Todo movimiento de cámara ejecuta *zooms* y paneos cinematográficos suaves y motivados (`Easing.inOut(Easing.cubic)`).

---

## 3. Reglas de Zonas Seguras para YouTube Shorts (OBLIGATORIO)

Sobre `1080 × 1920` px:
- **Margen superior bloqueado (`15%`):** `y: 0 – 288 px`
- **Margen inferior bloqueado (`25%`):** `y: 1440 – 1920 px`
- **Margen derecho bloqueado (`15%`):** `x: 918 – 1080 px`
- **Respiro izquierdo (`6%`):** `x: 0 – 64 px`
- **Subtítulos Cinéticos (`KineticSubtitles.tsx`):** centrados en `top: 1235 px` (`paddingInline: 90`, `maxWidth: 740`). Ningún título, HUD (`SmwHudBar`), mensaje sangriento ni elemento textual clave debe invadir `y: 1185 – 1440`.

---

## 4. Audio Seguro, Balanceado y Sin Agudos Molestos

- **`public/narracion.mp3`:** volumen constante `1.0` (ElevenLabs `eleven_v4`, voz masculina grave en español latinoamericano, `speed: 0.96`).
- **`public/musica_terror.mp3`:** melodía 16-bit de castillo/casa embrujada desacelerada y desafinada en tono menor (~105 s), con hueco vocal (`equalizer=f=2200:t=q:w=1.2:g=-6,highpass=f=60,lowpass=f=5500`) y normalizada a **`-21 dBFS` RMS**.
- **Ducking en `AudioMaster.tsx`:** **`0.14`** mientras habla el narrador ↔ **`0.26`** en pausas (suavizado en 12 frames), con fundido final limpio a `0.0`.
- **SFX suaves (`public/sfx/`):** `keyhole_unlock.mp3`, `star_smash.mp3`, `thwomp_slam.mp3`, `lava_burn.mp3`, `cursed_fanfare.mp3`. **PROHIBIDO superar `2000 Hz`** (`lowpass=f=2000`), normalizados a **`-16 dBFS` RMS** y disparados en `AudioMaster.tsx` a volumen **`0.22–0.28`**.

---

## 5. Animación Determinista y Verificación

- Todas las animaciones derivan exclusivamente de `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, `spring()`, `Easing` y `random(seed)`. Prohibido `Math.random()`.
- Validar visualmente `.preview/smw_chars_check.png` y `.preview/smw_enemies_check.png` antes de invocar a OpenCode.
- Validar `npx tsc --noEmit` (0 errores), auditar 7 capturas PNG (una por escena) y niveles de audio (`ffmpeg -af volumedetect`), limpiar `.preview/` y `.prompts/`, y renderizar `smw_ihateyou_short.mp4` con `--crf=18`.
