import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * RakeRig.tsx — Stock Vectorial 2.5D de The Rake (Estándar v10).
 *
 * PROHIBIDO MODIFICAR POR OPENCODE: Propiedad exclusiva de Gemini.
 *
 * Terror por silueta orgánica, delgada y sombría (~28–34 formas vectoriales):
 *  - Silueta demacrada y encorvada (vientre cóncavo, espalda arqueada,
 *    extremidades ahusadas — cero tubos metálicos ni proporciones cómicas).
 *  - Cráneo liso, calvo e inquietantemente inclinado: SIN cejas, SIN sonrisa,
 *    SIN dientes caricaturescos; únicamente cuencas oculares negras profundas
 *    y vacías rodeadas de sombra orbital.
 *  - Brazos largos rígidamente anclados a los hombros terminando en manos
 *    desproporcionadas oscuras con garras en silueta sólida.
 *  - Modos animados: `perched_bed`, `stalk_low` y `shadow_closeup`.
 */

export const RAKE_ANCHORS = {
  VIEWBOX_W: 420,
  VIEWBOX_H: 460,
  CX: 210,
  FLOOR_Y: 420,
} as const;

export type RakeMode = "perched_bed" | "stalk_low" | "shadow_closeup";

export interface RakeRigProps {
  mode?: RakeMode;
  facing?: "right" | "left";
  rimColor?: string;
  rimIntensity?: number;
  /** 0..1 intensidad del tenue destello profundo en las cuencas negras. */
  eyeGlint?: number;
  showShadow?: boolean;
  localFrame?: number;
  idPrefix?: string;
  style?: React.CSSProperties;
}

const OUTLINE = "#05070C";
const SW = 2.5;

/** Silueta sólida de mano desproporcionada con garras afiladas curvadas. */
const ClawHandSilhouette: React.FC<{
  fill: string;
  rimColor: string;
  rimOpacity: number;
  scale?: number;
  flip?: boolean;
}> = ({ fill, rimColor, rimOpacity, scale = 1, flip = false }) => {
  const sx = flip ? -scale : scale;
  return (
    <g transform={`scale(${sx}, ${scale})`}>
      <path
        d="M -9 -2
           C -15 9, -20 22, -25 39
           C -26 44, -22 45, -18 37
           C -15 27, -11 20, -9 17
           C -11 30, -13 46, -14 60
           C -14 65, -9 64, -7 55
           C -5 42, -3 30, -1 22
           C 0 36, 1 52, 2 65
           C 3 70, 8 68, 8 58
           C 8 44, 8 30, 8 20
           C 11 31, 15 43, 18 52
           C 20 56, 24 54, 22 46
           C 19 32, 15 16, 11 3
           C 9 -2, 4 -4, 0 -4
           C -5 -4, -8 -3, -9 -2 Z"
        fill={fill}
        stroke={OUTLINE}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <path
        d="M 10 3 C 14 15, 18 30, 21 46"
        fill="none"
        stroke={rimColor}
        strokeWidth={1.7}
        strokeLinecap="round"
        opacity={rimOpacity}
      />
    </g>
  );
};

