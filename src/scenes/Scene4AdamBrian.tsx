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
  FairyFountainBackdrop,
  N64ConsoleProp,
  PrincessSocietyForum,
} from "../components/stock/PrincessHorrorProps";

/**
 * Scene4AdamBrian — Escena 4 (frames globales 1515 – 1889 | locales 0 – 374 | 12.47 s)
 *
 * La Tragedia de Adam y Brian:
 *  - Beat 1 (0..135): Sótano densamente decorado (bloques de cemento, tuberías, lámpara
 *    colgante, pila de cartuchos, N64, CRT): adam (hold_knife_tense) impide que brian
 *    (reach_power_off) apague la consola.
 *  - Beat 2 (135..285): Dentro de la Fuente de las Hadas corrupta (FairyFountainBackdrop):
 *    ThePrincessRig (boss_red_particles) drena progresivamente las texturas de HeroLinkRig
 *    (textureDrain 0 -> 1) hasta dejarlo en modelo blanco poligonal vacío.
 *  - Beat 3 (285..374): Mensaje sombrío del foro ("ADAM ESTÁ MUERTO. SI LA VES, APAGA EL JUEGO")
 *    + hoja de crayón deslizándose al final hacia la Escena 5.
 */
export const Scene4AdamBrian: React.FC = () => {
  const frame = useCurrentFrame();

  const phase: "basement" | "battle" | "forum" =
    frame < 135 ? "basement" : frame < 285 ? "battle" : "forum";

  // Zoom suave en el sótano hacia la TV (f 105..135)
  const basementZoom = interpolate(frame, [105, 135], [1, 1.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Drenado progresivo de texturas de Link en la Fuente de las Hadas (f 158..268)
  const textureDrain = interpolate(frame, [158, 268], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const battleZoom = interpolate(frame, [135, 280], [1.0, 1.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Hoja infantil a crayón deslizándose en los últimos 14 frames (f 358..374)
  const crayonSweep = interpolate(frame, [358, 374], [1120, -40], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a10", overflow: "hidden" }}>
      {phase === "basement" && (
        /* ==================== BEAT 1: SÓTANO DE ADAM Y BRIAN ==================== */
        <AbsoluteFill
          style={{
            transform: `scale(${basementZoom})`,
            transformOrigin: "540px 580px",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {/* CAPA 1 — FONDO: Pared de bloques de cemento de sótano, tuberías y lámpara */}
            <rect x="0" y="0" width="1080" height="1920" fill="#12141c" />
            {/* Bloques de concreto en pared */}
            <g stroke="#0a0c12" strokeWidth="3" opacity="0.7">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((row) => (
                <g key={row}>
                  <line x1="0" y1={220 + row * 105} x2="1080" y2={220 + row * 105} />
                  {[0, 1, 2, 3, 4, 5].map((col) => (
                    <line
                      key={col}
                      x1={col * 190 + (row % 2) * 95}
                      y1={220 + row * 105}
                      x2={col * 190 + (row % 2) * 95}
                      y2={325 + row * 105}
                    />
                  ))}
                </g>
              ))}
            </g>
            {/* Tuberías metálicas en techo y pared */}
            <rect x="0" y="246" width="1080" height="22" fill="#27303f" stroke="#090c12" strokeWidth="3" />
            <rect x="128" y="246" width="22" height="900" fill="#1e2532" stroke="#090c12" strokeWidth="3" />
            {/* Lámpara colgante cálida */}
            <line x1="540" y1="0" x2="540" y2="270" stroke="#090c12" strokeWidth="6" />
            <polygon points="480,270 600,270 626,310 454,310" fill="#334155" stroke="#090c12" strokeWidth="4" />
            <polygon points="460,310 620,310 880,1180 200,1180" fill="#f59e0b" opacity="0.07" />

            {/* Piso de concreto del sótano */}
            <rect x="0" y="1140" width="1080" height="780" fill="#0d0f16" />
            <line x1="0" y1="1140" x2="1080" y2="1140" stroke="#05060a" strokeWidth="6" />

            {/* CAPA 2 — PLANO MEDIO: TV CRT, mesa baja con N64, cartuchos y Adam vs Brian */}
            {/* Mueble y TV CRT al centro */}
            <rect x="300" y="750" width="480" height="390" rx="8" fill="#201916" stroke="#090c12" strokeWidth="5" />
            <CrtTvProp x={320} y={400} width={440} height={352} powerOn screenGlowColor="#dc2626">
              <svg x="0" y="0" width="372" height="256" viewBox="0 0 1080 960">
                <FairyFountainBackdrop corrupted />
                <ThePrincessRig mode="boss_red_particles" x={340} y={140} scale={1.08} />
              </svg>
            </CrtTvProp>

            {/* Consola N64 + Pila de cartuchos en la mesa baja */}
            <N64ConsoleProp x={420} y={760} scale={0.78} powerOn cartridgeLabel="OOT" />
            <CartridgeStackProp x={645} y={840} scale={0.75} />

            {/* Adam (izquierda, broad, hold_knife_tense) bloqueando a Brian */}
            <HumanBase
              preset="adam"
              pose="hold_knife_tense"
              emotion="intense"
              facing="right"
              x={110}
              y={590}
              scale={1.0}
              rimLightColor="#ef4444"
            />

            {/* Brian (derecha, average, reach_power_off) intentando apagar la consola */}
            <HumanBase
              preset="brian"
              pose="reach_power_off"
              emotion="horrified"
              facing="left"
              x={575}
              y={605}
              scale={0.96}
              rimLightColor="#ef4444"
            />

            {/* CAPA 3 — PRIMER PLANO: Polvo flotante y resplandor carmesí */}
            <g opacity="0.5">
              {Array.from({ length: 14 }, (_, i) => {
                const px = 80 + random(`s4b-x-${i}`) * 860;
                const py = 330 + ((random(`s4b-y-${i}`) * 840 - frame * 0.7) % 840 + 840) % 840;
                return <circle key={i} cx={px} cy={py} r={2.5} fill={i % 2 === 0 ? "#fca5a5" : "#fde68a"} />;
              })}
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {phase === "battle" && (
        /* ==================== BEAT 2: FUENTE DE LAS HADAS — TEXTURE DRAIN ==================== */
        <AbsoluteFill
          style={{
            transform: `scale(${battleZoom})`,
            transformOrigin: "540px 720px",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {/* CAPA 1 — FONDO: Fuente de las Hadas corrupta 2.5D */}
            <FairyFountainBackdrop corrupted />

            {/* Barra de jefe N64 superior en zona segura (y: 306) */}
            <g transform="translate(110, 306)">
              <rect x="0" y="0" width="760" height="72" rx="8" fill="rgba(12, 6, 12, 0.88)" stroke="#dc2626" strokeWidth="3" />
              <text x="24" y="30" fill="#fca5a5" fontSize="18" fontWeight="900" fontFamily="monospace">
                FASE 6/6 · TEXTURAS DE LINK: {Math.round((1 - textureDrain) * 100)}%
              </text>
              <rect x="24" y="42" width="712" height="16" rx="3" fill="#1f2937" />
              <rect
                x="24"
                y="42"
                width={Math.max(0, 712 * (1 - textureDrain))}
                height="16"
                rx="3"
                fill={textureDrain > 0.65 ? "#ef4444" : "#22c55e"}
              />
            </g>

            {/* CAPA 2 — PLANO MEDIO: HeroLinkRig drenándose -> ThePrincessRig boss_red_particles */}
            {/* Rayos carmesí de drenado de texturas entre La Princesa y Link */}
            {textureDrain > 0.05 && textureDrain < 0.98 && (
              <g opacity={0.85}>
                <path
                  d={`M 300 780 Q 480 ${720 + Math.sin(frame * 0.4) * 28} 635 675`}
                  stroke="#ef4444"
                  strokeWidth="6"
                  fill="none"
                  strokeDasharray="14 8"
                />
                <path
                  d={`M 290 830 Q 480 ${860 - Math.sin(frame * 0.4) * 24} 640 720`}
                  stroke="#22c55e"
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray="10 10"
                  opacity={1 - textureDrain}
                />
              </g>
            )}

            <HeroLinkRig
              textureDrain={textureDrain}
              pose={textureDrain > 0.72 ? "drained_frozen" : "combat_guard"}
              facing="right"
              x={82}
              y={640}
              scale={1.12}
            />

            <ThePrincessRig
              mode="boss_red_particles"
              x={455}
              y={420}
              scale={1.18}
              wireframeIntensity={0.85}
            />

            {/* CAPA 3 — PRIMER PLANO: Tormenta de triángulos carmesí y verdes */}
            <g>
              {Array.from({ length: 20 }, (_, i) => {
                const px = 70 + random(`bf-x-${i}`) * 860;
                const py = 330 + ((random(`bf-y-${i}`) * 860 - frame * 2.1) % 860 + 860) % 860;
                return (
                  <polygon
                    key={i}
                    points={`${px},${py} ${px + 12},${py + 6} ${px - 6},${py + 14}`}
                    fill={i % 3 === 0 ? "#22c55e" : "#dc2626"}
                    opacity={i % 3 === 0 ? (1 - textureDrain) * 0.8 : 0.7}
                  />
                );
              })}
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {phase === "forum" && (
        /* ==================== BEAT 3: FORO SOMBRÍO — ADAM ESTÁ MUERTO ==================== */
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* CAPA 1 — FONDO: Sótano vacío y sombrío detrás del foro */}
          <rect x="0" y="0" width="1080" height="1920" fill="#07080d" />
          {/* Sofá vacío en penumbra */}
          <rect x="140" y="1010" width="760" height="170" rx="22" fill="#131620" stroke="#05060a" strokeWidth="5" opacity="0.65" />

          {/* CAPA 2 — PLANO MEDIO: Foro THE PRINCESS SOCIETY (mode="adam_dead") en zona segura */}
          <g transform="translate(106, 326) scale(0.95)">
            <PrincessSocietyForum mode="adam_dead" width={820} height={680} />
          </g>

          {/* CAPA 3 — PRIMER PLANO: Polvo gris frío + barrido de hoja a crayón hacia Escena 5 */}
          <g opacity="0.4">
            {Array.from({ length: 10 }, (_, i) => (
              <circle
                key={i}
                cx={90 + random(`s4f-x-${i}`) * 840}
                cy={320 + ((random(`s4f-y-${i}`) * 820 + frame) % 820)}
                r="2.5"
                fill="#f87171"
              />
            ))}
          </g>

          {/* Hoja de dibujo a crayón deslizándose para abrir la Escena 5 */}
          {frame >= 358 && (
            <g transform={`translate(${crayonSweep}, 240) rotate(-3)`}>
              <rect x="0" y="0" width="1160" height="1420" rx="8" fill="#fefce8" stroke="#475569" strokeWidth="8" />
              <circle cx="580" cy="480" r="85" fill="#ffffff" stroke="#1e293b" strokeWidth="8" />
              <line x1="360" y1="620" x2="800" y2="620" stroke="#1e293b" strokeWidth="14" strokeLinecap="round" />
              <polygon points="580,580 430,960 730,960" fill="#ffffff" stroke="#1e293b" strokeWidth="8" />
            </g>
          )}
        </svg>
      )}
    </AbsoluteFill>
  );
};
