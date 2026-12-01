# AGENTS.md — Creepypasta Lore Shorts Template (Estándar v11 — Especial +2 min, Escenarios Densos, Humanos Variados, Monstruos VIP Hiperdetallados, Música Propia Sutil y Cero Shake)

Guía maestra reutilizable para producir **YouTube Shorts verticales (1080×1920, 9:16, 30 fps)** de terror psicológico y creepypasta en **animación 2.5D 100% vectorial limpia (SIN `fal.ai`, SIN imágenes realistas IA, SIN personajes PNG)**, con **Stock Vectorial Reutilizable (`src/components/stock/`)**, **escenarios densos de 3 capas**, **humanos con variedad física real**, **monstruos VIP complejos y dinámicos**, **CERO screen shake constante** y **audio balanceado sin agudos molestos**.

---

## 1. División de Roles — Estándar v11

- **Gemini (Director visual, diseñador de rigs 2.5D base, ingeniero de mezcla de audio y auditor):**
  - Prepara la rama protegiendo música propia del usuario (`public/godzillanes-music.*` en `.gitignore`).
  - Genera la narración en ElevenLabs (`eleven_v4`), extrae timestamps palabra por palabra con `faster-whisper-small`, procesa `public/musica_terror.mp3` (`-25 dBFS` RMS con EQ vocal) y genera los SFX suaves (`<= 2000 Hz`, `-16 dBFS`) en Python + `ffmpeg`.
  - Diseña, implementa y valida visualmente **únicamente** los módulos base en `src/components/stock/` (`HumanBase.tsx`, `RedMonsterRig.tsx`, `GodzillaKaijuRigs.tsx`, `NesGodzillaProps.tsx`).
  - Audita multimodalmente las hojas de verificación del stock (`.preview/humans_v11_check.png`, `.preview/monsters_v11_check.png`) y las 8 capturas PNG finales por escena, dispara pulidos si hacen falta, renderiza el MP4 final (`--crf=18`) y hace commit/push.
- **OpenCode (`deepseek/deepseek-v4-pro`):**
  - Programa de forma 100% automática las 8 escenas densamente decoradas (`src/scenes/*.tsx`), `AudioMaster.tsx`, `VhsPostProcess.tsx` (SIN SHAKE), `SceneTransitions.tsx` y `MainComposition.tsx` en 3 bloques secuenciales.
  - **RESTRICCIÓN ABSOLUTA:** OpenCode tiene estrictamente **PROHIBIDO** modificar, sobreescribir o redibujar cualquier archivo dentro de `src/components/stock/`.

---

## 2. Identidad Visual Unificada — Estándar v11

- **Formato:** `1080 × 1920` px (`9:16`), `30 fps`, duración flexible (incluyendo Especiales de **~130–140 s / +2 min**).
- **100% Vectorial 2.5D limpio (SIN `fal.ai` / SIN `<Img>` de personajes o fondos):**
  - Queda estrictamente **PROHIBIDO** usar imágenes generadas por `fal.ai`, fotografías realistas o `<Img>` para fondos o personajes.
  - Todos los escenarios, muebles, props, humanos y monstruos son SVG/CSS vectoriales limpios con contornos consistentes, sombreado *cel-shaded* y paleta nocturna/retro NES coherente.
- **Escenarios Densos de 3 Capas (Cero fondos vacíos — OBLIGATORIO):**
  - Cada escena debe incluir obligatoriamente:
    1. **Fondo:** arquitectura, cielo estrellado/infernal, pared decorada con pósters, persianas, grietas, montañas rotas o rejillas de mapa planetario NES.
    2. **Plano Medio:** muebles detallados, consola NES con LED y cables, pilas de cartuchos (*Zelda*, *Bomberman*, *Action 52*, *Godzilla*), televisores CRT, lápidas/cruces/mausoleo, edificios en ruinas o `NesBattleHud`.
    3. **Primer Plano:** llamas dinámicas en 3 capas, cenizas, partículas de polvo, humo atmosférico, reflejos CRT o viñeta cinematográfica.