/** Cráneo demacrado y liso: sin cejas ni boca; solo cuencas negras hundidas y vacías. */
const RakeSkullHead: React.FC<{
  idPrefix: string;
  rimColor: string;
  rimIntensity: number;
  eyeGlint: number;
}> = ({ idPrefix, rimColor, rimIntensity, eyeGlint }) => {
  const glintOpacity = Math.max(0, Math.min(1, eyeGlint)) * 0.22;
  return (
    <g>
      {/* Cráneo alargado y estrecho en mejillas/mentón */}
      <path
        d="M -32 -22
           C -35 -58, -16 -76, 4 -76
           C 27 -76, 40 -55, 38 -20
           C 37 -4, 28 12, 20 24
           C 14 33, 8 38, 1 38
           C -7 38, -14 33, -19 24
           C -26 12, -31 -4, -32 -22 Z"
        fill={`url(#${idPrefix}-pale)`}
        stroke={OUTLINE}
        strokeWidth={SW}
      />
      {/* Sombra profunda en el tercio inferior del rostro y pómulos hundidos */}
      <path
        d="M -29 -12
           C -22 2, -16 14, -12 28
           C -6 35, 8 36, 16 28
           C 22 15, 28 2, 35 -12
           C 33 8, 24 26, 12 35
           C 3 39, -6 39, -14 34
           C -23 26, -29 8, -29 -12 Z"
        fill="#060910"
        opacity={0.72}
      />
      {/* Sombra orbital ahumada alrededor de las cuencas */}
      <ellipse cx={-12} cy={-18} rx={13} ry={11} fill="#090D16" opacity={0.55} />
      <ellipse cx={18} cy={-18} rx={13} ry={11} fill="#090D16" opacity={0.55} />

      {/* Cuencas negras vacías, ligeramente angulosas y hundidas */}
      <path
        d="M -22 -20 C -20 -30, -6 -29, -3 -20 C -2 -12, -8 -7, -15 -9 C -21 -11, -23 -15, -22 -20 Z"
        fill="#020306"
      />
      <path
        d="M 8 -20 C 11 -29, 25 -30, 27 -20 C 28 -14, 24 -9, 17 -8 C 11 -8, 7 -13, 8 -20 Z"
        fill="#020306"
      />
      {/* Destello mínimo casi imperceptible en el vacío de la cuenca */}
      {glintOpacity > 0.02 && (
        <g opacity={glintOpacity}>
          <circle cx={-11.5} cy={-18.5} r={1.4} fill="#CBD5E1" />
          <circle cx={18.5} cy={-18.5} r={1.4} fill="#CBD5E1" />
        </g>
      )}
      {/* Rim light lunar frío en la coronilla derecha */}
      <path
        d="M 12 -71 C 29 -64, 36 -43, 34 -16"
        fill="none"
        stroke={rimColor}
        strokeWidth={2.5}
        strokeLinecap="round"
        opacity={rimIntensity * 0.72}
      />
    </g>
  );
};

