import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";

/**
 * SceneTransitions v11 — Transiciones físicas limpias SIN SHAKE.
 *
 * Fronteras exactas de SCENES (frames globales):
 *   828  (1→2): corte de celuloide negro + destello de fotograma suave (12).
 *   1107 (2→3): iris-out / iris-in circular limpio de caricatura de 1930 (14).
 *   1422 (3→4): barrido horizontal limpio de ventana retro (12).
 *   1958 (4→5): velo de tinta sepia cálida escurriendo suavemente (14).
 *   2370 (5→6): destello de cambio de carrete metálico en proyector (12).
 *   2659 (6→7): destello diagonal monocromático/sepia suave (12).
 *
 * CERO translate/rotate de cámara, CERO shake; solo velos, iris y destellos
 * de opacidad pura apilados sobre el cuadro.
 */

/** Envolvente con guarda de rango explícita (sin sangrado de valores). */
function env(
  frame: number,
  start: number,
  end: number,
  vals: number[],
  easing?: (t: number) => number
): number {
  if (frame < start) return vals[0];
  if (frame > end) return vals[vals.length - 1];
  const points: number[] = [];
  const n = vals.length;
  for (let i = 0; i < n; i++) {
    points.push(start + ((end - start) * i) / (n - 1));
  }
  return interpolate(frame, points, vals, {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

/** Recorte de un círculo sobre negro (iris clásica de caricatura). */
function irisHolePath(cx: number, cy: number, r: number): string {
  const rr = Math.max(0.0001, r);
  return `M 0 0 H 1080 V 1920 H 0 Z M ${cx - rr} ${cy} A ${rr} ${rr} 0 1 0 ${
    cx + rr
  } ${cy} A ${rr} ${rr} 0 1 0 ${cx - rr} ${cy} Z`;
}

// --- 1→2: corte de celuloide negro + destello de fotograma suave ---
const CelluloidCut: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 828 || frame > 840) return null;
  const black = env(frame, 828, 840, [0, 1, 0.92, 0]);
  const flash = env(frame, 830, 835, [0, 0.34, 0]);
  return (
    <>
      {black > 0.004 && (
        <AbsoluteFill style={{ background: "#000000", opacity: black }} />
      )}
      {flash > 0.004 && (
        <AbsoluteFill style={{ background: "#f4f2ea", opacity: flash }} />
      )}
      {black > 0.004 && (
        <svg
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        >
          {/* Línea de fotograma de celuloide */}
          <line x1="0" y1="960" x2="1080" y2="960" stroke="#ecece6" strokeWidth="2" opacity={0.22 * black} />
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={`frm-${i}`}
              x={i * 270}
              y="948"
              width="18"
              height="24"
              rx="2"
              fill="#ecece6"
              opacity={0.18 * black}
            />
          ))}
        </svg>
      )}
    </>
  );
};

// --- 2→3: iris-out / iris-in circular limpio de caricatura de 1930 ---
const IrisWipe: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 1107 || frame > 1121) return null;
  const r = env(frame, 1107, 1121, [1500, 0, 1500], Easing.inOut(Easing.cubic));
  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <path d={irisHolePath(540, 960, r)} fill="#000000" fillRule="evenodd" />
      {/* Aro sepia de la iris clásica */}
      {r > 4 && (
        <circle
          cx="540"
          cy="960"
          r={Math.min(r, 1500)}
          fill="none"
          stroke="#b89c72"
          strokeWidth="5"
          opacity="0.4"
        />
      )}
    </svg>
  );
};

// --- 3→4: barrido horizontal limpio de ventana retro ---
const RetroWipe: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 1422 || frame > 1434) return null;
  const x = env(frame, 1422, 1434, [-180, 1260], Easing.inOut(Easing.cubic));
  const glare = env(frame, 1422, 1434, [0, 0.6, 0.2, 0]);
  return (
    <>
      {glare > 0.004 && (
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(214,238,255,0.14) 35%, rgba(240,248,255,0.04) 70%, transparent 100%)",
            opacity: glare,
          }}
        />
      )}
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <defs>
          <linearGradient id="retroWipeBand" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(230,238,248,0)" />
            <stop offset="50%" stopColor="rgba(230,238,248,0.5)" />
            <stop offset="100%" stopColor="rgba(230,238,248,0)" />
          </linearGradient>
        </defs>
        <rect x={x - 130} y="0" width="260" height="1920" fill="url(#retroWipeBand)" opacity={0.7 * glare} />
        <line x1={x} y1="0" x2={x} y2="1920" stroke="#f4f8ff" strokeWidth="4" opacity={0.85 * glare} />
      </svg>
    </>
  );
};

