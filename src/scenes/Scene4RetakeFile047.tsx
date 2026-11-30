import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { FONT_MONO, SafeCentered } from "../components/SafeZone";
import { HumanBase } from "../components/stock/HumanBase";

/**
 * Scene4RetakeFile047 — El Retake · Sobrecarga Sensorial, Archivo 047
 * (frames 1512–1919, local 0–407).
 *
 * Estudio/expediente 100% vectorial (pared azul-lavanda #121024, zoclo y suelo
 * en y=1135) con el investigador anclado firmemente al suelo y un diagrama
 * Kurzgesagt / Date un Short de 3 etapas progresivas:
 *   1. Chip de sonido Game Boy (DMG · 4 CANALES) → ondas cuadradas disonantes.
 *   2. Audífonos retro recibiendo las ondas → flechas limpias a la cabeza.
 *   3. Perfil anatómico limpio de cabeza humana (PROHIBIDO cacahuate/amorfo)
 *      con ondas entrando al oído y 2 nodos: ALERTA (#38BDF8) y MELANCOLÍA (#A78BFA).
 */

/** Ondas cuadradas disonantes (estilo Game Boy) bajo el chip. */
const SQUARE_A =
  "M 0 0 L 18 0 L 18 16 L 34 16 L 34 0 L 52 0 L 52 20 L 70 20 L 70 4 L 90 4 L 90 18 L 108 18 L 108 0 L 126 0";
const SQUARE_B =
  "M 0 26 L 20 26 L 20 8 L 40 8 L 40 26 L 58 26 L 58 10 L 80 10 L 80 26 L 96 26 L 96 6 L 116 6 L 116 26 L 134 26";

/** Perfil anatómico limpio de cabeza humana (mirando a la derecha). */
const HEAD_PROFILE =
  "M 62 30 " +
  "C 76 12 116 8 138 22 " + // coronilla → frente
  "C 148 30 152 42 147 52 " + // frente
  "C 145 57 143 61 142 65 " + // entrecejo
  "C 146 70 152 76 159 82 " + // puente nasal
  "C 167 90 170 98 164 104 " + // punta de la nariz
  "C 156 107 151 109 149 112 " + // debajo de la nariz
  "C 153 115 156 117 154 121 " + // labio superior
  "C 151 123 148 124 148 127 " + // comisura
  "C 152 130 155 132 152 136 " + // labio inferior
  "C 147 141 139 145 130 149 " + // barbilla
  "C 118 153 102 154 88 151 " + // mandíbula
  "C 74 148 64 138 60 124 " + // mandíbula → nuca
  "C 56 110 55 96 58 82 " + // occipucio
  "C 59 68 60 48 62 30 " + // parte posterior del cráneo
  "Z";

/** Cuello integrado que baja hasta los hombros (nunca cabeza flotante). */
const NECK_PATH =
  "M 76 138 L 82 206 C 82 210 78 212 74 212 L 36 212 C 30 212 26 208 28 202 L 40 136 Z";

/** Pabellón auricular (oreja) reconocible en la parte posterior. */
const EAR_PATH =
  "M 64 88 C 50 90 45 104 52 116 C 56 124 63 127 68 120 C 66 112 67 98 64 88 Z";
const EAR_INNER = "M 58 96 C 54 102 56 112 60 114";

/** Chevron apuntando hacia abajo, centrado en x=262. */
const DownArrow: React.FC<{ y: number; color: string }> = ({ y, color }) => (
  <g transform={`translate(262, ${y})`}>
    <polygon points="-12,0 12,0 0,16" fill={color} />
  </g>
);

