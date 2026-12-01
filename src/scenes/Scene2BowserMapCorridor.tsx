import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {
  BowserBleedingCave,
  CastleCorridorBlocks,
  SmwHudBar,
} from "../components/stock/SmwHorrorProps";
import { MarioRig } from "../components/stock/MarioLuigiHorrorRigs";
import { BlindBooRig } from "../components/stock/SmwCursedEnemiesRigs";

/**
 * Scene2BowserMapCorridor — Escena 2 (frames globales 681..1037, local 0..356).
 *
 * Parte A (0..152)  : Mapa Valley of Bowser con la cueva de Bowser llorando
 *                     sangre (zoom lento 1.0 → 1.14, sin shake).
 * Parte B (152..356): Corte limpio al pasillo estrecho de 1 bloque, con Mario
 *                     corriendo agachado y una fila de 5 Boos ciegos sobre el
 *                     techo reaccionando a su paso.
 */

/* Fondo oscuro subterráneo con montañas volcánicas SNES (Parte A) */
const ValleyMapBg: React.FC = () => {
  return (
    <g>
      <rect x="0" y="0" width="1080" height="1920" fill="#120a18" />
      <rect x="0" y="0" width="1080" height="1500" fill="#1a1020" />
      {/* Montañas volcánicas SNES estilizadas */}
      <path d="M -40 720 L 150 360 L 340 720 Z" fill="#2a1a24" />
      <path d="M 200 720 L 460 280 L 720 720 Z" fill="#241622" />
      <path d="M 620 720 L 880 340 L 1120 720 Z" fill="#2a1a24" />
      <path d="M 150 360 L 150 320 M 460 280 L 460 240 M 880 340 L 880 300" stroke="#7f1d1d" strokeWidth="5" opacity="0.6" />
      {/* Niebla roja superior */}
      <rect x="0" y="0" width="1080" height="300" fill="#3b0d14" opacity="0.22" />
      {/* Resplandor de lava distante */}
      <rect x="0" y="1380" width="1080" height="540" fill="#3a0d0d" />
      <rect x="0" y="1440" width="1080" height="120" fill="#7f1d1d" opacity="0.5" />
    </g>
  );
};

/* Fondo gótico de castillo SNES (Parte B) */
const CorridorBg: React.FC = () => {
  return (
    <g>
      <rect x="0" y="0" width="1080" height="1920" fill="#0b0e1a" />
      <rect x="0" y="0" width="1080" height="760" fill="#10142a" />
      {/* Columnas góticas */}
      {[80, 320, 560, 800, 1040].map((cx, i) => (
        <g key={i}>
          <rect x={cx - 40} y="200" width="80" height="520" fill="#1a2036" stroke="#05060c" strokeWidth="3" />
          <rect x={cx - 52} y="180" width="104" height="26" fill="#242b46" />
          <rect x={cx - 52} y="700" width="104" height="26" fill="#242b46" />
          <path d={`M ${cx - 40} 320 L ${cx} 300 L ${cx + 40} 320 M ${cx - 40} 520 L ${cx} 500 L ${cx + 40} 520`} stroke="#05060c" strokeWidth="3" fill="none" />
        </g>
      ))}
      {/* Antorchas apagadas */}
      {[180, 460, 740, 960].map((cx, i) => (
        <g key={i} transform={`translate(${cx}, ${i % 2 === 0 ? 240 : 330})`}>
          <rect x="-6" y="0" width="12" height="40" fill="#2a3046" stroke="#05060c" strokeWidth="2" />
          <path d="M -8 0 L 8 0 L 6 -10 L -6 -10 Z" fill="#1c2133" stroke="#05060c" strokeWidth="2" />
        </g>
      ))}
      {/* Lava distante resplandeciendo abajo */}
      <rect x="0" y="1500" width="1080" height="420" fill="#2a0a0a" />
      <rect x="0" y="1560" width="1080" height="80" fill="#7f1d1d" opacity="0.55" />
    </g>
  );
};

export const Scene2BowserMapCorridor: React.FC = () => {
  const frame = useCurrentFrame();
  const inCorridor = frame >= 152;

  // Parte A: zoom lento del mapa (sin shake).
  const mapZoom = interpolate(frame, [0, 152], [1, 1.14], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Parte B: Mario corre agachado de izquierda a derecha.
  const marioX = interpolate(frame, [160, 352], [70, 940], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Filas de Boos ciegos sobre el techo reaccionando al paso de Mario.
  const boos = [120, 320, 520, 720, 920].map((bx, k) => (
    <BlindBooRig
      key={k}
      scale={0.55}
      x={bx}
      y={430}
      facing="left"
      reactBounce
      seedOffset={k * 3}
    />
  ));

  // Gotas de sangre escurriendo del techo.
  const bloodDrops = Array.from({ length: 6 }).map((_, k) => {
    const dx = 110 + k * 170;
    const phase = (frame * 3 + k * 40) % 170;
    const dy = Math.min(phase, 150);
    const op = phase < 150 ? 0.9 : 0;
    return (
      <path
        key={k}
        d={`M ${dx - 4} ${710 + dy} Q ${dx} ${710 + dy + 16} ${dx + 4} ${710 + dy} Z`}
        fill="#dc2626"
        opacity={op}
      />
    );
  });

  // Brasas suaves ascendiendo desde la lava lejana.
  const embers = Array.from({ length: 8 }).map((_, k) => {
    const ex = 90 + k * 130;
    const rise = (frame * 2 + k * 60) % 560;
    const ey = 1500 - rise;
    return (
      <circle
        key={k}
        cx={ex + Math.sin(frame * 0.1 + k) * 14}
        cy={ey}
        r={2.5}
        fill="#fbbf24"
        opacity={Math.max(0, 1 - rise / 560)}
      />
    );
  });

  if (!inCorridor) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#0a0610", overflow: "hidden" }}>
        <AbsoluteFill
          style={{
            transform: `scale(${mapZoom})`,
            transformOrigin: "50% 62%",
          }}
        >
          <svg
            viewBox="0 0 1080 1920"
            width="100%"
            height="100%"
            style={{ position: "absolute", inset: 0 }}
          >
            <ValleyMapBg />
            <BowserBleedingCave x={46} y={420} scale={1.3} showBanner />
            <MarioRig mode="shock_horrified" facing="right" x={340} y={900} scale={0.52} />
          </svg>
          <SmwHudBar top={302} cursedTint />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0610", overflow: "hidden" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <CorridorBg />
        {/* Techo y suelo del pasillo estrecho */}
        <CastleCorridorBlocks x={0} y={530} width={1080} rows={2} />
        <CastleCorridorBlocks x={0} y={910} width={1080} rows={2} bloody />
        {/* Mario corriendo agachado */}
        <MarioRig mode="run_narrow" facing="right" x={marioX} y={650} scale={0.86} />
        {/* Fila de Boos ciegos sobre el techo */}
        {boos}
        {/* Gotas de sangre + brasas */}
        {bloodDrops}
        {embers}
      </svg>
      <SmwHudBar top={302} time="000" cursedTint />
    </AbsoluteFill>
  );
};
