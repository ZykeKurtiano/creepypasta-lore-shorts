# AGENTS.md — Creepypasta Lore Shorts Template (Estándar v11 — Sonic.exe, 100% Vectorial 2.5D Sega Genesis Horror, Escenarios Densos de 3 Capas, Micro-Beats 1.5–2.5s, Humanos Variados, Monstruos VIP, Audio Balanceado y Cero Shake)

Guía maestra reutilizable para producir **YouTube Shorts verticales (1080×1920, 9:16, 30 fps)** de terror psicológico y creepypasta en **animación 2.5D 100% vectorial limpia (SIN `fal.ai`, SIN imágenes realistas IA, SIN personajes PNG)**, con **Stock Vectorial Reutilizable (`src/components/stock/`)**, **escenarios densos de 3 capas**, **micro-beats cada 1.5–2.5 s**, **humanos variados con anclajes rígidos**, **monstruos VIP hiperdetallados (`85–130 <path>`)**, **CERO screen shake constante** y **audio balanceado sin agudos molestos**.

---

## 1. División de Roles — Estándar v11

- **Gemini (Director visual, diseñador de rigs base 2.5D, ingeniero de mezcla de audio y auditor):**
  - Prepara la rama `feat/short-sonicexe` desde `main`, `opencode.json` y `.gitignore` (`.prompts/`, `.preview/`, `public/sonicexe-music.*`), conservando cualquier audio local del usuario.
  - Genera la narración en ElevenLabs (`eleven_v4`, voz masculina grave en español latinoamericano, `speed: 0.96`), extrae timestamps palabra por palabra con `faster-whisper-small`, genera `src/data/transcript.ts` y `src/data/episodeConfig.ts` (7 escenas alineadas a los timestamps reales).
  - Procesa `public/sonicexe-music.*` (si existe) o sintetiza en Python + `ffmpeg` una pista *dark chiptune* estilo Sega Genesis 16-bit FM oscura (`public/musica_terror.mp3` normalizada a **`-21 dBFS` RMS**) y los 5 SFX suaves (`public/sfx/*.mp3`, filtro pasa-bajos estricto `<= 2000 Hz`, **`-16 dBFS` RMS**).
  - Diseña/extiende y audita multimodalmente los 4 módulos base en `src/components/stock/`: `HumanBase.tsx`, `SonicExeRig.tsx`, `SonicVictimsRigs.tsx` y `SonicExeProps.tsx` mediante `.preview/sonic_humans_check.png` y `.preview/sonic_entities_check.png`.
  - Audita las 7 capturas PNG finales (una por escena) y los niveles de audio (`ffmpeg -af volumedetect`), dispara pulidos si hicieran falta, limpia temporales, renderiza `sonicexe_lore_short.mp4` (`--crf=18`) y hace commit/push.
- **OpenCode (`deepseek/deepseek-v4-pro`):**
  - Programa de forma 100% automática las 7 escenas densamente decoradas (`src/scenes/*.tsx`), `AudioMaster.tsx`, `VhsPostProcess.tsx` (SIN SHAKE), `SceneTransitions.tsx` y `MainComposition.tsx` en 3 bloques secuenciales.
  - **RESTRICCIÓN ABSOLUTA:** OpenCode tiene estrictamente **PROHIBIDO** modificar, sobreescribir o redibujar cualquier archivo dentro de `src/components/stock/`.

---

## 2. Identidad Visual Unificada — Estándar v11 (100% Vectorial 2.5D Sega Genesis Horror)

- **Formato:** `1080 × 1920` px (`9:16`), `30 fps`, duración ~98 s (`durationInFrames` = duración exacta de `narracion.mp3` + 45 frames).
- **100% Vectorial 2.5D (SIN `fal.ai`, SIN PNGs de personajes):**
  - Queda estrictamente **PROHIBIDO** usar imágenes generadas por `fal.ai`, fotografías realistas o `<Img>` para fondos o personajes.
  - Todos los escenarios, HUDs de 16 bits, monitores retro, navegador Flash de 2010, props y personajes se construyen en SVG/CSS vectorial limpio con contornos definidos y sombreado 2.5D.
- **Escenarios Densos de 3 Capas (Cero fondos vacíos — OBLIGATORIO):**
  - Cada una de las 7 escenas debe incluir obligatoriamente:
    1. **Fondo:** cuarto de Tom con pósters de Sonic, ventana nocturna, estantes y cama; Green Hill nocturno/corrupto con colinas ajedrezadas marrones y palmeras; cielo rojo sangre con nubes oscuras; pasillo oscuro con velas rojas/azules; navegador web Flash de 2010.
    2. **Plano Medio:** escritorio con PC, monitor CRT/LCD, caja de CD y nota arrugada; suelo metálico gris con tuberías y franjas de peligro; anillo emblema oxidado con alas y mar de sangre; pantalla de selección de 3 ranuras (`TAILS`, `KNUCKLES`, `ROBOTNIK`).
    3. **Primer Plano:** salpicaduras carmesí, estática oscura, humo negro flotante, chispas de glitch y viñeta CRT cinematográfica.