/** Diagrama de 3 etapas (Kurzgesagt / Date un Short) dentro de un panel limpio. */
const Diagram: React.FC<{ f: number }> = ({ f }) => {
  const rev1 = interpolate(f, [0, 24], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rev2 = interpolate(f, [80, 104], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rev3 = interpolate(f, [160, 184], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulso suave de los nodos (determinista).
  const nodePulse = 1 + Math.sin(f * 0.12) * 0.07;
  const waveDrift = Math.sin(f * 0.08) * 4;

  return (
    <svg viewBox="0 0 525 650" width="100%" height="100%">
      {/* ===== ETAPA 1 — Chip de sonido Game Boy (DMG · 4 CANALES) ===== */}
      <g opacity={rev1}>
        <rect
          x={187}
          y={24}
          width={150}
          height={70}
          rx={10}
          fill="#1A1430"
          stroke="#A78BFA"
          strokeWidth={3}
        />
        <rect x={196} y={36} width={132} height={40} rx={6} fill="#0F0B1E" />
        <text
          x={262}
          y={54}
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize={20}
          fontWeight={800}
          fill="#8BAC0F"
        >
          DMG
        </text>
        <text
          x={262}
          y={76}
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize={12.5}
          fontWeight={700}
          fill="#A78BFA"
        >
          4 CANALES
        </text>
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={204 + i * 29}
            y={94}
            width={16}
            height={14}
            fill="#8BAC0F"
            stroke="#0B0914"
            strokeWidth={1.5}
          />
        ))}
      </g>
      {/* Ondas cuadradas disonantes emitidas por el chip */}
      <g opacity={rev1} transform={`translate(195, ${126 + waveDrift * 0.4})`}>
        <path
          d={SQUARE_A}
          stroke="#8BAC0F"
          strokeWidth={5}
          fill="none"
          strokeLinejoin="round"
        />
        <path
          d={SQUARE_B}
          stroke="#A78BFA"
          strokeWidth={5}
          fill="none"
          strokeLinejoin="round"
          opacity={0.9}
        />
      </g>
      <g opacity={rev1}>
        <DownArrow y={178} color="#8BAC0F" />
      </g>

      {/* ===== ETAPA 2 — Audífonos retro ===== */}
      <g opacity={rev2}>
        <path
          d="M 204 224 C 204 168, 320 168, 320 224"
          stroke="#334155"
          strokeWidth={9}
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 204 224 C 204 168, 320 168, 320 224"
          stroke="#94A3B8"
          strokeWidth={2.5}
          fill="none"
          strokeLinecap="round"
        />
        <rect
          x={190}
          y={212}
          width={28}
          height={46}
          rx={8}
          fill="#1E293B"
          stroke="#0B0914"
          strokeWidth={2}
        />
        <rect
          x={306}
          y={212}
          width={28}
          height={46}
          rx={8}
          fill="#1E293B"
          stroke="#0B0914"
          strokeWidth={2}
        />
        <rect x={196} y={222} width={8} height={26} rx={3} fill="#8BAC0F" opacity={0.9} />
        <rect x={312} y={222} width={8} height={26} rx={3} fill="#8BAC0F" opacity={0.9} />
        <text
          x={262}
          y={290}
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize={15}
          fontWeight={700}
          fill="#F2EFE9"
        >
          AUDÍFONOS
        </text>
      </g>
      <g opacity={rev2}>
        <DownArrow y={300} color="#A78BFA" />
      </g>

      {/* ===== ETAPA 3 — Perfil anatómico de cabeza + nodos ===== */}
      <g opacity={rev3}>
        <g transform="translate(72, 356)">
          {/* Cuello */}
          <path d={NECK_PATH} fill="#D9BBA4" stroke="#0B0914" strokeWidth={2.4} />
          {/* Cabeza */}
          <path d={HEAD_PROFILE} fill="#ECCBB6" stroke="#0B0914" strokeWidth={2.6} />
          {/* Cabello oscuro sutil sobre la coronilla */}
          <path
            d="M 60 33 C 72 15 114 12 136 24 C 145 31 149 42 144 52 C 140 44 133 37 120 35 C 104 32 82 34 68 42 C 64 39 62 36 60 33 Z"
            fill="#171326"
            opacity={0.92}
          />
          {/* Oreja (pabellón auricular) */}
          <path d={EAR_PATH} fill="#E0BCA0" stroke="#0B0914" strokeWidth={2.2} />
          <path d={EAR_INNER} stroke="#9E7B68" strokeWidth={1.8} fill="none" strokeLinecap="round" />
          {/* Ojo */}
          <path
            d="M 128 74 Q 133 72, 138 74"
            stroke="#0B0914"
            strokeWidth={2.2}
            fill="none"
            strokeLinecap="round"
          />
          {/* Nodo ALERTA */}
          <circle cx={128} cy={56} r={15} fill="#38BDF8" opacity={0.25} />
          <circle
            cx={128}
            cy={56}
            r={6 * nodePulse}
            fill="#38BDF8"
            stroke="#0B0914"
            strokeWidth={2}
          />
          {/* Nodo MELANCOLÍA */}
          <circle cx={120} cy={118} r={15} fill="#A78BFA" opacity={0.25} />
          <circle
            cx={120}
            cy={118}
            r={6 * nodePulse}
            fill="#A78BFA"
            stroke="#0B0914"
            strokeWidth={2}
          />
        </g>

        {/* Ondas entrando al oído (arcos a la izquierda de la oreja) */}
        <g
          transform={`translate(${waveDrift}, 0)`}
          stroke="#38BDF8"
          fill="none"
          strokeLinecap="round"
          strokeWidth={2.5}
        >
          <path d="M 96 444 Q 104 452, 96 460" opacity={0.9} />
          <path d="M 108 440 Q 116 452, 108 464" opacity={0.7} />
          <path d="M 120 436 Q 128 452, 120 468" opacity={0.5} />
        </g>

        {/* Conectores punteados de nodo → etiqueta */}
        <path
          d="M 214 412 L 288 412"
          stroke="#38BDF8"
          strokeWidth={2}
          strokeDasharray="4 4"
          opacity={0.7}
        />
        <path
          d="M 206 474 L 288 474"
          stroke="#A78BFA"
          strokeWidth={2}
          strokeDasharray="4 4"
          opacity={0.7}
        />

        {/* Etiquetas de los nodos */}
        <text
          x={296}
          y={416}
          fontFamily={FONT_MONO}
          fontSize={17}
          fontWeight={800}
          fill="#38BDF8"
        >
          ALERTA
        </text>
        <text
          x={296}
          y={478}
          fontFamily={FONT_MONO}
          fontSize={17}
          fontWeight={800}
          fill="#A78BFA"
        >
          MELANCOLÍA
        </text>
      </g>
    </svg>
  );
};

