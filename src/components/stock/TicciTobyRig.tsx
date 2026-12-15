import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * TicciTobyRig v11 — Protagonista / Entidad VIP 2.5D (105+ <path>)
 *
 * Anatomía sólida con anclajes rígidos (CERO extremidades despegadas):
 *   ViewBox: 0 0 420 680 | Centro X: 210 | Piso: TOBY_FLOOR_Y = 635
 *
 * Etapas:
 *   - "hospital_civilian": Toby de 17 años tras el accidente (cabello castaño despeinado
 *     en 3 capas, piel pálida, ojeras, rasguños/banditas, ropa blanca de hospital/civil,
 *     brazo derecho y manos vendadas; tic controlado solo en cabeza/hombro).
 *   - "garage_escape": Sudadera oscura con capucha y mangas a rayas apagadas, manos vendadas
 *     sosteniendo las dos hachas distintas (mango naranja + madera vieja) y bidón rojo.
 *   - "proxy_final": Ticci-Toby icónico VIP — sudadera marrón-gris con capucha y mangas a rayas,
 *     gafas protectoras con lentes anaranjados reflectantes, bozal/máscara oscura cubriendo
 *     la boca, cabello castaño bajo la capucha, vendas oscurecidas y las dos hachas en guardia
 *     con rim light naranja de fuego y tic inquietante de cabeza.
 */

export const TOBY_VIEWBOX = "0 0 420 680";
export const TOBY_CENTER_X = 210;
export const TOBY_NECK_Y = 196;
export const TOBY_SHOULDER_Y = 226;
export const TOBY_HIP_Y = 398;
export const TOBY_FLOOR_Y = 635;

export type TobyStage = "hospital_civilian" | "garage_escape" | "proxy_final";
export type TobyAction =
  | "car_window_gaze"
  | "room_distress"
  | "kitchen_snap"
  | "hold_tools"
  | "proxy_guard";

export interface TicciTobyRigProps {
  stage: TobyStage;
  action?: TobyAction;
  facing?: "left" | "right";
  scale?: number;
  x?: number;
  y?: number;
  rimLightColor?: string;
  showContactShadow?: boolean;
  frameOverride?: number;
}

const INK = "#080a0f";

