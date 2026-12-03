import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { ThePrincessRig } from "../components/stock/ThePrincessRig";
import {
  N64ConsoleProp,
  PrincessSocietyForum,
} from "../components/stock/PrincessHorrorProps";

/**
 * Scene8ForumTruth — Escena 8 (frames globales 2987 – 3542 | locales 0 – 555 | 18.50 s)
 *
 * La Invasión del Foro y la Verdad Final:
 *  - Beat 1 (0..175): Foro THE PRINCESS SOCIETY (mode="hijacked") invadido sobre red
 *    digital oscura rota ("NUNCA QUISE MATAR A NADIE", "¿QUÉ SOY?").
 *  - Beat 2 (175..365): Composición de alto impacto — Ojo humano / lente CRT del espectador
 *    desde el que emerge el contorno low-poly de ThePrincessRig ("UNA IDEA VIVA").
 *  - Beat 3 (365..555): ThePrincessRig en el centro superior + N64ConsoleProp deslizando
 *    POWER a OFF (sincronizado con "apaga el juego" en f=460) + remate cinético centrado
 *    "SI LA VES, APAGA EL JUEGO" y línea final de apagado CRT suave a negro.
 */
export const Scene8ForumTruth: React.FC = () => {
  const frame = useCurrentFrame();

  const phase: "hijack" | "living_idea" | "finale" =
    frame < 175 ? "hijack" : frame < 365 ? "living_idea" : "finale";

  // Zoom suave cinematográfico en Beat 2 (el ojo / monitor -> La Princesa)
  const ideaZoom = interpolate(frame, [175, 360], [1.0, 1.32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Interruptor POWER deslizándose a OFF exactamente en "apaga el juego" (f 454..474)
  const switchSlide = interpolate(frame, [454, 474], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Aparición del remate final tras apagar la consola (f 472..535)
  const finaleCardOp = interpolate(frame, [468, 482], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Línea final de apagado CRT hacia negro total en los últimos 22 frames (f 530..555)
  const shutdownProg = interpolate(frame, [530, 552], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#04050a", overflow: "hidden" }}>
      {phase === "hijack" && (
        /* ==================== BEAT 1: INVASIÓN DEL FORO THE PRINCESS SOCIETY ==================== */
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* CAPA 1 — FONDO: Red digital oscura rota con nodos carmesí */}
          <rect x="0" y="0" width="1080" height="1920" fill="#07040a" />
          <g stroke="#7f1d1d" strokeWidth="2" opacity="0.45">
            <line x1="0" y1="360" x2="1080" y2="1120" />
            <line x1="1080" y1="320" x2="0" y2="1160" />
            <line x1="540" y1="0" x2="540" y2="1920" />
          </g>

          {/* CAPA 2 — PLANO MEDIO: Foro invadido en Zona Segura (y: 320..985) */}
          <g transform="translate(106, 320) scale(0.95)">
            <PrincessSocietyForum mode="hijacked" width={820} height={680} />
          </g>

          {/* CAPA 3 — PRIMER PLANO: Fragmentos poligonales rojos y aristas wireframe */}
          <g opacity="0.68">
            {Array.from({ length: 18 }, (_, i) => {
              const px = 70 + random(`s8a-x-${i}`) * 860;
              const py = 300 + ((random(`s8a-y-${i}`) * 840 - frame * 2.0) % 840 + 840) % 840;
              return (
                <polygon
                  key={i}
                  points={`${px},${py} ${px + 11},${py + 6} ${px - 5},${py + 12}`}
                  fill={i % 2 === 0 ? "#dc2626" : "#f8fafc"}
                />
              );
            })}
          </g>
        </svg>
      )}

      {phase === "living_idea" && (
        /* ==================== BEAT 2: UNA IDEA VIVA — OJO / MONITOR DEL ESPECTADOR ==================== */
        <AbsoluteFill
          style={{
            transform: `scale(${ideaZoom})`,
            transformOrigin: "500px 720px",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {/* CAPA 1 — FONDO: Vacío digital nocturno con constelación de wireframe */}
            <rect x="0" y="0" width="1080" height="1920" fill="#050711" />
            <defs>
              <radialGradient id="s8Iris" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="55%" stopColor="#1e3a5f" />
                <stop offset="85%" stopColor="#dc2626" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#050711" />
              </radialGradient>
            </defs>

            {/* Placa superior en zona segura (y: 312) */}
            <g transform="translate(175, 312)">
              <rect x="0" y="0" width="650" height="86" rx="10" fill="rgba(7, 10, 20, 0.92)" stroke="#ef4444" strokeWidth="3.2" />
              <text x="325" y="55" textAnchor="middle" fill="#f8fafc" fontSize="36" fontWeight="900" fontFamily="monospace" letterSpacing="5">
                UNA IDEA VIVA
              </text>
            </g>

            {/* CAPA 2 — PLANO MEDIO: Gran ojo humano / lente CRT con La Princesa emergiendo de la pupila */}
            <g transform="translate(500, 745)">
              {/* Esclerótica estilizada 2.5D */}
              <path
                d="M -410 0 Q 0 -240 410 0 Q 0 240 -410 0 Z"
                fill="#0b1120"
                stroke="#475569"
                strokeWidth="5"
              />
              <path
                d="M -360 0 Q 0 -195 360 0 Q 0 195 -360 0 Z"
                fill="#111827"
                stroke="#ef4444"
                strokeWidth="2.5"
                strokeDasharray="10 6"
              />
              {/* Iris circular */}
              <circle cx="0" cy="0" r="172" fill="url(#s8Iris)" stroke="#60a5fa" strokeWidth="3.5" />
              <circle cx="0" cy="0" r="112" fill="#03050a" stroke="#ef4444" strokeWidth="2.5" />
              {/* Contorno low-poly de La Princesa emergiendo del centro del ojo */}
              <ThePrincessRig
                mode="camera_stare"
                x={-210}
                y={-285}
                scale={0.94}
                wireframeIntensity={0.95}
                showShadow={false}
              />
            </g>

            {/* CAPA 3 — PRIMER PLANO: Aristas rojas y partículas flotantes */}
            <g opacity="0.65">
              {Array.from({ length: 16 }, (_, i) => {
                const px = 80 + random(`s8b-x-${i}`) * 840;
                const py = 310 + ((random(`s8b-y-${i}`) * 820 - frame * 1.4) % 820 + 820) % 820;
                return (
                  <polygon
                    key={i}
                    points={`${px},${py} ${px + 9},${py + 5} ${px - 4},${py + 11}`}
                    fill={i % 2 === 0 ? "#dc2626" : "#93c5fd"}
                  />
                );
              })}
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {phase === "finale" && (
        /* ==================== BEAT 3: BOTÓN POWER Y REMATE FINAL ==================== */
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* CAPA 1 — FONDO: Penumbra fría con haz de luz vertical */}
          <rect x="0" y="0" width="1080" height="1920" fill="#04060d" />
          <polygon
            points="310,0 690,0 820,1200 180,1200"
            fill="#1e293b"
            opacity={0.28 * (1 - switchSlide * 0.75)}
          />

          {/* CAPA 2 — PLANO MEDIO: La Princesa en pose T + Consola N64 apagándose */}
          <ThePrincessRig
            mode="tpose_float"
            x={305}
            y={300}
            scale={0.84}
            opacity={1 - switchSlide * 0.82}
            wireframeIntensity={0.85}
          />

          {/* Consola N64 en y: 855..1075 (estrictamente sobre subtítulos en y=1235) */}
          <N64ConsoleProp
            x={260}
            y={860}
            scale={1.52}
            powerOn={switchSlide < 0.65}
            switchSlide={switchSlide}
            cartridgeLabel="PRINCESS"
          />

          {/* Tarjeta cinética final centrada tras apagar la consola (y: 505..740) */}
          {finaleCardOp > 0.01 && (
            <g opacity={finaleCardOp} transform="translate(105, 505)">
              <rect x="0" y="0" width="790" height="232" rx="14" fill="rgba(4, 6, 12, 0.94)" stroke="#dc2626" strokeWidth="4" />
              <text x="395" y="74" textAnchor="middle" fill="#f87171" fontSize="28" fontWeight="900" fontFamily="monospace" letterSpacing="4">
                REGLA #1 · THE PRINCESS SOCIETY
              </text>
              <text x="395" y="142" textAnchor="middle" fill="#f8fafc" fontSize="48" fontWeight="900" fontFamily="'Segoe UI', Arial, sans-serif" letterSpacing="2">
                SI LA VES,
              </text>
              <text x="395" y="200" textAnchor="middle" fill="#fde047" fontSize="50" fontWeight="900" fontFamily="'Segoe UI', Arial, sans-serif" letterSpacing="2">
                APAGA EL JUEGO.
              </text>
            </g>
          )}

          {/* Línea final de apagado CRT a negro absoluto en los últimos 22 frames */}
          {shutdownProg > 0.01 && (
            <g>
              <rect x="0" y="0" width="1080" height={shutdownProg * 960} fill="#000000" />
              <rect x="0" y={1920 - shutdownProg * 960} width="1080" height={shutdownProg * 960} fill="#000000" />
              <rect
                x={shutdownProg * 490}
                y={958}
                width={Math.max(0, 1080 - shutdownProg * 1080)}
                height={Math.max(2, 10 * (1 - shutdownProg))}
                fill="#ffffff"
                opacity={1 - shutdownProg}
              />
            </g>
          )}
        </svg>
      )}
    </AbsoluteFill>
  );
};
