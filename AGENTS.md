# AGENTS.md — Creepypasta Lore Shorts Template (Estándar v11 — Ticci-Toby, 100% Vectorial 2.5D Dark Horror, Escenarios Densos de 3 Capas, Micro-Beats 1.5–2.5s, Humanos Variados, Rigs VIP Volumétricos, Audio Balanceado y Cero Shake)

Guía maestra reutilizable para producir **YouTube Shorts verticales (1080×1920, 9:16, 30 fps)** de terror psicológico y creepypasta en **animación 2.5D 100% vectorial limpia (SIN `fal.ai`, SIN imágenes realistas IA, SIN personajes PNG)**, con **Stock Vectorial Reutilizable (`src/components/stock/`)**, **escenarios densos de 3 capas**, **micro-beats cada 1.5–2.5 s**, **humanos variados con anclajes rígidos**, **rigs VIP complejos (`85–130 <path>`)**, **CERO screen shake constante** y **audio balanceado sin agudos molestos**.

---

## 1. División de Roles — Estándar v11

- **Gemini (Director visual, diseñador de rigs base 2.5D, ingeniero de mezcla de audio y auditor):**
  - Prepara la rama `feat/short-ticcitoby` desde `main`, `opencode.json` y `.gitignore` (`.prompts/`, `.preview/`, `public/ticcitoby-music.*`), conservando cualquier audio local del usuario.
  - Genera la narración en ElevenLabs (`eleven_v4`, voz masculina grave y dramática en español latinoamericano, `speed: 0.96`), extrae timestamps palabra por palabra con `faster-whisper-small`, genera `src/data/transcript.ts` y `src/data/episodeConfig.ts` (7 escenas alineadas a los timestamps reales).
  - Procesa `public/ticcitoby-music.*` (si existe) o sintetiza en Python + `ffmpeg` una pista melancólica y opresiva de piano triste en menor que evoluciona a drones graves de tensión psicológica y pulso oscuro en el incendio (`public/musica_terror.mp3` normalizada a **`-21 dBFS` RMS**) y los 5 SFX suaves (`public/sfx/*.mp3`, filtro pasa-bajos estricto `<= 2000 Hz`, **`-16 dBFS` RMS**).
  - Diseña/extiende y audita multimodalmente los 4 módulos base en `src/components/stock/`: `HumanBase.tsx`, `TicciTobyRig.tsx`, `SlendermanProxyRig.tsx` y `TicciTobyProps.tsx` mediante `.preview/toby_humans_check.png` y `.preview/toby_vip_check.png`.
  - Audita las 7 capturas PNG finales (una por escena) y los niveles de audio (`ffmpeg -af volumedetect`), dispara pulidos si hicieran falta, limpia temporales, renderiza `ticcitoby_lore_short.mp4` (`--crf=18`) y hace commit/push.
- **OpenCode (`deepseek/deepseek-v4-pro`):**
  - Programa de forma 100% automática las 7 escenas densamente decoradas (`src/scenes/*.tsx`), `AudioMaster.tsx`, `VhsPostProcess.tsx` (SIN SHAKE), `SceneTransitions.tsx` y `MainComposition.tsx` en 3 bloques secuenciales.
  - **RESTRICCIÓN ABSOLUTA:** OpenCode tiene estrictamente **PROHIBIDO** modificar, sobreescribir o redibujar cualquier archivo dentro de `src/components/stock/`.

---

## 2. Identidad Visual Unificada — Estándar v11 (100% Vectorial 2.5D Dark Horror)

- **Formato:** `1080 × 1920` px (`9:16`), `30 fps`, duración ~98 s (`durationInFrames` = duración exacta de `narracion.mp3` + 45 frames).
- **100% Vectorial 2.5D (SIN `fal.ai`, SIN PNGs de personajes):**
  - Queda estrictamente **PROHIBIDO** usar imágenes generadas por `fal.ai`, fotografías realistas o `<Img>` para fondos o personajes.
  - Todos los escenarios, interiores domésticos, bosque en llamas, noticiero retro y personajes se construyen en SVG/CSS vectorial limpio con paleta sombría coherente:
    * Azul nocturno profundo: `#0c1320`
    * Ámbar de farola / fuego: `#e86a17`
    * Verde pinos oscuros: `#10241c`
    * Carmesí contenido: `#9e1b24`
    * Gris ceniza / humo: `#2a313c` / `#9aa5b4`
- **Escenarios Densos de 3 Capas (Cero fondos vacíos — OBLIGATORIO):**
  - Cada una de las 7 escenas debe incluir obligatoriamente:
    1. **Fondo:** carretera boscosa desde el interior del auto; fachada azul de la casa Rogers con autos estacionados; habitación llena de fotos familiares enmarcadas y ventana hacia el farol; consultorio psiquiátrico/pasillo nocturno; cocina y garaje lleno de herramientas y frascos; calle con muro de llamas y bosque de pinos; sala de día con TV.
    2. **Plano Medio:** asientos/espejo retrovisor; mesa del comedor con silla vacía; cama y escritorio; estante de hachas y bidón rojo; televisor de noticias.
    3. **Primer Plano:** brasas flotando, humo volumétrico en capas, destellos azul-rojo de patrulla lejana, reflejos de vidrio y viñeta suave.
