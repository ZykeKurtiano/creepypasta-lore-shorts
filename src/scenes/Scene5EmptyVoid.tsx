import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { FONT_MONO } from "../components/SafeZone";
import { GameBoyDMG } from "../components/stock/GameBoyProps";
import { HumanBase } from "../components/stock/HumanBase";
import { PokemonTowerGhost } from "../components/stock/PokemonTowerGhost";

/**
 * Scene5EmptyVoid — El Vacío Después de Apagar la Consola
 * (frames 1919–2145, local 0–226).
 *
 * Habitación nocturna lavanda 100% vectorial: pared morada, ventana nocturna,
 * suelo oscuro, cama dibujada al centro-izquierda y buró a la derecha.
 *  - Game Boy apagada (LED oscuro) sobre el buró.
 *  - Niño sentado de verdad en el borde del colchón (pose sit_bed, empty_stare).
 *  - Mano Blanca sutil (0.45) asomando tras el hombro y espectro de la Torre
 *    muy translúcido (0.28) al fondo.
 *  - Notas musicales tenues flotando.
 *  - Zoom lento 1.0x → 2.0x (Easing.inOut cubic) hacia el rostro, con
 *    transformOrigin calibrado para mantener la cabeza estable y < y=1150.
 */

const NOTES = [
  { x: 560, y: 700, s: 26, ph: 0.0, tone: "♪", c: "#A78BFA" },
  { x: 690, y: 820, s: 20, ph: 1.6, tone: "♫", c: "#67E8F9" },
  { x: 470, y: 880, s: 17, ph: 2.9, tone: "♪", c: "#C4B5FD" },
  { x: 760, y: 760, s: 15, ph: 3.7, tone: "♪", c: "#A78BFA" },
];

