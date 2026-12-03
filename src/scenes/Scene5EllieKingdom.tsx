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
import {
  CrtTvProp,
  FacelessSketchWall,
  N64ConsoleProp,
} from "../components/stock/PrincessHorrorProps";

/**
 * Scene5EllieKingdom — Escena 5 (frames globales 1889 – 2090 | locales 0 – 201 | 6.70 s)
 *
 * Ellie y el Reino Roto:
 *  - Beat 1 (0..88): Cuarto infantil nocturno denso de 3 capas lleno de dibujos a crayón
 *    (FacelessSketchWall), lámpara de estrellas, N64 y ellie (child, sit_draw_crayon).
 *  - Beat 2 (88..145): Micro-beat pesadilla "El Reino Roto" — vacío blanco desolador con
 *    figuras sin rostro congeladas y ThePrincessRig flotando.
 *  - Beat 3 (145..201): Escena sombría con "ELLA NO ES REAL" tachada y sofá/cuarto vacío
 *    frente al brillo de la TV encendida + barrido carpeta 1998 hacia Escena 6.
 */
export const Scene5EllieKingdom: React.FC = () => {
  const frame = useCurrentFrame();

  const phase: "bedroom" | "nightmare" | "empty" =
    frame < 88 ? "bedroom" : frame < 145 ? "nightmare" : "empty";

  const folderSweep = interpolate(frame, [186, 201], [1120, -30], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0c0d18", overflow: "hidden" }}>
      {phase === "bedroom" && (
        /* ==================== BEAT 1: CUARTO INFANTIL TAPIZADO DE DIBUJOS ==================== */
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* CAPA 1 — FONDO: Pared azul-violeta infantil llena de bocetos a crayón */}
          <rect x="0" y="0" width="1080" height="1920" fill="#181b30" />
          {/* Franja de papel tapiz con estrellas tenues */}
          <rect x="0" y="270" width="1080" height="840" fill="#1e223b" />
          <g fill="#fde68a" opacity="0.22">
            {[110, 270, 440, 620, 810].map((sx, idx) => (
              <circle key={idx} cx={sx} cy={312 + (idx % 2) * 34} r="5" />
            ))}
          </g>

          {/* Múltiples dibujos pegados en toda la pared trasera (todos sin rostro) */}
          <FacelessSketchWall styleMode="crayon" x={78} y={334} scale={1.1} />
          <FacelessSketchWall styleMode="crayon" x={335} y={598} scale={0.95} />

          {/* Repisa infantil con lámpara nocturna cálida */}
          <g transform="translate(80, 690)">
            <rect x="0" y="0" width="210" height="16" rx="4" fill="#4c3329" stroke="#090c12" strokeWidth="3" />
            <ellipse cx="64" cy="-36" rx="28" ry="34" fill="#fde68a" stroke="#090c12" strokeWidth="3" />
            <circle cx="64" cy="-36" r="68" fill="#fde68a" opacity="0.16" />
          </g>

          {/* Piso y alfombra cálida infantil */}
          <rect x="0" y="1090" width="1080" height="830" fill="#161421" />
          <ellipse cx="480" cy="1290" rx="420" ry="145" fill="#3b2638" stroke="#090c12" strokeWidth="5" />

          {/* CAPA 2 — PLANO MEDIO: Crayones, hojas en el piso, N64 y Ellie dibujando */}
          {/* Crayones esparcidos */}
          <rect x="200" y="1140" width="44" height="10" rx="2" fill="#dc2626" stroke="#090c12" strokeWidth="2" transform="rotate(-14, 222, 1145)" />
          <rect x="260" y="1165" width="44" height="10" rx="2" fill="#2563eb" stroke="#090c12" strokeWidth="2" transform="rotate(18, 282, 1170)" />
          <rect x="575" y="1148" width="44" height="10" rx="2" fill="#eab308" stroke="#090c12" strokeWidth="2" transform="rotate(-8, 597, 1153)" />

          <N64ConsoleProp x={600} y={1000} scale={0.92} powerOn cartridgeLabel="OOT" />

          {/* Ellie (child, 10 años) dibujando en el piso */}
          <HumanBase
            preset="ellie"
            pose="sit_draw_crayon"
            emotion="curious"
            facing="right"
            x={210}
            y={640}
            scale={1.06}
            rimLightColor="#fde68a"
          />

          {/* CAPA 3 — PRIMER PLANO: Motas cálidas flotando */}
          <g opacity="0.55">
            {Array.from({ length: 12 }, (_, i) => (
              <circle
                key={i}
                cx={80 + random(`s5-x-${i}`) * 840}
                cy={320 + ((random(`s5-y-${i}`) * 820 - frame * 0.7) % 820 + 820) % 820}
                r="3"
                fill="#fde68a"
              />
            ))}
          </g>
        </svg>
      )}

      {phase === "nightmare" && (
        /* ==================== BEAT 2: PESADILLA — EL REINO ROTO (VACÍO BLANCO) ==================== */
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* CAPA 1 — FONDO: Vacío blanco/gris desolador con grietas de horizonte */}
          <defs>
            <linearGradient id="s5Void" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="55%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="1080" height="1920" fill="url(#s5Void)" />
          {/* Líneas de perspectiva rotas del mundo sin texturas */}
          <g stroke="#64748b" strokeWidth="2" opacity="0.5">
            <line x1="0" y1="960" x2="1080" y2="960" />
            <line x1="540" y1="960" x2="80" y2="1520" />
            <line x1="540" y1="960" x2="1000" y2="1520" />
            <line x1="540" y1="960" x2="340" y2="1520" />
            <line x1="540" y1="960" x2="740" y2="1520" />
          </g>

          {/* Figuras sin rostro congeladas en el horizonte */}
          {[140, 290, 740, 860].map((fx, i) => (
            <g key={i} transform={`translate(${fx}, 805) scale(0.58)`} opacity="0.52">
              <line x1="-38" y1="68" x2="38" y2="68" stroke="#475569" strokeWidth="9" />
              <polygon points="0,48 -24,158 24,158" fill="#cbd5e1" stroke="#475569" strokeWidth="3" />
              <ellipse cx="0" cy="24" rx="18" ry="22" fill="#f8fafc" stroke="#475569" strokeWidth="3" />
            </g>
          ))}

          {/* CAPA 2 — PLANO MEDIO: La Princesa flotando en el centro + Ellie apagada */}
          <ThePrincessRig mode="tpose_float" x={315} y={335} scale={1.12} wireframeIntensity={0.78} />

          <HumanBase
            preset="ellie"
            pose="sit_blank_empty"
            emotion="sad_empty"
            facing="right"
            x={96}
            y={710}
            scale={0.86}
          />

          {/* CAPA 3 — PRIMER PLANO: Triángulos wireframe grises y rojos */}
          <g opacity="0.55">
            {Array.from({ length: 12 }, (_, i) => {
              const px = 80 + random(`s5n-x-${i}`) * 840;
              const py = 320 + ((random(`s5n-y-${i}`) * 820 - frame * 1.4) % 820 + 820) % 820;
              return (
                <polygon
                  key={i}
                  points={`${px},${py} ${px + 10},${py + 6} ${px - 4},${py + 12}`}
                  fill={i % 3 === 0 ? "#dc2626" : "#475569"}
                />
              );
            })}
          </g>
        </svg>
      )}

      {phase === "empty" && (
        /* ==================== BEAT 3: "ELLA NO ES REAL" — CUARTO VACÍO ==================== */
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* CAPA 1 — FONDO: Cuarto infantil oscuro, silencio absoluto */}
          <rect x="0" y="0" width="1080" height="1920" fill="#080a12" />
          <rect x="0" y="1060" width="1080" height="860" fill="#0e101a" />
          {/* Dibujos caídos / pálidos en la pared */}
          <g opacity="0.35">
            <FacelessSketchWall styleMode="crayon" x={84} y={500} scale={0.95} />
          </g>

          {/* Frase "ELLA NO ES REAL" en zona segura superior (y: 345) */}
          <g transform="translate(135, 336)">
            <rect x="0" y="0" width="740" height="118" rx="10" fill="rgba(12, 14, 24, 0.92)" stroke="#dc2626" strokeWidth="3.5" />
            <text x="370" y="74" textAnchor="middle" fill="#f8fafc" fontSize="48" fontWeight="900" fontFamily="monospace" letterSpacing="4">
              "ELLA NO ES REAL"
            </text>
            {/* Tachón rojo de crayón */}
            <line x1="90" y1="62" x2="650" y2="54" stroke="#dc2626" strokeWidth="6" opacity="0.82" />
          </g>

          {/* CAPA 2 — PLANO MEDIO: Sofá completamente vacío + TV encendida brillando sola */}
          {/* Sofá vacío */}
          <g transform="translate(115, 890)">
            <rect x="0" y="40" width="440" height="175" rx="20" fill="#231c2c" stroke="#090c12" strokeWidth="5" />
            <rect x="18" y="12" width="404" height="90" rx="14" fill="#2c2438" stroke="#090c12" strokeWidth="4" />
            <rect x="-18" y="88" width="44" height="126" rx="12" fill="#1d1726" stroke="#090c12" strokeWidth="4" />
            <rect x="414" y="88" width="44" height="126" rx="12" fill="#1d1726" stroke="#090c12" strokeWidth="4" />
            {/* Hojas tiradas sobre el sofá vacío */}
            <rect x="160" y="106" width="84" height="58" fill="#fefce8" stroke="#475569" strokeWidth="2.5" transform="rotate(-12, 200, 135)" />
          </g>

          {/* Televisor CRT brillando frío hacia el sofá vacío */}
          <polygon points="620,860 120,1040 120,1180 620,1040" fill="#bae6fd" opacity="0.12" />
          <CrtTvProp x={575} y={760} width={330} height={270} powerOn screenGlowColor="#bae6fd">
            <rect x="0" y="0" width="262" height="174" fill="#e2e8f0" opacity="0.88" />
            <g transform="translate(131, 90) scale(0.32)">
              <ThePrincessRig mode="tpose_float" x={-210} y={-340} showShadow={false} />
            </g>
          </CrtTvProp>

          {/* Barrido carpeta manila de 1998 hacia Escena 6 */}
          {frame >= 186 && (
            <g transform={`translate(${folderSweep}, 260)`}>
              <path d="M 0 60 L 380 60 L 430 0 L 1160 0 L 1160 1440 L 0 1440 Z" fill="#b49a71" stroke="#451a03" strokeWidth="8" />
              <text x="580" y="560" textAnchor="middle" fill="#29160a" fontSize="52" fontWeight="900" fontFamily="monospace">
                ARCHIVO 1998
              </text>
              <text x="580" y="635" textAnchor="middle" fill="#991b1b" fontSize="38" fontWeight="900" fontFamily="monospace">
                HERO &amp; PRINCESS [CANCELADO]
              </text>
            </g>
          )}
        </svg>
      )}
    </AbsoluteFill>
  );
};
