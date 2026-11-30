# AGENTS.md — Creepypasta Lore Shorts Template (Estándar v10 — 100% Vectorial Pokémon + Cero Shake)

Guía maestra reutilizable para producir **YouTube Shorts verticales (1080×1920, 9:16, 30 fps)** de terror psicológico en **animación 2.5D 100% vectorial limpia estilo clásico del canal (SIN `fal.ai`, SIN imágenes realistas, SIN personajes PNG)**, con **Stock Vectorial Reutilizable (`src/components/stock/`)**, **iconografía fiel a la franquicia**, **anclaje físico real**, **CERO screen shake** y **audio balanceado sin agudos molestos**.

---

## 1. División de Roles — Estándar v10

- **Gemini (Director visual, diseñador de stock 2.5D, ingeniero de audio y auditor):**
  - Diseña, implementa y valida visualmente **únicamente** los módulos base en `src/components/stock/` (`HumanBase.tsx`, `PokemonTowerGhost.tsx`, `GameBoyProps.tsx`).
  - Prepara y verifica la mezcla de audio (`public/musica_terror.mp3` a `-22 dBFS` RMS con EQ de voz y `public/sfx/*.mp3` con pasa-bajos `< 2000 Hz`).
  - Audita multimodalmente `.preview/stock_v10_check.png` y las 6 capturas PNG finales por escena, dispara pulidos si hacen falta, renderiza el MP4 final y hace commit/push.
- **OpenCode (`deepseek/deepseek-v4-pro`):**
  - Programa de forma 100% automática las 6 escenas (`src/scenes/*.tsx`), `AudioMaster.tsx`, `VhsPostProcess.tsx` (SIN SHAKE), `Camera25D.tsx` (SIN SHAKE), `SceneTransitions.tsx`, `MainComposition.tsx` y correcciones de TypeScript.
  - **RESTRICCIÓN ABSOLUTA:** OpenCode tiene estrictamente **PROHIBIDO** modificar, sobreescribir o redibujar cualquier archivo dentro de `src/components/stock/`.

---

## 2. Identidad Visual Unificada — Estándar v10

- **Formato:** `1080 × 1920` px (`9:16`), `30 fps`.
- **100% Vectorial 2.5D limpio (SIN `fal.ai` / SIN `<Img>`):**
  - Queda estrictamente **PROHIBIDO** usar imágenes generadas por `fal.ai`, fotografías realistas o `<Img>` para fondos o personajes.
  - Todos los escenarios, muebles, mapas, props y personajes son SVG/CSS vectoriales limpios con sombreado *cel-shaded* suave y paleta coherente:
    * Lavanda nocturno base: `#141022` / `#090712`
    * Violeta Pueblo Lavanda: `#5a3d8a` / `#7c5cb8` / `#a78bfa`
    * Verde clásico Game Boy (4 tonos reales): `#0f380f`, `#306230`, `#8bac0f`, `#9bbc0f`
    * Hueso de contraste: `#F2EFE9`, Alerta carmesí: `#DC2626`, Amarillo acento: `#FDE047`
- **CERO Screen Shake constante (OBLIGATORIO):**
  - **PROHIBIDO** aplicar `translate(sin/cos)` o `rotate(sin)` de temblor global tipo handheld a la cámara (`Camera25D.tsx`), a `MainComposition.tsx` ni a `VhsPostProcess.tsx`.
  - La cámara únicamente ejecuta *zooms* y paneos cinematográficos lentos y suaves (`Easing.inOut(Easing.cubic)`).
- **Anclaje físico real:**
  - Todo personaje de `HumanBase.tsx` debe apoyarse sobre un suelo dibujado, estar sentado en una cama o apoyado en un escritorio con sombra elíptica real en `FLOOR_Y` (o base de asiento). **Prohibido** dejar personajes flotando sobre paisajes vacíos.
- **Iconografía fiel a Pokémon 1996 (Pueblo Lavanda):**
  - **PROHIBIDO** usar parcas encapuchadas genéricas (Grim Reaper) ni cementerios con murciélagos.
  - Usar el **espectro vaporoso sin identificar de la Torre Pokémon** (`PokemonTowerGhost` modo `tower_ghost`), siluetas gaseosas tipo Gastly/Haunter (`gastly_silhouettes`), la **Mano Blanca** (`white_hand`), **gorra roja/blanca de entrenador de Kanto**, Poké Balls, mapa cenital minimalista de Pueblo Lavanda con casitas moradas y la **Torre Pokémon** (`PokemonTowerBg`), Game Boy DMG-01 y cajas de diálogo retro con doble marco pixelado (`PokemonDialogBox`).

---

## 3. Reglas de Zonas Seguras para YouTube Shorts (OBLIGATORIO)

Sobre `1080 × 1920` px:
- **Margen superior bloqueado (`15%`):** `y: 0 – 288 px`
- **Margen inferior bloqueado (`25%`):** `y: 1440 – 1920 px`
- **Margen derecho bloqueado (`15%`):** `x: 918 – 1080 px`
- **Respiro izquierdo (`6%`):** `x: 0 – 64 px`
- **Subtítulos Cinéticos (`KineticSubtitles.tsx`):** centrados en `top: 1235 px` (`paddingInline: 90`, `maxWidth: 740`). Ningún diálogo, tarjeta ni texto diegético debe solaparse con `y: 1185 – 1440`.

---

## 4. Audio Seguro, Balanceado y Sin Agudos Molestos

- **`public/narracion.mp3`:** volumen constante `1.0`.
- **`public/musica_terror.mp3`:** procesada con filtro de espacio vocal (`highpass 60 Hz`, `lowpass 6500 Hz`, recorte `-6 dB @ 2200 Hz Q=1.2`), `fade` in/out de `1.5 s` y normalizada suavemente a **`-22 dBFS` RMS**.
- **Ducking en `AudioMaster.tsx`:** **`0.12`** mientras habla el narrador ↔ **`0.26`** en pausas (suavizado en 12 frames), con fundido final limpio a `0.0`.
- **SFX suaves (`public/sfx/`):** `gb_blip.mp3`, `lavender_swell.mp3`, `cartridge_glitch.mp3`, `deep_boom.mp3`. **PROHIBIDO superar `2000 Hz`** (filtro pasa-bajos estricto `<= 2000 Hz`, normalizados a `-18 dBFS` RMS y disparados en `AudioMaster.tsx` a volumen máximo **`0.15`–`0.20`**).

---

## 5. Animación Determinista y Verificación

- Todas las animaciones derivan exclusivamente de `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, `spring()`, `Easing` y `random(seed)`. Prohibido `Math.random()`.
- Validar visualmente `.preview/stock_v10_check.png` antes de invocar a OpenCode.
- Validar `npx tsc --noEmit` (0 errores), auditar 6 capturas PNG (una por escena) y niveles de audio, limpiar `.preview/` y `.prompts/` y renderizar con `--crf=18`.
