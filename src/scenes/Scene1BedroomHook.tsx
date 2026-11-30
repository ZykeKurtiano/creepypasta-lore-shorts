import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_MONO, SafeCentered } from "../components/SafeZone";
import { HumanBase } from "../components/stock/HumanBase";
import {
  CartridgePair,
  GameBoyDMG,
  PokemonDialogBox,
} from "../components/stock/GameBoyProps";
import { PokemonTowerGhost } from "../components/stock/PokemonTowerGhost";

/**
 * Scene1BedroomHook — 1996 · Game Boy en Japón (frames 0–556, local 0–556).
 *
 * Dormitorio nocturno 100% vectorial (#141022) con pared lavanda, zoclo,
 * ventana con luna, repisa con Poké Ball decorativa, piso de madera/tatami
 * oscuro y cama 2.5D. El niño (kid_96) está SENTADO sobre el colchón con
 * Game Boy en el regazo. Micro-beats: notas 8-bit (0–195), CartridgePair +
 * "1996 // JAPÓN" (195–365), zoom cinematográfico 1.0x→2.3x (380–556) con
 * vista ampliada de pantalla + diálogo "PUEBLO LAVANDA".
 */

/** Notas musicales 8-bit tenues flotando desde la consola. */
const NOTES = [
  { x: 470, y: 1005, s: 22, ph: 0.0, tone: "♪" },
  { x: 610, y: 1020, s: 18, ph: 1.4, tone: "♫" },
  { x: 520, y: 965, s: 15, ph: 2.6, tone: "♪" },
  { x: 650, y: 985, s: 13, ph: 3.8, tone: "♪" },
];

