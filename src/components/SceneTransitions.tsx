import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SCENES } from "../data/episodeConfig";

/**
 * SceneTransitions v11 — Transiciones físicas limpias y sin shake entre las
 * 7 escenas, sincronizadas con SCENES de episodeConfig:
 *
 *   - scene2.start (612):  destello cálido de faros (14 frames, suave).
 *   - scene3.start (1032): barrido vertical de cortina oscura (10 frames).
 *   - scene4.start (1542): velo de humo oscuro rápido (10 frames).
 *   - scene5.start (1953): destello sutil azul-rojo de patrulla + corte (10).
 *   - scene6.start (2100): barrido cálido de humo y brasas naranjas (12).
 *   - scene7.start (2349): oscurecimiento breve de 8 frames hacia la luz pálida.
 *
 * CERO vibración o balanceo continuo: todo movimiento se deriva de
 * interpolate() + Easing.
 */

const HEADLIGHT = SCENES.scene2.start; // 612
const CURTAIN = SCENES.scene3.start; // 1032
const SMOKE_VEIL = SCENES.scene4.start; // 1542
const PATROL = SCENES.scene5.start; // 1953
const EMBER = SCENES.scene6.start; // 2100
const NEWS_DARK = SCENES.scene7.start; // 2349

export const SceneTransitions: React.FC = () => {
  const frame = useCurrentFrame();

  // --- Destello cálido de faros (612, 14 frames, sin strobo agresivo) ---
  const headlight =
    frame >= HEADLIGHT && frame <= HEADLIGHT + 14
      ? interpolate(
          frame,
          [HEADLIGHT, HEADLIGHT + 4, HEADLIGHT + 9, HEADLIGHT + 14],
          [0, 0.5, 0.24, 0],
          {
            easing: Easing.inOut(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        )
      : 0;

  // --- Barrido vertical de cortina oscura (1032, 10 frames) ---
  const curtain =
    frame >= CURTAIN && frame <= CURTAIN + 10
      ? interpolate(frame, [CURTAIN, CURTAIN + 10], [0, 1], {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // --- Velo de humo oscuro rápido (1542, 10 frames) ---
  const smokeVeil =
    frame >= SMOKE_VEIL && frame <= SMOKE_VEIL + 10
      ? interpolate(
          frame,
          [SMOKE_VEIL, SMOKE_VEIL + 5, SMOKE_VEIL + 10],
          [0, 0.82, 0],
          {
            easing: Easing.inOut(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        )
      : 0;

  // --- Destello sutil azul-rojo de patrulla + corte limpio (1953, 10) ---
  const patrol =
    frame >= PATROL && frame <= PATROL + 10
      ? interpolate(
          frame,
          [PATROL, PATROL + 3, PATROL + 7, PATROL + 10],
          [0, 0.42, 0.3, 0],
          {
            easing: Easing.inOut(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        )
      : 0;
  const patrolCut =
    frame >= PATROL && frame <= PATROL + 6
      ? interpolate(frame, [PATROL, PATROL + 2, PATROL + 6], [0, 0.55, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const patrolRed = Math.max(0, Math.sin((frame - PATROL) * 0.9));
  const patrolBlue = Math.max(0, -Math.sin((frame - PATROL) * 0.9));

  // --- Barrido cálido de humo y brasas naranjas (2100, 12 frames) ---
  const ember =
    frame >= EMBER && frame <= EMBER + 12
      ? interpolate(
          frame,
          [EMBER, EMBER + 6, EMBER + 12],
          [0, 0.85, 0],
          {
            easing: Easing.inOut(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        )
      : 0;

  // --- Oscurecimiento breve de 8 frames abriendo a la luz pálida (2349) ---
  const newsDark =
    frame >= NEWS_DARK && frame <= NEWS_DARK + 8
      ? interpolate(
          frame,
          [NEWS_DARK, NEWS_DARK + 3, NEWS_DARK + 8],
          [0.55, 0.85, 0],
          {
            easing: Easing.inOut(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        )
      : 0;

  return (
    <AbsoluteFill style={{ zIndex: 20, pointerEvents: "none" }}>
      {/* Destello cálido de faros */}
      {headlight > 0.004 && (
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 108%, rgba(254,243,199,0.95), rgba(232,106,23,0.5) 45%, transparent 78%)",
              opacity: headlight,
            }}
          />
        </AbsoluteFill>
      )}

      {/* Barrido vertical de cortina oscura */}
      {curtain > 0.004 && (
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              inset: 0,
              top: interpolate(curtain, [0, 1], [-1920, 0]),
              background:
                "linear-gradient(180deg, rgba(3,4,7,0.9) 0%, rgba(3,4,7,0.95) 100%)",
            }}
          />
        </AbsoluteFill>
      )}

      {/* Velo de humo oscuro rápido */}
      {smokeVeil > 0.004 && (
        <AbsoluteFill style={{ opacity: smokeVeil }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 50% 60%, rgba(10,10,12,0.65), rgba(2,3,5,0.95) 100%)",
            }}
          />
        </AbsoluteFill>
      )}

      {/* Destello sutil azul-rojo de patrulla + corte limpio */}
      {(patrol > 0.004 || patrolCut > 0.004) && (
        <AbsoluteFill>
          {patrolCut > 0.004 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "#04060a",
                opacity: patrolCut,
              }}
            />
          )}
          {patrol > 0.004 && (
            <>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(circle at 22% 50%, rgba(220,38,38,0.55), transparent 45%)",
                  opacity: patrol * patrolRed,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(circle at 78% 50%, rgba(37,99,235,0.55), transparent 45%)",
                  opacity: patrol * patrolBlue,
                }}
              />
            </>
          )}
        </AbsoluteFill>
      )}

      {/* Barrido cálido de humo y brasas naranjas */}
      {ember > 0.004 && (
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(30,14,6,0.0) 0%, rgba(48,20,6,0.75) 55%, rgba(12,5,2,0.95) 100%)",
              opacity: ember,
            }}
          />
          <svg
            viewBox="0 0 1080 1920"
            width="1080"
            height="1920"
            style={{ position: "absolute", inset: 0 }}
          >
            {Array.from({ length: 22 }).map((_, i) => {
              const sx = 60 + ((i * 149) % 960);
              const sy = 1900 - ((frame * (2.5 + (i % 4)) + i * 130) % 1650);
              const r = 2 + (i % 3) * 2.5;
              return (
                <circle
                  key={`tr-ember-${i}`}
                  cx={sx}
                  cy={sy}
                  r={r}
                  fill={i % 3 === 0 ? "#fde047" : "#f97316"}
                  opacity={ember * (0.5 + (i % 4) * 0.12)}
                />
              );
            })}
          </svg>
        </AbsoluteFill>
      )}

      {/* Oscurecimiento breve hacia la luz pálida del noticiero */}
      {newsDark > 0.004 && (
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "#0a0c11",
              opacity: newsDark,
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