- **Micro-Beats cada `1.5–2.5 s` + Transiciones Ancladas a Objetos:**
  - Ningún plano puede permanecer estático: cada sustantivo y giro del guion dispara un evento visual sincronizado con `transcript.ts` (*Macro-Zooms* `2.2x–2.6x`, pantallas de texto rojo sobre negro, cambios de expresión, destellos de corrupción) y transiciones físicas limpias (CD girando -> emblema oxidado, barrido de humo negro, apagón de monitor CRT, transición a navegador Flash, divisor diagonal carmesí vs. azul cobalto).
- **Extensión de `HumanBase.tsx` con Variedad Física Real (Sin borrar presets previos):**
  - Conserva todos los presets previos (`player_96`, `zach`, `billy`, `melissa`, `cosbydaf`, `narrator_teen`, `narrator_college`, `adam`, `brian`, `ellie`, `mr_carver`, `dan_tester`) y añade `tom` (`average`, poses `hold_cd_note`, `sit_pc_shock`, `turn_bed_terror`) y `lost_media_user` (`slim`, lentes y hoodie oscuro).
  - Todos comparten constantes rígidas de anclaje (`NECK_Y`, `SHOULDER_X`, `SHOULDER_Y`, `HIP_X`, `HIP_Y`, `FLOOR_Y`) y se apoyan físicamente en suelo, silla o mueble con sombra de contacto (CERO extremidades despegadas ni personajes flotando).
- **Monstruos VIP Hiperdetallados (`85–130 <path>`):**
  - `SonicExeRig` (`95–130 <path>`): modos `floating_classic`, `title_corrupt`, `chase_smoke`, `iamgod_closeup` y `plushie_bed`.
  - `SonicVictimsRigs` (`65–105 <path>` cada uno): `TailsRig`, `KnucklesRig`, `RobotnikRig` y `RetakeSkeletalSonicRig` (silueta azul-gris esquelética sin ojos con dientes humanos carmesí en estética Flash roto de 2010).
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
- **Subtítulos Cinéticos (`KineticSubtitles.tsx`):** centrados en `top: 1235 px` (`paddingInline: 90`, `maxWidth: 740`). Ningún HUD de 16 bits, banner rojo (`YOU'RE TOO SLOW`, `YOU CAN'T RUN`, `I AM GOD.`, `READY FOR ROUND 2, TOM?`) ni texto clave debe invadir `y: 1185 – 1440`.

---

## 4. Audio Seguro, Balanceado y Sin Agudos Molestos

- **`public/narracion.mp3`:** volumen constante `1.0` (ElevenLabs `eleven_v4`, voz masculina grave en español latinoamericano, `speed: 0.96`).
- **`public/musica_terror.mp3`:** `public/sonicexe-music.*` procesado o *dark chiptune* estilo Sega Genesis 16-bit FM sintetizado en Python (~110 s), con hueco vocal (`equalizer=f=2200:t=q:w=1.2:g=-6,highpass=f=60,lowpass=f=5500`) y normalizada a **`-21 dBFS` RMS**.
- **Ducking en `AudioMaster.tsx`:** **`0.14`** mientras habla el narrador ↔ **`0.26`** en pausas (suavizado en 12 frames), con fundido final limpio a `0.0`.
- **SFX suaves (`public/sfx/`):** `cd_spin_insert.mp3`, `corrupt_laugh_drone.mp3`, `smoke_teleport.mp3`, `iamgod_boom.mp3`, `timeline_shift.mp3`. **PROHIBIDO superar `2000 Hz`** (`lowpass=f=2000`), normalizados a **`-16 dBFS` RMS** y disparados en `AudioMaster.tsx` a volumen **`0.22–0.28`**.

---

## 5. Animación Determinista y Verificación

- Todas las animaciones derivan exclusivamente de `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, `spring()`, `Easing` y `random(seed)`. Prohibido `Math.random()`.
- Validar visualmente `.preview/sonic_humans_check.png` y `.preview/sonic_entities_check.png` antes de invocar a OpenCode.
- Validar `npx tsc --noEmit` (0 errores), auditar 7 capturas PNG (una por escena) y niveles de audio (`ffmpeg -af volumedetect`), limpiar `.preview/` y `.prompts/`, y renderizar `sonicexe_lore_short.mp4` con `--crf=18`.