export const TicciTobyRig: React.FC<TicciTobyRigProps> = ({
  stage,
  action,
  facing = "right",
  scale = 1,
  x = 0,
  y = 0,
  rimLightColor,
  showContactShadow = true,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const activeAction: TobyAction =
    action ??
    (stage === "hospital_civilian"
      ? "car_window_gaze"
      : stage === "garage_escape"
        ? "hold_tools"
        : "proxy_guard");

  const rim =
    rimLightColor ??
    (stage === "proxy_final"
      ? "#f97316"
      : stage === "garage_escape"
        ? "#e86a17"
        : "#60a5fa");

  // Respiración determinista suave
  const breath = Math.sin(frame * 0.085) * 2.2;

  // Tic de Tourette estrictamente localizado en cabeza/hombro (NUNCA shake global)
  const ticCycle = frame % 48;
  const ticPulse =
    ticCycle === 38
      ? 1
      : ticCycle === 39
        ? -0.65
        : ticCycle === 40
          ? 0.45
          : ticCycle === 41
            ? -0.2
            : 0;

  const baseHeadTilt =
    stage === "proxy_final"
      ? -9
      : activeAction === "room_distress"
        ? 8
        : activeAction === "kitchen_snap"
          ? -5
          : 2;
  const headTilt = baseHeadTilt + ticPulse * (stage === "proxy_final" ? 7.5 : 5.5);
  const shoulderTicY = ticPulse * -4.2;

  const cx = TOBY_CENTER_X;
  const isSeated = activeAction === "car_window_gaze" || activeAction === "room_distress";
  const torsoY = TOBY_SHOULDER_Y + breath + (isSeated ? 16 : 0);
  const hipY = TOBY_HIP_Y + breath * 0.35 + (isSeated ? 18 : 0);
  const neckY = TOBY_NECK_Y + breath + (isSeated ? 16 : 0);
  const headX = cx + (activeAction === "kitchen_snap" ? 4 : 0);
  const headY = neckY - 40;

  // Paletas según etapa
  const isProxy = stage === "proxy_final";
  const isGarage = stage === "garage_escape";
  const isCiv = stage === "hospital_civilian";

  const hoodieMain = isCiv ? "#dfe4ec" : isGarage ? "#2c3138" : "#443a34";
  const hoodieMid = isCiv ? "#c3ccd9" : isGarage ? "#1e2228" : "#322924";
  const hoodieDark = isCiv ? "#9aa6b8" : isGarage ? "#14171c" : "#211b17";
  const sleeveStripeA = isCiv ? "#dfe4ec" : isGarage ? "#2f353d" : "#4f463c";
  const sleeveStripeB = isCiv ? "#cbd5e1" : isGarage ? "#191d23" : "#241f1c";
  const pantsMain = isCiv ? "#2b394d" : "#1c222d";
  const pantsDark = isCiv ? "#182230" : "#10141b";
  const skinBase = isProxy ? "#d2c4b8" : "#e2d0c2";
  const skinShade = isProxy ? "#a9988c" : "#bfa695";

  // Helper para renderizar hacha nueva de mango naranja (mano derecha)
  const renderOrangeHatchet = (tx: number, ty: number, rot: number) => (
    <g transform={`translate(${tx}, ${ty}) rotate(${rot})`}>
      {/* Mango de fibra naranja con agarre ergonómico negro */}
      <path
        d="M -6 42 L -5 -84 Q 0 -92 6 -84 L 8 42 Q 1 48 -6 42 Z"
        fill="#ea580c"
        stroke={INK}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Plano lateral sombreado del mango 2.5D */}
      <path d="M -5 40 L -4 -82 L 0 -84 L 0 42 Z" fill="#c2410c" opacity="0.72" />
      {/* Luz de borde naranja/fuego en el mango */}
      <path d="M 4 -78 L 5 26" stroke="#fdba74" strokeWidth="2.2" strokeLinecap="round" opacity="0.78" />
      {/* Grip de goma negro antideslizante */}
      <path
        d="M -7 8 L 9 8 L 8 44 Q 1 50 -6 44 Z"
        fill="#1e2229"
        stroke={INK}
        strokeWidth="2.8"
      />
      <path d="M -5 16 L 7 16 M -5 24 L 7 24 M -5 32 L 7 32" stroke="#475569" strokeWidth="2" />
      {/* Collar metálico */}
      <path d="M -7 -76 L 8 -76 L 9 -64 L -8 -64 Z" fill="#334155" stroke={INK} strokeWidth="2.5" />
      {/* Cabeza de acero pulido del hacha nueva */}
      <path
        d="M -12 -96 L 10 -94 L 46 -110 Q 54 -84 44 -58 L 10 -68 L -12 -68 Z"
        fill="#cbd5e1"
        stroke={INK}
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      {/* Plano biselado afilado */}
      <path
        d="M 30 -104 L 45 -109 Q 53 -84 43 -59 L 29 -64 Q 36 -84 30 -104 Z"
        fill="#f1f5f9"
        opacity="0.88"
      />
      {/* Sombra interior del cuerpo de acero */}
      <path d="M -10 -94 L 18 -90 L 16 -70 L -10 -70 Z" fill="#64748b" opacity="0.7" />
      {/* Reflejo cálido de fuego sobre el acero */}
      <path d="M 38 -102 Q 46 -84 38 -65" stroke={rim} strokeWidth="2.6" fill="none" opacity="0.82" />
      <path d="M 16 -84 L 30 -88" stroke="#991b1b" strokeWidth="2.2" opacity={isProxy ? "0.6" : "0.18"} />
    </g>
  );

  // Helper para renderizar hacha vieja de mango de madera y hoja oxidada (mano izquierda)
  const renderOldWoodHatchet = (tx: number, ty: number, rot: number) => (
    <g transform={`translate(${tx}, ${ty}) rotate(${rot})`}>
      {/* Mango curvo de madera vieja desgastada */}
      <path
        d="M -8 48 Q -4 8 -5 -82 L 6 -82 Q 7 8 10 46 Q 2 55 -8 48 Z"
        fill="#7c5636"
        stroke={INK}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Sombra y vetas de madera */}
      <path d="M -6 46 Q -3 6 -4 -80 L 0 -80 Q 1 8 2 48 Z" fill="#523620" opacity="0.72" />
      <path d="M 2 -68 Q 3 -20 4 28" stroke="#a1744d" strokeWidth="1.8" fill="none" opacity="0.65" />
      <path d="M -3 -44 Q -2 -12 -1 16" stroke="#362213" strokeWidth="1.6" fill="none" opacity="0.65" />
      {/* Cuña metálica en la cima */}
      <path d="M -4 -86 L 5 -86 L 5 -81 L -4 -81 Z" fill="#475569" stroke={INK} strokeWidth="2" />
      {/* Hoja vieja oxidada / mellada */}
      <path
        d="M 12 -96 L -12 -94 L -48 -108 Q -56 -82 -44 -56 L -12 -68 L 12 -68 Z"
        fill="#6b7280"
        stroke={INK}
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      {/* Manchas de óxido pardo-naranja */}
      <path d="M -14 -92 L -34 -96 L -28 -74 L -10 -72 Z" fill="#7c3a1d" opacity="0.62" />
      <path d="M -32 -86 L -44 -82 L -39 -66 L -26 -72 Z" fill="#92400e" opacity="0.52" />
      {/* Filo gastado con muesca */}
      <path
        d="M -36 -102 L -47 -106 Q -54 -84 -43 -58 L -34 -62 Q -42 -82 -36 -102 Z"
        fill="#9ca3af"
        opacity="0.72"
      />
      <path d="M -42 -100 Q -48 -84 -40 -64" stroke={rim} strokeWidth="2.2" fill="none" opacity="0.68" />
    </g>
  );

  // Bidón rojo de gasolina (usado en garage_escape)
  const renderGasCan = (tx: number, ty: number) => (
    <g transform={`translate(${tx}, ${ty})`}>
      <path
        d="M -34 10 L -18 -14 L 22 -14 L 34 2 L 34 78 Q 34 86 26 86 L -26 86 Q -34 86 -34 78 Z"
        fill="#b91c1c"
        stroke={INK}
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      {/* Sombra lateral 2.5D del bidón */}
      <path d="M -32 12 L -16 -12 L -6 -12 L -6 84 L -26 84 Q -32 84 -32 76 Z" fill="#7f1d1d" opacity="0.7" />
      {/* Asa superior */}
      <path d="M -12 -14 L -8 -28 L 16 -28 L 20 -14" stroke={INK} strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M -12 -14 L -8 -28 L 16 -28 L 20 -14" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      {/* Boquilla amarilla */}
      <path d="M 18 -14 L 36 -30 L 42 -24 L 24 -8 Z" fill="#eab308" stroke={INK} strokeWidth="2.6" />
      {/* Relieve en X */}
      <path d="M -20 22 L 22 66 M 22 22 L -20 66" stroke="#7f1d1d" strokeWidth="5" strokeLinecap="round" opacity="0.65" />
      <path d="M -18 22 L 22 64" stroke="#f87171" strokeWidth="1.8" opacity="0.45" />
    </g>
  );

  const renderLegs = () => {
    if (isSeated) {
      return (
        <g>
          {/* Pierna izquierda doblada (sentado en auto o borde de cama) */}
          <path
            d={`M ${cx - 32} ${hipY} L ${cx - 46} ${hipY + 96} L ${cx - 36} ${TOBY_FLOOR_Y - 14}`}
            stroke={INK}
            strokeWidth="38"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d={`M ${cx - 32} ${hipY} L ${cx - 46} ${hipY + 96} L ${cx - 36} ${TOBY_FLOOR_Y - 14}`}
            stroke={pantsDark}
            strokeWidth="30"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Pierna derecha doblada */}
          <path
            d={`M ${cx + 28} ${hipY} L ${cx + 58} ${hipY + 94} L ${cx + 52} ${TOBY_FLOOR_Y - 14}`}
            stroke={INK}
            strokeWidth="38"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d={`M ${cx + 28} ${hipY} L ${cx + 58} ${hipY + 94} L ${cx + 52} ${TOBY_FLOOR_Y - 14}`}
            stroke={pantsMain}
            strokeWidth="30"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Pliegues en rodillas */}
          <path d={`M ${cx + 40} ${hipY + 92} Q ${cx + 56} ${hipY + 98} ${cx + 68} ${hipY + 88}`} stroke={INK} strokeWidth="2.5" fill="none" opacity="0.5" />
          <path d={`M ${cx - 56} ${hipY + 94} Q ${cx - 42} ${hipY + 100} ${cx - 32} ${hipY + 92}`} stroke={INK} strokeWidth="2.5" fill="none" opacity="0.5" />
          {/* Zapatillas / botas apoyadas en TOBY_FLOOR_Y */}
          <path
            d={`M ${cx - 54} ${TOBY_FLOOR_Y - 26} L ${cx - 12} ${TOBY_FLOOR_Y - 16} Q ${cx - 4} ${TOBY_FLOOR_Y - 2} ${cx - 16} ${TOBY_FLOOR_Y - 2} L ${cx - 56} ${TOBY_FLOOR_Y - 2} Z`}
            fill="#1e242d"
            stroke={INK}
            strokeWidth="3.5"
          />
          <path
            d={`M ${cx + 34} ${TOBY_FLOOR_Y - 26} L ${cx + 80} ${TOBY_FLOOR_Y - 16} Q ${cx + 88} ${TOBY_FLOOR_Y - 2} ${cx + 76} ${TOBY_FLOOR_Y - 2} L ${cx + 32} ${TOBY_FLOOR_Y - 2} Z`}
            fill="#272e3a"
            stroke={INK}
            strokeWidth="3.5"
          />
          <path d={`M ${cx + 36} ${TOBY_FLOOR_Y - 5} L ${cx + 78} ${TOBY_FLOOR_Y - 5}`} stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );
    }

    // Postura de pie firme y tensa (anclada sobre TOBY_FLOOR_Y)
    const stanceSpread = isProxy ? 46 : 36;
    const lx = cx - stanceSpread;
    const rx = cx + stanceSpread;
    return (
      <g>
        {/* Pierna izquierda */}
        <path
          d={`M ${cx - 36} ${hipY - 4} L ${lx - 14} ${hipY + 114} L ${lx - 8} ${TOBY_FLOOR_Y - 22} L ${lx + 24} ${TOBY_FLOOR_Y - 22} L ${lx + 24} ${hipY + 112} L ${cx - 2} ${hipY + 16} Z`}
          fill={pantsDark}
          stroke={INK}
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        {/* Pierna derecha */}
        <path
          d={`M ${cx + 2} ${hipY + 16} L ${rx - 22} ${hipY + 112} L ${rx - 18} ${TOBY_FLOOR_Y - 22} L ${rx + 14} ${TOBY_FLOOR_Y - 22} L ${rx + 18} ${hipY + 110} L ${cx + 38} ${hipY - 4} Z`}
          fill={pantsMain}
          stroke={INK}
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        {/* Sombras y costuras 2.5D de jeans */}
        <path d={`M ${cx - 26} ${hipY + 12} L ${lx - 4} ${hipY + 112} L ${lx - 2} ${TOBY_FLOOR_Y - 26}`} stroke="#0a0d13" strokeWidth="4" opacity="0.55" fill="none" />
        <path d={`M ${cx + 12} ${hipY + 24} L ${rx - 10} ${hipY + 112} L ${rx - 10} ${TOBY_FLOOR_Y - 28}`} stroke="#0a0d13" strokeWidth="3" opacity="0.45" fill="none" />
        <path d={`M ${rx - 16} ${hipY + 106} Q ${rx} ${hipY + 116} ${rx + 14} ${hipY + 102}`} stroke={INK} strokeWidth="2.6" fill="none" opacity="0.55" />
        <path d={`M ${lx - 10} ${hipY + 108} Q ${lx + 6} ${hipY + 118} ${lx + 20} ${hipY + 106}`} stroke={INK} strokeWidth="2.6" fill="none" opacity="0.55" />
        {/* Rim light de fuego en pierna derecha */}
        <path d={`M ${cx + 35} ${hipY + 8} L ${rx + 16} ${hipY + 108} L ${rx + 12} ${TOBY_FLOOR_Y - 24}`} stroke={rim} strokeWidth="3" opacity="0.65" fill="none" />
        {/* Botas oscuras con suela y cordones firmes en TOBY_FLOOR_Y */}
        <path
          d={`M ${lx - 14} ${TOBY_FLOOR_Y - 30} L ${lx + 26} ${TOBY_FLOOR_Y - 28} L ${lx + 38} ${TOBY_FLOOR_Y - 12} Q ${lx + 40} ${TOBY_FLOOR_Y} ${lx + 26} ${TOBY_FLOOR_Y} L ${lx - 18} ${TOBY_FLOOR_Y} Z`}
          fill="#15181f"
          stroke={INK}
          strokeWidth="3.6"
        />
        <path
          d={`M ${rx - 22} ${TOBY_FLOOR_Y - 30} L ${rx + 18} ${TOBY_FLOOR_Y - 28} L ${rx + 36} ${TOBY_FLOOR_Y - 12} Q ${rx + 40} ${TOBY_FLOOR_Y} ${rx + 26} ${TOBY_FLOOR_Y} L ${rx - 22} ${TOBY_FLOOR_Y} Z`}
          fill="#1f232c"
          stroke={INK}
          strokeWidth="3.6"
        />
        <path d={`M ${lx - 14} ${TOBY_FLOOR_Y - 5} L ${lx + 30} ${TOBY_FLOOR_Y - 5}`} stroke="#475569" strokeWidth="3.5" />
        <path d={`M ${rx - 18} ${TOBY_FLOOR_Y - 5} L ${rx + 30} ${TOBY_FLOOR_Y - 5}`} stroke="#64748b" strokeWidth="3.5" />
        <path d={`M ${rx - 4} ${TOBY_FLOOR_Y - 22} L ${rx + 10} ${TOBY_FLOOR_Y - 22} M ${rx - 2} ${TOBY_FLOOR_Y - 16} L ${rx + 14} ${TOBY_FLOOR_Y - 16}`} stroke="#94a3b8" strokeWidth="2.2" />
      </g>
    );
  };

  const renderTorso = () => {
    const shL = cx - 64;
    const shR = cx + 64;
    const hemY = hipY + 26;
    return (
      <g>
        {/* Capa trasera de capucha colgando (en garage_escape o base del cuello en proxy) */}
        {!isCiv && (
          <path
            d={`M ${cx - 56} ${torsoY - 16} Q ${cx} ${torsoY - 34} ${cx + 56} ${torsoY - 16} L ${cx + 46} ${torsoY + 28} Q ${cx} ${torsoY + 42} ${cx - 46} ${torsoY + 28} Z`}
            fill={hoodieDark}
            stroke={INK}
            strokeWidth="3.6"
          />
        )}
        {/* Silueta principal del torso / sudadera */}
        <path
          d={`M ${shL + 8} ${torsoY - 12}
             Q ${cx} ${torsoY - 26} ${shR - 8} ${torsoY - 12 + shoulderTicY}
             L ${shR + 6} ${torsoY + 18 + shoulderTicY}
             L ${cx + 50} ${hemY}
             Q ${cx} ${hemY + 12} ${cx - 50} ${hemY}
             L ${shL - 6} ${torsoY + 18} Z`}
          fill={hoodieMain}
          stroke={INK}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        {/* Plano lateral sombreado 2.5D izquierdo */}
        <path
          d={`M ${shL + 8} ${torsoY - 10} L ${shL + 36} ${torsoY - 6} L ${cx - 24} ${hemY + 4} L ${cx - 48} ${hemY} L ${shL - 4} ${torsoY + 18} Z`}
          fill={hoodieMid}
          opacity="0.82"
        />
        {/* Sombra profunda en pliegue axilar */}
        <path d={`M ${shL + 4} ${torsoY + 34} Q ${shL + 22} ${torsoY + 62} ${cx - 38} ${hemY - 14}`} stroke={hoodieDark} strokeWidth="6" fill="none" opacity="0.65" />
        {/* Cremallera / cierre frontal o pliegue central */}
        {!isCiv ? (
          <g>
            <path d={`M ${cx + 2} ${torsoY - 14} L ${cx} ${hemY + 6}`} stroke={INK} strokeWidth="3.4" />
            <path d={`M ${cx + 6} ${torsoY - 12} L ${cx + 4} ${hemY + 4}`} stroke={hoodieDark} strokeWidth="2.4" opacity="0.6" />
            {/* Costuras del pecho y bolsillos frontales */}
            <path d={`M ${cx - 40} ${hemY - 52} L ${cx - 10} ${hemY - 46} L ${cx - 8} ${hemY - 4} L ${cx - 42} ${hemY - 8} Z`} fill={hoodieMid} stroke={INK} strokeWidth="2.6" />
            <path d={`M ${cx + 12} ${hemY - 46} L ${cx + 42} ${hemY - 52} L ${cx + 44} ${hemY - 8} L ${cx + 10} ${hemY - 4} Z`} fill={hoodieMid} stroke={INK} strokeWidth="2.6" />
            {/* Cordones colgantes de la capucha */}
            <path d={`M ${cx - 16} ${torsoY - 2} Q ${cx - 22} ${torsoY + 38} ${cx - 14} ${torsoY + 62}`} stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d={`M ${cx + 18} ${torsoY - 2} Q ${cx + 24} ${torsoY + 34} ${cx + 18} ${torsoY + 58}`} stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
        ) : (
          <g>
            {/* Cuello redondo de camiseta blanca de hospital / civil y arrugas */}
            <path d={`M ${cx - 26} ${torsoY - 14} Q ${cx} ${torsoY + 8} ${cx + 26} ${torsoY - 14}`} stroke={INK} strokeWidth="3.2" fill="none" />
            <path d={`M ${cx - 18} ${torsoY + 42} Q ${cx + 6} ${torsoY + 56} ${cx + 28} ${torsoY + 40}`} stroke="#94a3b8" strokeWidth="2.6" fill="none" opacity="0.65" />
            <path d={`M ${cx - 28} ${torsoY + 98} Q ${cx} ${torsoY + 114} ${cx + 32} ${torsoY + 94}`} stroke="#94a3b8" strokeWidth="2.4" fill="none" opacity="0.6" />
          </g>
        )}
        {/* Pliegues de tensión diagonal */}
        <path d={`M ${cx + 18} ${torsoY + 34} Q ${cx + 34} ${torsoY + 74} ${cx + 24} ${hemY - 26}`} stroke={INK} strokeWidth="2.4" opacity="0.38" fill="none" />
        <path d={`M ${cx - 24} ${torsoY + 48} Q ${cx - 34} ${torsoY + 82} ${cx - 18} ${hemY - 32}`} stroke={INK} strokeWidth="2.4" opacity="0.35" fill="none" />
        {/* Rim light lateral direccional */}
        <path d={`M ${shR - 4} ${torsoY - 10 + shoulderTicY} L ${shR + 5} ${torsoY + 18 + shoulderTicY} L ${cx + 49} ${hemY - 6}`} stroke={rim} strokeWidth="3.6" strokeLinecap="round" opacity="0.82" fill="none" />
      </g>
    );
  };

  // Helper de brazo con mangas a rayas (en garage_escape / proxy_final) y vendas en manos
  const renderStripedArm = (
    sx: number,
    sy: number,
    ex: number,
    ey: number,
    hx: number,
    hy: number,
    bandagedArm: boolean
  ) => {
    const sw = 26;
    return (
      <g>
        <path d={`M ${sx} ${sy} Q ${ex} ${ey} ${hx} ${hy}`} stroke={INK} strokeWidth={sw + 8} strokeLinecap="round" fill="none" />
        <path d={`M ${sx} ${sy} Q ${ex} ${ey} ${hx} ${hy}`} stroke={sleeveStripeA} strokeWidth={sw} strokeLinecap="round" fill="none" />
        {!isCiv && (
          <>
            {/* Rayas oscuras características en mangas de Ticci-Toby */}
            <path
              d={`M ${sx} ${sy} Q ${ex} ${ey} ${hx} ${hy}`}
              stroke={sleeveStripeB}
              strokeWidth={sw - 2}
              strokeDasharray="13 13"
              strokeLinecap="butt"
              fill="none"
            />
            {/* Brillo lateral en manga */}
            <path
              d={`M ${sx} ${sy} Q ${ex} ${ey} ${hx} ${hy}`}
              stroke={rim}
              strokeWidth="2.2"
              opacity="0.35"
              fill="none"
            />
          </>
        )}
        {/* Vendas envueltas en antebrazo derecho (hospital_civilian) */}
        {bandagedArm && (
          <g>
            <path
              d={`M ${ex} ${ey} L ${hx} ${hy}`}
              stroke="#f1f5f9"
              strokeWidth={sw + 1}
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M ${ex} ${ey} L ${hx} ${hy}`}
              stroke="#94a3b8"
              strokeWidth={sw}
              strokeDasharray="4 9"
              strokeLinecap="butt"
              fill="none"
            />
            <path d={`M ${ex} ${ey} L ${hx} ${hy}`} stroke={INK} strokeWidth="2.5" opacity="0.28" fill="none" />
          </g>
        )}
      </g>
    );
  };

  // Helper de mano vendada (blanca en civil, oscurecida/tiznada en proxy)
  const renderBandagedHand = (hx: number, hy: number) => {
    const wrapFill = isProxy ? "#9c948b" : "#ebe8e1";
    const wrapLine = isProxy ? "#47413c" : "#94a3b8";
    return (
      <g>
        <circle cx={hx} cy={hy} r="14.5" fill={wrapFill} stroke={INK} strokeWidth="3.2" />
        <path d={`M ${hx - 11} ${hy - 4} L ${hx + 11} ${hy + 2}`} stroke={wrapLine} strokeWidth="2.4" />
        <path d={`M ${hx - 10} ${hy + 5} L ${hx + 10} ${hy - 5}`} stroke={wrapLine} strokeWidth="2.2" />
        <path d={`M ${hx - 4} ${hy - 11} L ${hx + 5} ${hy + 11}`} stroke={wrapLine} strokeWidth="1.8" opacity="0.7" />
      </g>
    );
  };

  const renderArmsAndWeapons = () => {
    const shL = cx - 60;
    const shR = cx + 60;
    const syL = torsoY + 14;
    const syR = torsoY + 14 + shoulderTicY;

    if (isProxy) {
      // Guardia VIP icónica con las DOS hachas listas (naranja a la derecha, madera vieja a la izquierda)
      const sway = Math.sin(frame * 0.09) * 3.5;
      const handLX = cx - 108;
      const handLY = torsoY + 102 + sway;
      const handRX = cx + 114;
      const handRY = torsoY + 76 - sway;
      return (
        <g>
          {renderStripedArm(shL, syL, shL - 44, syL + 66, handLX, handLY, false)}
          {renderStripedArm(shR, syR, shR + 50, syR + 58, handRX, handRY, false)}
          {/* Hacha vieja de madera en mano izquierda */}
          {renderOldWoodHatchet(handLX - 4, handLY - 8, -28 + sway * 0.6)}
          {/* Hacha nueva de mango naranja en mano derecha */}
          {renderOrangeHatchet(handRX + 4, handRY - 10, 22 - sway * 0.6)}
          {renderBandagedHand(handLX, handLY)}
          {renderBandagedHand(handRX, handRY)}
        </g>
      );
    }

    if (isGarage) {
      // Escapando del garaje cargando las dos hachas y el bidón rojo de gasolina
      const handLX = cx - 88;
      const handLY = hipY - 12;
      const handRX = cx + 98;
      const handRY = torsoY + 86;
      return (
        <g>
          {renderStripedArm(shL, syL, shL - 36, syL + 84, handLX, handLY, false)}
          {renderStripedArm(shR, syR, shR + 40, syR + 68, handRX, handRY, false)}
          {/* Bidón rojo + hacha vieja en izquierda */}
          {renderGasCan(handLX - 10, handLY + 24)}
          {renderOldWoodHatchet(handLX + 12, handLY - 10, -18)}
          {/* Hacha nueva naranja en derecha */}
          {renderOrangeHatchet(handRX + 4, handRY - 8, 28)}
          {renderBandagedHand(handLX, handLY)}
          {renderBandagedHand(handRX, handRY)}
        </g>
      );
    }

    if (activeAction === "room_distress") {
      // Abrazando sus propios brazos vendados con angustia
      const handLX = cx + 32;
      const handLY = torsoY + 96;
      const handRX = cx - 28;
      const handRY = torsoY + 104;
      return (
        <g>
          {renderStripedArm(shL, syL, shL - 22, syL + 82, handLX, handLY, false)}
          {renderStripedArm(shR, syR, shR + 24, syR + 84, handRX, handRY, true)}
          {renderBandagedHand(handLX, handLY)}
          {renderBandagedHand(handRX, handRY)}
        </g>
      );
    }

    if (activeAction === "car_window_gaze") {
      // Brazo izquierdo recargado hacia la ventanilla, brazo derecho vendado sobre el regazo
      const handLX = cx - 72;
      const handLY = torsoY + 34;
      const handRX = cx + 34;
      const handRY = hipY - 8;
      return (
        <g>
          {renderStripedArm(shL, syL, shL - 32, syL + 72, handLX, handLY, false)}
          {renderStripedArm(shR, syR, shR + 22, syR + 94, handRX, handRY, true)}
          {renderBandagedHand(handLX, handLY)}
          {renderBandagedHand(handRX, handRY)}
        </g>
      );
    }

    // kitchen_snap: postura tensa con brazos caídos y puños vendados apretados
    const handLX = shL - 18;
    const handLY = hipY + 18;
    const handRX = shR + 18;
    const handRY = hipY + 18;
    return (
      <g>
        {renderStripedArm(shL, syL, shL - 22, syL + 86, handLX, handLY, false)}
        {renderStripedArm(shR, syR, shR + 22, syR + 86, handRX, handRY, true)}
        {renderBandagedHand(handLX, handLY)}
        {renderBandagedHand(handRX, handRY)}
      </g>
    );
  };

  const renderHead = () => {
    const hx = headX;
    const hy = headY;
    const eyeY = hy + 3;
    const eyeLX = hx - 15;
    const eyeRX = hx + 16;

    return (
      <g transform={`rotate(${headTilt}, ${hx}, ${neckY})`}>
        {/* Capucha trasera abierta (en proxy_final envuelve toda la cabeza con profundidad) */}
        {isProxy && (
          <g>
            <path
              d={`M ${hx - 62} ${hy + 44} C ${hx - 74} ${hy - 46}, ${hx - 32} ${hy - 78}, ${hx} ${hy - 78} C ${hx + 34} ${hy - 78}, ${hx + 74} ${hy - 46}, ${hx + 62} ${hy + 44} Q ${hx} ${hy + 66} ${hx - 62} ${hy + 44} Z`}
              fill={hoodieMain}
              stroke={INK}
              strokeWidth="4.4"
              strokeLinejoin="round"
            />
            {/* Interior cavernoso oscuro de la capucha */}
            <path
              d={`M ${hx - 48} ${hy + 38} C ${hx - 56} ${hy - 34}, ${hx - 24} ${hy - 62}, ${hx} ${hy - 62} C ${hx + 24} ${hy - 62}, ${hx + 56} ${hy - 34}, ${hx + 48} ${hy + 38} Z`}
              fill="#0e0c0b"
            />
            {/* Pliegues de tela y rim light de fuego en borde de capucha */}
            <path d={`M ${hx - 58} ${hy - 12} Q ${hx - 52} ${hy - 44} ${hx - 26} ${hy - 66}`} stroke={hoodieDark} strokeWidth="4.5" fill="none" />
            <path d={`M ${hx + 16} ${hy - 72} C ${hx + 52} ${hy - 58}, ${hx + 68} ${hy - 18}, ${hx + 60} ${hy + 38}`} stroke={rim} strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.88" />
          </g>
        )}

        {/* Orejas */}
        {!isProxy && (
          <>
            <ellipse cx={hx - 39} cy={hy + 6} rx="7.5" ry="12" fill={skinShade} stroke={INK} strokeWidth="3.2" />
            <ellipse cx={hx + 39} cy={hy + 6} rx="7.5" ry="12" fill={skinBase} stroke={INK} strokeWidth="3.2" />
          </>
        )}

        {/* Base craneal / rostro angular juvenil */}
        <path
          d={`M ${hx - 40} ${hy - 12}
             C ${hx - 40} ${hy - 52}, ${hx + 40} ${hy - 52}, ${hx + 40} ${hy - 12}
             L ${hx + 36} ${hy + 26}
             L ${hx + 14} ${hy + 50}
             L ${hx - 14} ${hy + 50}
             L ${hx - 36} ${hy + 26} Z`}
          fill={skinBase}
          stroke={INK}
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        {/* Sombra lateral izquierda 2.5D */}
        <path
          d={`M ${hx - 38} ${hy - 10} L ${hx - 16} ${hy - 10} L ${hx - 18} ${hy + 44} L ${hx - 34} ${hy + 24} Z`}
          fill={skinShade}
          opacity="0.62"
        />
        {/* Sombra dramática suave cayendo desde el flequillo en kitchen_snap */}
        {activeAction === "kitchen_snap" && (
          <g>
            <defs>
              <linearGradient id="tobyBrowShade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#090d16" stopOpacity="0.82" />
                <stop offset="65%" stopColor="#090d16" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#090d16" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d={`M ${hx - 39} ${hy - 26} L ${hx + 39} ${hy - 26} L ${hx + 37} ${hy + 14} Q ${hx} ${hy + 20} ${hx - 37} ${hy + 14} Z`}
              fill="url(#tobyBrowShade)"
            />
          </g>
        )}

        {/* Ojos / Gafas según etapa */}
        {isProxy ? (
          <g>
            {/* Correa elástica negra de las gafas */}
            <path d={`M ${hx - 44} ${eyeY - 4} L ${hx + 44} ${eyeY - 4}`} stroke="#18181b" strokeWidth="14" />
            {/* Marco táctico oscuro de las gafas protectoras */}
            <path
              d={`M ${hx - 41} ${eyeY - 15} Q ${hx - 20} ${eyeY - 22} ${hx - 2} ${eyeY - 12} L ${hx + 2} ${eyeY - 12} Q ${hx + 20} ${eyeY - 22} ${hx + 41} ${eyeY - 15} L ${hx + 42} ${eyeY + 12} Q ${hx + 20} ${eyeY + 20} ${hx + 4} ${eyeY + 10} L ${hx - 4} ${eyeY + 10} Q ${hx - 20} ${eyeY + 20} ${hx - 42} ${eyeY + 12} Z`}
              fill="#1f232b"
              stroke={INK}
              strokeWidth="3.6"
              strokeLinejoin="round"
            />
            {/* Lente izquierdo anaranjado reflectante */}
            <path
              d={`M ${hx - 35} ${eyeY - 10} Q ${hx - 20} ${eyeY - 16} ${hx - 6} ${eyeY - 7} L ${hx - 7} ${eyeY + 8} Q ${hx - 21} ${eyeY + 14} ${hx - 36} ${eyeY + 7} Z`}
              fill="#ea580c"
              stroke="#7c2d12"
              strokeWidth="2"
            />
            {/* Lente derecho anaranjado reflectante */}
            <path
              d={`M ${hx + 6} ${eyeY - 7} Q ${hx + 20} ${eyeY - 16} ${hx + 35} ${eyeY - 10} L ${hx + 36} ${eyeY + 7} Q ${hx + 21} ${eyeY + 14} ${hx + 7} ${eyeY + 8} Z`}
              fill="#f97316"
              stroke="#7c2d12"
              strokeWidth="2"
            />
            {/* Reflejos de fuego / llamas en ambos lentes anaranjados */}
            <path d={`M ${hx - 30} ${eyeY + 5} L ${hx - 14} ${eyeY - 10} L ${hx - 9} ${eyeY - 7} L ${hx - 24} ${eyeY + 7} Z`} fill="#fef08a" opacity="0.82" />
            <path d={`M ${hx + 11} ${eyeY + 6} L ${hx + 27} ${eyeY - 10} L ${hx + 32} ${eyeY - 6} L ${hx + 17} ${eyeY + 8} Z`} fill="#fef08a" opacity="0.88" />
            <path d={`M ${hx - 32} ${eyeY - 6} L ${hx - 24} ${eyeY - 11}`} stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
            <path d={`M ${hx + 10} ${eyeY - 4} L ${hx + 18} ${eyeY - 10}`} stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />

            {/* Bozal / máscara respiradora oscura cubriendo toda la boca y mandíbula */}
            <path
              d={`M ${hx - 39} ${hy + 14} Q ${hx} ${hy + 6} ${hx + 39} ${hy + 14} L ${hx + 35} ${hy + 38} L ${hx + 14} ${hy + 55} L ${hx - 14} ${hy + 55} L ${hx - 35} ${hy + 38} Z`}
              fill="#1b1f26"
              stroke={INK}
              strokeWidth="3.6"
              strokeLinejoin="round"
            />
            {/* Plano sombreado y rejilla central metálica del bozal */}
            <path
              d={`M ${hx - 20} ${hy + 18} L ${hx + 20} ${hy + 18} L ${hx + 15} ${hy + 48} L ${hx - 15} ${hy + 48} Z`}
              fill="#2b313c"
              stroke={INK}
              strokeWidth="2.4"
            />
            {/* Costillas / respiraderos metálicos */}
            <path d={`M ${hx - 13} ${hy + 25} L ${hx + 13} ${hy + 25}`} stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
            <path d={`M ${hx - 12} ${hy + 32} L ${hx + 12} ${hy + 32}`} stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
            <path d={`M ${hx - 10} ${hy + 39} L ${hx + 10} ${hy + 39}`} stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
            {/* Válvulas laterales de la máscara */}
            <circle cx={hx - 27} cy={hy + 30} r="5.5" fill="#334155" stroke={INK} strokeWidth="2.2" />
            <circle cx={hx + 27} cy={hy + 30} r="5.5" fill="#334155" stroke={INK} strokeWidth="2.2" />
            <path d={`M ${hx + 34} ${hy + 18} L ${hx + 32} ${hy + 37} L ${hx + 15} ${hy + 52}`} stroke={rim} strokeWidth="2.4" fill="none" opacity="0.72" />
          </g>
        ) : (
          <g>
            {/* Ojeras oscuras pronunciadas */}
            <path d={`M ${eyeLX - 9} ${eyeY + 9} Q ${eyeLX} ${eyeY + 15} ${eyeLX + 9} ${eyeY + 9}`} stroke="#3d2c3c" strokeWidth="3.6" fill="none" opacity="0.65" />
            <path d={`M ${eyeRX - 9} ${eyeY + 9} Q ${eyeRX} ${eyeY + 15} ${eyeRX + 9} ${eyeY + 9}`} stroke="#3d2c3c" strokeWidth="3.6" fill="none" opacity="0.65" />
            {/* Ojos con mirada vacía / trastornada */}
            <ellipse cx={eyeLX} cy={eyeY} rx="7.2" ry={activeAction === "kitchen_snap" ? 8 : 5.8} fill="#f1f5f9" stroke={INK} strokeWidth="2.4" />
            <ellipse cx={eyeRX} cy={eyeY} rx="7.2" ry={activeAction === "kitchen_snap" ? 8 : 5.8} fill="#f1f5f9" stroke={INK} strokeWidth="2.4" />
            <circle cx={eyeLX + 1} cy={eyeY} r={activeAction === "kitchen_snap" ? 2.2 : 3.2} fill="#1e293b" />
            <circle cx={eyeRX + 1} cy={eyeY} r={activeAction === "kitchen_snap" ? 2.2 : 3.2} fill="#1e293b" />
            <circle cx={eyeLX} cy={eyeY - 1.5} r="1.1" fill="#ffffff" opacity="0.85" />
            <circle cx={eyeRX} cy={eyeY - 1.5} r="1.1" fill="#ffffff" opacity="0.85" />
            {/* Cejas tensas asimétricas (reflejo del tic) */}
            <path d={`M ${eyeLX - 10} ${eyeY - 11} L ${eyeLX + 9} ${eyeY - 14}`} stroke="#3a2418" strokeWidth="3.4" strokeLinecap="round" />
            <path d={`M ${eyeRX - 9} ${eyeY - 12} L ${eyeRX + 10} ${eyeY - 10}`} stroke="#3a2418" strokeWidth="3.4" strokeLinecap="round" />
            {/* Nariz */}
            <path d={`M ${hx + 1} ${eyeY + 6} L ${hx + 5} ${eyeY + 17} L ${hx - 1} ${eyeY + 18}`} stroke={skinShade} strokeWidth="2.6" strokeLinecap="round" fill="none" />
            {/* Sutiles rasguños y bandita adhesiva en mejilla y ceja */}
            <g transform={`translate(${hx + 18}, ${hy + 22}) rotate(-18)`}>
              <rect x="-10" y="-4" width="20" height="8" rx="2.5" fill="#e7d3b8" stroke={INK} strokeWidth="1.8" />
              <rect x="-4" y="-3" width="8" height="6" fill="#d6bea0" />
            </g>
            <path d={`M ${hx - 24} ${hy + 16} L ${hx - 16} ${hy + 22}`} stroke="#8f3636" strokeWidth="1.8" strokeLinecap="round" opacity="0.72" />
            <g transform={`translate(${hx - 20}, ${eyeY - 17}) rotate(14)`}>
              <rect x="-7" y="-3" width="14" height="6" rx="2" fill="#e7d3b8" stroke={INK} strokeWidth="1.6" />
            </g>
            {/* Boca tensa / ligeramente temblorosa */}
            <path
              d={
                activeAction === "room_distress"
                  ? `M ${hx - 11} ${hy + 34} Q ${hx} ${hy + 28} ${hx + 11} ${hy + 34}`
                  : `M ${hx - 10} ${hy + 32} L ${hx + 11} ${hy + 31}`
              }
              stroke={INK}
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}

        {/* Cabello castaño muy despeinado en 3 capas volumétricas (sobresale bajo la capucha en proxy_final) */}
        <g>
          {/* Capa 1: masa trasera oscura */}
          <path
            d={`M ${hx - 48} ${hy - 2} C ${hx - 54} ${hy - 46}, ${hx - 20} ${hy - 64}, ${hx} ${hy - 62} C ${hx + 24} ${hy - 64}, ${hx + 54} ${hy - 44}, ${hx + 48} ${hy - 2} L ${hx + 40} ${hy - 18} L ${hx - 40} ${hy - 18} Z`}
            fill="#2b1b12"
            stroke={INK}
            strokeWidth="3.6"
            strokeLinejoin="round"
          />
          {/* Capa 2: mechones despeinados cayendo sobre la frente y sienes */}
          <path
            d={`M ${hx - 46} ${hy + 6} L ${hx - 48} ${hy - 22} L ${hx - 34} ${hy - 54} L ${hx - 16} ${hy - 46} L ${hx - 2} ${hy - 60} L ${hx + 16} ${hy - 46} L ${hx + 34} ${hy - 54} L ${hx + 48} ${hy - 20} L ${hx + 44} ${hy + 4}
               L ${hx + 34} ${hy - 16} L ${hx + 24} ${hy - 4} L ${hx + 14} ${hy - 22} L ${hx + 2} ${hy - 6} L ${hx - 10} ${hy - 22} L ${hx - 22} ${hy - 5} L ${hx - 34} ${hy - 18} Z`}
            fill="#472d1e"
            stroke={INK}
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          {/* Capa 3: mechones sueltos y reflejos cálidos */}
          <path d={`M ${hx - 28} ${hy - 42} Q ${hx - 8} ${hy - 50} ${hx + 10} ${hy - 38}`} stroke="#6d4731" strokeWidth="3.4" strokeLinecap="round" fill="none" />
          <path d={`M ${hx + 6} ${hy - 44} Q ${hx + 24} ${hy - 46} ${hx + 36} ${hy - 28}`} stroke="#6d4731" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d={`M ${hx - 20} ${hy - 26} L ${hx - 12} ${hy - 11}`} stroke="#2b1b12" strokeWidth="2.6" strokeLinecap="round" />
          <path d={`M ${hx + 12} ${hy - 28} L ${hx + 18} ${hy - 10}`} stroke="#2b1b12" strokeWidth="2.6" strokeLinecap="round" />
        </g>

        {/* Borde delantero de la capucha cubriendo los laterales superiores (en proxy_final) */}
        {isProxy && (
          <path
            d={`M ${hx - 54} ${hy + 34} C ${hx - 60} ${hy - 40}, ${hx - 26} ${hy - 72}, ${hx} ${hy - 72} C ${hx + 26} ${hy - 72}, ${hx + 60} ${hy - 40}, ${hx + 54} ${hy + 34} L ${hx + 44} ${hy + 36} C ${hx + 48} ${hy - 30}, ${hx + 20} ${hy - 56}, ${hx} ${hy - 56} C ${hx - 20} ${hy - 56}, ${hx - 48} ${hy - 30}, ${hx - 44} ${hy + 36} Z`}
            fill={hoodieMain}
            stroke={INK}
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
        )}
      </g>
    );
  };

  const flipX = facing === "left" ? -1 : 1;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g transform={`translate(${TOBY_CENTER_X}, 0) scale(${flipX}, 1) translate(${-TOBY_CENTER_X}, 0)`}>
        {/* Sombra de contacto firme sobre TOBY_FLOOR_Y */}
        {showContactShadow && (
          <ellipse
            cx={cx}
            cy={TOBY_FLOOR_Y + 4}
            rx={isProxy ? 96 : 82}
            ry={15}
            fill="#02040a"
            opacity="0.62"
          />
        )}

        {/* Piernas */}
        {renderLegs()}

        {/* Torso / Sudadera */}
        {renderTorso()}

        {/* Cuello firmemente anclado */}
        <path
          d={`M ${cx - 14} ${neckY - 12} L ${cx + 14} ${neckY - 12} L ${cx + 16} ${neckY + 24} L ${cx - 16} ${neckY + 24} Z`}
          fill={skinShade}
          stroke={INK}
          strokeWidth="3.4"
        />

        {/* Cabeza con tic localizado */}
        {renderHead()}

        {/* Brazos, manos vendadas y hachas/bidón */}
        {renderArmsAndWeapons()}
      </g>
    </g>
  );
};
