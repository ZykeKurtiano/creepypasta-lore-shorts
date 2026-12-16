# AGENTS.md — Creepypasta Lore Shorts Template (Estándar v11 — Suicidemouse.avi, 100% Vectorial 2.5D Rubber-Hose Monocromático + FNF + Sepia 1928, Escenarios Densos de 3 Capas, Micro-Beats 1.5–2.5s, Humanos Variados, Rigs VIP y Cero Shake Global)

Guía maestra reutilizable para producir **YouTube Shorts verticales (1080×1920, 9:16, 30 fps)** de terror psicológico y creepypasta en **animación 2.5D 100% vectorial limpia (SIN `fal.ai`, SIN imágenes realistas IA, SIN personajes PNG)**, con **Stock Vectorial Reutilizable (`src/components/stock/`)**, **escenarios densos de 3 capas**, **micro-beats cada 1.5–2.5 s**, **humanos variados con anclajes rígidos**, **rigs VIP complejos (`95–130 <path>`)**, **CERO screen shake constante** y **audio balanceado sin agudos molestos**.

---

## 1. División de Roles — Estándar v11

- **Gemini (Director visual, diseñador de rigs base 2.5D, ingeniero de mezcla de audio y auditor):**
  - Prepara la rama `feat/short-suicidemouse` desde `main`, `opencode.json` y `.gitignore` (`.prompts/`, `.preview/`, `public/suicidemouse-music.*`), conservando cualquier audio local del usuario.
  - Genera la narración en ElevenLabs (`eleven_v4`, voz masculina grave, envolvente y dramática en español latinoamericano, `speed: 0.96`), extrae timestamps palabra por palabra con `faster-whisper-small`, genera `src/data/transcript.ts` y `src/data/episodeConfig.ts` (7 escenas alineadas a los timestamps reales).
  - Procesa `public/suicidemouse-music.*` (si existe) o sintetiza en Python + `ffmpeg` una pista vintage sombría de los años 30 (piano desafinado lento, suave crepitar de celuloide, drones graves de tensión y caja musical melancólica filtrada bajo `3500 Hz`, `public/musica_terror.mp3` normalizada a **`-21 dBFS` RMS**) y los 5 SFX suaves (`public/sfx/*.mp3`, filtro pasa-bajos estricto `<= 2000 Hz`, **`-16 dBFS` RMS**).
  - Diseña/extiende y audita multimodalmente los 4 módulos base en `src/components/stock/`: `HumanBase.tsx`, `SuicideMouseRig.tsx`, `VintageToonWorldRigs.tsx` y `SuicidemouseProps.tsx` mediante `.preview/smouse_humans_check.png` y `.preview/smouse_vip_check.png`.
  - Audita las 7 capturas PNG finales (una por escena) y los niveles de audio (`ffmpeg -af volumedetect`), dispara pulidos si hicieran falta, limpia temporales, renderiza `suicidemouse_lore_short.mp4` (`--crf=18`) y hace commit/push.
- **OpenCode (`deepseek/deepseek-v4-pro`):**
  - Programa de forma 100% automática las 7 escenas densamente decoradas (`src/scenes/*.tsx`), `AudioMaster.tsx`, `VhsPostProcess.tsx` (SIN SHAKE), `SceneTransitions.tsx` y `MainComposition.tsx` en 3 bloques secuenciales.
  - **RESTRICCIÓN ABSOLUTA:** OpenCode tiene estrictamente **PROHIBIDO** modificar, sobreescribir o redibujar cualquier archivo dentro de `src/components/stock/`.

---

## 2. Identidad Visual Unificada — Estándar v11 (100% Vectorial 2.5D Rubber-Hose / Vintage Film + FNF + Sepia 1928)

- **Formato:** `1080 × 1920` px (`9:16`), `30 fps`, duración ~105 s (`durationInFrames` = duración exacta de `narracion.mp3` + 45 frames).
- **100% Vectorial 2.5D (SIN `fal.ai`, SIN PNGs de personajes):**
  - Queda estrictamente **PROHIBIDO** usar imágenes generadas por `fal.ai`, fotografías realistas o `<Img>` para fondos o personajes.
  - Todos los escenarios, carretes de 35mm, estética de dibujos animados de los años 30 en escala de grises de alto contraste (`#0b0b0d`, `#252529`, `#8d8d94`, `#ecece6`), destellos de colores imposibles al minuto 7 (carmesí apagado `#8f1d2c`, violeta ácido `#5c287a`, verde enfermo `#2f5a38`), escenario nocturno de ritmo estilo FNF y tonos sepia/tinta de 1928 (`#1a140e`, `#4d3a26`, `#b89c72`, `#e9dcc5`) para el retake de *Larry el Ratón* se construyen en SVG/CSS vectorial limpio.
