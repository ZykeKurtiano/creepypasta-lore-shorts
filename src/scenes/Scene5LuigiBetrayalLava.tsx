import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {
  BloodTextBanner,
  CrumblingLavaBridge,
  SmwHudBar,
} from "../components/stock/SmwHorrorProps";
import { LuigiRig, MarioRig } from "../components/stock/MarioLuigiHorrorRigs";
import { FONT_MONO, SafeCentered } from "../components/SafeZone";

/**
 * Scene5LuigiBetrayalLava — Escena 5 (frames globales 1773..2177, local 0..404).
 *
 *   0..135 : Cámara infernal sobre el puente de lava. Luigi (betrayer_smug)
 *            revela su alianza con Bowser ("¿PENSABAS QUE BOWSER TRABAJABA SOLO?").
 * 135..225 : Brutal pelea en el puente (Luigi fight_lunge vs Mario) culminando
 *            en impacto blanco-carmesí en el frame 212.
 * 225..340 : El puente cede; Luigi arde en la lava (burning_lava) mientras arde
 *            "OH GOD NO" en rojo sangre arriba y Mario mira horrorizado.
 * 340..404 : Zoom suave hacia Mario arrodillado llorando (crying_kneel).
 */

const InfernalChamberBg: React.FC<{ frame: number }> = ({ frame }) => {
  const glowPulse = 0.65 + Math.sin(frame * 0.1) * 0.12;
  return (
    <g>
      <defs>
        <linearGradient id="hellWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090306" />
          <stop offset="52%" stopColor="#1e080b" />
          <stop offset="82%" stopColor="#5c120d" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
        <radialGradient id="lavaGlowUp" cx="50%" cy="84%" r="58%">
          <stop offset="0%" stopColor="#f97316" stopOpacity={0.55 * glowPulse} />
          <stop offset="55%" stopColor="#dc2626" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="1080" height="1920" fill="url(#hellWallGrad)" />

      {/* Arcos y pilares volcánicos de la fortaleza de Bowser */}
      {[90, 390, 690, 990].map((px, i) => (
        <g key={i}>
          <rect x={px - 48} y="160" width="96" height="1280" fill="#17090c" stroke="#080204" strokeWidth="5" />
          <path
            d={`M ${px + 48} 440 Q ${px + 150} 300 ${px + 252} 440 L ${px + 252} 160 L ${px + 48} 160 Z`}
            fill="#110608"
          />
          {/* Grietas incandescentes en la roca */}
          <path
            d={`M ${px - 22} 540 L ${px + 6} 610 L ${px - 14} 690 M ${px + 18} 820 L ${px - 10} 910`}
            stroke="#dc2626"
            strokeWidth="2.5"
            opacity="0.45"
            fill="none"
          />
        </g>
      ))}

      {/* Ventanales enrejados con resplandor volcánico */}
      {[240, 540, 840].map((wx, i) => (
        <g key={i} transform={`translate(${wx - 58}, 490)`}>
          <path d="M 0 180 L 0 58 C 0 14, 116 14, 116 58 L 116 180 Z" fill="#2b0908" stroke="#080204" strokeWidth="6" />
          <line x1="38" y1="26" x2="38" y2="180" stroke="#0f0406" strokeWidth="6" />
          <line x1="78" y1="26" x2="78" y2="180" stroke="#0f0406" strokeWidth="6" />
          <line x1="0" y1="106" x2="116" y2="106" stroke="#0f0406" strokeWidth="6" />
        </g>
      ))}

      {/* Halo ascendente de la lava */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#lavaGlowUp)" />
    </g>
  );
};

export const Scene5LuigiBetrayalLava: React.FC = () => {
  const frame = useCurrentFrame();

  // Zoom cinematográfico suave al final hacia Mario arrodillado (338..404)
  const finalZoom = interpolate(frame, [338, 404], [1, 1.38], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Desmoronamiento del tramo derecho del puente cuando Luigi cae (220..275)
  const crumbleOffset = interpolate(frame, [218, 278], [0, 170], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Posiciones y estados de Mario
  const isFight = frame >= 135 && frame < 225;
  const isLuigiFalling = frame >= 225 && frame < 340;
  const isCrying = frame >= 340;

  const marioX =
    frame < 135
      ? 128
      : frame < 210
        ? interpolate(frame, [135, 175, 210], [128, 300, 350], {
            easing: Easing.inOut(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(frame, [210, 260, 345], [350, 215, 205], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

  const marioMode: "shock_horrified" | "star_invincible" | "run_narrow" | "crying_kneel" =
    isCrying
      ? "crying_kneel"
      : isFight
        ? frame >= 196
          ? "star_invincible"
          : "run_narrow"
        : "shock_horrified";

  // Posiciones y estados de Luigi
  const luigiX =
    frame < 135
      ? 625
      : frame < 210
        ? interpolate(frame, [135, 175, 210], [625, 455, 480], {
            easing: Easing.inOut(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(frame, [210, 250], [480, 610], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

  const luigiY =
    frame < 212
      ? 604 + (isFight ? -Math.abs(Math.sin(frame * 0.25)) * 28 : 0)
      : interpolate(frame, [212, 256], [604, 882], {
          easing: Easing.in(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const luigiMode: "betrayer_smug" | "fight_lunge" | "burning_lava" =
    frame < 135 ? "betrayer_smug" : frame < 224 ? "fight_lunge" : "burning_lava";

  const luigiSinkOpacity = interpolate(frame, [332, 365], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Destello de impacto de la pelea en frame 210
  const clashFlash = interpolate(frame, [206, 212, 226], [0, 0.9, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Diálogo retro de traición de Luigi (frames 28..130, arriba en Zona Segura)
  const dialogOpacity = interpolate(frame, [26, 36, 122, 134], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cartel sangriento OH GOD NO (frames 236..350)
  const ohGodNoOpacity = interpolate(frame, [236, 250, 336, 354], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "#090306", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${finalZoom})`,
          transformOrigin: "30% 49%",
        }}
      >
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* Capa 1: Cámara infernal volcánica */}
          <InfernalChamberBg frame={frame} />

          {/* Capa 2: Puente sobre río de lava burbujeante (despejando subtítulos y=1235) */}
          <CrumblingLavaBridge yBridge={912} yLava={1128} crumbleOffset={crumbleOffset} />

          {/* Mario sobre el puente */}
          <MarioRig
            mode={marioMode}
            facing="right"
            x={marioX}
            y={isCrying ? 632 : 624}
            scale={1.0}
            lavaUnderlight
          />

          {/* Luigi: traición -> ataque -> cayendo y ardiendo en la lava */}
          {luigiSinkOpacity > 0.01 && (
            <g opacity={luigiSinkOpacity}>
              <LuigiRig
                mode={luigiMode}
                facing={luigiMode === "burning_lava" ? "right" : "left"}
                x={luigiX}
                y={luigiY}
                scale={frame >= 224 ? 1.04 : 1.0}
              />
            </g>
          )}

          {/* Estallido de impacto en el clímax de la pelea (frame 212) */}
          {clashFlash > 0.02 && (
            <g opacity={clashFlash}>
              <circle cx="490" cy="755" r={60 + (1 - clashFlash) * 140} fill="rgba(254,240,138,0.45)" />
              <path
                d="M 490 630 L 512 732 L 615 755 L 512 778 L 490 880 L 468 778 L 365 755 L 468 732 Z"
                fill="#fef9c3"
                stroke="#ef4444"
                strokeWidth="6"
              />
            </g>
          )}

          {/* Capa 3: Primer plano — Llamas y brasas incandescentes */}
          <g opacity="0.82">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => {
              const ex = 64 + ((k * 119) % 952);
              const rise = (frame * (3.4 + (k % 3) * 1.1) + k * 91) % 780;
              const ey = 1540 - rise;
              return (
                <circle
                  key={k}
                  cx={ex + Math.sin(frame * 0.09 + k * 1.7) * 24}
                  cy={ey}
                  r={3 + (k % 3) * 2.2}
                  fill={k % 2 === 0 ? "#fde047" : "#fb923c"}
                  opacity={Math.max(0, 1 - rise / 780)}
                />
              );
            })}
          </g>
        </svg>
      </div>

      {/* HUD auténtico SMW arriba en Zona Segura */}
      <SmwHudBar
        top={302}
        lives={48}
        stars={5}
        time="000"
        coins={66}
        score="99000"
        reserveItem={isLuigiFalling || isCrying ? "blood" : "none"}
        cursedTint
      />

      {/* Caja de diálogo retro SNES de Luigi (Zona Segura superior, y=412) */}
      {dialogOpacity > 0.02 && (
        <SafeCentered top={412} zIndex={28} maxWidth={740}>
          <div
            style={{
              opacity: dialogOpacity,
              background: "rgba(6, 12, 10, 0.92)",
              border: "4px solid #22c55e",
              borderRadius: 12,
              padding: "16px 24px",
              boxShadow: "0 12px 32px rgba(0,0,0,0.8)",
              fontFamily: FONT_MONO,
            }}
          >
            <div style={{ color: "#4ade80", fontSize: 18, fontWeight: 900, letterSpacing: 2, marginBottom: 6 }}>
              LUIGI:
            </div>
            <div style={{ color: "#f8fafc", fontSize: 28, fontWeight: 900, lineHeight: 1.2 }}>
              &ldquo;¿PENSABAS QUE BOWSER TRABAJABA SOLO?&rdquo;
            </div>
          </div>
        </SafeCentered>
      )}

      {/* Mensaje sangriento OH GOD NO mientras Luigi arde */}
      {ohGodNoOpacity > 0.02 && (
        <div style={{ opacity: ohGodNoOpacity }}>
          <BloodTextBanner
            text="OH GOD NO"
            top={430}
            fontSize={86}
            color="#ef4444"
            dripping
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
