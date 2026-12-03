import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { HumanBase } from "../components/stock/HumanBase";
import { ThePrincessRig } from "../components/stock/ThePrincessRig";
import { HeroLinkRig } from "../components/stock/PrincessWorldRigs";
import {
  CartridgeStackProp,
  CrtTvProp,
  HyruleFieldBackdrop,
  N64ConsoleProp,
} from "../components/stock/PrincessHorrorProps";

/**
 * Scene1RainHyrule — Escena 1 (frames globales 0 – 911 | locales 0 – 911 | 30.37 s)
 *
 * 2011 · Noche de Lluvia y el Encuentro en Hyrule:
 *  - Beat 1 (0..255): Sala nocturna densa de 3 capas (ventana con lluvia, pósters, repisas,
 *    CRT encendido, N64, pila de cartuchos y narrator_teen jugando en el piso).
 *  - Beat 2 (255..495): Tarjeta editorial "2011 · ALEX LEMLEY · LA PRINCESA" + zoom suave
 *    entrando hacia la pantalla CRT.
 *  - Beat 3 (495..690): Dentro del juego — Llanura de Hyrule nocturna con HeroLinkRig
 *    encontrando a ThePrincessRig (tpose_float) flotando sin rostro.
 *  - Beat 4 (690..911): Macro-Zoom suave (2.45x) hacia el rostro completamente en blanco
 *    de La Princesa con aristas wireframe y partículas carmesí; corte a vacío negro de carga.
 */