- **Escenarios Densos de 3 Capas (Cero fondos vacíos — OBLIGATORIO):**
  - Cada una de las 7 escenas debe incluir obligatoriamente:
    1. **Fondo:** bóveda de archivo con estantes de latas de película metálicas; calle monocromática de 6 edificios de 1930; pasillo nocturno de estudio; escenario nocturno de duelo rítmico FNF con focos; estudio de animación de 1928 lleno de bocetos; cine de festival de 1928 con butacas.
    2. **Plano Medio:** proyector 35mm, monitor de digitalización con línea de tiempo `09:04`, mesa de animador inclinada con tintero derramado y acetatos, parlantes/flechas FNF, reproductor retro YouTube 2009.
    3. **Primer Plano:** rayas verticales sutiles de celuloide, motas de polvo en el haz del proyector, notas musicales flotantes, salpicaduras de tinta y viñeta circular *iris*.
- **Micro-Beats cada `1.5–2.5 s` + Transiciones Ancladas a Objetos:**
  - Ningún plano puede permanecer estático: cada sustantivo y giro del guion dispara un evento visual sincronizado con `transcript.ts` (*Macro-Zooms* `2.2x–2.6x`, contador saltando `02:30 -> 06:00 -> 07:00 -> 09:04`, texto en cirílico + traducción, flechas rítmicas FNF, sello de firma falsificada) y transiciones físicas limpias (*iris-out* de caricatura clásica, barrido de fotogramas de celuloide, corte a reproductor YouTube 2009, cambio de carrete en el proyector, tinta sepia escurriendo).
- **Extensión de `HumanBase.tsx` con Variedad Física Real (Sin borrar presets previos):**
  - Conserva todos los presets previos (`player_96`, `zach`, `billy`, `melissa`, `cosbydaf`, `narrator_teen`, `narrator_college`, `adam`, `brian`, `ellie`, `mr_carver`, `dan_tester`, `tom`, `lost_media_user`, `alpha_player_2010`, `streamer_2010`, `connie_mom`, `toby_father`, `lyra_sister`, `dr_oliver`) y añade `leonard_maltin` (`broad`), `studio_assistant` (`slim`), `william_gorister` (`average`) y `joseph_elliot` (`average`).
  - Todos comparten constantes rígidas de anclaje (`NECK_Y`, `SHOULDER_X`, `SHOULDER_Y`, `HIP_X`, `HIP_Y`, `FLOOR_Y`) y se apoyan físicamente en suelo, silla o mueble con sombra de contacto (CERO extremidades despegadas ni personajes flotando).
- **Entidad VIP Hiperdetallada (`95–130 <path>`):**
  - `SuicideMouseRig` (`95–130 <path>`) con diseño *rubber-hose* 2.5D limpio e inquietante (sombras de tinta, guantes clásicos con tres líneas negras, postura encorvada de agotamiento, mutación hacia sonrisa desproporcionada con ojos descendiendo, variante FNF con micrófono y poses al compás, y variante *Larry el Ratón* de 1928 en estética sepia/carbón).
- **CERO Screen Shake constante (OBLIGATORIO):**
  - **PROHIBIDO** aplicar vibración continua (`translate(sin/cos)` o `rotate(sin)`) a la cámara, a `MainComposition.tsx` ni a `VhsPostProcess.tsx`.
  - Los defectos de película son únicamente polvo tenue, grano suave y 2–3 rayas verticales sutiles de celuloide al 4% de opacidad sin sacudir jamás el cuadro.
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
- **`public/musica_terror.mp3`:** `public/suicidemouse-music.*` procesado o pista vintage de piano de los años 30 desafinado + drones graves + caja musical filtrada bajo `3500 Hz` (~118 s), con hueco vocal (`equalizer=f=2200:t=q:w=1.2:g=-6,highpass=f=60,lowpass=f=5500`) y normalizada a **`-21 dBFS` RMS**.
- **Ducking en `AudioMaster.tsx`:** **`0.14`** mientras habla el narrador ↔ **`0.26`** en pausas (suavizado en 12 frames), con fundido final limpio a `0.0`.
- **SFX suaves (`public/sfx/`):** `projector_reel_click.mp3`, `detuned_piano_chord.mp3`, `musicbox_broken.mp3`, `fnf_beat_glitch.mp3`, `reel_swap_boom.mp3`. **PROHIBIDO superar `2000 Hz`** (`lowpass=f=2000`), normalizados a **`-16 dBFS` RMS** y disparados en `AudioMaster.tsx` a volumen **`0.22–0.28`**.

---

## 5. Animación Determinista y Verificación

- Todas las animaciones derivan exclusivamente de `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, `spring()`, `Easing` y `random(seed)`. Prohibido `Math.random()`.
- Validar visualmente `.preview/smouse_humans_check.png` y `.preview/smouse_vip_check.png` antes de invocar a OpenCode.
- Validar `npx tsc --noEmit` (0 errores), auditar 7 capturas PNG (una por escena) y niveles de audio (`ffmpeg -af volumedetect`), limpiar `.preview/` y `.prompts/`, y renderizar `suicidemouse_lore_short.mp4` con `--crf=18`.