export const Scene1BedroomHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame;

  const emotion = f < 365 ? "happy_play" : "unease";

  // Zoom cinematográfico suave 1.0x → 2.3x hacia el niño (f 380–556).
  const zoom = interpolate(f, [380, 556], [1, 2.3], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // CartridgePair + etiqueta 1996 // JAPÓN (f 195–365), se desvanecen 350–380.
  const cartSpring = spring({
    frame: Math.max(0, f - 195),
    fps,
    config: { damping: 16, mass: 0.7, stiffness: 120 },
  });
  const cartClamped = Math.min(1, Math.max(0, cartSpring));
  const cartFade = interpolate(f, [350, 380], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Vista ampliada de pantalla + diálogo (f 380–556).
  const magnifyIn = interpolate(f, [390, 420], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#141022", overflow: "hidden" }}>
      {/* ============ HABITACIÓN (grupo con zoom interno) ============ */}
      <AbsoluteFill
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: "50% 45%",
        }}
      >
        {/* Pared lavanda oscura nocturna */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, #22163A 0%, #1A1030 55%, #141022 100%)",
          }}
        />

        {/* Ventana con marco y luna morada pálida */}
        <div
          style={{
            position: "absolute",
            left: 620,
            top: 340,
            width: 280,
            height: 420,
            borderRadius: 10,
            background:
              "linear-gradient(180deg, #0E0A1C 0%, #1D1436 60%, #2A1D4A 100%)",
            border: "10px solid #2A1D47",
            boxShadow: "inset 0 0 60px rgba(122,92,184,0.25)",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 90,
              top: 70,
              width: 90,
              height: 90,
              borderRadius: "50%",
              background: "#EAE4FA",
              opacity: 0.9,
              boxShadow: "0 0 60px rgba(167,139,250,0.55)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              bottom: 0,
              width: 8,
              background: "#2A1D47",
              transform: "translateX(-50%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: 0,
              right: 0,
              height: 8,
              background: "#2A1D47",
              transform: "translateY(-50%)",
            }}
          />
        </div>

        {/* Repisa en la pared izquierda con Poké Ball decorativa */}
        <div
          style={{
            position: "absolute",
            left: 90,
            top: 596,
            width: 180,
            height: 16,
            background: "#3A2A5E",
            borderRadius: 4,
            boxShadow: "0 6px 16px rgba(0,0,0,0.5)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 150,
            top: 536,
            width: 60,
            height: 60,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              background: "#DC2626",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: "50%",
                height: "50%",
                background: "#F2EFE9",
              }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "50%",
              height: 6,
              background: "#0B0914",
              transform: "translateY(-50%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 18,
              height: 18,
              borderRadius: "50%",
              background: "#0B0914",
              transform: "translate(-50%,-50%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#F2EFE9",
              transform: "translate(-50%,-50%)",
            }}
          />
        </div>

        {/* Zoclo */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1230,
            height: 30,
            background: "#2A1D47",
          }}
        />

        {/* Piso de madera / tatami oscuro */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1260,
            bottom: 0,
            background: "linear-gradient(180deg, #140D22 0%, #0C0818 100%)",
          }}
        >
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: i * 94,
                height: 2,
                background: "rgba(122,92,184,0.12)",
              }}
            />
          ))}
        </div>

        {/* Cama 2.5D dibujada en primer/medio plano */}
        <div
          style={{
            position: "absolute",
            left: 250,
            top: 980,
            width: 580,
            height: 260,
            background:
              "linear-gradient(180deg, #2A1D47 0%, #1E1436 100%)",
            borderRadius: "18px 18px 0 0",
            boxShadow: "inset 0 -20px 40px rgba(0,0,0,0.4)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 210,
            top: 1220,
            width: 660,
            height: 190,
            background:
              "linear-gradient(180deg, #C9C2D6 0%, #A79FC0 100%)",
            borderRadius: 14,
            boxShadow: "0 18px 40px rgba(0,0,0,0.55)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 210,
            top: 1220,
            width: 660,
            height: 44,
            background: "#D8D2E8",
            borderRadius: "14px 14px 0 0",
          }}
        />
        {/* Almohada */}
        <div
          style={{
            position: "absolute",
            left: 700,
            top: 1232,
            width: 150,
            height: 60,
            background: "#E9E4F5",
            borderRadius: 12,
            transform: "rotate(-4deg)",
          }}
        />
        {/* Manta */}
        <div
          style={{
            position: "absolute",
            left: 218,
            top: 1360,
            width: 644,
            height: 70,
            background: "#5A3D8A",
            borderRadius: 8,
            boxShadow: "inset 0 6px 14px rgba(0,0,0,0.35)",
          }}
        />
        {/* Patas de la cama */}
        <div
          style={{
            position: "absolute",
            left: 230,
            top: 1410,
            width: 34,
            height: 120,
            background: "#1E1436",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 816,
            top: 1410,
            width: 34,
            height: 120,
            background: "#1E1436",
          }}
        />

        {/* Sombra sutil del niño sobre la sábana */}
        <div
          style={{
            position: "absolute",
            left: 360,
            top: 1400,
            width: 340,
            height: 36,
            borderRadius: "50%",
            background: "rgba(4,3,10,0.45)",
            filter: "blur(6px)",
          }}
        />

        {/* Niño SENTADO sobre el colchón */}
        <HumanBase
          variant="kid_96"
          wearCap
          wearHeadphones
          pose="play_handheld"
          emotion={emotion}
          facing="right"
          rimColor="#A78BFA"
          showShadow={false}
          localFrame={f}
          idPrefix="s1-kid"
          style={{
            position: "absolute",
            left: 350,
            top: 822,
            width: 380,
            height: 675,
          }}
        />

        {/* Game Boy en sus manos/regazo (debajo de la barbilla, sin tapar rostro) */}
        <GameBoyDMG
          poweredOn
          screenMode="lavender_town"
          screenLabel="PUEBLO LAVANDA"
          width={118}
          localFrame={f}
          style={{
            position: "absolute",
            left: 481,
            top: 1115,
          }}
        />

        {/* Notas musicales 8-bit tenues flotando desde la consola (f 0–195) */}
        {NOTES.map((n, i) => {
          const rise = interpolate(f, [0, 195], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const drift = Math.sin(f * 0.05 + n.ph) * 8;
          const noteOpacity = interpolate(
            f,
            [0, 40, 150, 195],
            [0, 0.35, 0.28, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: n.x + drift,
                top: n.y - rise * 70,
                fontSize: n.s,
                fontFamily: FONT_MONO,
                color: "#FDE047",
                opacity: noteOpacity,
                textShadow: "0 0 10px rgba(253,224,71,0.5)",
              }}
            >
              {n.tone}
            </div>
          );
        })}
      </AbsoluteFill>

      {/* ============ OVERLAYS (fuera del zoom) ============ */}

      {/* Etiqueta 1996 // JAPÓN (f 195–365) */}
      <SafeCentered top={342} zIndex={30}>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: 4,
            color: "#F2EFE9",
            opacity: cartFade,
            textShadow: "0 2px 12px rgba(0,0,0,0.8)",
          }}
        >
          1996 // JAPÓN
        </div>
      </SafeCentered>

      {/* CartridgePair (f 195–365), parte superior limpia debajo de ● REC */}
      <div
        style={{
          position: "absolute",
          left: 395,
          top: 390,
          width: 290,
          height: 158,
          opacity: cartFade * cartClamped,
          transform: `translateY(${(1 - cartClamped) * -60}px) scale(${
            0.9 + cartClamped * 0.1
          })`,
        }}
      >
        <CartridgePair width={290} />
      </div>

      {/* Vista ampliada de pantalla Game Boy + diálogo (f 380–556) */}
      <SafeCentered top={365} zIndex={30} maxWidth={680}>
        <div
          style={{
            opacity: magnifyIn,
            transform: `scale(${0.92 + magnifyIn * 0.08})`,
          }}
        >
          {/* Pantalla verde ampliada */}
          <div
            style={{
              width: 540,
              height: 200,
              margin: "0 auto",
              background: "#8bac0f",
              border: "8px solid #0f380f",
              borderRadius: 8,
              boxShadow:
                "0 0 0 4px #9bbc0f, 0 0 0 8px #0f380f, 0 18px 50px rgba(0,0,0,0.6)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "#9bbc0f",
                opacity: 0.3,
              }}
            />
            {/* Silueta de la Torre Pokémon centrada y nítida */}
            <PokemonTowerGhost
              mode="tower_ghost"
              palette="gameboy"
              intensity={0.95}
              localFrame={f}
              idPrefix="s1-screen-ghost"
              style={{
                position: "absolute",
                left: 215,
                top: 34,
                width: 110,
                height: 132,
              }}
            />
          </div>

          {/* Diálogo retro */}
          <div style={{ marginTop: 18, display: "flex", justifyContent: "center" }}>
            <PokemonDialogBox
              lines={["PUEBLO LAVANDA"]}
              variant="gameboy"
              width={540}
              showArrow={false}
              localFrame={f}
            />
          </div>
        </div>
      </SafeCentered>
    </AbsoluteFill>
  );
};
