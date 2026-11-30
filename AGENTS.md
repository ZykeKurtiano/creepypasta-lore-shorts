# AGENTS.md — Creepypasta Lore Shorts Template (Estándar v10 — 100% Vectorial 2.5D Clásico + Cero Shake)

Guía maestra reutilizable para producir **YouTube Shorts verticales (1080×1920, 9:16, 30 fps)** de terror psicológico en **animación 2.5D 100% vectorial limpia estilo clásico del canal (SIN `fal.ai`, SIN imágenes realistas IA, SIN personajes PNG)**, con **Stock Vectorial Reutilizable (`src/components/stock/`)**, **anatomía simple con anclajes rígidos**, **anclaje físico real**, **CERO screen shake** y **audio contenido sin agudos molestos**.

---

## 1. División de Roles — Estándar v10

- **Gemini (Director visual, diseñador del stock 2.5D, ingeniero de audio y auditor):**
  - Diseña, implementa y valida visualmente **únicamente** los módulos base en `src/components/stock/` (`HumanBase.tsx`, `RakeRig.tsx`, `RakeProps.tsx`).
  - Prepara y verifica la mezcla de audio (`public/musica_terror.mp3` a `-22 dBFS` RMS con EQ vocal y `public/sfx/*.mp3` con filtro pasa-bajos estricto `<= 2000 Hz`).
  - Audita multimodalmente `.preview/stock_therake_check.png` y las 6 capturas PNG finales por escena, dispara pulidos si hacen falta, renderiza el MP4 final y hace commit/push.
- **OpenCode (`deepseek/deepseek-v4-pro`):**
  - Programa de forma 100% automática las 6 escenas (`src/scenes/*.tsx`), `AudioMaster.tsx`, `VhsPostProcess.tsx` (SIN SHAKE), `SceneTransitions.tsx`, `MainComposition.tsx` y correcciones de TypeScript.
  - **RESTRICCIÓN ABSOLUTA:** OpenCode tiene estrictamente **PROHIBIDO** modificar, sobreescribir o redibujar cualquier archivo dentro de `src/components/stock/`.

---

## 2. Identidad Visual Unificada — Estándar v10

- **Formato:** `1080 × 1920` px (`9:16`), `30 fps`.
- **100% Vectorial 2.5D limpio (SIN `fal.ai` / SIN `<Img>` de personajes o fondos):**
  - Queda estrictamente **PROHIBIDO** usar imágenes generadas por `fal.ai`, fotografías realistas o `<Img>` para fondos o personajes.
  - Todos los escenarios, muebles, props y personajes son SVG/CSS vectoriales limpios con contorno oscuro uniforme, sombreado *cel-shaded* suave y paleta nocturna coherente:
    - Azul pizarra abisal base: `#0a0e16` / `#05070c`
    - Luz lunar fría: `#7e96b8` / `#a8c2e0`
    - Sepia de archivo antiguo: `#c99b63` / `#e8d5b7`
    - Verde clínico frío: `#163033` / `#285458`
    - Acento carmesí contenido: `#a11c2c` / `#dc2626`
    - Hueso tipográfico: `#F2EFE9`, Amarillo acento: `#FDE047`
- **CERO Screen Shake constante (OBLIGATORIO):**
  - **PROHIBIDO** aplicar `translate(sin/cos)` o `rotate(sin)` de temblor continuo tipo handheld a la cámara, a `MainComposition.tsx` ni a `VhsPostProcess.tsx`.
  - Todo movimiento de cámara ejecuta *zooms* y paneos cinematográficos suaves y motivados (`Easing.inOut(Easing.cubic)`).
- **Anatomía simple con anclajes rígidos (máx. 35–45 formas limpias por personaje):**
  - Prohibido dibujar costillas, columnas, dedos tipo tenedor o caras sobrecargadas.
  - Toda extremidad nace exactamente de constantes matemáticas compartidas (`NECK_Y`, `SHOULDER_X`, `SHOULDER_Y`, `HIP_X`, `HIP_Y`, `FLOOR_Y`) para impedir brazos despegados o cinturas partidas.
  - **Terror por silueta en criaturas (`RakeRig.tsx`):** Cráneo liso y pálido, sin cejas, sin sonrisa ni dientes caricaturescos; únicamente cuencas oculares negras profundas y garras en silueta sólida.
- **Anclaje físico real:**
  - Ningún personaje puede flotar; deben estar sentados dentro de la cama dibujada, parados sobre el piso (`FLOOR_Y`) o agazapados sobre el colchón/suelo con sombra elíptica de contacto real.

---

## 3. Reglas de Zonas Seguras para YouTube Shorts (OBLIGATORIO)

Sobre `1080 × 1920` px:
- **Margen superior bloqueado (`15%`):** `y: 0 – 288 px`
- **Margen inferior bloqueado (`25%`):** `y: 1440 – 1920 px`
- **Margen derecho bloqueado (`15%`):** `x: 918 – 1080 px`
- **Respiro izquierdo (`6%`):** `x: 0 – 64 px`
- **Subtítulos Cinéticos (`KineticSubtitles.tsx`):** centrados en `top: 1235 px` (`paddingInline: 90`, `maxWidth: 740`). Ningún título, diálogo, lupa ni elemento textual clave debe invadir `y: 1185 – 1440`.

---

## 4. Audio Seguro, Balanceado y Sin Agudos Molestos

- **`public/narracion.mp3`:** volumen constante `1.0`.
- **`public/musica_terror.mp3`:** *dark ambient* nocturno grave procesado con hueco vocal (`highpass 55 Hz`, `lowpass 5500 Hz`, `equalizer f=2200 q=1.2 g=-6 dB`), *fade-in/fade-out* de `1.5 s` y normalizado a **`-22 dBFS` RMS**.
- **Ducking en `AudioMaster.tsx`:** **`0.12`** mientras habla el narrador ↔ **`0.26`** en pausas (suavizado en 12 frames), con fundido final limpio a `0.0`.
- **SFX suaves (`public/sfx/`):** `claw_scrape.mp3`, `recorder_whisper.mp3`, `heartbeat_thud.mp3`, `deep_boom.mp3`. **PROHIBIDO superar `2000 Hz`** (filtro pasa-bajos estricto `lowpass=f=2000`, normalizados a `-18 dBFS` RMS y disparados en `AudioMaster.tsx` a volumen máximo **`0.16`–`0.20`**).

---

## 5. Animación Determinista y Verificación

- Todas las animaciones derivan exclusivamente de `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, `spring()`, `Easing` y `random(seed)`. Prohibido `Math.random()`.
- Validar visualmente `.preview/stock_therake_check.png` antes de invocar a OpenCode.
- Validar `npx tsc --noEmit` (0 errores), auditar 6 capturas PNG (una por escena) y niveles de audio (`ffmpeg -af volumedetect`), limpiar `.preview/` y `.prompts/`, y renderizar con `--crf=18`.