export const Scene1RainHyrule: React.FC = () => {
  const frame = useCurrentFrame();

  // Fase A (Sala nocturna: 0..495) -> Fase B (Dentro de Hyrule: 495..911)
  const inGame = frame >= 495;

  // Zoom suave entrando al televisor CRT (f 395..495)
  const crtZoom = interpolate(frame, [395, 495], [1, 2.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const crtPanY = interpolate(frame, [395, 495], [0, 210], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Placa editorial 2011 (f 245..445) en zona segura superior
  const badgeOp = interpolate(frame, [245, 265, 425, 450], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Destello suave de relámpago tras la ventana (sin shake)
  const lightning =
    (frame >= 92 && frame <= 102) || (frame >= 312 && frame <= 320) ? 0.38 : 0;

  // Macro-Zoom suave en Hyrule hacia el rostro vacío de La Princesa (f 685..895)
  const hyruleZoom = interpolate(frame, [685, 875], [1.0, 2.42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const hyrulePanX = interpolate(frame, [685, 875], [0, -195], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const hyrulePanY = interpolate(frame, [685, 875], [0, 175], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const princessWire = interpolate(frame, [690, 860], [0.45, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Corte a vacío negro de carga al final de la escena (f 898..911)
  const loadBlackOp = interpolate(frame, [898, 909], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#060912", overflow: "hidden" }}>
      {!inGame ? (
        /* ==================== FASE A: SALA NOCTURNA DENSA DE 3 CAPAS ==================== */
        <AbsoluteFill
          style={{
            transform: `translateY(${crtPanY}px) scale(${crtZoom})`,
            transformOrigin: "540px 680px",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            <defs>
              <linearGradient id="s1Wall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0a1020" />
                <stop offset="62%" stopColor="#141e33" />
                <stop offset="100%" stopColor="#0b101b" />
              </linearGradient>
              <radialGradient id="s1CrtGlow" cx="50%" cy="42%" r="55%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#060912" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* CAPA 1 — FONDO: Pared nocturna, ventana con lluvia, pósters y repisas */}
            <rect x="0" y="0" width="1080" height="1920" fill="url(#s1Wall)" />
            {/* Zócalo y piso de madera + alfombra */}
            <rect x="0" y="1090" width="1080" height="24" fill="#090d16" />
            <rect x="0" y="1114" width="1080" height="806" fill="#131622" />
            <ellipse cx="540" cy="1470" rx="490" ry="185" fill="#1e2438" stroke="#0b0f17" strokeWidth="5" />
            <ellipse cx="540" cy="1470" rx="430" ry="145" fill="#252c44" opacity="0.65" />

            {/* Ventana nocturna derecha con lluvia animada */}
            <g transform="translate(650, 260)">
              <rect x="0" y="0" width="290" height="390" rx="6" fill="#060d1c" stroke="#1e293b" strokeWidth="14" />
              <rect x="8" y="8" width="274" height="374" fill="#93c5fd" opacity={lightning} />
              {/* Silueta árboles afuera */}
              <polygon points="10,382 70,220 130,382" fill="#030712" />
              <polygon points="150,382 220,190 282,382" fill="#030712" />
              {/* Gotas de lluvia cayendo deterministas */}
              {Array.from({ length: 24 }, (_, i) => {
                const rx = 18 + (i * 37) % 256;
                const ry = ((frame * 16 + i * 53) % 360) + 12;
                return (
                  <line
                    key={i}
                    x1={rx}
                    y1={ry}
                    x2={rx - 7}
                    y2={ry + 22}
                    stroke="#7dd3fc"
                    strokeWidth="2"
                    opacity="0.48"
                  />
                );
              })}
              {/* Cruceta de ventana */}
              <line x1="145" y1="0" x2="145" y2="390" stroke="#1e293b" strokeWidth="10" />
              <line x1="0" y1="195" x2="290" y2="195" stroke="#1e293b" strokeWidth="10" />
            </g>

            {/* Póster retro N64 izquierdo */}
            <g transform="translate(84, 300)">
              <rect x="0" y="0" width="210" height="285" fill="#0f172a" stroke="#334155" strokeWidth="5" />
              <polygon points="105,40 42,155 168,155" fill="#eab308" opacity="0.82" />
              <polygon points="105,82 74,142 136,142" fill="#0f172a" />
              <text x="105" y="218" textAnchor="middle" fill="#cbd5e1" fontSize="20" fontWeight="900" fontFamily="monospace">
                OCARINA
              </text>
              <text x="105" y="246" textAnchor="middle" fill="#38bdf8" fontSize="14" fontWeight="800" fontFamily="monospace">
                64-BIT EDITION
              </text>
            </g>

            {/* Repisa con libros, cajas de videojuegos y lámpara apagada */}
            <g transform="translate(76, 636)">
              <rect x="0" y="0" width="250" height="18" rx="3" fill="#2c221d" stroke="#090c12" strokeWidth="3" />
              {[0, 1, 2, 3, 4].map((b) => (
                <rect
                  key={b}
                  x={18 + b * 32}
                  y={-56 + (b % 2) * 8}
                  width="24"
                  height={56 - (b % 2) * 8}
                  fill={["#1e3a8a", "#7f1d1d", "#14532d", "#475569", "#854d0e"][b]}
                  stroke="#090c12"
                  strokeWidth="2.4"
                />
              ))}
            </g>

            {/* Resplandor ambiental del CRT sobre la habitación */}
            <rect x="0" y="240" width="1080" height="1200" fill="url(#s1CrtGlow)" />

            {/* CAPA 2 — PLANO MEDIO: Mueble de TV, CRT encendido, N64, cartuchos y protagonista */}
            {/* Mueble de madera bajo el CRT */}
            <g transform="translate(210, 916)">
              <rect x="0" y="0" width="660" height="236" rx="8" fill="#2a1f1a" stroke="#090c12" strokeWidth="5" />
              <rect x="20" y="24" width="620" height="86" rx="4" fill="#16110f" stroke="#090c12" strokeWidth="3" />
              <rect x="20" y="128" width="296" height="86" rx="4" fill="#1e1612" stroke="#090c12" strokeWidth="3" />
              <rect x="344" y="128" width="296" height="86" rx="4" fill="#1e1612" stroke="#090c12" strokeWidth="3" />
            </g>

            {/* Televisor CRT con vista previa de Hyrule y La Princesa */}
            <CrtTvProp x={270} y={506} width={540} height={418} powerOn screenGlowColor="#38bdf8">
              <svg x="0" y="0" width="472" height="322" viewBox="0 0 1080 960">
                <HyruleFieldBackdrop bloodSky={false} />
                <HeroLinkRig textureDrain={0} pose="explore_ready" x={190} y={420} scale={0.95} />
                {frame >= 140 && (
                  <ThePrincessRig
                    mode="tpose_float"
                    x={550}
                    y={220}
                    scale={0.92}
                    opacity={interpolate(frame, [140, 210], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
                  />
                )}
              </svg>
            </CrtTvProp>

            {/* Consola Nintendo 64 en la repisa + pila de cartuchos */}
            <N64ConsoleProp x={380} y={910} scale={0.78} powerOn cartridgeLabel="OOT 64" />
            <CartridgeStackProp x={690} y={986} scale={0.82} />

            {/* Cable del control desde N64 al jugador */}
            <path d="M 480 1018 C 460 1120, 390 1170, 360 1240" stroke="#0b0f17" strokeWidth="6" fill="none" />

            {/* Protagonista adolescente (narrator_teen) sentado en el piso jugando (sobre y=1235 para despejar subtítulos) */}
            <HumanBase
              preset="narrator_teen"
              pose="sit_play_n64"
              emotion={frame > 300 ? "unease" : "curious"}
              facing="right"
              x={115}
              y={715}
              scale={0.92}
              rimLightColor="#38bdf8"
            />

            {/* Placa editorial 2011 en zona segura superior (y: 315) */}
            {badgeOp > 0.01 && (
              <g opacity={badgeOp} transform="translate(120, 316)">
                <rect x="0" y="0" width="760" height="126" rx="12" fill="rgba(7, 11, 22, 0.90)" stroke="#ef4444" strokeWidth="3.2" />
                <text x="380" y="52" textAnchor="middle" fill="#fde047" fontSize="24" fontWeight="900" fontFamily="monospace" letterSpacing="3">
                  2011 · ALEX LEMLEY · ARCHIVO N64
                </text>
                <text x="380" y="100" textAnchor="middle" fill="#f8fafc" fontSize="42" fontWeight="900" fontFamily="Georgia, serif" letterSpacing="4">
                  LA PRINCESA
                </text>
              </g>
            )}

            {/* CAPA 3 — PRIMER PLANO: Motas de polvo iluminadas por la TV */}
            <g opacity="0.55">
              {Array.from({ length: 14 }, (_, i) => {
                const dx = 90 + random(`s1-d-${i}`) * 860;
                const dy = 340 + ((random(`s1-y-${i}`) * 950 - frame * 0.65) % 950 + 950) % 950;
                return <circle key={i} cx={dx} cy={dy} r={2 + (i % 3)} fill="#bae6fd" />;
              })}
            </g>
          </svg>
        </AbsoluteFill>
      ) : (
        /* ==================== FASE B: DENTRO DE HYRULE + MACRO-ZOOM ROSTRO VACÍO ==================== */
        <AbsoluteFill
          style={{
            transform: `translate(${hyrulePanX}px, ${hyrulePanY}px) scale(${hyruleZoom})`,
            transformOrigin: "640px 620px",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {/* CAPA 1 — FONDO: Llanura de Hyrule nocturna 2.5D */}
            <HyruleFieldBackdrop bloodSky={false} />

            {/* CAPA 2 — PLANO MEDIO: HeroLinkRig mirando a ThePrincessRig levitando en pose T */}
            <HeroLinkRig
              textureDrain={0}
              pose="explore_ready"
              facing="right"
              x={95}
              y={720}
              scale={1.06}
            />

            <ThePrincessRig
              mode={frame > 820 ? "camera_stare" : "tpose_float"}
              x={445}
              y={420}
              scale={1.18}
              wireframeIntensity={princessWire}
            />

            {/* HUD mínimo N64 superior en zona segura (corazones + etiqueta campo) */}
            {hyruleZoom < 1.8 && (
              <g transform="translate(86, 314)" opacity={interpolate(hyruleZoom, [1.0, 1.75], [0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
                <rect x="0" y="0" width="290" height="58" rx="8" fill="rgba(5, 10, 22, 0.72)" stroke="#334155" strokeWidth="2" />
                {[0, 1, 2, 3, 4].map((h) => (
                  <path
                    key={h}
                    d={`M ${28 + h * 34} 24 C ${28 + h * 34} 17, ${18 + h * 34} 17, ${18 + h * 34} 25 C ${18 + h * 34} 33, ${28 + h * 34} 40, ${28 + h * 34} 42 C ${28 + h * 34} 40, ${38 + h * 34} 33, ${38 + h * 34} 25 C ${38 + h * 34} 17, ${28 + h * 34} 17, ${28 + h * 34} 24 Z`}
                    fill="#dc2626"
                    stroke="#fca5a5"
                    strokeWidth="1.2"
                  />
                ))}
                <text x="205" y="36" fill="#cbd5e1" fontSize="16" fontWeight="800" fontFamily="monospace">
                  HYRULE
                </text>
              </g>
            )}

            {/* CAPA 3 — PRIMER PLANO: Neblina fría, aristas wireframe y partículas carmesí */}
            <rect x="0" y="1140" width="1080" height="320" fill="#07111a" opacity="0.34" />
            <g opacity={interpolate(frame, [680, 820], [0.2, 0.75], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
              {Array.from({ length: 16 }, (_, i) => {
                const px = 80 + random(`hy-px-${i}`) * 920;
                const py = 320 + ((random(`hy-py-${i}`) * 860 - frame * 1.1) % 860 + 860) % 860;
                return (
                  <polygon
                    key={i}
                    points={`${px},${py} ${px + 10},${py + 6} ${px - 4},${py + 12}`}
                    fill={i % 2 === 0 ? "#dc2626" : "#e2e8f0"}
                    opacity="0.65"
                  />
                );
              })}
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* Corte limpio a vacío negro de carga lenta al cerrar Escena 1 */}
      {loadBlackOp > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#020306", opacity: loadBlackOp }} />
      )}
    </AbsoluteFill>
  );
};