export const Scene5EmptyVoid: React.FC = () => {
  const frame = useCurrentFrame();
  const f = frame;

  // Zoom cinematográfico lento 1.0x → 2.0x hacia el rostro.
  const zoom = interpolate(f, [0, 226], [1, 2], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Posición (en px) de la cabeza del niño para fijar el transformOrigin.
  // Contenedor: left 300, top 787, width 360, height 640.
  // Cabeza (HEAD_CY) ≈ 0.319 del alto → y = 787 + 204 = 991; x = 300 + 180 = 480.
  const HEAD_X = 480;
  const HEAD_Y = 991;

  return (
    <AbsoluteFill style={{ backgroundColor: "#141022", overflow: "hidden" }}>
      {/* Grupo de la habitación con zoom lento hacia el rostro */}
      <AbsoluteFill
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: `${HEAD_X}px ${HEAD_Y}px`,
        }}
      >
        {/* Pared morada tenue */}
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, #1E1438 0%, #141022 62%, #100D1E 100%)",
          }}
        />

        {/* Ventana nocturna con luna */}
        <div
          style={{
            position: "absolute",
            left: 640,
            top: 330,
            width: 240,
            height: 330,
            borderRadius: 8,
            background: "linear-gradient(180deg, #0E0A1C 0%, #1D1436 100%)",
            border: "9px solid #2A1D47",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 62,
              top: 58,
              width: 82,
              height: 82,
              borderRadius: "50%",
              background: "#EAE4FA",
              opacity: 0.55,
              boxShadow: "0 0 50px rgba(167,139,250,0.4)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              bottom: 0,
              width: 6,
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
              height: 6,
              background: "#2A1D47",
              transform: "translateY(-50%)",
            }}
          />
        </div>

        {/* Suelo oscuro */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1400,
            bottom: 0,
            background: "linear-gradient(180deg, #150E26 0%, #0B0817 100%)",
          }}
        />

        {/* Espectro de la Torre Pokémon muy translúcido al fondo del cuarto */}
        <div style={{ opacity: 0.28 }}>
          <PokemonTowerGhost
            mode="tower_ghost"
            palette="lavender"
            intensity={1}
            localFrame={f}
            idPrefix="s5-bg"
            style={{
              position: "absolute",
              left: 560,
              top: 560,
              width: 320,
              height: 384,
            }}
          />
        </div>

        {/* Cama dibujada al centro-izquierda */}
        <div
          style={{
            position: "absolute",
            left: 210,
            top: 1180,
            width: 500,
            height: 46,
            background: "#2A1D47",
            borderRadius: "8px 8px 0 0",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 230,
            top: 1220,
            width: 460,
            height: 150,
            background: "linear-gradient(180deg, #C9C2D6 0%, #A79FC0 100%)",
            borderRadius: 12,
            boxShadow: "0 18px 40px rgba(0,0,0,0.55)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 230,
            top: 1220,
            width: 460,
            height: 42,
            background: "#D8D2E8",
            borderRadius: "12px 12px 0 0",
          }}
        />
        {/* Almohada */}
        <div
          style={{
            position: "absolute",
            left: 590,
            top: 1230,
            width: 82,
            height: 40,
            background: "#E9E4F5",
            borderRadius: 10,
            transform: "rotate(-4deg)",
          }}
        />
        {/* Manta */}
        <div
          style={{
            position: "absolute",
            left: 238,
            top: 1330,
            width: 444,
            height: 60,
            background: "#5A3D8A",
            borderRadius: 8,
            boxShadow: "inset 0 6px 14px rgba(0,0,0,0.35)",
          }}
        />
        {/* Patas de la cama */}
        <div style={{ position: "absolute", left: 250, top: 1370, width: 30, height: 110, background: "#1E1436" }} />
        <div style={{ position: "absolute", left: 660, top: 1370, width: 30, height: 110, background: "#1E1436" }} />

        {/* Buró / mesa de noche a la derecha */}
        <div
          style={{
            position: "absolute",
            left: 800,
            top: 1300,
            width: 118,
            height: 22,
            background: "linear-gradient(180deg, #4A3050 0%, #33213E 100%)",
            borderRadius: 4,
          }}
        />
        <div style={{ position: "absolute", left: 812, top: 1322, width: 26, height: 80, background: "#1A1030" }} />
        <div style={{ position: "absolute", left: 886, top: 1322, width: 26, height: 80, background: "#1A1030" }} />

        {/* Game Boy apagada sobre el buró (LED oscuro) */}
        <GameBoyDMG
          poweredOn={false}
          screenMode="off"
          width={108}
          localFrame={f}
          style={{
            position: "absolute",
            left: 805,
            top: 1126,
          }}
        />

        {/* Mano Blanca sutil asomando tras el hombro izquierdo */}
        <div style={{ opacity: 0.45 }}>
          <PokemonTowerGhost
            mode="white_hand"
            localFrame={f}
            idPrefix="s5-hand"
            style={{
              position: "absolute",
              left: 130,
              top: 900,
              width: 220,
              height: 151,
            }}
          />
        </div>

        {/* Niño sentado de verdad en el borde del colchón */}
        <HumanBase
          variant="kid_96"
          wearHeadphones
          pose="sit_bed"
          emotion="empty_stare"
          facing="right"
          rimColor="#A78BFA"
          showShadow={false}
          localFrame={f}
          idPrefix="s5-kid"
          style={{
            position: "absolute",
            left: 300,
            top: 787,
            width: 360,
            height: 640,
          }}
        />

        {/* Notas musicales tenues flotando */}
        {NOTES.map((n, i) => {
          const drift = Math.sin(f * 0.05 + n.ph) * 10;
          const noteOpacity = 0.14 + 0.1 * Math.sin(f * 0.07 + n.ph);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: n.x + drift,
                top: n.y - Math.sin(f * 0.04 + n.ph) * 16,
                fontSize: n.s,
                fontFamily: FONT_MONO,
                color: n.c,
                opacity: noteOpacity,
                textShadow: `0 0 12px ${n.c}`,
              }}
            >
              {n.tone}
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
