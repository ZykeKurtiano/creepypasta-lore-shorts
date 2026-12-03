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
  CartridgeStackProp,
  FacelessSketchWall,
} from "../components/stock/PrincessHorrorProps";

/**
 * Scene6CarverOrigin — Escena 6 (frames globales 2090 – 2554 | locales 0 – 464 | 15.47 s)
 *
 * El Origen — Hero and Princess y el Sr. Carver:
 *  - Beat 1 (0..185): Oficina de desarrollo de videojuegos de los 90 densa de 3 capas
 *    (pizarrón HERO & PRINCESS [CANCELADO], estantería SDK, monitor CRT beige SGI
 *    mostrando malla wireframe de La Princesa).
 *  - Beat 2 (185..345): Estudio en penumbra con FacelessSketchWall (pencil_90s) cubriendo
 *    toda la pared, hojas en el suelo y mr_carver obsesionado bajo la lámpara de escritorio;
 *    sombra en pose T en la pared y apagado sombrío de la lámpara.
 *  - Beat 3 (345..464): Propagación digital — ThePrincessRig (glitch_vibrate) saltando
 *    desde los bocetos a líneas de código y cartuchos N64 + pulso azul de webcam al final.
 */
export const Scene6CarverOrigin: React.FC = () => {
  const frame = useCurrentFrame();

  const phase: "studio90s" | "carver" | "spread" =
    frame < 185 ? "studio90s" : frame < 345 ? "carver" : "spread";

  // Zoom suave al monitor SGI en Beat 1
  const sgiZoom = interpolate(frame, [95, 182], [1, 1.48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Lámpara del Sr. Carver parpadea una vez y se apaga suavemente al final de Beat 2
  const lampDim =
    frame < 305
      ? 1
      : frame < 312
        ? 0.25
        : frame < 318
          ? 0.9
          : interpolate(frame, [318, 342], [0.9, 0.12], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

  // Luz azul de webcam abriendo la Escena 7 (f 446..464)
  const webcamBlue = interpolate(frame, [446, 464], [0, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0d12", overflow: "hidden" }}>
      {phase === "studio90s" && (
        /* ==================== BEAT 1: OFICINA DEV 1990s + HERO & PRINCESS ==================== */
        <AbsoluteFill
          style={{
            transform: `scale(${sgiZoom})`,
            transformOrigin: "540px 830px",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {/* CAPA 1 — FONDO: Oficina de desarrollo noventera con pizarrón y estantería */}
            <rect x="0" y="0" width="1080" height="1920" fill="#181c24" />
            {/* Paneles acústicos de oficina */}
            <g stroke="#0e1117" strokeWidth="3">
              <line x1="0" y1="260" x2="1080" y2="260" />
              <line x1="360" y1="260" x2="360" y2="1120" />
              <line x1="720" y1="260" x2="720" y2="1120" />
            </g>

            {/* Pizarrón blanco "HERO & PRINCESS [CANCELADO]" en zona segura superior */}
            <g transform="translate(88, 304)">
              <rect x="0" y="0" width="800" height="260" rx="8" fill="#e5e7eb" stroke="#475569" strokeWidth="8" />
              <text x="38" y="54" fill="#1e293b" fontSize="26" fontWeight="900" fontFamily="monospace">
                PROYECTO N64 (1998):
              </text>
              <text x="38" y="108" fill="#0f172a" fontSize="42" fontWeight="900" fontFamily="Georgia, serif">
                HERO AND PRINCESS
              </text>
              {/* Diagrama IA en pizarrón */}
              <rect x="40" y="138" width="240" height="82" rx="4" fill="none" stroke="#1d4ed8" strokeWidth="3" />
              <text x="160" y="176" textAnchor="middle" fill="#1e3a8a" fontSize="18" fontWeight="800" fontFamily="monospace">
                IA ADAPTATIVA
              </text>
              <text x="160" y="204" textAnchor="middle" fill="#1e3a8a" fontSize="16" fontFamily="monospace">
                [SIN TEXTURAS]
              </text>
              {/* Sello rojo CANCELADO */}
              <g transform="translate(520, 148) rotate(-9)">
                <rect x="-165" y="-36" width="330" height="72" rx="6" fill="none" stroke="#dc2626" strokeWidth="7" />
                <text x="0" y="14" textAnchor="middle" fill="#dc2626" fontSize="40" fontWeight="900" fontFamily="monospace" letterSpacing="4">
                  CANCELADO
                </text>
              </g>
            </g>

            {/* CAPA 2 — PLANO MEDIO: Escritorio 90s + Monitor SGI beige con malla wireframe */}
            <rect x="0" y="1080" width="1080" height="44" fill="#3b2f26" stroke="#090c12" strokeWidth="4" />
            <rect x="0" y="1124" width="1080" height="796" fill="#0d1016" />

            {/* Estación beige CRT SGI de los 90 */}
            <g transform="translate(240, 610)">
              {/* Carcasa beige clásica */}
              <rect x="0" y="0" width="540" height="430" rx="18" fill="#c7c2b2" stroke="#090c12" strokeWidth="5" />
              <rect x="26" y="26" width="488" height="330" rx="12" fill="#060c14" stroke="#090c12" strokeWidth="4" />
              {/* Pantalla wireframe CAD/N64 de La Princesa */}
              <svg x="26" y="26" width="488" height="330" viewBox="0 0 488 330">
                <rect x="0" y="0" width="488" height="330" fill="#040b14" />
                <g stroke="#1e3a5f" strokeWidth="1" opacity="0.6">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
                    <line key={`g1-${k}`} x1={k * 61} y1="0" x2={k * 61} y2="330" />
                  ))}
                  {[0, 1, 2, 3, 4, 5].map((k) => (
                    <line key={`g2-${k}`} x1="0" y1={k * 66} x2="488" y2={k * 66} />
                  ))}
                </g>
                <ThePrincessRig mode="tpose_float" x={144} y={24} scale={0.46} wireframeIntensity={0.95} showShadow={false} />
                <text x="16" y="28" fill="#38bdf8" fontSize="14" fontWeight="800" fontFamily="monospace">
                  SGI_DEV // MODEL: PRINCESS_AI.OBJ
                </text>
                <text x="16" y="314" fill="#ef4444" fontSize="15" fontWeight="900" fontFamily="monospace">
                  STATUS: ABORTED · FACE_TEX: MISSING
                </text>
              </svg>
              {/* Base monitor y LED verde */}
              <circle cx="486" cy="392" r="7" fill="#22c55e" stroke="#090c12" strokeWidth="2" />
              <rect x="190" y="430" width="160" height="40" fill="#a8a393" stroke="#090c12" strokeWidth="4" />
            </g>

            {/* Disquetes y manuales SDK apilados a los lados */}
            <rect x="92" y="1008" width="110" height="72" rx="4" fill="#1e3a8a" stroke="#090c12" strokeWidth="3.5" />
            <rect x="114" y="1008" width="66" height="28" fill="#e2e8f0" stroke="#090c12" strokeWidth="2" />
            <CartridgeStackProp x={795} y={1035} scale={0.85} />

            {/* CAPA 3 — PRIMER PLANO: Polvo bajo tubo fluorescente */}
            <g opacity="0.45">
              {Array.from({ length: 12 }, (_, i) => (
                <circle
                  key={i}
                  cx={80 + random(`s6a-x-${i}`) * 840}
                  cy={320 + ((random(`s6a-y-${i}`) * 800 - frame * 0.6) % 800 + 800) % 800}
                  r="2.5"
                  fill="#cbd5e1"
                />
              ))}
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {phase === "carver" && (
        /* ==================== BEAT 2: EL SEÑOR CARVER RODEADO DE BOCETOS ==================== */
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* CAPA 1 — FONDO: Estudio oscuro tapizado de bocetos a lápiz sin rostro */}
          <rect x="0" y="0" width="1080" height="1920" fill="#0d0e14" />
          <FacelessSketchWall styleMode="pencil_90s" x={78} y={306} scale={1.1} />
          <FacelessSketchWall styleMode="pencil_90s" x={320} y={560} scale={1.0} />

          {/* Sombra ominosa en pose T proyectada en la pared detrás de Carver */}
          <g transform="translate(650, 420) scale(1.1)" opacity={0.48 * lampDim}>
            <line x1="-110" y1="90" x2="110" y2="90" stroke="#020307" strokeWidth="22" />
            <polygon points="0,70 -64,340 64,340" fill="#020307" />
            <ellipse cx="0" cy="24" rx="34" ry="44" fill="#020307" />
          </g>

          {/* Piso y hojas arrugadas tiradas */}
          <rect x="0" y="1090" width="1080" height="830" fill="#101118" />
          {[140, 290, 680, 810].map((px, i) => (
            <polygon
              key={i}
              points={`${px},1130 ${px + 42},1122 ${px + 54},1156 ${px + 10},1162`}
              fill="#d4d4d8"
              stroke="#090c12"
              strokeWidth="2.5"
              opacity="0.72"
            />
          ))}

          {/* CAPA 2 — PLANO MEDIO: Escritorio, lámpara cálida y Mr. Carver */}
          {/* Haz de lámpara de escritorio */}
          <polygon
            points="690,620 820,620 960,1150 220,1150"
            fill="#f59e0b"
            opacity={0.18 * lampDim}
          />
          <rect x="520" y="920" width="420" height="24" fill="#2c221c" stroke="#090c12" strokeWidth="4" />
          {/* Patas del escritorio ancladas firmemente al piso */}
          <rect x="544" y="944" width="22" height="206" fill="#1f1814" stroke="#090c12" strokeWidth="3.5" />
          <rect x="894" y="944" width="22" height="206" fill="#1f1814" stroke="#090c12" strokeWidth="3.5" />
          <rect x="566" y="1096" width="328" height="14" fill="#18120f" stroke="#090c12" strokeWidth="3" />
          {/* Lámpara de escritorio derecha */}
          <path d="M 790 920 L 820 740 L 745 630" stroke="#475569" strokeWidth="10" fill="none" strokeLinecap="round" />
          <polygon points="695,620 795,600 815,648 680,664" fill="#1e293b" stroke="#090c12" strokeWidth="4" />

          {/* Mr. Carver obsesionado dibujando */}
          <HumanBase
            preset="mr_carver"
            pose="draw_sketch_obsessed"
            emotion="obsessed"
            facing="right"
            showChair
            x={195}
            y={565}
            scale={1.0}
            rimLightColor={lampDim > 0.4 ? "#f59e0b" : "#334155"}
          />

          {/* Velo de oscuridad al apagarse la lámpara */}
          <rect x="0" y="0" width="1080" height="1920" fill="#020306" opacity={(1 - lampDim) * 0.78} />
        </svg>
      )}

      {phase === "spread" && (
        /* ==================== BEAT 3: PROPAGACIÓN DIGITAL A OTROS JUEGOS ==================== */
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* CAPA 1 — FONDO: Matriz oscura de circuitos, código y bocetos rasgados */}
          <rect x="0" y="0" width="1080" height="1920" fill="#060811" />
          {/* Líneas de datos carmesí/cian conectando cartuchos */}
          <g strokeWidth="3.5" fill="none">
            <path d="M 520 680 C 320 640, 220 520, 175 430" stroke="#dc2626" strokeDasharray="12 6" />
            <path d="M 520 680 C 720 640, 800 500, 815 415" stroke="#dc2626" strokeDasharray="12 6" />
            <path d="M 520 740 C 310 820, 230 920, 185 1030" stroke="#38bdf8" strokeDasharray="10 6" />
            <path d="M 520 740 C 710 820, 790 920, 810 1030" stroke="#ef4444" strokeDasharray="10 6" />
          </g>

          {/* Nodos de cartuchos infectándose en las 4 esquinas seguras */}
          <CartridgeStackProp x={86} y={370} scale={0.95} />
          <CartridgeStackProp x={745} y={370} scale={0.95} />
          <CartridgeStackProp x={92} y={1020} scale={0.95} />
          <CartridgeStackProp x={745} y={1020} scale={0.95} />

          {/* CAPA 2 — PLANO MEDIO: La Princesa emergiendo del código roto */}
          <ThePrincessRig mode="glitch_vibrate" x={305} y={345} scale={1.14} wireframeIntensity={0.95} />

          {/* CAPA 3 — PRIMER PLANO: Fragmentos poligonales rojos y código */}
          <g opacity="0.72">
            {Array.from({ length: 18 }, (_, i) => {
              const px = 80 + random(`s6s-x-${i}`) * 840;
              const py = 310 + ((random(`s6s-y-${i}`) * 840 - frame * 2.2) % 840 + 840) % 840;
              return (
                <polygon
                  key={i}
                  points={`${px},${py} ${px + 10},${py + 6} ${px - 5},${py + 12}`}
                  fill={i % 2 === 0 ? "#dc2626" : "#38bdf8"}
                />
              );
            })}
          </g>

          {/* Resplandor azul de webcam abriendo la Escena 7 */}
          {webcamBlue > 0.01 && (
            <rect x="0" y="0" width="1080" height="1920" fill="#0ea5e9" opacity={webcamBlue * 0.45} />
          )}
        </svg>
      )}
    </AbsoluteFill>
  );
};
