import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { FONT_MONO, SafeCentered } from "../components/SafeZone";
import { PokemonDialogBox } from "../components/stock/GameBoyProps";
import { PokemonTowerGhost } from "../components/stock/PokemonTowerGhost";

/**
 * Scene3BinauralCode731 — Frecuencias Binaurales y Código 731 (1082–1512, local 0–430).
 *
 * Fase A (0–215): osciloscopio limpio minimalista estilo consola con panel
 * comparativo — onda inferior cian (ADULTOS) y onda superior lavanda #A78BFA
 * (JÓVENES 7–12 AÑOS · TONOS BINAURALES) con picos L y R.
 * Fase B (215–340): pantalla verde Game Boy corrupta (4 tonos) con bloques
 * pixelados MissingNo./731, fantasma gameboy con bandas horizontales limpias
 * y diálogo "CÓDIGO OCULTO: 731".
 * Fase C (340–430): barra vertical brillante suaviza la onda verde JP 1996
 * en la onda lavanda VERSIÓN OCCIDENTAL · CORREGIDA.
 */

/** Genera el trazado SVG de una onda senoidal determinista. */
const wavePath = (
  w: number,
  baseline: number,
  amp: number,
  freq: number,
  phase: number,
  samples = 180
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

const PANEL_LEFT = 80;
const PANEL_TOP = 375;
const PANEL_W = 820;
const PANEL_H = 585;

const OscilloscopeGrid: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "repeating-linear-gradient(to right, rgba(167,139,250,0.06) 0 1px, transparent 1px 60px), repeating-linear-gradient(to bottom, rgba(167,139,250,0.06) 0 1px, transparent 1px 60px)",
    }}
  />
);

/** Fase A — panel comparativo de frecuencias. */
const PhaseA: React.FC<{ f: number }> = ({ f }) => {
  const youthWave = wavePath(PANEL_W, 150, 70, 3, f * 0.05);
  const adultWave = wavePath(PANEL_W, 450, 30, 2, -f * 0.04);

  return (
    <AbsoluteFill style={{ backgroundColor: "#141022", overflow: "hidden" }}>
      <OscilloscopeGrid />

      {/* Panel comparativo */}
      <div
        style={{
          position: "absolute",
          left: PANEL_LEFT,
          top: PANEL_TOP,
          width: PANEL_W,
          height: PANEL_H,
          background: "rgba(9,7,18,0.55)",
          border: "1px solid rgba(167,139,250,0.25)",
          borderRadius: 14,
          overflow: "hidden",
        }}
      >
        <svg width={PANEL_W} height={PANEL_H} viewBox={`0 0 ${PANEL_W} ${PANEL_H}`}>
          {/* Eje central punteado */}
          <line
            x1="0"
            y1="292"
            x2={PANEL_W}
            y2="292"
            stroke="rgba(167,139,250,0.18)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          {/* Onda inferior cian suave: ADULTOS */}
          <path d={adultWave} fill="none" stroke="#67E8F9" strokeWidth="3" opacity="0.85" />
          {/* Onda superior lavanda brillante: JÓVENES */}
          <path d={youthWave} fill="none" stroke="#A78BFA" strokeWidth="4" />
          {/* Picos L y R bien espaciados */}
          <line x1="250" y1="56" x2="250" y2="250" stroke="#F2EFE9" strokeWidth="2" strokeDasharray="3 5" />
          <line x1="700" y1="56" x2="700" y2="250" stroke="#F2EFE9" strokeWidth="2" strokeDasharray="3 5" />
          <text x="250" y="46" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fill="#F2EFE9" fontWeight="700">
            L
          </text>
          <text x="700" y="46" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fill="#F2EFE9" fontWeight="700">
            R
          </text>
        </svg>
      </div>

      {/* Título onda superior */}
      <div
        style={{
          position: "absolute",
          left: PANEL_LEFT,
          top: 322,
          width: PANEL_W,
          textAlign: "center",
          fontFamily: FONT_MONO,
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: 2,
          color: "#A78BFA",
        }}
      >
        JÓVENES (7–12 AÑOS · TONOS BINAURALES)
      </div>

      {/* Título onda inferior */}
      <div
        style={{
          position: "absolute",
          left: PANEL_LEFT,
          top: 972,
          width: PANEL_W,
          textAlign: "center",
          fontFamily: FONT_MONO,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 2,
          color: "#67E8F9",
        }}
      >
        ADULTOS (FRECUENCIA ESTÁNDAR)
      </div>
    </AbsoluteFill>
  );
};

/** Bloques pixelados geométricos estilo MissingNo./Código 731 en los bordes. */
const PIXEL_BLOCKS: Array<{ x: number; y: number; w: number; h: number; c: string }> = [
  { x: 20, y: 260, w: 70, h: 44, c: "#0f380f" },
  { x: 96, y: 290, w: 34, h: 28, c: "#306230" },
  { x: 20, y: 1200, w: 90, h: 40, c: "#306230" },
  { x: 120, y: 1230, w: 40, h: 30, c: "#9bbc0f" },
  { x: 960, y: 320, w: 100, h: 36, c: "#0f380f" },
  { x: 900, y: 368, w: 40, h: 40, c: "#306230" },
  { x: 970, y: 1180, w: 90, h: 46, c: "#306230" },
  { x: 900, y: 1236, w: 40, h: 30, c: "#8bac0f" },
  { x: 60, y: 640, w: 40, h: 40, c: "#8bac0f" },
  { x: 990, y: 660, w: 40, h: 40, c: "#9bbc0f" },
  { x: 40, y: 900, w: 34, h: 60, c: "#0f380f" },
  { x: 1000, y: 900, w: 34, h: 60, c: "#0f380f" },
];

