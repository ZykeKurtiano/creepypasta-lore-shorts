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
import { CaveAmalgamRig } from "../components/stock/PrincessWorldRigs";
import {
  CrtTvProp,
  GameCubeProp,
  HyruleFieldBackdrop,
  Livestream2000sFrame,
} from "../components/stock/PrincessHorrorProps";

/**
 * Scene7DanielStream — Escena 7 (frames globales 2554 – 2987 | locales 0 – 433 | 14.43 s)
 *
 * El Directo de Daniel y la Trampa de GameCube:
 *  - Beat 1 (0..145): Cuarto oscuro de transmisión con luz azul de webcam, GameCubeProp
 *    zumbando con LED naranja (overheating), TV inicialmente apagada, dan_tester con
 *    reflejo azul en lentes y marco LIVE superior.
 *  - Beat 2 (145..280): Daniel grita a la pantalla (yell_at_screen) mientras el directo
 *    revela Hyrule bajo cielo rojo sangre (bloodSky), CaveAmalgamRig y ThePrincessRig
 *    (camera_stare).
 *  - Beat 3 (280..433): La transmisión colapsa a negro llenándose de texto blanco
 *    "ME DEJARON · ME DEJARON" en Livestream2000sFrame mientras el chat entra en pánico.
 */
export const Scene7DanielStream: React.FC = () => {
  const frame = useCurrentFrame();

  const phase: "trap" | "duel" | "takeover" =
    frame < 145 ? "trap" : frame < 280 ? "duel" : "takeover";

  const duelZoom = interpolate(frame, [145, 275], [1.0, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Pulso rojo suave del indicador REC/LIVE
  const recPulse = 0.55 + 0.45 * Math.sin(frame * 0.2);

  return (
    <AbsoluteFill style={{ backgroundColor: "#04070e", overflow: "hidden" }}>
      {phase === "trap" && (
        /* ==================== BEAT 1: CUARTO OSCURO + GAMECUBE ZUMBANDO ==================== */
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* CAPA 1 — FONDO: Cuarto oscuro de transmisión con cables y foco rojo de webcam */}
          <rect x="0" y="0" width="1080" height="1920" fill="#060a14" />
          {/* Resplandor azul frío del monitor/webcam */}
          <defs>
            <radialGradient id="s7BlueGlow" cx="35%" cy="55%" r="55%">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#04070e" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="1080" height="1920" fill="url(#s7BlueGlow)" />
          {/* Cables pegados a la pared y póster borroso */}
          <path d="M 110 260 C 125 560, 90 780, 140 1080" stroke="#111827" strokeWidth="8" fill="none" />
          <path d="M 830 280 C 815 580, 860 760, 790 1080" stroke="#111827" strokeWidth="7" fill="none" />
          {/* Indicador superior LIVE en zona segura (y: 306) */}
          <g transform="translate(88, 306)">
            <rect x="0" y="0" width="800" height="68" rx="8" fill="rgba(9, 13, 24, 0.92)" stroke="#ef4444" strokeWidth="2.8" />
            <circle cx="38" cy="34" r="10" fill="#dc2626" opacity={recPulse} />
            <text x="64" y="42" fill="#f8fafc" fontSize="24" fontWeight="900" fontFamily="monospace">
              LIVE · DAN_TESTER · TV APAGADA / GAMECUBE ACTIVA
            </text>
          </g>

          {/* CAPA 2 — PLANO MEDIO: Escritorio con TV apagada, GameCube zumbando y Dan */}
          <rect x="0" y="1070" width="1080" height="36" fill="#1e1b22" stroke="#090c12" strokeWidth="4" />
          <rect x="0" y="1106" width="1080" height="814" fill="#070a10" />

          {/* Televisor CRT apagado a la derecha */}
          <CrtTvProp x={505} y={420} width={385} height={310} powerOn={false} />
          <text x="698" y="565" textAnchor="middle" fill="#475569" fontSize="20" fontWeight="900" fontFamily="monospace">
            [ TV OFF ]
          </text>

          {/* GameCube morada/negra sobrecalentada zumbando con LED naranja */}
          <GameCubeProp x={580} y={830} scale={1.15} powerOn overheating />

          {/* Cable de video entre GameCube y TV */}
          <path d="M 650 860 C 600 800, 620 760, 650 730" stroke="#0f172a" strokeWidth="8" fill="none" />

          {/* Daniel demacrado con luz azul reflejada en los lentes */}
          <HumanBase
            preset="dan_tester"
            pose="sit_stream_webcam"
            emotion="obsessed"
            facing="right"
            showChair
            x={108}
            y={530}
            scale={1.04}
            rimLightColor="#38bdf8"
          />

          {/* CAPA 3 — PRIMER PLANO: Ondas sutiles del zumbido de consola y polvo azul */}
          <g opacity="0.48">
            {Array.from({ length: 12 }, (_, i) => (
              <circle
                key={i}
                cx={80 + random(`s7a-x-${i}`) * 840}
                cy={320 + ((random(`s7a-y-${i}`) * 820 - frame * 0.8) % 820 + 820) % 820}
                r="2.5"
                fill={i % 3 === 0 ? "#fb923c" : "#38bdf8"}
              />
            ))}
          </g>
        </svg>
      )}

      {phase === "duel" && (
        /* ==================== BEAT 2: DUELO EN VIVO — CIELO ROJO Y AMALGAMA ==================== */
        <AbsoluteFill
          style={{
            transform: `scale(${duelZoom})`,
            transformOrigin: "540px 660px",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {/* CAPA 1 — FONDO: Cuarto oscuro invadido por luz roja del stream */}
            <rect x="0" y="0" width="1080" height="1920" fill="#090408" />

            {/* CAPA 2 — PLANO MEDIO: Marco Livestream2000sFrame en Zona Segura (y: 300..1020) */}
            <Livestream2000sFrame
              takeoverMeDejaron={false}
              viewerCount={189}
              x={84}
              y={300}
              width={830}
              height={720}
            >
              {/* Contenido del stream: Hyrule cielo rojo sangre + CaveAmalgamRig + ThePrincessRig */}
              <svg x="0" y="0" width="580" height="644" viewBox="0 0 1080 1200">
                <HyruleFieldBackdrop bloodSky />
                <CaveAmalgamRig x={55} y={470} scale={1.15} />
                <ThePrincessRig mode="camera_stare" x={485} y={320} scale={1.12} wireframeIntensity={0.9} />
              </svg>
            </Livestream2000sFrame>

            {/* Recuadro inferior derecho de webcam de Daniel gritando (y: 785..1005, dentro de zona segura) */}
            <g transform="translate(106, 782)">
              <rect x="0" y="0" width="235" height="224" rx="8" fill="#070d1a" stroke="#38bdf8" strokeWidth="3.5" />
              <svg x="4" y="4" width="227" height="216" viewBox="50 60 270 300">
                <rect x="50" y="60" width="270" height="300" fill="#091120" />
                <HumanBase
                  preset="dan_tester"
                  pose="yell_at_screen"
                  emotion="shouting"
                  facing="right"
                  x={0}
                  y={10}
                  scale={1.0}
                  showContactShadow={false}
                  rimLightColor="#ef4444"
                />
              </svg>
              <rect x="10" y="10" width="96" height="22" rx="3" fill="rgba(220,38,38,0.88)" />
              <text x="58" y="25" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="900" fontFamily="monospace">
                WEBCAM · DAN
              </text>
            </g>

            {/* CAPA 3 — PRIMER PLANO: Fragmentos poligonales carmesí */}
            <g opacity="0.62">
              {Array.from({ length: 14 }, (_, i) => {
                const px = 80 + random(`s7b-x-${i}`) * 840;
                const py = 310 + ((random(`s7b-y-${i}`) * 800 - frame * 1.9) % 800 + 800) % 800;
                return (
                  <polygon
                    key={i}
                    points={`${px},${py} ${px + 10},${py + 6} ${px - 4},${py + 12}`}
                    fill="#dc2626"
                  />
                );
              })}
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {phase === "takeover" && (
        /* ==================== BEAT 3: COLAPSO A NEGRO — ME DEJARON ==================== */
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* CAPA 1 — FONDO: Oscuridad total con silueta fantasma de La Princesa detrás */}
          <rect x="0" y="0" width="1080" height="1920" fill="#030205" />
          <ThePrincessRig
            mode="camera_stare"
            x={330}
            y={310}
            scale={1.15}
            opacity={0.22 + 0.1 * Math.sin(frame * 0.25)}
            showShadow={false}
          />

          {/* CAPA 2 — PLANO MEDIO: Livestream colapsado "ME DEJARON" en Zona Segura */}
          <Livestream2000sFrame
            takeoverMeDejaron
            viewerCount={247}
            x={84}
            y={308}
            width={830}
            height={748}
          />

          {/* CAPA 3 — PRIMER PLANO: Destello rojo perimetral sutil (sin shake) */}
          <rect
            x="0"
            y="0"
            width="1080"
            height="1920"
            fill="none"
            stroke="#991b1b"
            strokeWidth="36"
            opacity={0.28 + 0.14 * Math.sin(frame * 0.22)}
          />
        </svg>
      )}
    </AbsoluteFill>
  );
};
