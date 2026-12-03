import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { ThePrincessRig } from "../components/stock/ThePrincessRig";
import { KokiriNpcRow } from "../components/stock/PrincessWorldRigs";
import {
  CartridgeStackProp,
  KokiriForestBackdrop,
  N64ConsoleProp,
  N64DialogBox,
} from "../components/stock/PrincessHorrorProps";

/**
 * Scene2KokiriPowerOff — Escena 2 (frames globales 911 – 1272 | locales 0 – 361 | 12.03 s)
 *
 * Bosque Kokiri Congelado y Apagado de Emergencia:
 *  - Beat 1 (0..155): Bosque Kokiri denso de 3 capas con KokiriNpcRow congelados en pose T
 *    mirando rígidamente hacia ThePrincessRig (glitch_vibrate).
 *  - Beat 2 (155..265): Oscuridad envolvente + ThePrincessRig (camera_stare) + N64DialogBox
 *    "CUIDADO CON LA PRINCESA" en zona segura (y: 820) + pulso rojo sutil al oír el grito.
 *  - Beat 3 (265..361): Corte a plano detalle de N64ConsoleProp con mano deslizando POWER
 *    (switchSlide 0 -> 1) y línea blanca horizontal de CRT apagándose al centro.
 */
export const Scene2KokiriPowerOff: React.FC = () => {
  const frame = useCurrentFrame();

  const isPowerCut = frame >= 265;

  // Paneo/zoom suave en el bosque (CERO shake)
  const forestScale = interpolate(frame, [0, 260], [1.0, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Oscurecimiento al aparecer el aviso N64
  const darknessOp = interpolate(frame, [152, 178], [0, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Aparición del cuadro N64 en zona segura (y: 830, nunca toca y >= 1185)
  const dialogOp = interpolate(frame, [162, 176], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulso carmesí de bordes al llegar el grito (f 235..264)
  const screamPulse =
    frame >= 235 && frame < 265
      ? interpolate(frame, [235, 245, 264], [0, 0.42, 0.12])
      : 0;

  // Deslizamiento de la mano apagando el interruptor POWER de la N64 (f 265..340)
  const handProgress = interpolate(frame, [268, 294], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const switchSlide = interpolate(frame, [284, 302], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Línea blanca horizontal de apagado CRT en los últimos 22 frames (f 338..361)
  const crtOffProgress = interpolate(frame, [338, 358], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#05090d", overflow: "hidden" }}>
      {!isPowerCut ? (
        /* ==================== BEATS 1 y 2: BOSQUE KOKIRI CONGELADO ==================== */
        <AbsoluteFill
          style={{
            transform: `scale(${forestScale})`,
            transformOrigin: "540px 680px",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {/* CAPA 1 — FONDO: Bosque Kokiri denso con casas de madera */}
            <KokiriForestBackdrop />

            {/* CAPA 2 — PLANO MEDIO: Aldeanos congelados en Pose T + La Princesa */}
            <KokiriNpcRow count={3} lookDirection="right" x={70} y={810} scale={1.08} />

            {/* La Princesa a la derecha (cambia a camera_stare en la oscuridad) */}
            <ThePrincessRig
              mode={frame >= 158 ? "camera_stare" : "glitch_vibrate"}
              x={frame >= 158 ? 330 : 540}
              y={frame >= 158 ? 305 : 465}
              scale={frame >= 158 ? 1.15 : 1.04}
              wireframeIntensity={frame >= 158 ? 0.85 : 0.65}
            />

            {/* Penumbra al surgir el aviso en la oscuridad */}
            {darknessOp > 0.01 && (
              <rect x="0" y="0" width="1080" height="1920" fill="#020308" opacity={darknessOp} />
            )}

            {/* Re-dibujo de La Princesa emergiendo de la oscuridad por encima del velo */}
            {frame >= 158 && (
              <ThePrincessRig
                mode="camera_stare"
                x={330}
                y={305}
                scale={1.15}
                wireframeIntensity={0.88}
                opacity={interpolate(frame, [158, 176], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
              />
            )}

            {/* Cuadro de diálogo azul clásico N64 en Zona Segura (y: 860..1020) */}
            {dialogOp > 0.01 && (
              <g opacity={dialogOp}>
                <N64DialogBox
                  lines={["AVISO DEL SISTEMA", "CUIDADO CON LA PRINCESA"]}
                  highlightColor="#f87171"
                  x={120}
                  y={860}
                  width={780}
                />
              </g>
            )}

            {/* CAPA 3 — PRIMER PLANO: Esporas/hojas cayendo y borde rojo al grito */}
            <g opacity="0.55">
              {Array.from({ length: 14 }, (_, i) => {
                const lx = 70 + random(`kk-x-${i}`) * 940;
                const ly = (frame * 1.8 + random(`kk-y-${i}`) * 1400) % 1400 + 240;
                return (
                  <ellipse
                    key={i}
                    cx={lx}
                    cy={ly}
                    rx="7"
                    ry="3"
                    fill={frame >= 158 ? "#dc2626" : "#4ade80"}
                    opacity="0.5"
                    transform={`rotate(${i * 35 + frame}, ${lx}, ${ly})`}
                  />
                );
              })}
            </g>

            {screamPulse > 0.01 && (
              <rect
                x="0"
                y="0"
                width="1080"
                height="1920"
                fill="none"
                stroke="#dc2626"
                strokeWidth="70"
                opacity={screamPulse}
              />
            )}
          </svg>
        </AbsoluteFill>
      ) : (
        /* ==================== BEAT 3: PLANO DETALLE APAGADO N64 ==================== */
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* CAPA 1 — FONDO: Mesa oscura de sala con cables y cartuchos */}
          <rect x="0" y="0" width="1080" height="1920" fill="#090d16" />
          <rect x="0" y="740" width="1080" height="1180" fill="#1e1714" stroke="#090c12" strokeWidth="6" />
          {/* Líneas de veta de madera */}
          {[820, 940, 1080, 1260, 1440].map((ly) => (
            <line key={ly} x1="0" y1={ly} x2="1080" y2={ly} stroke="#140f0d" strokeWidth="4" />
          ))}
          {/* Cables negros tras la consola */}
          <path d="M 300 760 C 260 620, 380 500, 420 340" stroke="#0b0f17" strokeWidth="12" fill="none" />
          <path d="M 740 760 C 780 610, 690 480, 720 320" stroke="#0b0f17" strokeWidth="10" fill="none" />
          <CartridgeStackProp x={720} y={630} scale={1.15} />

          {/* CAPA 2 — PLANO MEDIO: Consola Nintendo 64 gigante con interruptor POWER animado */}
          <N64ConsoleProp
            x={160}
            y={590}
            scale={2.35}
            powerOn={switchSlide < 0.65}
            switchSlide={switchSlide}
            cartridgeLabel="OCARINA"
          />

          {/* Etiqueta de acción en zona segura superior */}
          <g transform="translate(170, 340)">
            <rect x="0" y="0" width="680" height="82" rx="10" fill="rgba(15, 23, 42, 0.88)" stroke={switchSlide > 0.6 ? "#22c55e" : "#ef4444"} strokeWidth="3.2" />
            <text x="340" y="52" textAnchor="middle" fill={switchSlide > 0.6 ? "#86efac" : "#fca5a5"} fontSize="30" fontWeight="900" fontFamily="monospace" letterSpacing="2">
              {switchSlide > 0.6 ? "CONSOLA APAGADA · A SALVO" : "DESLIZAR INTERRUPTOR POWER"}
            </text>
          </g>

          {/* CAPA 3 — PRIMER PLANO: Mano del chico deslizando el botón POWER */}
          <g
            transform={`translate(${interpolate(handProgress, [0, 1], [-180, 0])}, ${interpolate(handProgress, [0, 1], [-90, 0]) + switchSlide * 36})`}
          >
            {/* Antebrazo manga gris retro */}
            <path d="M -80 510 L 210 695 L 175 765 L -110 595 Z" fill="#64748b" stroke="#090c12" strokeWidth="5" />
            {/* Mano y dedos presionando el interruptor rojo */}
            <path
              d="M 188 688 L 282 732 Q 312 746 306 774 Q 294 794 264 786 L 246 804 Q 214 812 184 786 L 166 756 Z"
              fill="#eac6aa"
              stroke="#090c12"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Dedo índice apoyado sobre POWER */}
            <path d="M 276 742 L 328 766 Q 344 776 334 794 Q 320 806 298 794 L 254 772 Z" fill="#eac6aa" stroke="#090c12" strokeWidth="4" />
            {/* Chispa suave al hacer clic */}
            {switchSlide > 0.45 && switchSlide < 0.9 && (
              <g stroke="#fde047" strokeWidth="4" strokeLinecap="round">
                <line x1="334" y1="744" x2="356" y2="726" />
                <line x1="354" y1="774" x2="380" y2="770" />
                <line x1="340" y1="806" x2="362" y2="824" />
              </g>
            )}
          </g>

          {/* Línea blanca horizontal de apagado CRT cerrando la escena */}
          {crtOffProgress > 0.01 && (
            <g>
              <rect x="0" y="0" width="1080" height={crtOffProgress * 955} fill="#020306" />
              <rect x="0" y={1920 - crtOffProgress * 955} width="1080" height={crtOffProgress * 955} fill="#020306" />
              <rect
                x={crtOffProgress * 360}
                y={956}
                width={Math.max(12, 1080 - crtOffProgress * 720)}
                height={Math.max(4, 14 * (1 - crtOffProgress * 0.7))}
                rx="4"
                fill="#ffffff"
                opacity={1 - crtOffProgress * 0.35}
              />
            </g>
          )}
        </svg>
      )}
    </AbsoluteFill>
  );
};
