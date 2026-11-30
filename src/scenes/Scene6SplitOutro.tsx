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
import { GameBoyDMG, PokemonDialogBox } from "../components/stock/GameBoyProps";
import { HumanBase } from "../components/stock/HumanBase";
import { PokemonTowerGhost } from "../components/stock/PokemonTowerGhost";

/**
 * Scene6SplitOutro — Cierre y Debate (frames 2145–2504, local 0–359).
 *
 * Pantalla dividida diagonal 100% vectorial (clipPath) con haz divisor limpio
 * morado/verde (#A78BFA / #8BAC0F):
 *  - Izquierda "MITO 1996": espectro gameboy + Game Boy LAVANDA (y 660–1100).
 *  - Derecha "PSICOACÚSTICA": niño con audífonos parado sobre el suelo
 *    (y 650–1100) + onda sonora limpia cian/lavanda.
 * Títulos cinéticos en Zona Segura:
 *  - Fase 1 (0–182): "¿MALDICIÓN O PSICOACÚSTICA?" (t1In * t1Out → 0 en f=182).
 *  - Fase 2 (184–359): "¿LA ESCUCHARÍAS CON AUDÍFONOS?" (spring) + caja
 *    Pokémon "¿ SÍ · NO" en top 490.
 */

/** Trazado determinista de una onda senoidal limpia. */
const wavePath = (
  w: number,
  baseline: number,
  amp: number,
  freq: number,
  phase: number,
  samples = 120
): string => {
  let d = "";
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = t * w;
    const y = baseline + amp * Math.sin(t * Math.PI * 2 * freq + phase);
    d += `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d.trim();
};

export const Scene6SplitOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame;

  // --- Títulos cinéticos ---
  const t1In = interpolate(f, [0, 20], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const t1Out = interpolate(f, [150, 182], [1, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const title1Opacity = t1In * t1Out;

  const t2Spring = spring({
    frame: Math.max(0, f - 184),
    fps,
    config: { damping: 15, mass: 0.7, stiffness: 110 },
  });
  const t2 = Math.min(1, Math.max(0, t2Spring));

  // Onda sonora derecha (fase animada determinista).
  const waveA = wavePath(260, 55, 34, 2.4, f * 0.05);
  const waveB = wavePath(260, 55, 34, 2.4, f * 0.05 + Math.PI);

  return (
    <AbsoluteFill style={{ backgroundColor: "#141022", overflow: "hidden" }}>
      {/* ===== MITAD IZQUIERDA — MITO 1996 ===== */}
      <AbsoluteFill
        style={{
          clipPath: "polygon(0% 0%, 57.4% 0%, 42.6% 100%, 0% 100%)",
          background: "linear-gradient(180deg, #0F2E18 0%, #0C1F14 60%, #191230 100%)",
        }}
      >
        {/* Espectro de la Torre Pokémon en verde Game Boy */}
        <PokemonTowerGhost
          mode="tower_ghost"
          palette="gameboy"
          intensity={1}
          localFrame={f}
          idPrefix="s6-left"
          style={{
            position: "absolute",
            left: 110,
            top: 660,
            width: 240,
            height: 288,
          }}
        />
        {/* Game Boy LAVANDA */}
        <GameBoyDMG
          poweredOn
          screenMode="lavender_town"
          screenLabel="LAVANDA"
          width={135}
          localFrame={f}
          style={{
            position: "absolute",
            left: 330,
            top: 880,
          }}
        />
        {/* Etiqueta MITO 1996 */}
        <div
          style={{
            position: "absolute",
            left: 92,
            top: 625,
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: 3,
            color: "#9BBC0F",
            background: "rgba(4,8,5,0.7)",
            border: "1px solid rgba(139,172,15,0.5)",
            borderRadius: 8,
            padding: "12px 22px",
          }}
        >
          MITO 1996
        </div>
      </AbsoluteFill>

      {/* ===== MITAD DERECHA — PSICOACÚSTICA ===== */}
      <AbsoluteFill
        style={{
          clipPath: "polygon(57.4% 0%, 100% 0%, 100% 100%, 42.6% 100%)",
          background: "linear-gradient(180deg, #12193A 0%, #0E1430 60%, #1A1030 100%)",
        }}
      >
        {/* Piso dibujado sutil para anclar al niño */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1100,
            bottom: 0,
            background: "linear-gradient(180deg, #17133A 0%, #0B0A1E 100%)",
          }}
        />
        {/* Onda sonora limpia cian/lavanda sobre la cabeza */}
        <svg
          width={260}
          height={110}
          style={{ position: "absolute", left: 600, top: 660 }}
        >
          <path d={waveA} fill="none" stroke="#67E8F9" strokeWidth={3.5} opacity={0.9} />
          <path d={waveB} fill="none" stroke="#A78BFA" strokeWidth={3.5} opacity={0.85} />
        </svg>
        {/* Niño parado limpiamente sobre el suelo */}
        <HumanBase
          variant="kid_96"
          wearHeadphones
          pose="stand_idle"
          emotion="empty_stare"
          facing="left"
          rimColor="#67E8F9"
          showShadow
          localFrame={f}
          idPrefix="s6-kid"
          style={{
            position: "absolute",
            left: 640,
            top: 650,
            width: 270,
            height: 480,
          }}
        />
        {/* Etiqueta PSICOACÚSTICA */}
        <div
          style={{
            position: "absolute",
            right: 175,
            top: 625,
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: 3,
            color: "#F2EFE9",
            background: "rgba(8,10,24,0.7)",
            border: "1px solid rgba(103,232,249,0.5)",
            borderRadius: 8,
            padding: "12px 22px",
          }}
        >
          PSICOACÚSTICA
        </div>
      </AbsoluteFill>

      {/* ===== HAZ DIVISOR DIAGONAL (morado / verde retro) ===== */}
      <svg
        width={1080}
        height={1920}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <linearGradient
            id="s6-beam"
            x1={620}
            y1={0}
            x2={460}
            y2={1920}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="50%" stopColor="#7C5CB8" />
            <stop offset="100%" stopColor="#8BAC0F" />
          </linearGradient>
        </defs>
        <line
          x1={620}
          y1={0}
          x2={460}
          y2={1920}
          stroke="url(#s6-beam)"
          strokeWidth={26}
          opacity={0.18}
        />
        <line
          x1={620}
          y1={0}
          x2={460}
          y2={1920}
          stroke="url(#s6-beam)"
          strokeWidth={9}
          opacity={0.95}
        />
        <line
          x1={620}
          y1={0}
          x2={460}
          y2={1920}
          stroke="#F2EFE9"
          strokeWidth={2}
          opacity={0.5}
        />
      </svg>

      {/* ===== TÍTULOS CINÉTICOS (Zona Segura) ===== */}
      {/* Fase 1 — ¿MALDICIÓN O PSICOACÚSTICA? */}
      <SafeCentered top={352} maxWidth={720} zIndex={30}>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 48,
            fontWeight: 900,
            letterSpacing: 2,
            lineHeight: 1.06,
            color: "#F2EFE9",
            opacity: title1Opacity,
            textShadow:
              "0 2px 14px rgba(0,0,0,0.9), 0 0 40px rgba(167,139,250,0.5)",
          }}
        >
          ¿MALDICIÓN O
          <br />
          PSICOACÚSTICA?
        </div>
      </SafeCentered>

      {/* Fase 2 — ¿LA ESCUCHARÍAS CON AUDÍFONOS? + caja SÍ/NO */}
      <SafeCentered top={352} maxWidth={720} zIndex={30}>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 44,
            fontWeight: 900,
            letterSpacing: 1,
            lineHeight: 1.06,
            color: "#FDE047",
            opacity: t2,
            transform: `scale(${0.9 + t2 * 0.1}) translateY(${(1 - t2) * 18}px)`,
            textShadow: "0 2px 14px rgba(0,0,0,0.9), 0 0 40px rgba(253,224,71,0.45)",
          }}
        >
          ¿LA ESCUCHARÍAS
          <br />
          CON AUDÍFONOS?
        </div>
      </SafeCentered>

      {/* Caja de diálogo retro ¿ SÍ · NO (justo debajo, en top 490) */}
      <SafeCentered top={490} maxWidth={360} zIndex={30}>
        <div style={{ opacity: t2 }}>
          <PokemonDialogBox
            lines={["\u25BA S\u00CD     NO"]}
            variant="classic"
            width={320}
            showArrow={false}
            localFrame={f}
          />
        </div>
      </SafeCentered>
    </AbsoluteFill>
  );
};