- **Variedad en Humanos (`HumanBase v11`):**
  - Mantener constantes de anclaje rígido (`NECK_Y`, `SHOULDER_X`, `SHOULDER_Y`, `HIP_X`, `HIP_Y`, `FLOOR_Y`) para anatomía impecable sin brazos despegados ni cinturas partidas.
  - **PROHIBIDO clonar el mismo cuerpo:** soportar `bodyType` (`slim`, `average`, `broad`), `faceShape`, tonos de piel, peinados, accesorios y vestimentas claramente diferenciados (`zach`, `billy`, `melissa`, `cosbydaf`).
  - **Anclaje físico real:** Todos los personajes deben estar apoyados físicamente en sillas, muebles o suelo con sombra de contacto (CERO personajes flotando).
- **Monstruos VIP Complejos y Dinámicos (`60–130 <path>`):**
  - A diferencia de los humanos limpios, los monstruos y kaijus deben tener diseño vectorial rico, distintivo e inconfundible (nunca formas lisas simplonas):
    - `RedMonsterRig.tsx` (`100–130 <path>`): cráneo carmesí con pliegues carnosos, ojos incandescentes con halo ardiente, caparazón con costillas/bandas biomecánicas, 4 patas arácnidas articuladas, 2 brazos delanteros con garras y cola segmentada tipo escorpión/látigo.
    - `GodzillaKaijuRigs.tsx` (`60–95 <path>` cada uno): `GodzillaRig`, `NotGezoraRig`, `FaceRig`, `SolomonRig`, `AnguirusRig`, `MothraRig`, `BlueAngelRig`, `AcaciusRig` con articulación independiente y movimientos enérgicos sincronizados al guion.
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
- **Subtítulos Cinéticos (`KineticSubtitles.tsx`):** centrados en `top: 1235 px` (`paddingInline: 90`, `maxWidth: 740`). Ningún título, HUD, botón ni elemento textual clave debe invadir `y: 1185 – 1440`.

---

## 4. Audio Seguro, Balanceado y Sin Agudos Molestos

- **`public/narracion.mp3`:** volumen constante `1.0` (voz `eleven_v4`, `speed: 0.96`).
- **`public/musica_terror.mp3`:** derivada de `public/godzillanes-music.*` ajustada a `narración + 4 s`, con *fade-in/fade-out* de `1.5 s`, hueco vocal (`equalizer=f=2200:t=q:w=1.2:g=-7,highpass=f=60,lowpass=f=5000`) y normalizada muy sutil a **`-25 dBFS` RMS**.
- **Ducking en `AudioMaster.tsx`:** **`0.08`** mientras habla el narrador ↔ **`0.18`** en pausas (suavizado en 12 frames), con fundido final limpio a `0.0`.
- **SFX suaves (`public/sfx/`):** `nes_insert.mp3`, `glitch_corrupt.mp3`, `red_roar_boom.mp3`, `heartbeat_run.mp3`, `holy_beam.mp3`. **PROHIBIDO superar `2000 Hz`** (`lowpass=f=2000`), normalizados a **`-16 dBFS` RMS** y disparados en `AudioMaster.tsx` a volumen **`0.22`–`0.28`** para destacar limpiamente sobre la música.

---

## 5. Animación Determinista y Verificación

- Todas las animaciones derivan exclusivamente de `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, `spring()`, `Easing` y `random(seed)`. Prohibido `Math.random()`.
- Validar visualmente `.preview/humans_v11_check.png` y `.preview/monsters_v11_check.png` antes de invocar a OpenCode.
- Validar `npx tsc --noEmit` (0 errores), auditar 8 capturas PNG (una por escena) y niveles de audio (`ffmpeg -af volumedetect`), limpiar `.preview/` y `.prompts/`, y renderizar con `--crf=18`.