/** Fase B — pantalla verde Game Boy corrupta (corte limpio). */
const PhaseB: React.FC<{ f: number }> = ({ f }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f380f", overflow: "hidden" }}>
      {/* Bloques pixelados geométricos en los bordes */}
      {PIXEL_BLOCKS.map((b, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: b.x,
            top: b.y,
            width: b.w,
            height: b.h,
            background: b.c,
          }}
        />
      ))}

      {/* Espectro gameboy ligeramente distorsionado en el centro */}
      <PokemonTowerGhost
        mode="tower_ghost"
        palette="gameboy"
        intensity={1}
        localFrame={f}
        idPrefix="s3-tg"
        style={{
          position: "absolute",
          left: 360,
          top: 700,
          width: 360,
          height: 432,
        }}
      />

      {/* Bandas horizontales limpias de distorsión (sin shake global) */}
      {[0, 1, 2, 3].map((i) => {
        const off = Math.sin(f * 0.5 + i * 1.7) * 12;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 740 + i * 130,
              height: 14,
              background: "#8bac0f",
              opacity: 0.22,
              transform: `translateX(${off}px)`,
            }}
          />
        );
      })}

      {/* Diálogo Código 731 */}
      <SafeCentered top={365} zIndex={20}>
        <PokemonDialogBox
          lines={["CÓDIGO OCULTO: 731"]}
          variant="gameboy"
          width={580}
          showArrow={false}
          localFrame={f}
        />
      </SafeCentered>
    </AbsoluteFill>
  );
};

/** Fase C — versión occidental corregida (barrido del osciloscopio). */
const PhaseC: React.FC<{ f: number }> = ({ f }) => {
  const sweepX = interpolate(f, [340, 430], [PANEL_LEFT, PANEL_LEFT + PANEL_W], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clipW = Math.max(0, sweepX - PANEL_LEFT);

  const greenWave = wavePath(PANEL_W, 292, 55, 3, f * 0.05);
  const lavenderWave = wavePath(PANEL_W, 292, 55, 3, f * 0.05);

  return (
    <AbsoluteFill style={{ backgroundColor: "#141022", overflow: "hidden" }}>
      <OscilloscopeGrid />

      {/* Panel del osciloscopio */}
      <div
        style={{
          position: "absolute",
          left: PANEL_LEFT,
          top: PANEL_TOP,
          width: PANEL_W,
          height: PANEL_H,
          background: "rgba(9,7,18,0.55)",
          border: "1px solid rgba(167,139,250,0.25)",
          borderRadius: 14,
          overflow: "hidden",
        }}
      >
        <svg width={PANEL_W} height={PANEL_H} viewBox={`0 0 ${PANEL_W} ${PANEL_H}`}>
          <defs>
            <clipPath id="sweep-clip">
              <rect x="0" y="0" width={clipW} height={PANEL_H} />
            </clipPath>
          </defs>
          {/* Onda verde JP 1996 (base) */}
          <path d={greenWave} fill="none" stroke="#8bac0f" strokeWidth="4" />
          {/* Onda lavanda corregida (recortada a la izquierda del barrido) */}
          <path
            d={lavenderWave}
            fill="none"
            stroke="#A78BFA"
            strokeWidth="4"
            clipPath="url(#sweep-clip)"
          />
        </svg>
      </div>

      {/* Barra vertical brillante que recorre el osciloscopio */}
      <div
        style={{
          position: "absolute",
          left: sweepX - 3,
          top: PANEL_TOP,
          width: 6,
          height: PANEL_H,
          background:
            "linear-gradient(180deg, transparent, #F2EFE9, transparent)",
          boxShadow: "0 0 40px rgba(167,139,250,0.9)",
        }}
      />

      {/* Etiqueta JP 1996 (verde, lado aún sin corregir) */}
      <div
        style={{
          position: "absolute",
          left: PANEL_LEFT,
          top: 1010,
          width: PANEL_W,
          textAlign: "left",
          fontFamily: FONT_MONO,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 2,
          color: "#8bac0f",
        }}
      >
        JP 1996
      </div>

      {/* Etiqueta clara versión corregida */}
      <SafeCentered top={365} zIndex={20}>
        <div
          style={{
            display: "inline-block",
            fontFamily: FONT_MONO,
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: 3,
            color: "#F2EFE9",
            background: "rgba(9,7,18,0.78)",
            border: "1px solid rgba(167,139,250,0.5)",
            padding: "14px 28px",
            borderRadius: 999,
          }}
        >
          VERSIÓN OCCIDENTAL · CORREGIDA
        </div>
      </SafeCentered>
    </AbsoluteFill>
  );
};

export const Scene3BinauralCode731: React.FC = () => {
  const frame = useCurrentFrame();
  const f = frame;

  if (f >= 215 && f < 340) {
    return <PhaseB f={f} />;
  }
  return f < 215 ? <PhaseA f={f} /> : <PhaseC f={f} />;
};