- **Micro-Beats cada `1.5–2.5 s` + Transiciones Ancladas a Objetos:**
  - Ningún plano puede permanecer estático: cada sustantivo y giro del guion dispara un evento visual sincronizado con `transcript.ts` (*Macro-Zooms* `2.2x–2.6x`, fichas limpias de diagnóstico `INSENSIBILIDAD AL DOLOR` / `SÍNDROME DE TOURETTE`, reflejo en espejo retrovisor, luz de farola, estallido de fósforo y pantalla de noticiero) y transiciones físicas limpias (retrovisor -> carretera, cristal de ventana -> calle oscura, puerta del garaje -> fuego, humo de incendio -> TV de noticias).
- **Extensión de `HumanBase.tsx` con Variedad Física Real (Sin borrar presets previos):**
  - Conserva todos los presets previos (`player_96`, `zach`, `billy`, `melissa`, `cosbydaf`, `narrator_teen`, `narrator_college`, `adam`, `brian`, `ellie`, `mr_carver`, `dan_tester`, `tom`, `lost_media_user`, `alpha_player_2010`, `streamer_2010`) y añade `connie_mom` (`average`), `toby_father` (`broad`), `lyra_sister` (`slim`, normal y variante espectral sombría sin gore) y `dr_oliver` (`slim`).
  - Todos comparten constantes rígidas de anclaje (`NECK_Y`, `SHOULDER_X`, `SHOULDER_Y`, `HIP_X`, `HIP_Y`, `FLOOR_Y`) y se apoyan físicamente en suelo, silla o mueble con sombra de contacto (CERO extremidades despegadas ni personajes flotando).
- **Rigs VIP Complejos (`85–130 <path>`):**
  - `TicciTobyRig` (`95–130 <path>`, stages `hospital_civilian`, `garage_escape`, `proxy_final` con gafas protectoras naranjas reflectantes, bozal oscuro, sudadera a rayas y las dos hachas) y `SlendermanProxyRig` (`85–115 <path>`, modos `streetlight_watch`, `nightmare_tower`, `shoulder_hand_claim`) destacan por su alto nivel de detalle, contraste de sombras, *rim light* direccional de fuego/farola y animaciones expresivas.
- **CERO Screen Shake constante (OBLIGATORIO):**
  - **PROHIBIDO** aplicar vibración continua (`translate(sin/cos)` o `rotate(sin)`) a la cámara, a `MainComposition.tsx` ni a `VhsPostProcess.tsx`.
  - Los *tics* de Toby se animan de forma breve y controlada únicamente en su cabeza/hombro.
  - Todo movimiento de cámara ejecuta *zooms* y paneos suaves motivados (`Easing.inOut(Easing.cubic)`).

---

## 3. Reglas de Zonas Seguras para YouTube Shorts (OBLIGATORIO)

Sobre `1080 × 1920` px:
- **Margen superior bloqueado (`15%`):** `y: 0 – 288 px`
- **Margen inferior bloqueado (`25%`):** `y: 1440 – 1920 px`
- **Margen derecho bloqueado (`15%`):** `x: 918 – 1080 px`
- **Respiro izquierdo (`6%`):** `x: 0 – 64 px`
- **Subtítulos Cinéticos (`KineticSubtitles.tsx`):** centrados en `top: 1235 px` (`paddingInline: 90`, `maxWidth: 740`). Ninguna ficha clínica, banner de noticiero ni tarjeta técnica debe invadir `y: 1185 – 1440`.

---

## 4. Audio Seguro, Balanceado y Sin Agudos Molestos

- **`public/narracion.mp3`:** volumen constante `1.0` (ElevenLabs `eleven_v4`, voz masculina grave y dramática en español latinoamericano, `speed: 0.96`).
- **`public/musica_terror.mp3`:** `public/ticcitoby-music.*` procesado o piano triste lento en menor + drones graves de tensión psicológica sintetizados en Python (~110 s), con hueco vocal (`equalizer=f=2200:t=q:w=1.2:g=-6,highpass=f=60,lowpass=f=5500`) y normalizada a **`-21 dBFS` RMS**.
- **Ducking en `AudioMaster.tsx`:** **`0.14`** mientras habla el narrador ↔ **`0.26`** en pausas (suavizado en 12 frames), con fundido final limpio a `0.0`.
- **SFX suaves (`public/sfx/`):** `car_crash_impact.mp3`, `slender_static_drone.mp3`, `hatchet_grab_metal.mp3`, `fire_ignite_roar.mp3`, `distant_siren_tv.mp3`. **PROHIBIDO superar `2000 Hz`** (`lowpass=f=2000`), normalizados a **`-16 dBFS` RMS** y disparados en `AudioMaster.tsx` a volumen **`0.22–0.28`**.

---

## 5. Animación Determinista y Verificación

- Todas las animaciones derivan exclusivamente de `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, `spring()`, `Easing` y `random(seed)`. Prohibido `Math.random()`.
- Validar visualmente `.preview/toby_humans_check.png` y `.preview/toby_vip_check.png` antes de invocar a OpenCode.
- Validar `npx tsc --noEmit` (0 errores), auditar 7 capturas PNG (una por escena) y niveles de audio (`ffmpeg -af volumedetect`), limpiar `.preview/` y `.prompts/`, y renderizar `ticcitoby_lore_short.mp4` con `--crf=18`.
