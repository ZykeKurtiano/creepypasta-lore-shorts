import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HumanBase } from "../components/stock/HumanBase";
import { MultiGameCameos } from "../components/stock/PrincessWorldRigs";
import { PrincessSocietyForum } from "../components/stock/PrincessHorrorProps";

/**
 * Scene3PrincessSociety — Escena 3 (frames globales 1272 – 1515 | locales 0 – 243 | 8.10 s)
 *
 * La Sociedad de la Princesa y Múltiples Juegos:
 *  - Beat 1 (0..108): Cuarto universitario nocturno 7 años después con narrator_college
 *    leyendo el monitor CRT + foro THE PRINCESS SOCIETY (mode="rules") en zona segura.
 *  - Beat 2 (108..243): Micro-beats rápidos (~1.5s cada uno) mostrando MultiGameCameos:
 *    Mega Man Legends (108..154), Pokémon 000 (154..198) y torreta de Portal "TE VEO" (198..243).
 */
export const Scene3PrincessSociety: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const showCameos = frame >= 108;

  // Entrada limpia de la tarjeta de cameo en cada beat
  const cameoIndex = frame < 154 ? 0 : frame < 198 ? 1 : 2;
  const beatStart = cameoIndex === 0 ? 108 : cameoIndex === 1 ? 154 : 198;
  const cameoPop = spring({
    frame: Math.max(0, frame - beatStart),
    fps,
    config: { damping: 18, stiffness: 140, mass: 0.7 },
  });
  const activeGame =
    cameoIndex === 0 ? "megaman" : cameoIndex === 1 ? "pokemon" : "portal";
  const cameoMeta = [
    { title: "MEGA MAN LEGENDS", sub: "AVISTAMIENTO EN RUINAS · POSE DE T", accent: "#38bdf8" },
    { title: "POKÉMON · SPRITE 000", sub: "COMBATE CORRUPTO SIN ROSTRO", accent: "#a3e635" },
    { title: 'PORTAL · "TE VEO"', sub: "VOZ SUSURRADA EN AUDÍFONOS", accent: "#ef4444" },
  ][cameoIndex];

  // Zoom suave final hacia alerta roja del foro (f 226..243)
  const endZoom = interpolate(frame, [226, 243], [1, 1.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#070b14", overflow: "hidden" }}>
      {!showCameos ? (
        /* ==================== BEAT 1: CUARTO UNIVERSITARIO + FORO 2000s ==================== */
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* CAPA 1 — FONDO: Habitación nocturna 7 años después */}
          <rect x="0" y="0" width="1080" height="1920" fill="#0b1120" />
          {/* Pared con calendario / reloj digital 02:47 y pósters */}
          <rect x="74" y="302" width="190" height="68" rx="6" fill="#020617" stroke="#334155" strokeWidth="3" />
          <text x="169" y="348" textAnchor="middle" fill="#ef4444" fontSize="34" fontWeight="900" fontFamily="monospace">
            02:47
          </text>
          {/* Etiqueta temporal "7 AÑOS DESPUÉS" en zona segura superior */}
          <g transform="translate(300, 302)">
            <rect x="0" y="0" width="580" height="68" rx="8" fill="rgba(15, 23, 42, 0.9)" stroke="#38bdf8" strokeWidth="2.8" />
            <text x="290" y="45" textAnchor="middle" fill="#e0f2fe" fontSize="28" fontWeight="900" fontFamily="monospace" letterSpacing="3">
              7 AÑOS DESPUÉS · FORO PRIVADO
            </text>
          </g>

          {/* CAPA 2 — PLANO MEDIO: Foro THE PRINCESS SOCIETY en zona segura (y: 392..942) */}
          <g transform="translate(106, 390) scale(0.95)">
            <PrincessSocietyForum mode="rules" width={820} height={585} />
          </g>

          {/* Escritorio inferior + protagonista universitario leyendo */}
          <rect x="0" y="1085" width="1080" height="36" fill="#271e1a" stroke="#090c12" strokeWidth="4" />
          <rect x="0" y="1121" width="1080" height="799" fill="#0d111a" />
          {/* Taza de café y teclado retro */}
          <rect x="460" y="1062" width="190" height="22" rx="4" fill="#cbd5e1" stroke="#090c12" strokeWidth="3" />
          <rect x="690" y="1038" width="46" height="48" rx="6" fill="#991b1b" stroke="#090c12" strokeWidth="3" />

          <HumanBase
            preset="narrator_college"
            pose="sit_pc_reading"
            emotion="unease"
            facing="right"
            showChair
            x={105}
            y={640}
            scale={0.95}
            rimLightColor="#60a5fa"
          />

          {/* CAPA 3 — PRIMER PLANO: Motas de luz azul del monitor */}
          <g opacity="0.45">
            {Array.from({ length: 12 }, (_, i) => {
              const px = 80 + random(`s3-x-${i}`) * 840;
              const py = 340 + ((random(`s3-y-${i}`) * 820 - frame * 0.8) % 820 + 820) % 820;
              return <circle key={i} cx={px} cy={py} r={2 + (i % 3)} fill="#93c5fd" />;
            })}
          </g>
        </svg>
      ) : (
        /* ==================== BEAT 2: MICRO-BEATS MULTIJUEGOS ==================== */
        <AbsoluteFill
          style={{
            transform: `scale(${endZoom})`,
            transformOrigin: "540px 720px",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {/* CAPA 1 — FONDO: Interfaz oscura de archivo del foro + rejilla digital */}
            <rect x="0" y="0" width="1080" height="1920" fill="#060913" />
            <g opacity="0.16" stroke="#38bdf8" strokeWidth="1.5">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((k) => (
                <line key={`v-${k}`} x1={k * 108} y1="0" x2={k * 108} y2="1920" />
              ))}
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((k) => (
                <line key={`h-${k}`} x1="0" y1={k * 160} x2="1080" y2={k * 160} />
              ))}
            </g>

            {/* Encabezado de archivo en zona segura superior */}
            <g transform="translate(88, 306)">
              <rect x="0" y="0" width="804" height="110" rx="10" fill="rgba(13, 19, 33, 0.94)" stroke={cameoMeta.accent} strokeWidth="3.5" />
              <text x="402" y="48" textAnchor="middle" fill={cameoMeta.accent} fontSize="34" fontWeight="900" fontFamily="monospace">
                {cameoMeta.title}
              </text>
              <text x="402" y="88" textAnchor="middle" fill="#cbd5e1" fontSize="21" fontWeight="700" fontFamily="monospace">
                {cameoMeta.sub}
              </text>
            </g>

            {/* CAPA 2 — PLANO MEDIO: Tarjeta de MultiGameCameos a gran escala en Zona Segura */}
            <g
              transform={`translate(490, 748) scale(${0.92 + cameoPop * 0.08}) translate(-396, -275)`}
            >
              <MultiGameCameos game={activeGame} x={0} y={0} scale={2.2} />
            </g>

            {/* Indicadores de los 3 juegos reportados (y: 1055..1125, bien arriba de y=1185) */}
            <g transform="translate(115, 1056)">
              {["MEGA MAN", "POKÉMON 000", "PORTAL"].map((lbl, i) => {
                const active = i === cameoIndex;
                return (
                  <g key={lbl} transform={`translate(${i * 260}, 0)`}>
                    <rect
                      x="0"
                      y="0"
                      width="240"
                      height="54"
                      rx="8"
                      fill={active ? "rgba(127, 29, 29, 0.85)" : "rgba(15, 23, 42, 0.85)"}
                      stroke={active ? "#ef4444" : "#334155"}
                      strokeWidth="2.5"
                    />
                    <text
                      x="120"
                      y="34"
                      textAnchor="middle"
                      fill={active ? "#fef2f2" : "#64748b"}
                      fontSize="20"
                      fontWeight="900"
                      fontFamily="monospace"
                    >
                      {lbl}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* CAPA 3 — PRIMER PLANO: Fragmentos wireframe carmesí flotantes */}
            <g opacity="0.55">
              {Array.from({ length: 12 }, (_, i) => {
                const px = 70 + random(`s3c-x-${i}`) * 840;
                const py = 310 + ((random(`s3c-y-${i}`) * 820 + frame * 1.4) % 820);
                return (
                  <polygon
                    key={i}
                    points={`${px},${py} ${px + 9},${py + 6} ${px - 4},${py + 12}`}
                    fill={i % 2 === 0 ? cameoMeta.accent : "#f8fafc"}
                    opacity="0.55"
                  />
                );
              })}
            </g>
          </svg>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