export const RakeRig: React.FC<RakeRigProps> = ({
  mode = "perched_bed",
  facing = "left",
  rimColor = "#7E96B8",
  rimIntensity = 0.78,
  eyeGlint = 0.65,
  showShadow = true,
  localFrame,
  idPrefix = "rake10",
  style,
}) => {
  const ctxFrame = useCurrentFrame();
  const f = localFrame ?? ctxFrame;

  const breathe = Math.sin(f * 0.052);
  const headTilt = Math.sin(f * 0.04 + 0.6) * 6.5;
  const stride = Math.sin(f * 0.24);
  const strideOpp = Math.sin(f * 0.24 + Math.PI);

  const flip =
    facing === "left" ? `translate(${RAKE_ANCHORS.VIEWBOX_W}, 0) scale(-1, 1)` : undefined;

  // --- MODO 3: SHADOW CLOSEUP (Busto encorvado y garras emergiendo de la oscuridad) ---
  if (mode === "shadow_closeup") {
    const handLift = Math.sin(f * 0.055) * 4;
    return (
      <svg
        viewBox={`0 0 ${RAKE_ANCHORS.VIEWBOX_W} ${RAKE_ANCHORS.VIEWBOX_H}`}
        style={{ overflow: "visible", ...style }}
      >
        <defs>
          <linearGradient id={`${idPrefix}-pale`} x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#8592A1" />
            <stop offset="48%" stopColor="#3B4654" />
            <stop offset="100%" stopColor="#090D15" />
          </linearGradient>
          <linearGradient id={`${idPrefix}-dark`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2F3845" />
            <stop offset="100%" stopColor="#070A10" />
          </linearGradient>
          <linearGradient id={`${idPrefix}-torsofade`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6D7A89" />
            <stop offset="45%" stopColor="#2A3442" />
            <stop offset="100%" stopColor="#070A11" stopOpacity={0} />
          </linearGradient>
        </defs>

        <g transform={flip}>
          <g transform={`translate(210, ${264 + breathe * 2.5})`}>
            {/* Hombros huesudos y torso delgado fundiéndose naturalmente hacia abajo */}
            <path
              d="M -104 28 C -98 -32, -62 -64, 0 -66 C 62 -64, 98 -32, 104 28 L 76 175 L -76 175 Z"
              fill={`url(#${idPrefix}-torsofade)`}
              stroke={OUTLINE}
              strokeWidth={SW}
            />
            {/* Hundimiento oscuro clavicular */}
            <path
              d="M -46 -32 Q 0 -10, 46 -32 L 32 140 L -32 140 Z"
              fill="#05080E"
              opacity={0.62}
            />
            <path
              d="M 16 -62 C 64 -58, 92 -32, 100 12"
              fill="none"
              stroke={rimColor}
              strokeWidth={2.8}
              strokeLinecap="round"
              opacity={rimIntensity * 0.72}
            />

            {/* Brazo izquierdo huesudo alzando garras hacia el frente */}
            <g transform={`translate(-90, -18) rotate(${24 + breathe * 1.4})`}>
              <path
                d="M -11 -10 C -13 28, -9 76, -8 112 C -4 118, 4 118, 8 112 C 9 76, 13 28, 11 -10 C 6 -16, -6 -16, -11 -10 Z"
                fill={`url(#${idPrefix}-dark)`}
                stroke={OUTLINE}
                strokeWidth={SW}
              />
              <g transform={`translate(0, 108) rotate(${-42 + handLift * 0.7})`}>
                <path
                  d="M -8 -6 C -9 24, -7 58, -6 84 C -2 88, 3 88, 6 84 C 7 58, 9 24, 8 -6 Z"
                  fill={`url(#${idPrefix}-dark)`}
                  stroke={OUTLINE}
                  strokeWidth={SW}
                />
                <g transform="translate(0, 78)">
                  <ClawHandSilhouette
                    fill="#0D121B"
                    rimColor={rimColor}
                    rimOpacity={rimIntensity * 0.65}
                    scale={1.45}
                    flip
                  />
                </g>
              </g>
            </g>

            {/* Brazo derecho huesudo alzando garras hacia el frente */}
            <g transform={`translate(90, -18) rotate(${-24 - breathe * 1.4})`}>
              <path
                d="M -11 -10 C -13 28, -9 76, -8 112 C -4 118, 4 118, 8 112 C 9 76, 13 28, 11 -10 C 6 -16, -6 -16, -11 -10 Z"
                fill={`url(#${idPrefix}-pale)`}
                stroke={OUTLINE}
                strokeWidth={SW}
              />
              <g transform={`translate(0, 108) rotate(${42 - handLift * 0.7})`}>
                <path
                  d="M -8 -6 C -9 24, -7 58, -6 84 C -2 88, 3 88, 6 84 C 7 58, 9 24, 8 -6 Z"
                  fill={`url(#${idPrefix}-pale)`}
                  stroke={OUTLINE}
                  strokeWidth={SW}
                />
                <g transform="translate(0, 78)">
                  <ClawHandSilhouette
                    fill="#101622"
                    rimColor={rimColor}
                    rimOpacity={rimIntensity * 0.8}
                    scale={1.45}
                  />
                </g>
              </g>
            </g>

            {/* Cuello delgado integrado */}
            <path
              d="M -15 -56 L -12 -98 L 12 -98 L 15 -56 Z"
              fill={`url(#${idPrefix}-dark)`}
              stroke={OUTLINE}
              strokeWidth={SW}
            />

            {/* Cráneo inclinado */}
            <g transform={`translate(0, -102) rotate(${headTilt}) scale(1.22)`}>
              <RakeSkullHead
                idPrefix={idPrefix}
                rimColor={rimColor}
                rimIntensity={rimIntensity}
                eyeGlint={eyeGlint}
              />
            </g>
          </g>
        </g>
      </svg>
    );
  }

  // --- MODOS 1 Y 2: PERCHED_BED & STALK_LOW (silueta delgada, cóncava y encorvada) ---
  const isStalk = mode === "stalk_low";
  const bodyX = 205;
  const bodyY = isStalk ? 266 + Math.abs(stride) * 6 : 254 + breathe * 2.8;
  const backTilt = isStalk ? 28 + stride * 2.2 : 20 + breathe * 1.0;

  const backLegHip = isStalk ? -52 + strideOpp * 24 : -62;
  const backLegKnee = isStalk ? 104 - strideOpp * 18 : 118;
  const frontLegHip = isStalk ? -48 + stride * 24 : -54;
  const frontLegKnee = isStalk ? 98 - stride * 18 : 110;

  const backArmSh = isStalk ? 24 + stride * 22 : 16;
  const backArmEl = isStalk ? -16 - stride * 14 : -12;
  const frontArmSh = isStalk ? 30 + strideOpp * 24 : 22 + breathe * 1.2;
  const frontArmEl = isStalk ? -22 - strideOpp * 14 : -18 - breathe * 1.0;

  const shoulderX = 56;
  const shoulderY = -26;
  const hipX = -56;
  const hipY = 16;

  return (
    <svg
      viewBox={`0 0 ${RAKE_ANCHORS.VIEWBOX_W} ${RAKE_ANCHORS.VIEWBOX_H}`}
      style={{ overflow: "visible", ...style }}
    >
      <defs>
        <linearGradient id={`${idPrefix}-pale`} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#8592A1" />
          <stop offset="48%" stopColor="#3B4654" />
          <stop offset="100%" stopColor="#0B0F18" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-dark`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2D3644" />
          <stop offset="100%" stopColor="#070A10" />
        </linearGradient>
      </defs>

      <g transform={flip}>
        {/* Sombra elíptica de contacto exactamente en FLOOR_Y */}
        {showShadow && (
          <ellipse
            cx={bodyX + 12}
            cy={RAKE_ANCHORS.FLOOR_Y + 4}
            rx={isStalk ? 130 : 114}
            ry={15}
            fill="#020308"
            opacity={0.76}
          />
        )}

        <g transform={`translate(${bodyX}, ${bodyY})`}>
          {/* Pata trasera lejana (orgánica ahusada) */}
          <g transform={`translate(${hipX - 10}, ${hipY}) rotate(${backLegHip})`}>
            <path
              d="M -12 -10 C -14 26, -10 66, -8 92 C -4 98, 4 98, 8 92 C 10 66, 14 26, 12 -10 C 6 -16, -6 -16, -12 -10 Z"
              fill={`url(#${idPrefix}-dark)`}
              stroke={OUTLINE}
              strokeWidth={SW}
            />
            <g transform={`translate(0, 88) rotate(${backLegKnee})`}>
              <path
                d="M -8 -6 C -9 28, -6 66, -6 92 L 6 92 C 7 66, 9 28, 8 -6 Z"
                fill={`url(#${idPrefix}-dark)`}
                stroke={OUTLINE}
                strokeWidth={SW}
              />
              <path
                d="M -7 88 L 9 88 L 28 98 L -9 98 Z"
                fill="#0A0E16"
                stroke={OUTLINE}
                strokeWidth={2.2}
                strokeLinejoin="round"
              />
            </g>
          </g>

          {/* Brazo lejano */}
          <g transform={`translate(${shoulderX - 12}, ${shoulderY + 4}) rotate(${backArmSh})`}>
            <path
              d="M -9 -8 C -10 26, -7 64, -7 94 C -3 98, 3 98, 7 94 C 7 64, 10 26, 9 -8 Z"
              fill={`url(#${idPrefix}-dark)`}
              stroke={OUTLINE}
              strokeWidth={SW}
            />
            <g transform={`translate(0, 92) rotate(${backArmEl})`}>
              <path
                d="M -7 -6 C -8 24, -6 60, -5 88 L 5 88 C 6 60, 8 24, 7 -6 Z"
                fill={`url(#${idPrefix}-dark)`}
                stroke={OUTLINE}
                strokeWidth={SW}
              />
              <g transform="translate(2, 84)">
                <ClawHandSilhouette
                  fill="#0A0E16"
                  rimColor={rimColor}
                  rimOpacity={rimIntensity * 0.35}
                  scale={1.08}
                />
              </g>
            </g>
          </g>

          {/* Torso demacrado encorvado (lomo arqueado + abdomen cóncavo delgado) */}
          <g transform={`rotate(${backTilt})`}>
            <path
              d="M -74 16
                 C -76 -16, -42 -42, -4 -48
                 C 32 -54, 68 -48, 80 -28
                 C 86 -14, 74 4, 48 10
                 C 18 14, -10 4, -36 16
                 C -54 24, -72 28, -74 16 Z"
              fill={`url(#${idPrefix}-pale)`}
              stroke={OUTLINE}
              strokeWidth={SW}
            />
            {/* Sombra ventral */}
            <path
              d="M -56 18 C -22 4, 14 8, 52 6 C 30 16, -12 10, -40 20 Z"
              fill="#05080F"
              opacity={0.7}
            />
            {/* Rim light lunar en el lomo encorvado */}
            <path
              d="M -50 -20 C -14 -45, 30 -50, 68 -38"
              fill="none"
              stroke={rimColor}
              strokeWidth={2.8}
              strokeLinecap="round"
              opacity={rimIntensity * 0.78}
            />
          </g>

          {/* Pata trasera cercana (orgánica ahusada) */}
          <g transform={`translate(${hipX}, ${hipY + 2}) rotate(${frontLegHip})`}>
            <path
              d="M -13 -10 C -15 26, -10 68, -8 94 C -4 100, 4 100, 8 94 C 10 68, 15 26, 13 -10 C 6 -16, -6 -16, -13 -10 Z"
              fill={`url(#${idPrefix}-pale)`}
              stroke={OUTLINE}
              strokeWidth={SW}
            />
            <g transform={`translate(0, 90) rotate(${frontLegKnee})`}>
              <path
                d="M -8.5 -6 C -9 28, -7 66, -6 94 L 6 94 C 7 66, 9 28, 8.5 -6 Z"
                fill={`url(#${idPrefix}-pale)`}
                stroke={OUTLINE}
                strokeWidth={SW}
              />
              <circle cx={0} cy={-2} r={8.2} fill={`url(#${idPrefix}-pale)`} />
              <path
                d="M -7 88 L 10 88 L 30 99 L -9 99 Z"
                fill="#0D121C"
                stroke={OUTLINE}
                strokeWidth={2.3}
                strokeLinejoin="round"
              />
            </g>
          </g>

          {/* Cuello delgado adelantado + Cráneo liso */}
          <g transform={`translate(${shoulderX + 20}, ${shoulderY - 12})`}>
            <path
              d="M -16 -8 L 18 -16 L 20 6 L -14 12 Z"
              fill={`url(#${idPrefix}-dark)`}
              stroke={OUTLINE}
              strokeWidth={SW}
            />
            <g transform={`translate(24, -10) rotate(${(isStalk ? 16 : 6) + headTilt}) scale(0.95)`}>
              <RakeSkullHead
                idPrefix={idPrefix}
                rimColor={rimColor}
                rimIntensity={rimIntensity}
                eyeGlint={eyeGlint}
              />
            </g>
          </g>

          {/* Brazo largo delantero (huesudo, rígidamente anclado al hombro cercano) */}
          <g transform={`translate(${shoulderX}, ${shoulderY}) rotate(${frontArmSh})`}>
            <path
              d="M -10 -9 C -11 28, -8 68, -7 98 C -3 103, 3 103, 7 98 C 8 68, 11 28, 10 -9 C 5 -15, -5 -15, -10 -9 Z"
              fill={`url(#${idPrefix}-pale)`}
              stroke={OUTLINE}
              strokeWidth={SW}
            />
            <path
              d="M 6 6 L 6 90"
              stroke={rimColor}
              strokeWidth={2}
              strokeLinecap="round"
              opacity={rimIntensity * 0.62}
            />
            <g transform={`translate(0, 96) rotate(${frontArmEl})`}>
              <path
                d="M -7.5 -6 C -8 26, -6 62, -5.5 92 L 5.5 92 C 6 62, 8 26, 7.5 -6 Z"
                fill={`url(#${idPrefix}-pale)`}
                stroke={OUTLINE}
                strokeWidth={SW}
              />
              <circle cx={0} cy={-2} r={7.2} fill={`url(#${idPrefix}-pale)`} />
              <g transform="translate(2, 88)">
                <ClawHandSilhouette
                  fill="#0D121B"
                  rimColor={rimColor}
                  rimOpacity={rimIntensity * 0.74}
                  scale={1.2}
                />
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
};