// --- 4→5: velo de tinta sepia cálida escurriendo suavemente ---
const SepiaInkVeil: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 1958 || frame > 1972) return null;
  const cover = env(frame, 1958, 1972, [0, 1, 1, 0], Easing.inOut(Easing.cubic));
  return (
    <AbsoluteFill style={{ opacity: cover, pointerEvents: "none" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <defs>
          <linearGradient id="s5veilGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4d3a26" />
            <stop offset="55%" stopColor="#2a1f14" />
            <stop offset="100%" stopColor="#1a140e" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1920" fill="url(#s5veilGrad)" />
        {/* Gotas sepia escurriendo */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const x = 70 + i * 155;
          const len = 140 + cover * 640 + (i % 3) * 150;
          return (
            <g key={`drop-${i}`}>
              <path
                d={`M ${x} 0 L ${x + 14} 0 L ${x + 5} ${len} L ${x - 4} ${len} Z`}
                fill="#1a120b"
                opacity="0.8"
              />
              <circle cx={x + 1} cy={len} r={6 + (i % 3) * 3} fill="#1a120b" opacity="0.72" />
            </g>
          );
        })}
        <rect x="0" y="0" width="1080" height="6" fill="#b89c72" opacity={0.32 * cover} />
      </svg>
    </AbsoluteFill>
  );
};

// --- 5→6: destello de cambio de carrete metálico en proyector ---
const ReelSwapFlash: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 2370 || frame > 2382) return null;
  const flash = env(frame, 2370, 2382, [0, 0.9, 0.42, 0]);
  const rot = frame * 7;
  return (
    <>
      {flash > 0.004 && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(214,220,232,0.5) 0%, rgba(120,128,146,0.22) 42%, rgba(20,22,28,0) 78%)",
            opacity: flash,
          }}
        />
      )}
      {flash > 0.004 && (
        <svg
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        >
          <g transform="translate(540, 760)" opacity={flash * 0.9}>
            <g transform={`rotate(${rot})`}>
              <circle cx="0" cy="0" r="280" fill="none" stroke="#8d8d94" strokeWidth="5" opacity="0.5" />
              <circle cx="0" cy="0" r="240" fill="none" stroke="#3a3f4d" strokeWidth="3" opacity="0.6" />
              {Array.from({ length: 6 }).map((_, i) => (
                <rect
                  key={`spoke-${i}`}
                  x="-8"
                  y="-250"
                  width="16"
                  height="250"
                  fill="#8d8d94"
                  opacity="0.35"
                  transform={`rotate(${i * 60})`}
                />
              ))}
            </g>
            <circle cx="0" cy="0" r="44" fill="#252529" stroke="#0b0b0d" strokeWidth="4" />
            <circle cx="0" cy="0" r="16" fill="#0b0b0d" />
          </g>
        </svg>
      )}
    </>
  );
};

// --- 6→7: destello diagonal monocromático/sepia suave ---
const DiagonalSplitFlash: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 2659 || frame > 2671) return null;
  const p = env(frame, 2659, 2671, [0, 0.85, 0.5, 0]);
  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <clipPath id="s6s7splitLeft">
          <polygon points="0,0 1080,1920 0,1920" />
        </clipPath>
        <clipPath id="s6s7splitRight">
          <polygon points="0,0 1080,0 1080,1920" />
        </clipPath>
      </defs>
      <g clipPath="url(#s6s7splitLeft)" opacity={0.5 * p}>
        <rect x="0" y="0" width="1080" height="1920" fill="#121218" />
      </g>
      <g clipPath="url(#s6s7splitRight)" opacity={0.5 * p}>
        <rect x="0" y="0" width="1080" height="1920" fill="#2b2015" />
      </g>
      <line x1="0" y1="0" x2="1080" y2="1920" stroke="#ecece6" strokeWidth="4" opacity={0.7 * p} />
      <line x1="0" y1="0" x2="1080" y2="1920" stroke="#b89c72" strokeWidth="14" opacity={0.22 * p} />
    </svg>
  );
};

export const SceneTransitions: React.FC = () => {
  return (
    <AbsoluteFill style={{ zIndex: 20, pointerEvents: "none" }}>
      <CelluloidCut />
      <IrisWipe />
      <RetroWipe />
      <SepiaInkVeil />
      <ReelSwapFlash />
      <DiagonalSplitFlash />
    </AbsoluteFill>
  );
};
