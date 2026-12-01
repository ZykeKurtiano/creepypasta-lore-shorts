import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * MarioLuigiHorrorRigs v11 — Rigs 2.5D cel-shaded SNES Horror de Mario, Luigi y Peach.
 * Cada personaje cuenta con 75–115+ primitivas/paths vectoriales detalladas y animación determinista.
 */

const OUTLINE = "#0b0d14";

export type MarioMode =
  | "run_narrow"
  | "star_invincible"
  | "shock_horrified"
  | "crying_kneel"
  | "the_end_angry";

export interface MarioRigProps {
  mode?: MarioMode;
  facing?: "left" | "right";
  scale?: number;
  x?: number;
  y?: number;
  lavaUnderlight?: boolean;
  frameOverride?: number;
}

export const MarioRig: React.FC<MarioRigProps> = ({
  mode = "run_narrow",
  facing = "right",
  scale = 1,
  x = 0,
  y = 0,
  lavaUnderlight = false,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;

  const runCycle = Math.sin(frame * 0.45);
  const runBounce = Math.abs(Math.cos(frame * 0.45)) * 6;
  const breath = Math.sin(frame * 0.1) * 2;
  const sobTremor = mode === "crying_kneel" ? Math.sin(frame * 0.42) * 2.2 : 0;

  // Destello de estrella invencible (paleta pulsante cálida/blanca-azul retro)
  const starPhase = Math.floor(frame / 3) % 4;
  const isStar = mode === "star_invincible";
  const capRed = isStar
    ? ["#ef4444", "#facc15", "#38bdf8", "#f8fafc"][starPhase]
    : "#dc2626";
  const capShadow = isStar
    ? ["#991b1b", "#ca8a04", "#0284c7", "#94a3b8"][starPhase]
    : "#991b1b";
  const shirtRed = isStar
    ? ["#dc2626", "#eab308", "#0ea5e9", "#e2e8f0"][starPhase]
    : "#b91c1c";
  const overallBlue = isStar
    ? ["#2563eb", "#1d4ed8", "#6366f1", "#3b82f6"][starPhase]
    : "#1d4ed8";
  const overallDark = "#1e3a8a";
  const skin = "#f5cba7";
  const skinShadow = "#d9a074";
  const hairBrown = "#4a2511";
  const bootBrown = "#6b3416";
  const bootDark = "#3f1d0b";

  const flip =
    facing === "left"
      ? `translate(${x}, ${y}) scale(${-scale}, ${scale}) translate(-260, 0)`
      : `translate(${x}, ${y}) scale(${scale})`;

  // Render especial: Mario arrodillado llorando sobre el puente
  if (mode === "crying_kneel") {
    const tearY1 = 158 + ((frame * 3.5) % 72);
    const tearY2 = 166 + (((frame + 14) * 3.5) % 72);
    return (
      <g transform={flip}>
        {/* Sombra de contacto firme en el puente */}
        <ellipse cx="130" cy="296" rx="76" ry="13" fill="rgba(0,0,0,0.62)" />

        {/* Botas dobladas hacia atrás apoyadas en el suelo */}
        <path
          d="M 74 268 C 52 268, 42 288, 56 294 L 110 294 L 106 270 Z"
          fill={bootDark}
          stroke={OUTLINE}
          strokeWidth="4"
        />
        <path
          d="M 152 268 C 174 268, 198 278, 192 294 L 136 294 L 138 270 Z"
          fill={bootBrown}
          stroke={OUTLINE}
          strokeWidth="4"
        />
        <path d="M 140 288 L 190 288" stroke="#241005" strokeWidth="5" />

        {/* Rodillas en overol azul apoyadas en el piso */}
        <path
          d="M 88 232 C 80 258, 90 286, 126 290 C 162 292, 176 266, 166 236 Z"
          fill={overallBlue}
          stroke={OUTLINE}
          strokeWidth="4.5"
        />
        <path
          d="M 94 252 Q 128 268 164 254 L 160 284 Q 126 292 94 280 Z"
          fill={overallDark}
        />

        {/* Torso encorvado hacia adelante por el llanto */}
        <g transform={`translate(0, ${sobTremor})`}>
          <path
            d="M 82 152 C 74 188, 80 232, 102 252 L 166 250 C 184 226, 186 184, 174 152 Z"
            fill={shirtRed}
            stroke={OUTLINE}
            strokeWidth="4.5"
          />
          <path
            d="M 96 164 L 116 164 L 120 244 L 96 244 Z"
            fill={overallBlue}
            stroke={OUTLINE}
            strokeWidth="3.5"
          />
          <path
            d="M 146 164 L 166 164 L 164 244 L 140 244 Z"
            fill={overallBlue}
            stroke={OUTLINE}
            strokeWidth="3.5"
          />
          <path
            d="M 94 206 L 168 206 L 164 250 L 98 250 Z"
            fill={overallBlue}
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <circle cx="110" cy="212" r="7.5" fill="#facc15" stroke={OUTLINE} strokeWidth="2.8" />
          <circle cx="150" cy="212" r="7.5" fill="#facc15" stroke={OUTLINE} strokeWidth="2.8" />

          {/* Cabeza inclinada hacia abajo, gorra cubriendo frente en sombra */}
          <ellipse cx="132" cy="144" rx="46" ry="42" fill={skinShadow} stroke={OUTLINE} strokeWidth="4.2" />
          {/* Cabello nuca y orejas */}
          <path d="M 84 128 C 76 140, 82 156, 94 156 Z" fill={hairBrown} stroke={OUTLINE} strokeWidth="3" />
          <path d="M 180 128 C 188 140, 182 156, 170 156 Z" fill={hairBrown} stroke={OUTLINE} strokeWidth="3" />
          {/* Gorra roja caída hacia adelante */}
          <path
            d="M 78 128 C 76 80, 186 78, 186 128 C 170 138, 94 138, 78 128 Z"
            fill={capRed}
            stroke={OUTLINE}
            strokeWidth="4.5"
          />
          <path
            d="M 82 126 C 102 146, 166 146, 184 126 C 174 114, 94 114, 82 126 Z"
            fill={capShadow}
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <circle cx="132" cy="105" r="16" fill="#f8fafc" stroke={OUTLINE} strokeWidth="3" />
          <path
            d="M 122 112 L 125 97 L 132 106 L 139 97 L 142 112"
            stroke="#dc2626"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Brazos levantados cubriéndose el rostro con guantes blancos */}
          <path
            d="M 82 172 C 62 190, 74 214, 108 172"
            stroke={OUTLINE}
            strokeWidth="28"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 82 172 C 62 190, 74 214, 108 172"
            stroke={shirtRed}
            strokeWidth="20"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 178 172 C 198 190, 186 214, 152 172"
            stroke={OUTLINE}
            strokeWidth="28"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 178 172 C 198 190, 186 214, 152 172"
            stroke={shirtRed}
            strokeWidth="20"
            strokeLinecap="round"
            fill="none"
          />
          {/* Guantes cubriendo los ojos */}
          <path
            d="M 96 154 C 92 138, 118 136, 126 152 C 128 168, 102 176, 96 154 Z"
            fill="#f8fafc"
            stroke={OUTLINE}
            strokeWidth="3.8"
          />
          <path
            d="M 164 154 C 168 138, 142 136, 134 152 C 132 168, 158 176, 164 154 Z"
            fill="#f8fafc"
            stroke={OUTLINE}
            strokeWidth="3.8"
          />
          {/* Lágrimas brillantes cayendo entre los dedos */}
          <path
            d={`M 116 ${tearY1} Q 111 ${tearY1 + 10} 116 ${tearY1 + 14} Q 121 ${tearY1 + 10} 116 ${tearY1} Z`}
            fill="#38bdf8"
            stroke="#0284c7"
            strokeWidth="1.5"
          />
          <path
            d={`M 146 ${tearY2} Q 141 ${tearY2 + 10} 146 ${tearY2 + 14} Q 151 ${tearY2 + 10} 146 ${tearY2} Z`}
            fill="#7dd3fc"
            stroke="#0284c7"
            strokeWidth="1.5"
          />
          {/* Resplandor naranja de la lava debajo */}
          {lavaUnderlight && (
            <path
              d="M 88 286 Q 130 296 178 284"
              stroke="#fb923c"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.7"
              fill="none"
            />
          )}
        </g>
      </g>
    );
  }

  // Postura general de pie / corriendo / star / shock / THE END
  const isRun = mode === "run_narrow" || mode === "star_invincible";
  const crouchY = mode === "run_narrow" ? 24 : 0;
  const bodyY = (isRun ? -runBounce : breath) + crouchY;
  const bodyTilt = mode === "run_narrow" ? 12 : mode === "star_invincible" ? 8 : 0;

  // Piernas según modo
  const leftLegRot = isRun ? runCycle * 34 : mode === "the_end_angry" ? -4 : 0;
  const rightLegRot = isRun ? -runCycle * 34 : mode === "the_end_angry" ? 4 : 0;

  return (
    <g transform={flip}>
      {/* Sombra de contacto firme */}
      <ellipse
        cx="130"
        cy="304"
        rx={isRun ? 62 : 58}
        ry="11"
        fill="rgba(0,0,0,0.58)"
      />

      {/* Aura de invencibilidad si star_invincible */}
      {isStar && (
        <g opacity={0.75 + Math.sin(frame * 0.7) * 0.25}>
          <ellipse
            cx="130"
            cy="176"
            rx="94"
            ry="116"
            fill="none"
            stroke="#bae6fd"
            strokeWidth="6"
            strokeDasharray="18 12"
            opacity="0.65"
          />
          <ellipse
            cx="130"
            cy="176"
            rx="78"
            ry="98"
            fill="rgba(224,242,254,0.16)"
          />
        </g>
      )}

      <g transform={`translate(0, ${bodyY}) rotate(${bodyTilt} 130 220)`}>
        {/* Pierna izquierda */}
        <g transform={`rotate(${leftLegRot} 112 224)`}>
          <path
            d="M 96 220 L 124 220 L 122 276 L 94 276 Z"
            fill={overallDark}
            stroke={OUTLINE}
            strokeWidth="4.2"
          />
          {/* Bota izquierda */}
          <path
            d="M 86 272 L 128 272 C 138 272, 144 282, 140 296 L 82 296 C 78 286, 80 276, 86 272 Z"
            fill={bootDark}
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <path d="M 84 290 L 138 290" stroke="#1c0d05" strokeWidth="4.5" />
        </g>

        {/* Pierna derecha */}
        <g transform={`rotate(${rightLegRot} 148 224)`}>
          <path
            d="M 136 220 L 164 220 L 166 276 L 138 276 Z"
            fill={overallBlue}
            stroke={OUTLINE}
            strokeWidth="4.2"
          />
          <path
            d="M 140 226 L 150 226 L 152 270 L 142 270 Z"
            fill="#3b82f6"
            opacity="0.45"
          />
          {/* Bota derecha */}
          <path
            d="M 134 272 L 176 272 C 188 272, 194 284, 188 296 L 130 296 C 128 286, 128 276, 134 272 Z"
            fill={bootBrown}
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <path d="M 144 277 Q 168 276 180 282" stroke="#9a5228" strokeWidth="3.5" fill="none" />
          <path d="M 132 290 L 186 290" stroke="#241005" strokeWidth="4.5" />
        </g>

        {/* Brazo trasero (izquierdo) */}
        {(() => {
          if (mode === "the_end_angry") {
            return (
              <g>
                <path
                  d="M 90 158 C 52 170, 56 208, 92 214"
                  stroke={OUTLINE}
                  strokeWidth="28"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 90 158 C 52 170, 56 208, 92 214"
                  stroke={shirtRed}
                  strokeWidth="20"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="94" cy="214" r="16" fill="#f8fafc" stroke={OUTLINE} strokeWidth="3.5" />
              </g>
            );
          }
          if (mode === "shock_horrified") {
            return (
              <g>
                <path
                  d="M 90 162 Q 52 152 66 122"
                  stroke={OUTLINE}
                  strokeWidth="28"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 90 162 Q 52 152 66 122"
                  stroke={shirtRed}
                  strokeWidth="20"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="68" cy="118" r="17" fill="#f8fafc" stroke={OUTLINE} strokeWidth="3.5" />
                <path d="M 62 110 L 62 122 M 70 108 L 70 121" stroke="#cbd5e1" strokeWidth="2" />
              </g>
            );
          }
          // run / star
          const armSwing = -runCycle * 32;
          return (
            <g transform={`rotate(${armSwing} 92 162)`}>
              <path
                d="M 92 162 Q 66 188 78 214"
                stroke={OUTLINE}
                strokeWidth="28"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 92 162 Q 66 188 78 214"
                stroke={shirtRed}
                strokeWidth="20"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="80" cy="218" r="16" fill="#f8fafc" stroke={OUTLINE} strokeWidth="3.5" />
            </g>
          );
        })()}

        {/* Torso + Overol azul 2.5D con botones dorados */}
        <g>
          <path
            d="M 86 150 C 82 178, 84 218, 96 234 L 164 234 C 176 218, 178 178, 174 150 Z"
            fill={shirtRed}
            stroke={OUTLINE}
            strokeWidth="4.5"
          />
          {/* Sombra lateral camisa */}
          <path
            d="M 88 156 L 106 156 L 104 228 L 96 230 C 86 214, 86 178, 88 156 Z"
            fill={capShadow}
            opacity="0.6"
          />
          {/* Tirantes del overol */}
          <path
            d="M 98 150 L 116 150 L 118 206 L 96 206 Z"
            fill={overallBlue}
            stroke={OUTLINE}
            strokeWidth="3.5"
          />
          <path
            d="M 144 150 L 162 150 L 164 206 L 142 206 Z"
            fill={overallBlue}
            stroke={OUTLINE}
            strokeWidth="3.5"
          />
          {/* Pechera y cuerpo del overol */}
          <path
            d="M 92 184 L 168 184 L 172 232 C 154 242, 106 242, 88 232 Z"
            fill={overallBlue}
            stroke={OUTLINE}
            strokeWidth="4.2"
          />
          <path
            d="M 92 212 Q 130 226 168 212 L 170 230 C 152 240, 108 240, 90 230 Z"
            fill={overallDark}
          />
          {/* Botones dorados brillantes */}
          <ellipse cx="109" cy="194" rx="7.5" ry="9" fill="#facc15" stroke={OUTLINE} strokeWidth="3" />
          <ellipse cx="107" cy="191" rx="2.5" ry="3" fill="#fef9c3" />
          <ellipse cx="151" cy="194" rx="7.5" ry="9" fill="#facc15" stroke={OUTLINE} strokeWidth="3" />
          <ellipse cx="149" cy="191" rx="2.5" ry="3" fill="#fef9c3" />
          {/* Bolsillo central del overol */}
          <path
            d="M 118 206 L 142 206 L 140 220 Q 130 226 120 220 Z"
            fill={overallDark}
            stroke={OUTLINE}
            strokeWidth="2.5"
            opacity="0.65"
          />
        </g>

        {/* Cabeza y rostro detallado de Mario */}
        <g transform={mode === "run_narrow" ? "translate(8, 12) rotate(8 130 110)" : ""}>
          {/* Orejas */}
          <ellipse cx="82" cy="116" rx="11" ry="15" fill={skinShadow} stroke={OUTLINE} strokeWidth="3.8" />
          <ellipse cx="178" cy="116" rx="11" ry="15" fill={skin} stroke={OUTLINE} strokeWidth="3.8" />
          {/* Cabello y patillas marrones */}
          <path
            d="M 80 96 C 72 114, 78 134, 92 138 L 96 106 Z"
            fill={hairBrown}
            stroke={OUTLINE}
            strokeWidth="3.5"
          />
          <path
            d="M 180 96 C 188 114, 182 134, 168 138 L 164 106 Z"
            fill={hairBrown}
            stroke={OUTLINE}
            strokeWidth="3.5"
          />
          {/* Base facial */}
          <path
            d="M 86 96 C 86 64, 174 64, 174 96 C 176 130, 162 154, 130 156 C 98 154, 84 130, 86 96 Z"
            fill={skin}
            stroke={OUTLINE}
            strokeWidth="4.2"
          />
          {/* Sombra cel-shaded lateral */}
          <path
            d="M 88 100 C 88 128, 102 150, 126 154 C 106 150, 98 130, 98 104 Z"
            fill={skinShadow}
            opacity="0.75"
          />
          {/* Resplandor rojo-naranja desde abajo (puente de lava) */}
          {lavaUnderlight && (
            <path
              d="M 96 142 Q 130 158 164 142"
              stroke="#fb923c"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.75"
              fill="none"
            />
          )}

          {/* Ojos según modo */}
          {mode === "the_end_angry" ? (
            <g>
              {/* Sombras oscuras de trauma bajo los ojos */}
              <path
                d="M 98 118 Q 112 126 122 118"
                stroke="#312e81"
                strokeWidth="4"
                opacity="0.6"
                fill="none"
              />
              <path
                d="M 138 118 Q 148 126 162 118"
                stroke="#312e81"
                strokeWidth="4"
                opacity="0.6"
                fill="none"
              />
              {/* Ojos furiosos entrecerrados */}
              <path
                d="M 101 102 L 122 108 L 120 118 Q 110 120 101 114 Z"
                fill="#ffffff"
                stroke={OUTLINE}
                strokeWidth="3"
              />
              <path
                d="M 159 102 L 138 108 L 140 118 Q 150 120 159 114 Z"
                fill="#ffffff"
                stroke={OUTLINE}
                strokeWidth="3"
              />
              <circle cx="113" cy="112" r="4.5" fill="#1d4ed8" stroke={OUTLINE} strokeWidth="1.5" />
              <circle cx="113" cy="112" r="2.2" fill="#090c12" />
              <circle cx="147" cy="112" r="4.5" fill="#1d4ed8" stroke={OUTLINE} strokeWidth="1.5" />
              <circle cx="147" cy="112" r="2.2" fill="#090c12" />
              {/* Cejas gruesas en V de rabia */}
              <path
                d="M 96 96 L 125 107"
                stroke={hairBrown}
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              <path
                d="M 164 96 L 135 107"
                stroke={hairBrown}
                strokeWidth="6.5"
                strokeLinecap="round"
              />
            </g>
          ) : mode === "shock_horrified" ? (
            <g>
              <ellipse cx="112" cy="106" rx="11" ry="14" fill="#ffffff" stroke={OUTLINE} strokeWidth="3.2" />
              <ellipse cx="148" cy="106" rx="11" ry="14" fill="#ffffff" stroke={OUTLINE} strokeWidth="3.2" />
              <circle cx="113" cy="108" r="3.2" fill="#090c12" />
              <circle cx="147" cy="108" r="3.2" fill="#090c12" />
              <path d="M 98 90 Q 112 83 122 92" stroke={hairBrown} strokeWidth="4.8" strokeLinecap="round" fill="none" />
              <path d="M 138 92 Q 148 83 162 90" stroke={hairBrown} strokeWidth="4.8" strokeLinecap="round" fill="none" />
            </g>
          ) : (
            <g>
              <ellipse cx="114" cy="106" rx="9" ry="12" fill="#ffffff" stroke={OUTLINE} strokeWidth="3" />
              <ellipse cx="148" cy="106" rx="9" ry="12" fill="#ffffff" stroke={OUTLINE} strokeWidth="3" />
              <ellipse cx="116" cy="106" rx="5.5" ry="7.5" fill="#2563eb" />
              <ellipse cx="150" cy="106" rx="5.5" ry="7.5" fill="#2563eb" />
              <circle cx="117" cy="106" r="3" fill="#090c12" />
              <circle cx="151" cy="106" r="3" fill="#090c12" />
              <circle cx="118.5" cy="103" r="1.8" fill="#ffffff" />
              <circle cx="152.5" cy="103" r="1.8" fill="#ffffff" />
              <path d="M 102 92 L 124 96" stroke={hairBrown} strokeWidth="5" strokeLinecap="round" />
              <path d="M 158 92 L 136 96" stroke={hairBrown} strokeWidth="5" strokeLinecap="round" />
            </g>
          )}

          {/* Boca abierta en shock o ceño apretado */}
          {mode === "shock_horrified" && (
            <ellipse cx="130" cy="144" rx="12" ry="9" fill="#3b0712" stroke={OUTLINE} strokeWidth="3" />
          )}
          {mode === "the_end_angry" && (
            <path d="M 118 144 Q 130 139 142 144" stroke={OUTLINE} strokeWidth="3.5" fill="none" />
          )}

          {/* Bigote negro festoneado icónico */}
          <path
            d="M 94 128 C 96 140, 108 144, 118 139 C 124 145, 136 145, 142 139 C 152 144, 164 140, 166 128 C 154 122, 106 122, 94 128 Z"
            fill="#14110f"
            stroke={OUTLINE}
            strokeWidth="3"
          />
          {/* Nariz redonda icónica */}
          <ellipse cx="131" cy="121" rx="16" ry="12.5" fill={skin} stroke={OUTLINE} strokeWidth="3.6" />
          <ellipse cx="135" cy="117" rx="5.5" ry="3.5" fill="#fde5cf" opacity="0.8" />

          {/* Gorra roja de Mario en 2.5D con emblema M (elevada para despejar cejas y ojos) */}
          <path
            d="M 74 86 C 72 34, 188 34, 186 86 Z"
            fill={capRed}
            stroke={OUTLINE}
            strokeWidth="4.5"
          />
          {/* Brillo superior de la gorra */}
          <path
            d="M 94 54 Q 130 40 166 54"
            stroke="#fca5a5"
            strokeWidth="5"
            strokeLinecap="round"
            opacity={isStar ? 0.9 : 0.45}
            fill="none"
          />
          {/* Visera curva */}
          <path
            d="M 72 85 C 94 72, 166 72, 194 86 C 180 96, 92 96, 72 85 Z"
            fill={capShadow}
            stroke={OUTLINE}
            strokeWidth="4.2"
          />
          {/* Círculo blanco + M roja */}
          <circle cx="130" cy="62" r="17" fill="#ffffff" stroke={OUTLINE} strokeWidth="3" />
          <path
            d="M 120 69 L 123 54 L 130 63 L 137 54 L 140 69"
            stroke="#dc2626"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>

        {/* Brazo delantero (derecho) */}
        {(() => {
          if (mode === "the_end_angry") {
            return (
              <g>
                <path
                  d="M 170 158 C 208 170, 204 208, 168 214"
                  stroke={OUTLINE}
                  strokeWidth="28"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 170 158 C 208 170, 204 208, 168 214"
                  stroke={shirtRed}
                  strokeWidth="20"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="166" cy="214" r="16" fill="#f8fafc" stroke={OUTLINE} strokeWidth="3.5" />
              </g>
            );
          }
          if (mode === "shock_horrified") {
            return (
              <g>
                <path
                  d="M 170 162 Q 208 152 194 122"
                  stroke={OUTLINE}
                  strokeWidth="28"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 170 162 Q 208 152 194 122"
                  stroke={shirtRed}
                  strokeWidth="20"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="192" cy="118" r="17" fill="#f8fafc" stroke={OUTLINE} strokeWidth="3.5" />
                <path d="M 188 108 L 188 121 M 196 110 L 196 122" stroke="#cbd5e1" strokeWidth="2" />
              </g>
            );
          }
          const armSwing = runCycle * 34;
          return (
            <g transform={`rotate(${armSwing} 168 162)`}>
              <path
                d="M 168 162 Q 202 182 194 210"
                stroke={OUTLINE}
                strokeWidth="28"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 168 162 Q 202 182 194 210"
                stroke={shirtRed}
                strokeWidth="20"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="194" cy="214" r="16.5" fill="#f8fafc" stroke={OUTLINE} strokeWidth="3.5" />
            </g>
          );
        })()}
      </g>

      {/* Chispas/estrellas azul-blancas destellantes en star_invincible */}
      {isStar && (
        <g>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
            const angle = (frame * 0.14 + k * (Math.PI / 4)) % (Math.PI * 2);
            const rad = 76 + (k % 3) * 20;
            const sx = 130 + Math.cos(angle) * rad;
            const sy = 164 + Math.sin(angle) * (rad * 1.15);
            const pulse = 0.55 + 0.45 * Math.sin(frame * 0.6 + k * 1.3);
            const color = k % 2 === 0 ? "#e0f2fe" : "#38bdf8";
            return (
              <g key={k} transform={`translate(${sx}, ${sy}) scale(${pulse})`}>
                <path
                  d="M 0 -16 L 4 -4 L 16 0 L 4 4 L 0 16 L -4 4 L -16 0 L -4 -4 Z"
                  fill={color}
                  stroke="#ffffff"
                  strokeWidth="1.8"
                />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

export type LuigiMode =
  | "betrayer_smug"
  | "fight_lunge"
  | "burning_lava"
  | "the_end_corpse";

export interface LuigiRigProps {
  mode?: LuigiMode;
  facing?: "left" | "right";
  scale?: number;
  x?: number;
  y?: number;
  frameOverride?: number;
}

export const LuigiRig: React.FC<LuigiRigProps> = ({
  mode = "betrayer_smug",
  facing = "left",
  scale = 1,
  x = 0,
  y = 0,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;

  const breath = Math.sin(frame * 0.09) * 2.2;
  const fireFlicker = Math.sin(frame * 0.55) * 6;
  const fireFlicker2 = Math.cos(frame * 0.72) * 5;
  const corpseTwitch = mode === "the_end_corpse" ? Math.sin(frame * 0.07) * 1.1 : 0;

  const isCorpse = mode === "the_end_corpse";
  const isBurning = mode === "burning_lava";
  const isLunge = mode === "fight_lunge";

  // Paleta normal vs calcinado THE END
  const capGreen = isCorpse ? "#14532d" : "#16a34a";
  const capDark = isCorpse ? "#052e16" : "#15803d";
  const shirtGreen = isCorpse ? "#166534" : "#15803d";
  const overallBlue = isCorpse ? "#1e293b" : "#1d4ed8";
  const overallDark = isCorpse ? "#0f172a" : "#1e3a8a";
  const skin = isCorpse ? "#7f1d2e" : "#f3caa4";
  const skinShadow = isCorpse ? "#4c0a18" : "#cf9a6e";
  const hairBrown = isCorpse ? "#1c0a0a" : "#432210";

  const flip =
    facing === "left"
      ? `translate(${x}, ${y}) scale(${-scale}, ${scale}) translate(-260, 0)`
      : `translate(${x}, ${y}) scale(${scale})`;

  // Render especial: Luigi ardiendo/hundiéndose en la lava
  if (isBurning) {
    const flailL = Math.sin(frame * 0.5) * 16;
    const flailR = Math.cos(frame * 0.55) * 16;
    return (
      <g transform={flip}>
        {/* Resplandor infernal trasero */}
        <ellipse cx="130" cy="240" rx="115" ry="60" fill="rgba(239,68,68,0.35)" />

        {/* Llamas traseras animadas */}
        <path
          d={`M 36 250 Q 52 ${140 + fireFlicker} 82 195 Q 116 ${96 - fireFlicker2} 142 180 Q 178 ${112 + fireFlicker} 202 196 Q 224 ${160 - fireFlicker} 228 256 Z`}
          fill="#dc2626"
          stroke="#7f1d1d"
          strokeWidth="3"
        />
        <path
          d={`M 54 252 Q 76 ${164 - fireFlicker} 102 206 Q 134 ${132 + fireFlicker2} 162 204 Q 190 ${154 - fireFlicker} 210 254 Z`}
          fill="#f97316"
        />

        {/* Brazos agitándose con horror sobre la lava */}
        <g transform={`rotate(${flailL} 88 184)`}>
          <path
            d="M 88 184 Q 44 148 48 92"
            stroke={OUTLINE}
            strokeWidth="28"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 88 184 Q 44 148 48 92"
            stroke="#15803d"
            strokeWidth="20"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="48" cy="86" r="16" fill="#fef2f2" stroke={OUTLINE} strokeWidth="3.5" />
        </g>
        <g transform={`rotate(${flailR} 172 184)`}>
          <path
            d="M 172 184 Q 216 144 214 88"
            stroke={OUTLINE}
            strokeWidth="28"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 172 184 Q 216 144 214 88"
            stroke="#15803d"
            strokeWidth="20"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="214" cy="82" r="16" fill="#fef2f2" stroke={OUTLINE} strokeWidth="3.5" />
        </g>

        {/* Torso superior emergiendo de la lava */}
        <path
          d="M 86 174 L 174 174 L 180 256 L 80 256 Z"
          fill="#15803d"
          stroke={OUTLINE}
          strokeWidth="4.2"
        />
        <path d="M 96 174 L 116 174 L 116 254 L 94 254 Z" fill="#1d4ed8" stroke={OUTLINE} strokeWidth="3.5" />
        <path d="M 144 174 L 164 174 L 166 254 L 144 254 Z" fill="#1d4ed8" stroke={OUTLINE} strokeWidth="3.5" />
        <circle cx="106" cy="212" r="7" fill="#facc15" stroke={OUTLINE} strokeWidth="2.8" />
        <circle cx="154" cy="212" r="7" fill="#facc15" stroke={OUTLINE} strokeWidth="2.8" />

        {/* Cabeza en agonía y terror */}
        <g transform={`translate(0, ${Math.sin(frame * 0.4) * 3})`}>
          <ellipse cx="86" cy="126" rx="10" ry="15" fill="#d97757" stroke={OUTLINE} strokeWidth="3.5" />
          <ellipse cx="174" cy="126" rx="10" ry="15" fill="#d97757" stroke={OUTLINE} strokeWidth="3.5" />
          <path
            d="M 90 96 C 90 64, 170 64, 170 96 C 172 138, 158 172, 130 174 C 102 172, 88 138, 90 96 Z"
            fill="#e89d74"
            stroke={OUTLINE}
            strokeWidth="4.2"
          />
          {/* Ojos desorbitados de horror */}
          <ellipse cx="113" cy="112" rx="12" ry="16" fill="#fef9c3" stroke={OUTLINE} strokeWidth="3.2" />
          <ellipse cx="147" cy="112" rx="12" ry="16" fill="#fef9c3" stroke={OUTLINE} strokeWidth="3.2" />
          <circle cx="114" cy="114" r="3" fill="#090c12" />
          <circle cx="146" cy="114" r="3" fill="#090c12" />
          {/* Boca abierta gritando */}
          <path
            d="M 108 144 Q 130 134 152 144 Q 150 168 130 168 Q 110 168 108 144 Z"
            fill="#2b040c"
            stroke={OUTLINE}
            strokeWidth="3.2"
          />
          <path d="M 114 146 L 146 146" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />
          {/* Bigote */}
          <path
            d="M 96 134 Q 114 128 130 134 Q 146 128 164 134 Q 154 144 130 140 Q 106 144 96 134 Z"
            fill="#14110f"
          />
          <ellipse cx="130" cy="126" rx="13" ry="11" fill="#e89d74" stroke={OUTLINE} strokeWidth="3.4" />
          {/* Gorra verde incendiándose */}
          <path
            d="M 78 96 C 78 42, 182 42, 182 96 Z"
            fill="#16a34a"
            stroke={OUTLINE}
            strokeWidth="4.2"
          />
          <path
            d="M 74 96 C 98 84, 162 84, 190 96 C 176 106, 94 106, 74 96 Z"
            fill="#14532d"
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <circle cx="130" cy="72" r="15" fill="#fefce8" stroke={OUTLINE} strokeWidth="2.8" />
          <path d="M 124 63 L 124 79 L 136 79" stroke="#15803d" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>

        {/* Olas de lava y lenguas de fuego frontales cubriendo las piernas */}
        <path
          d={`M 20 250 Q 64 ${226 + fireFlicker * 0.6} 106 248 Q 150 ${222 - fireFlicker2 * 0.6} 194 248 Q 222 232 246 254 L 246 318 L 20 318 Z`}
          fill="#ea580c"
          stroke="#7c2d12"
          strokeWidth="3.5"
        />
        <path
          d={`M 26 268 Q 76 ${250 - fireFlicker * 0.5} 130 268 Q 184 ${248 + fireFlicker2 * 0.5} 238 268 L 238 318 L 26 318 Z`}
          fill="#facc15"
          opacity="0.82"
        />
        {/* Llamas delanteras lamiendo el torso */}
        <path
          d={`M 68 256 Q 82 ${198 + fireFlicker} 102 252 Q 126 ${184 - fireFlicker2} 148 250 Q 172 ${200 + fireFlicker} 192 256 Z`}
          fill="#fb923c"
          opacity="0.88"
        />
      </g>
    );
  }

  // Modos: betrayer_smug | fight_lunge | the_end_corpse
  const lungeTilt = isLunge ? -16 : 0;
  const lungeX = isLunge ? -12 : 0;

  return (
    <g transform={flip}>
      {/* Sombra de contacto */}
      <ellipse cx="130" cy="322" rx="58" ry="11" fill="rgba(0,0,0,0.6)" />

      <g transform={`translate(${lungeX}, ${breath + corpseTwitch}) rotate(${lungeTilt} 130 220)`}>
        {/* Piernas largas de Luigi */}
        <g transform={isLunge ? "rotate(26 112 228)" : ""}>
          <path
            d="M 98 224 L 124 224 L 122 294 L 96 294 Z"
            fill={overallDark}
            stroke={OUTLINE}
            strokeWidth="4.2"
          />
          <path
            d="M 88 290 L 128 290 C 138 290, 144 302, 138 314 L 84 314 C 80 304, 82 294, 88 290 Z"
            fill={isCorpse ? "#271412" : "#5c2d14"}
            stroke={OUTLINE}
            strokeWidth="4"
          />
        </g>
        <g transform={isLunge ? "rotate(-34 148 228)" : ""}>
          <path
            d="M 136 224 L 162 224 L 164 294 L 138 294 Z"
            fill={overallBlue}
            stroke={OUTLINE}
            strokeWidth="4.2"
          />
          <path
            d="M 134 290 L 174 290 C 186 290, 192 302, 186 314 L 130 314 C 128 304, 128 294, 134 290 Z"
            fill={isCorpse ? "#331715" : "#713919"}
            stroke={OUTLINE}
            strokeWidth="4"
          />
        </g>

        {/* Brazo trasero */}
        {isLunge ? (
          <g>
            <path d="M 92 162 Q 52 140 34 166" stroke={OUTLINE} strokeWidth="26" strokeLinecap="round" fill="none" />
            <path d="M 92 162 Q 52 140 34 166" stroke={shirtGreen} strokeWidth="18" strokeLinecap="round" fill="none" />
            <circle cx="30" cy="170" r="16" fill="#f8fafc" stroke={OUTLINE} strokeWidth="3.5" />
          </g>
        ) : (
          <g>
            <path
              d={isCorpse ? "M 92 164 L 78 238" : "M 92 164 Q 62 192 94 214"}
              stroke={OUTLINE}
              strokeWidth="26"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={isCorpse ? "M 92 164 L 78 238" : "M 92 164 Q 62 192 94 214"}
              stroke={shirtGreen}
              strokeWidth="18"
              strokeLinecap="round"
              fill="none"
            />
            <circle
              cx={isCorpse ? 77 : 96}
              cy={isCorpse ? 244 : 214}
              r="15.5"
              fill={isCorpse ? "#9f1239" : "#f8fafc"}
              stroke={OUTLINE}
              strokeWidth="3.5"
            />
          </g>
        )}

        {/* Torso esbelto de Luigi */}
        <path
          d="M 88 152 C 84 184, 86 220, 96 238 L 164 238 C 174 220, 176 184, 172 152 Z"
          fill={shirtGreen}
          stroke={OUTLINE}
          strokeWidth="4.4"
        />
        <path d="M 98 152 L 116 152 L 118 206 L 96 206 Z" fill={overallBlue} stroke={OUTLINE} strokeWidth="3.5" />
        <path d="M 144 152 L 162 152 L 164 206 L 142 206 Z" fill={overallBlue} stroke={OUTLINE} strokeWidth="3.5" />
        <path
          d="M 92 186 L 168 186 L 170 236 C 150 246, 110 246, 90 236 Z"
          fill={overallBlue}
          stroke={OUTLINE}
          strokeWidth="4.2"
        />
        <ellipse cx="109" cy="196" rx="7" ry="8.5" fill={isCorpse ? "#92400e" : "#facc15"} stroke={OUTLINE} strokeWidth="2.8" />
        <ellipse cx="151" cy="196" rx="7" ry="8.5" fill={isCorpse ? "#92400e" : "#facc15"} stroke={OUTLINE} strokeWidth="2.8" />

        {/* Quemaduras, manchas de sangre y rasgaduras en la ropa si the_end_corpse */}
        {isCorpse && (
          <g>
            <path d="M 102 168 Q 118 182 108 198 Q 98 186 102 168 Z" fill="#450a0a" opacity="0.9" />
            <path d="M 146 172 Q 164 196 152 222 Q 134 214 146 172 Z" fill="#7f1d1d" opacity="0.88" />
            <path d="M 114 214 Q 134 204 144 234 L 112 234 Z" fill="#180509" opacity="0.82" />
            <path d="M 94 202 L 118 214 M 156 188 L 138 206 M 104 228 L 122 236" stroke="#090c12" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="132" cy="194" r="5" fill="#991b1b" />
            <circle cx="144" cy="224" r="4" fill="#991b1b" />
          </g>
        )}

        {/* Cabeza alargada de Luigi */}
        <g>
          {/* Orejas */}
          <ellipse cx="86" cy="118" rx="9.5" ry="15" fill={skinShadow} stroke={OUTLINE} strokeWidth="3.6" />
          <ellipse cx="174" cy="118" rx="9.5" ry="15" fill={skin} stroke={OUTLINE} strokeWidth="3.6" />
          {/* Patillas */}
          <path d="M 86 96 C 78 112, 82 130, 94 134 L 96 104 Z" fill={hairBrown} stroke={OUTLINE} strokeWidth="3.2" />
          <path d="M 174 96 C 182 112, 178 130, 166 134 L 164 104 Z" fill={hairBrown} stroke={OUTLINE} strokeWidth="3.2" />

          {/* Rostro alargado característico */}
          <path
            d="M 90 92 C 90 60, 170 60, 170 92 C 172 134, 158 164, 130 166 C 102 164, 88 134, 90 92 Z"
            fill={skin}
            stroke={OUTLINE}
            strokeWidth="4.2"
          />
          {/* Sombra facial profunda */}
          <path
            d="M 92 96 C 92 130, 104 158, 126 164 C 108 158, 100 132, 100 100 Z"
            fill={skinShadow}
            opacity="0.78"
          />

          {isCorpse ? (
            /* === LUIGI CALCINADO (Fiel a la pantalla maldita THE END) === */
            <g>
              {/* Parches de tejido quemado morado oscuro / carbón */}
              <path
                d="M 94 94 C 106 86, 124 94, 128 116 C 124 134, 104 146, 94 132 Z"
                fill="#4a0817"
                opacity="0.92"
              />
              <path
                d="M 142 126 C 154 124, 166 138, 160 152 C 148 162, 132 158, 138 140 Z"
                fill="#3b0712"
                opacity="0.88"
              />
              <path
                d="M 122 86 Q 134 98 128 112 M 156 102 Q 164 114 158 128 M 102 134 Q 112 146 106 156"
                stroke="#140307"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />

              {/* CUENCA OCULAR DERECHA (lado izquierdo del viewer): NEGRA VACÍA + sangre */}
              <path
                d="M 101 98 C 101 86, 124 88, 125 104 C 125 120, 104 124, 101 108 Z"
                fill="#040406"
                stroke="#1c0208"
                strokeWidth="3"
              />
              {/* Reguero oscuro de sangre/hollín cayendo desde la cuenca vacía */}
              <path
                d="M 106 118 L 105 148 Q 108 154 112 146 L 114 120 Z"
                fill="#220309"
              />
              <path
                d="M 116 118 L 117 136"
                stroke="#991b1b"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* OJO IZQUIERDO (lado derecho del viewer): AMARILLO DESORBITADO con pupila diminuta */}
              <ellipse
                cx="148"
                cy="104"
                rx="13.5"
                ry="16.5"
                fill="#fef08a"
                stroke={OUTLINE}
                strokeWidth="3.4"
              />
              {/* Venas rojas inyectadas en el ojo amarillo */}
              <path
                d="M 136 100 L 143 103 M 159 96 L 153 101 M 158 112 L 152 109"
                stroke="#dc2626"
                strokeWidth="1.8"
              />
              <circle cx="148" cy="105" r="3.4" fill="#050507" />
              <circle cx="149.5" cy="103.5" r="1.2" fill="#ffffff" />

              {/* Nariz quemada y agrietada */}
              <ellipse cx="131" cy="123" rx="12" ry="10" fill="#6b1022" stroke={OUTLINE} strokeWidth="3.2" />
              <path d="M 126 121 L 134 126" stroke="#220309" strokeWidth="2.5" />

              {/* Labios retraídos y DIENTES EXPUESTOS perturbadores */}
              <path
                d="M 104 139 Q 130 132 156 139 Q 158 159 130 161 Q 102 159 104 139 Z"
                fill="#1a0307"
                stroke={OUTLINE}
                strokeWidth="3.2"
              />
              {/* Hileras de dientes amarillentos expuestos */}
              <path
                d="M 108 142 Q 130 137 152 142 L 150 150 Q 130 147 110 150 Z"
                fill="#e7e5d0"
                stroke="#292524"
                strokeWidth="1.6"
              />
              <path
                d="M 110 152 Q 130 155 150 152 L 148 158 Q 130 160 112 158 Z"
                fill="#d6d3b4"
                stroke="#292524"
                strokeWidth="1.6"
              />
              {/* Separaciones entre dientes */}
              <path
                d="M 117 141 L 117 157 M 124 140 L 124 158 M 131 140 L 131 158 M 138 140 L 138 158 M 145 141 L 145 157"
                stroke="#1a0307"
                strokeWidth="2.2"
              />
              {/* Restos chamuscados del bigote */}
              <path
                d="M 100 133 Q 114 128 124 134 M 138 134 Q 148 128 160 134"
                stroke="#140808"
                strokeWidth="4.5"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          ) : (
            /* === LUIGI TRAIDOR (betrayer_smug / fight_lunge) === */
            <g>
              {/* Sombra siniestra sobre la mitad superior del rostro */}
              <path
                d="M 90 92 L 170 92 L 168 114 Q 130 120 92 114 Z"
                fill="rgba(9,12,20,0.42)"
              />
              {/* Ojos siniestros */}
              <ellipse cx="114" cy="105" rx="8.5" ry="11.5" fill="#ffffff" stroke={OUTLINE} strokeWidth="3" />
              <ellipse cx="146" cy="105" rx="8.5" ry="11.5" fill="#ffffff" stroke={OUTLINE} strokeWidth="3" />
              <circle cx="112" cy="106" r="4.5" fill="#1e3a8a" />
              <circle cx="144" cy="106" r="4.5" fill="#1e3a8a" />
              <circle cx="112" cy="106" r="2.2" fill="#090c12" />
              <circle cx="144" cy="106" r="2.2" fill="#090c12" />
              {/* Cejas maliciosas en ángulo agudo */}
              <path d="M 98 92 L 125 103" stroke={hairBrown} strokeWidth="5.8" strokeLinecap="round" />
              <path d="M 162 92 L 135 103" stroke={hairBrown} strokeWidth="5.8" strokeLinecap="round" />

              {/* Sonrisa siniestra o grito de ataque */}
              {isLunge ? (
                <path
                  d="M 110 142 Q 130 134 150 142 Q 146 158 130 158 Q 114 158 110 142 Z"
                  fill="#450a0a"
                  stroke={OUTLINE}
                  strokeWidth="3"
                />
              ) : (
                <path
                  d="M 108 142 Q 130 154 154 138 Q 146 154 128 154 Q 114 154 108 142 Z"
                  fill="#f8fafc"
                  stroke={OUTLINE}
                  strokeWidth="2.8"
                />
              )}

              {/* Bigote puntiagudo de Luigi */}
              <path
                d="M 96 130 C 106 122, 122 126, 130 132 C 138 126, 154 122, 164 130 C 154 140, 140 140, 130 136 C 120 140, 106 140, 96 130 Z"
                fill="#14110f"
                stroke={OUTLINE}
                strokeWidth="2.8"
              />
              {/* Nariz larga de Luigi */}
              <ellipse cx="130" cy="122" rx="13" ry="11.5" fill={skin} stroke={OUTLINE} strokeWidth="3.5" />
            </g>
          )}

          {/* Gorra verde de Luigi (chamuscada si the_end_corpse, despejando cejas y cuenca ocular) */}
          <path
            d="M 76 82 C 76 28, 184 28, 184 82 Z"
            fill={capGreen}
            stroke={OUTLINE}
            strokeWidth="4.4"
          />
          {isCorpse && (
            <path
              d="M 92 46 Q 112 58 100 74 M 154 42 Q 170 56 160 72"
              stroke="#180509"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
          )}
          <path
            d="M 72 82 C 96 70, 164 70, 192 84 C 178 93, 94 93, 72 82 Z"
            fill={capDark}
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <circle cx="130" cy="58" r="16" fill={isCorpse ? "#d6d3d1" : "#ffffff"} stroke={OUTLINE} strokeWidth="3" />
          <path
            d="M 124 49 L 124 66 L 137 66"
            stroke={isCorpse ? "#14532d" : "#16a34a"}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>

        {/* Brazo delantero */}
        {isLunge ? (
          <g>
            <path d="M 168 164 Q 214 146 232 128" stroke={OUTLINE} strokeWidth="26" strokeLinecap="round" fill="none" />
            <path d="M 168 164 Q 214 146 232 128" stroke={shirtGreen} strokeWidth="18" strokeLinecap="round" fill="none" />
            <circle cx="236" cy="124" r="17" fill="#f8fafc" stroke={OUTLINE} strokeWidth="3.5" />
            {/* Líneas de impacto del puñetazo */}
            <path d="M 248 106 L 260 98 M 254 124 L 268 124 M 248 142 L 260 150" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <path
              d={isCorpse ? "M 168 164 L 182 238" : "M 168 164 Q 200 192 166 214"}
              stroke={OUTLINE}
              strokeWidth="26"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={isCorpse ? "M 168 164 L 182 238" : "M 168 164 Q 200 192 166 214"}
              stroke={shirtGreen}
              strokeWidth="18"
              strokeLinecap="round"
              fill="none"
            />
            <circle
              cx={isCorpse ? 183 : 164}
              cy={isCorpse ? 244 : 214}
              r="15.5"
              fill={isCorpse ? "#881337" : "#f8fafc"}
              stroke={OUTLINE}
              strokeWidth="3.5"
            />
          </g>
        )}
      </g>
    </g>
  );
};

export interface PeachRigProps {
  scale?: number;
  x?: number;
  y?: number;
  crying?: boolean;
  frameOverride?: number;
}

export const PeachRig: React.FC<PeachRigProps> = ({
  scale = 1,
  x = 0,
  y = 0,
  crying = true,
  frameOverride,
}) => {
  const cf = useCurrentFrame();
  const frame = frameOverride ?? cf;

  const breath = Math.sin(frame * 0.08) * 1.8;
  const sob = crying ? Math.sin(frame * 0.34) * 1.4 : 0;
  const drop1 = (frame * 3.8) % 86;
  const drop2 = ((frame + 12) * 3.8) % 86;
  const drop3 = ((frame + 24) * 3.8) % 86;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Sombra de contacto bajo la falda */}
      <ellipse cx="130" cy="332" rx="84" ry="13" fill="rgba(0,0,0,0.6)" />

      <g transform={`translate(0, ${breath + sob})`}>
        {/* Capa trasera del cabello rubio largo */}
        <path
          d="M 76 112 C 52 152, 54 206, 74 236 L 186 236 C 206 206, 208 152, 184 112 Z"
          fill="#d97706"
          stroke={OUTLINE}
          strokeWidth="4.2"
        />
        <path
          d="M 80 116 C 62 154, 66 202, 82 230 L 178 230 C 194 202, 198 154, 180 116 Z"
          fill="#facc15"
        />

        {/* Falda rosa en capas 2.5D */}
        <path
          d="M 96 202 L 164 202 C 190 242, 210 288, 214 328 Q 130 344 46 328 C 50 288, 70 242, 96 202 Z"
          fill="#f472b6"
          stroke={OUTLINE}
          strokeWidth="4.5"
        />
        {/* Volante inferior magenta oscuro */}
        <path
          d="M 52 302 Q 130 318 208 302 L 214 328 Q 130 344 46 328 Z"
          fill="#db2777"
          stroke={OUTLINE}
          strokeWidth="3.8"
        />
        {/* Pliegues de luz y sombra de la falda */}
        <path d="M 102 224 L 74 324 M 130 226 L 130 330 M 158 224 L 186 324" stroke="#be185d" strokeWidth="3.5" opacity="0.55" />
        <path d="M 114 232 L 96 312 M 146 232 L 164 312" stroke="#fbcfe8" strokeWidth="4.5" opacity="0.5" />
        {/* Sobrefalda / pannier magenta en la cadera */}
        <path
          d="M 92 198 Q 62 220 74 246 Q 102 254 116 230 Q 130 246 144 230 Q 158 254 186 246 Q 198 220 168 198 Z"
          fill="#ec4899"
          stroke={OUTLINE}
          strokeWidth="3.8"
        />

        {/* Corpiño rosa + mangas abombadas */}
        <path
          d="M 96 156 L 164 156 L 158 206 L 102 206 Z"
          fill="#f472b6"
          stroke={OUTLINE}
          strokeWidth="4"
        />
        <ellipse cx="86" cy="168" rx="18" ry="18" fill="#f9a8d4" stroke={OUTLINE} strokeWidth="3.8" />
        <ellipse cx="174" cy="168" rx="18" ry="18" fill="#f9a8d4" stroke={OUTLINE} strokeWidth="3.8" />
        {/* Broche azul real */}
        <ellipse cx="130" cy="172" rx="10" ry="12" fill="#2563eb" stroke="#facc15" strokeWidth="3.5" />
        <ellipse cx="128" cy="169" rx="3" ry="4" fill="#93c5fd" />

        {/* Brazos con guantes blancos largos llevados hacia el pecho/rostro en tristeza */}
        <path d="M 80 180 Q 68 214 106 202" stroke={OUTLINE} strokeWidth="20" strokeLinecap="round" fill="none" />
        <path d="M 80 180 Q 68 214 106 202" stroke="#f8fafc" strokeWidth="13" strokeLinecap="round" fill="none" />
        <path d="M 180 180 Q 192 214 154 202" stroke={OUTLINE} strokeWidth="20" strokeLinecap="round" fill="none" />
        <path d="M 180 180 Q 192 214 154 202" stroke="#f8fafc" strokeWidth="13" strokeLinecap="round" fill="none" />
        <circle cx="110" cy="200" r="10" fill="#ffffff" stroke={OUTLINE} strokeWidth="3" />
        <circle cx="150" cy="200" r="10" fill="#ffffff" stroke={OUTLINE} strokeWidth="3" />

        {/* Cuello */}
        <rect x="120" y="138" width="20" height="22" fill="#f7d3be" stroke={OUTLINE} strokeWidth="3.2" />

        {/* Rostro de Peach */}
        <path
          d="M 94 98 C 94 64, 166 64, 166 98 C 166 130, 150 148, 130 150 C 110 148, 94 130, 94 98 Z"
          fill="#fde0cc"
          stroke={OUTLINE}
          strokeWidth="3.8"
        />
        {/* Aretes azules */}
        <circle cx="91" cy="122" r="6" fill="#3b82f6" stroke={OUTLINE} strokeWidth="2.4" />
        <circle cx="169" cy="122" r="6" fill="#3b82f6" stroke={OUTLINE} strokeWidth="2.4" />

        {/* Ojos azules tristes y llorosos */}
        <ellipse cx="113" cy="108" rx="9" ry="11.5" fill="#ffffff" stroke={OUTLINE} strokeWidth="2.8" />
        <ellipse cx="147" cy="108" rx="9" ry="11.5" fill="#ffffff" stroke={OUTLINE} strokeWidth="2.8" />
        <ellipse cx="114" cy="109" rx="5.5" ry="7.5" fill="#2563eb" />
        <ellipse cx="146" cy="109" rx="5.5" ry="7.5" fill="#2563eb" />
        <circle cx="114" cy="109" r="2.8" fill="#090c12" />
        <circle cx="146" cy="109" r="2.8" fill="#090c12" />
        <circle cx="111" cy="105" r="2.5" fill="#e0f2fe" />
        <circle cx="143" cy="105" r="2.5" fill="#e0f2fe" />

        {/* Cejas caídas en desconsuelo */}
        <path d="M 100 97 Q 112 92 122 89" stroke="#b45309" strokeWidth="3.8" strokeLinecap="round" fill="none" />
        <path d="M 160 97 Q 148 92 138 89" stroke="#b45309" strokeWidth="3.8" strokeLinecap="round" fill="none" />

        {/* Boca triste temblorosa */}
        <path
          d="M 120 137 Q 130 130 140 137"
          stroke="#be185d"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Flequillo rubio en capas */}
        <path
          d="M 88 102 C 86 64, 174 64, 172 102 C 162 84, 146 82, 130 98 C 114 82, 98 84, 88 102 Z"
          fill="#facc15"
          stroke={OUTLINE}
          strokeWidth="3.6"
        />
        <path
          d="M 96 78 Q 130 66 164 78"
          stroke="#fef08a"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Corona dorada real con rubíes y zafiros */}
        <path
          d="M 102 68 L 96 34 L 116 50 L 130 24 L 144 50 L 164 34 L 158 68 Z"
          fill="#facc15"
          stroke={OUTLINE}
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <path d="M 103 62 L 157 62" stroke="#ca8a04" strokeWidth="4" />
        <circle cx="130" cy="52" r="5" fill="#dc2626" stroke={OUTLINE} strokeWidth="1.8" />
        <circle cx="112" cy="56" r="4" fill="#2563eb" stroke={OUTLINE} strokeWidth="1.8" />
        <circle cx="148" cy="56" r="4" fill="#2563eb" stroke={OUTLINE} strokeWidth="1.8" />

        {/* Gruesas lágrimas azul brillante cayendo sin parar (THE END) */}
        {crying && (
          <g>
            {/* Torrentes en las mejillas */}
            <path
              d="M 107 118 C 102 134, 102 152, 106 166 C 110 154, 114 134, 115 118 Z"
              fill="#38bdf8"
              opacity="0.92"
            />
            <path
              d="M 153 118 C 158 134, 158 152, 154 166 C 150 154, 146 134, 145 118 Z"
              fill="#38bdf8"
              opacity="0.92"
            />
            {/* Gotas animadas cayendo sobre el vestido */}
            <path
              d={`M 105 ${148 + drop1} Q 99 ${158 + drop1} 105 ${164 + drop1} Q 111 ${158 + drop1} 105 ${148 + drop1} Z`}
              fill="#7dd3fc"
              stroke="#0284c7"
              strokeWidth="1.6"
            />
            <path
              d={`M 155 ${144 + drop2} Q 149 ${154 + drop2} 155 ${160 + drop2} Q 161 ${154 + drop2} 155 ${144 + drop2} Z`}
              fill="#38bdf8"
              stroke="#0284c7"
              strokeWidth="1.6"
            />
            <path
              d={`M 111 ${152 + drop3} Q 106 ${160 + drop3} 111 ${165 + drop3} Q 116 ${160 + drop3} 111 ${152 + drop3} Z`}
              fill="#bae6fd"
            />
          </g>
        )}
      </g>
    </g>
  );
};