export const Scene4RetakeFile047: React.FC = () => {
  const frame = useCurrentFrame();
  const f = frame;

  // Anclaje matemático exacto: FLOOR_Y (suelas) = 600/640 del viewBox del
  // HumanBase. Para que las suelas aterricen sobre la línea del suelo (y=1135):
  const INVESTIGATOR_WIDTH = 300;
  const INVESTIGATOR_HEIGHT = 533;
  const INVESTIGATOR_TOP = 1135 - INVESTIGATOR_HEIGHT * (600 / 640); // ≈ 635

  return (
    <AbsoluteFill style={{ backgroundColor: "#121024", overflow: "hidden" }}>
      {/* Pared azul-lavanda oscuro */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, #1B1533 0%, #121024 60%, #100E20 100%)",
        }}
      />

      {/* Zoclo (línea base) y suelo dibujado en y=1135 */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1100,
          height: 35,
          background: "#0B0918",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1135,
          bottom: 0,
          background: "linear-gradient(180deg, #181233 0%, #0C0A1A 100%)",
        }}
      >
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: i * 80,
              height: 2,
              background: "rgba(56,189,248,0.08)",
            }}
          />
        ))}
      </div>

      {/* Encabezado del expediente */}
      <SafeCentered top={352} maxWidth={700} zIndex={30}>
        <div
          style={{
            display: "inline-block",
            fontFamily: FONT_MONO,
            textAlign: "center",
            color: "#F2EFE9",
            background: "rgba(9,7,18,0.8)",
            border: "1px solid rgba(56,189,248,0.5)",
            borderRadius: 10,
            padding: "14px 30px",
            boxShadow: "0 0 40px rgba(56,189,248,0.2)",
          }}
        >
          <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: 3 }}>
            ARCHIVO 047
          </div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 2,
              color: "#38BDF8",
              marginTop: 4,
            }}
          >
            // ANÁLISIS PSICOACÚSTICO
          </div>
        </div>
      </SafeCentered>

      {/* Investigador parado sobre el suelo, señalando el diagrama */}
      <HumanBase
        variant="investigator"
        pose="present_diagram"
        emotion="serious"
        glasses
        facing="right"
        rimColor="#38BDF8"
        showShadow
        localFrame={f}
        idPrefix="s4-inv"
        style={{
          position: "absolute",
          left: 64,
          top: INVESTIGATOR_TOP,
          width: INVESTIGATOR_WIDTH,
          height: INVESTIGATOR_HEIGHT,
        }}
      />

      {/* Panel del diagrama de 3 etapas */}
      <div
        style={{
          position: "absolute",
          left: 375,
          top: 470,
          width: 525,
          height: 650,
          background: "rgba(9,7,18,0.6)",
          border: "1px solid rgba(167,139,250,0.3)",
          borderRadius: 14,
          overflow: "hidden",
          boxShadow: "0 18px 50px rgba(0,0,0,0.45)",
        }}
      >
        <Diagram f={f} />
      </div>
    </AbsoluteFill>
  );
};
