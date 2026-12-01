import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { RetroPcRoomBg } from "../components/stock/SmwHorrorProps";
import { HumanBase } from "../components/stock/HumanBase";
import { LuigiRig } from "../components/stock/MarioLuigiHorrorRigs";
import { FONT_MONO, FONT_SANS, SafeCentered } from "../components/SafeZone";

/**
 * Scene7DeletedSecretOutro — Escena 7 (frames globales 2465..2545, local 0..80).
 *
 * Zoom-out suave desde el cristal del monitor CRT de 1996 (reflejando fugazmente
 * la pantalla THE END antes de borrarse en vacío), revelando al jugador de 1996
 * petrificado en penumbra con las capturas guardadas en el escritorio y el remate
 * cinético centrado en Zona Segura superior:
 *   "¿QUÉ SECRETOS ESCONDE TU JUEGO FAVORITO?"
 */

export const Scene7DeletedSecretOutro: React.FC = () => {
  const frame = useCurrentFrame();

  // Zoom-out suave desde el cristal del CRT hacia el cuarto nocturno de 1996 (0..28)
  const roomZoom = interpolate(frame, [0, 28], [2.15, 1.0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // El nivel desaparece para siempre en frame 22
  const levelVanished = frame >= 22;

  // Remate cinético centrado (aparece suave desde frame 16 y se sostiene limpio)
  const hookOpacity = interpolate(frame, [14, 28], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hookScale = interpolate(frame, [14, 30], [0.92, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade-out limpio a negro en los últimos 10 frames (70..80)
  const outroFade = interpolate(frame, [68, 80], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "#03050a", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: outroFade,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${roomZoom})`,
            transformOrigin: "67% 46%",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {/* Cuarto de 1996 en penumbra con capturas guardadas en el escritorio */}
            <RetroPcRoomBg
              crtGlowColor={levelVanished ? "#64748b" : "#dc2626"}
              showSavedCaptures
              darknessLevel={0.4}
              screenContent={
                levelVanished ? (
                  /* Pantalla vacía: el secreto se borró para siempre */
                  <g>
                    <rect x="0" y="0" width="380" height="270" fill="#04070d" />
                    <rect x="20" y="20" width="340" height="230" rx="8" fill="none" stroke="#1e293b" strokeWidth="2" />
                    <text
                      x="190"
                      y="112"
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontFamily={FONT_MONO}
                      fontWeight="900"
                      fontSize="20"
                      letterSpacing="2"
                    >
                      LEVEL NOT FOUND
                    </text>
                    <text
                      x="190"
                      y="148"
                      textAnchor="middle"
                      fill="#dc2626"
                      fontFamily={FONT_MONO}
                      fontWeight="800"
                      fontSize="16"
                      letterSpacing="1.5"
                    >
                      SAVE DATA ERASED
                    </text>
                    <text
                      x="190"
                      y="194"
                      textAnchor="middle"
                      fill="#475569"
                      fontFamily={FONT_MONO}
                      fontSize="13"
                    >
                      CAP_01.BMP • LUIGI.BMP SAVED
                    </text>
                  </g>
                ) : (
                  /* Reflejo fugaz de THE END con Luigi calcinado en el CRT */
                  <g>
                    <rect x="0" y="0" width="380" height="270" fill="#030305" />
                    <text
                      x="190"
                      y="54"
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontFamily={FONT_MONO}
                      fontWeight="900"
                      fontSize="28"
                      letterSpacing="5"
                    >
                      THE END
                    </text>
                    <LuigiRig mode="the_end_corpse" facing="right" x={125} y={60} scale={0.58} />
                  </g>
                )
              }
            />

            {/* Jugador de 1996 en retroceso petrificado frente al CRT vacío */}
            <HumanBase
              preset="player_96"
              pose="sit_shocked_recoil"
              emotion="horrified"
              facing="right"
              x={72}
              y={950}
              scale={1.06}
              showChair
              showContactShadow
              rimLightColor={levelVanished ? "#94a3b8" : "#f87171"}
            />
          </svg>
        </div>

        {/* Remate cinético centrado en Zona Segura superior (y=335, bien arriba de subtítulos y=1235) */}
        {hookOpacity > 0.01 && (
          <SafeCentered top={335} zIndex={35} maxWidth={740}>
            <div
              style={{
                opacity: hookOpacity,
                transform: `scale(${hookScale})`,
                background: "rgba(5, 7, 14, 0.88)",
                border: "3px solid rgba(220, 38, 38, 0.8)",
                borderRadius: 18,
                padding: "22px 30px",
                boxShadow: "0 16px 46px rgba(0,0,0,0.85), 0 0 30px rgba(220,38,38,0.28)",
                fontFamily: FONT_SANS,
                fontSize: 48,
                fontWeight: 900,
                lineHeight: 1.12,
                letterSpacing: 1,
                color: "#f8fafc",
                textShadow: "0 4px 14px rgba(0,0,0,0.95)",
              }}
            >
              ¿QUÉ <span style={{ color: "#ef4444" }}>SECRETOS</span> ESCONDE TU{" "}
              <span style={{ color: "#facc15" }}>JUEGO FAVORITO</span>?
            </div>
          </SafeCentered>
        )}
      </div>
    </AbsoluteFill>
  );
};
