import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import {
  AcaciusRig,
  AnguirusRig,
  BlueAngelRig,
  FaceRig,
  GodzillaRig,
  MothraRig,
  SolomonRig,
} from "../components/stock/GodzillaKaijuRigs";
import { HumanBase } from "../components/stock/HumanBase";
import {
  CartridgeStack,
  NesCemeteryLayer,
  NesConsoleSetup,
  ZachRoomBackdrop,
} from "../components/stock/NesGodzillaProps";
import { FONT_MONO } from "../components/SafeZone";

/**
 * Scene8TributeOutro (frames globales 3369..3794, local 425 frames = 14.17 s):
 *  - Beat A (0..185):  Despedida épica en el cementerio en paz. NesCemeteryLayer
 *                      peaceful (cielo amanecer) con partículas celestes y una
 *                      composición tributo con todos los aliados. Paneo/zoom-out
 *                      muy suave realzando la despedida.
 *  - Beat B (185..425): Corte limpio al cuarto de Zach al amanecer, venta online
 *                      del cartucho y advertencia final (cartel tipográfico en
 *                      zona segura superior y=325..500).
 */

// Partículas celestes flotando suavemente (Beat A).
const CELESTIAL_PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  x: random(i * 7 + 1) * 1080,
  y0: 200 + random(i * 11 + 3) * 700,
  r: 1.6 + random(i * 5 + 2) * 2.6,
  speed: 0.4 + random(i * 9 + 4) * 0.7,
  phase: random(i * 13 + 5) * 600,
}));

export const Scene8TributeOutro: React.FC = () => {
  const frame = useCurrentFrame();

  /* ===== Beat A: paneo/zoom-out suave de la despedida ===== */
  const outScale = interpolate(frame, [0, 185], [1.06, 1.0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outPanY = interpolate(frame, [0, 185], [30, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* ===== Beat B: advertencia final (últimos 115 frames) ===== */
  const warnP = interpolate(frame, [310, 332], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const warnRise = interpolate(warnP, [0, 1], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const laptopFlicker =
    frame >= 310 ? 0.12 + Math.sin(frame * 0.5) * 0.07 : 0;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <radialGradient id="s8-crimson" cx="50%" cy="22%" r="45%">
            <stop offset="0%" stopColor="#dc2626" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {frame < 185 ? (
          /* ============ BEAT A — Despedida épica en el cementerio en paz ============ */
          <g transform={`translate(0 ${outPanY})`}>
            <g transform={`translate(540 960) scale(${outScale}) translate(-540 -960)`}>
              {/* Cementerio en paz (cielo azul amanecer, luna serena) */}
              <NesCemeteryLayer peaceful />

              {/* Velo cálido de amanecer sobre el cielo */}
              <rect x={0} y={0} width={1080} height={1080} fill="#fde68a" opacity={0.05} />

              {/* Face pequeño y sereno al fondo izquierdo */}
              <FaceRig expression="neutral_grin" scale={0.55} x={70} y={100} />

              {/* Mothra planeando en lo alto a la derecha */}
              <MothraRig scale={0.7} x={640} y={210} />

              {/* Anguirus y Solomon acompañando en segundo plano */}
              <AnguirusRig facing="left" scale={0.6} x={600} y={870} />
              <SolomonRig wingsOpen scale={0.7} x={520} y={810} />

              {/* Godzilla y Acacius a los costados sobre el suelo */}
              <GodzillaRig mode="idle" facing="right" scale={0.9} x={40} y={729} />
              <AcaciusRig facing="left" scale={0.85} x={690} y={714} />

              {/* Ángel Azul flotando luminosa en el centro */}
              <BlueAngelRig cryingBlood={false} scale={1.0} x={380} y={395} />

              {/* Partículas celestes flotando suavemente */}
              <g pointerEvents="none">
                {CELESTIAL_PARTICLES.map((p, i) => {
                  const y = p.y0 - ((frame * p.speed + p.phase) % 700);
                  return (
                    <circle
                      key={`cel-${i}`}
                      cx={p.x}
                      cy={y}
                      r={p.r}
                      fill={i % 2 === 0 ? "#bae6fd" : "#fde047"}
                      opacity={0.25 + 0.25 * Math.abs(Math.sin(frame * 0.05 + i))}
                    />
                  );
                })}
              </g>
            </g>
          </g>
        ) : (
          /* ============ BEAT B — Cuarto de Zach al amanecer y venta online ============ */
          <g>
            {/* Cuarto denso de Zach al amanecer con laptop de venta */}
            <ZachRoomBackdrop
              timeOfDay="dawn"
              showLaptop
              laptopText="FOR SALE: NES GODZILLA"
            />

            {/* Consola NES desconectada sobre el escritorio */}
            <NesConsoleSetup x={120} y={912} scale={0.7} powerOn={false} />

            {/* Pila de cartuchos sobre el escritorio */}
            <CartridgeStack x={420} y={968} scale={0.6} />

            {/* Destello sutil en la laptop (advertencia final) */}
            <rect
              x={662}
              y={880}
              width={196}
              height={92}
              fill="#bfdbfe"
              opacity={laptopFlicker}
            />

            {/* Zach de pie firme sosteniendo el cartucho indeciso */}
            <HumanBase
              preset="zach"
              pose="hold_cartridge_dilemma"
              emotion="melancholy"
              facing="right"
              scale={1.5}
              x={270}
              y={580}
              showContactShadow
              rimLightColor="#fde68a"
            />

            {/* Cartel tipográfico limpio en zona segura superior (y=325..500) */}
            <g opacity={warnP} transform={`translate(0 ${warnRise})`}>
              <rect x={180} y={340} width={720} height={150} rx={14} fill="rgba(4,5,7,0.72)" stroke="#7f1d1d" strokeWidth={4} />
              <rect x={188} y={348} width={704} height={134} rx={9} fill="none" stroke="#dc2626" strokeWidth={2} opacity={0.4} />
              <text
                x={540}
                y={405}
                textAnchor="middle"
                fill="#fca5a5"
                fontFamily={FONT_MONO}
                fontWeight={900}
                fontSize={42}
                letterSpacing={1}
              >
                SI JUEGA CON TU MENTE...
              </text>
              <text
                x={540}
                y={464}
                textAnchor="middle"
                fill="#dc2626"
                fontFamily={FONT_MONO}
                fontWeight={900}
                fontSize={50}
                letterSpacing={2}
              >
                APAGA LA CONSOLA
              </text>
            </g>

            {/* Resplandor retro carmesí sutil del cartel */}
            <rect
              x={0}
              y={0}
              width={1080}
              height={1920}
              fill="url(#s8-crimson)"
              opacity={warnP * 0.5}
            />
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
