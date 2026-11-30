import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_MONO, SafeCentered } from "../components/SafeZone";
import { HumanBase } from "../components/stock/HumanBase";
import {
  GameBoyDMG,
  PokemonDialogBox,
  PokemonTowerBg,
} from "../components/stock/GameBoyProps";
import { PokemonTowerGhost } from "../components/stock/PokemonTowerGhost";

/**
 * Scene2LavenderTower — La Torre Pokémon y los Síntomas (556–1082, local 0–526).
 *
 * Fase A (0–215): mapa de Pueblo Lavanda + Torre Pokémon con el espectro
 * vaporoso sobre las lápidas, siluetas gaseosas en el cielo y badge
 * "7 – 12 AÑOS · PUEBLO LAVANDA".
 * Fase B (215–526): transición interna limpia (fadeIn * fadeOut sin inversión)
 * hacia el escritorio nocturno del niño con síntomas, tarjetas retro y diálogo
 * "PARTIDA GUARDADA: PUEBLO LAVANDA".
 */

export const Scene2LavenderTower: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame;

  // Transición interna limpia (curvas independientes, SIN inversión).
  const phaseAOut = interpolate(f, [200, 235], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phaseBIn = interpolate(f, [200, 235], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const nosebleed = interpolate(f, [260, 340], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tarjetas retro escalonadas.
  const card1Spring = spring({
    frame: Math.max(0, f - 245),
    fps,
    config: { damping: 15, mass: 0.7, stiffness: 120 },
  });
  const card2Spring = spring({
    frame: Math.max(0, f - 275),
    fps,
    config: { damping: 15, mass: 0.7, stiffness: 120 },
  });
  const card1Clamped = Math.min(1, Math.max(0, card1Spring));
  const card2Clamped = Math.min(1, Math.max(0, card2Spring));
  const card1In = interpolate(f, [245, 275], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const card2In = interpolate(f, [275, 305], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dialogIn = interpolate(f, [395, 420], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const migranaPulse = 1 + Math.sin(f * 0.22) * 0.03;

  return (
    <AbsoluteFill style={{ backgroundColor: "#141022", overflow: "hidden" }}>
      {/* ============ FASE A — Mapa de Pueblo Lavanda y Torre Pokémon ============ */}
      <AbsoluteFill style={{ opacity: phaseAOut }}>
        <PokemonTowerBg
          localFrame={f}
          style={{ position: "absolute", inset: 0 }}
        />
        {/* Siluetas gaseosas flotando en el cielo lavanda */}
        <PokemonTowerGhost
          mode="gastly_silhouettes"
          palette="lavender"
          localFrame={f}
          idPrefix="s2-gas"
          style={{
            position: "absolute",
            left: 370,
            top: 300,
            width: 340,
            height: 340,
          }}
        />
        {/* Espectro vaporoso emergiendo sobre las lápidas frente a la torre */}
        <PokemonTowerGhost
          mode="tower_ghost"
          palette="lavender"
          intensity={1}
          localFrame={f}
          idPrefix="s2-tg"
          style={{
            position: "absolute",
            left: 360,
            top: 905,
            width: 360,
            height: 432,
          }}
        />

        {/* Badge limpio: 7 – 12 AÑOS · PUEBLO LAVANDA */}
        <SafeCentered top={352} zIndex={20}>
          <div
            style={{
              display: "inline-block",
              fontFamily: FONT_MONO,
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: 3,
              color: "#F2EFE9",
              background: "rgba(9,7,18,0.78)",
              border: "1px solid rgba(167,139,250,0.5)",
              padding: "14px 30px",
              borderRadius: 999,
            }}
          >
            7 – 12 AÑOS · PUEBLO LAVANDA
          </div>
        </SafeCentered>
      </AbsoluteFill>

      {/* ============ FASE B — El niño en su escritorio + síntomas + partida ============ */}
      <AbsoluteFill style={{ opacity: phaseBIn }}>
        {/* Pared morada oscura */}
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, #1A1030 0%, #141022 100%)",
          }}
        />

        {/* Ventana pequeña con luna */}
        <div
          style={{
            position: "absolute",
            left: 110,
            top: 340,
            width: 200,
            height: 300,
            background: "linear-gradient(180deg, #0E0A1C 0%, #1D1436 100%)",
            border: "8px solid #2A1D47",
            borderRadius: 8,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 60,
              width: 70,
              height: 70,
              borderRadius: "50%",
              background: "#C4B5FD",
              opacity: 0.55,
            }}
          />
        </div>

        {/* Halo de lámpara tenue */}
        <div
          style={{
            position: "absolute",
            left: 660,
            top: 1020,
            width: 240,
            height: 150,
            background:
              "radial-gradient(ellipse at center, rgba(253,224,71,0.2), transparent 70%)",
          }}
        />

        {/* Respaldo de silla DETRÁS del niño */}
        <div
          style={{
            position: "absolute",
            left: 162,
            top: 720,
            width: 336,
            height: 250,
            background:
              "linear-gradient(180deg, #2A1D47 0%, #1E1436 100%)",
            borderRadius: "16px 16px 0 0",
            border: "3px solid #0B0914",
            boxShadow: "inset 0 -14px 24px rgba(0,0,0,0.35)",
            zIndex: 5,
          }}
        />

        {/* Niño SENTADO en su escritorio, DETRÁS del tablero (nunca flotando) */}
        <HumanBase
          variant="kid_96"
          wearCap
          wearHeadphones
          pose="headache"
          emotion="headache"
          nosebleed={nosebleed}
          facing="right"
          rimColor="#A78BFA"
          showShadow={false}
          localFrame={f}
          idPrefix="s2-kid"
          style={{
            position: "absolute",
            left: 150,
            top: 560,
            width: 360,
            height: 640,
            zIndex: 10,
          }}
        />

        {/* Escritorio de madera con lámpara y Game Boy (DELANTE del niño) */}
        <div
          style={{
            position: "absolute",
            left: 130,
            top: 1160,
            width: 800,
            height: 28,
            background:
              "linear-gradient(180deg, #4A3050 0%, #33213E 100%)",
            borderRadius: 6,
            boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
            zIndex: 20,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 150,
            top: 1188,
            width: 760,
            height: 230,
            background:
              "linear-gradient(180deg, #241633 0%, #160E22 100%)",
            borderRadius: 4,
            zIndex: 20,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 170,
            top: 1418,
            width: 40,
            height: 120,
            background: "#1A1030",
            zIndex: 20,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 840,
            top: 1418,
            width: 40,
            height: 120,
            background: "#1A1030",
            zIndex: 20,
          }}
        />
        {/* Game Boy sobre el tablero, delante de la cintura/piernas del niño */}
        <GameBoyDMG
          poweredOn
          screenMode="lavender_town"
          screenLabel="LAVANDA"
          width={92}
          localFrame={f}
          style={{
            position: "absolute",
            left: 238,
            top: 1020,
            zIndex: 21,
          }}
        />
        {/* Lámpara sobre el escritorio */}
        <div
          style={{
            position: "absolute",
            left: 800,
            top: 1090,
            width: 60,
            height: 70,
            background: "#5A3D8A",
            borderRadius: "8px 8px 0 0",
            boxShadow: "0 0 40px rgba(167,139,250,0.35)",
            zIndex: 21,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 790,
            top: 1145,
            width: 80,
            height: 15,
            background: "#3A2A5E",
            borderRadius: "50%",
            zIndex: 21,
          }}
        />

        {/* Tarjetas retro minimalistas (x 520–895, y 420–780) */}
        <div
          style={{
            position: "absolute",
            left: 520,
            top: 520,
            width: 360,
            opacity: card1In * card1Clamped,
            transform: `translateY(${(1 - card1Clamped) * -40}px)`,
          }}
        >
          <div
            style={{
              background: "rgba(9,7,18,0.82)",
              border: "1px solid rgba(167,139,250,0.4)",
              borderRadius: 12,
              padding: "16px 22px",
              fontFamily: FONT_MONO,
              color: "#F2EFE9",
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: 2,
            }}
          >
            03:17 AM · INSOMNIO
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 520,
            top: 660,
            width: 360,
            opacity: card2In * card2Clamped,
            transform: `translateY(${(1 - card2Clamped) * -40}px) scale(${migranaPulse})`,
          }}
        >
          <div
            style={{
              background: "rgba(9,7,18,0.82)",
              border: "1px solid rgba(220,38,38,0.5)",
              borderRadius: 12,
              padding: "16px 22px",
              fontFamily: FONT_MONO,
              color: "#DC2626",
              fontSize: 34,
              fontWeight: 900,
              letterSpacing: 4,
            }}
          >
            MIGRAÑA
          </div>
        </div>

        {/* Diálogo partida guardada (f 395–526) */}
        <SafeCentered top={355} maxWidth={680} zIndex={30}>
          <div style={{ opacity: dialogIn }}>
            <PokemonDialogBox
              lines={["PARTIDA GUARDADA:", "PUEBLO LAVANDA"]}
              variant="classic"
              width={640}
              showArrow={false}
              localFrame={f}
            />
          </div>
        </SafeCentered>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
