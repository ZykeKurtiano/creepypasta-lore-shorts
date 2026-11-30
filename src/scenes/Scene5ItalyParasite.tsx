import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { HumanBase } from "../components/stock/HumanBase";
import { ClinicalDossier2010 } from "../components/stock/RakeProps";
import { FONT_MONO } from "../components/SafeZone";

/**
 * Scene5ItalyParasite (frames 1605–2078, 53.50–69.27s) — El Retake: Parásito
 * de Italia 2010.
 *
 * Sala de aislamiento hospitalario 100% vectorial: paredes verde clínico
 * (#0d1e21 / #163033), ventanal de observación con reflejo oblicuo, luz
 * fluorescente superior con leve variación de brillo (sin parpadeo estridente),
 * cama metálica en perspectiva lateral y suelo estéril (floorY = 1490).
 *
 * El paciente (variant="patient", rimColor #5EEAD4) muta suavemente de
 * mutationProgress 0 (local 40) a 1 (local 420), cambiando su emoción de
 * startled a panic. ClinicalDossier2010 en zona segura (bpm 82 → 134) y
 * micro-beats clínicos con líneas guía: NECROSIS, ELONGACIÓN ÓSEA y
 * OJOS NEGROS · 100% (con zoom 1.0 → 1.95 al rostro).
 */

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const FLOOR_Y = 1490;

/** Escenario vectorial: sala de aislamiento hospitalario. */
const IsolationRoom: React.FC<{ fluo: number }> = ({ fluo }) => (
  <svg
    width="1080"
    height="1920"
    viewBox="0 0 1080 1920"
    style={{ position: "absolute", inset: 0 }}
  >
    <defs>
      <linearGradient id="s5-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0D1E21" />
        <stop offset="100%" stopColor="#163033" />
      </linearGradient>
      <linearGradient id="s5-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#132629" />
        <stop offset="100%" stopColor="#0A1214" />
      </linearGradient>
      <linearGradient id="s5-window" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#A8C2E0" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#7E96B8" stopOpacity="0.08" />
      </linearGradient>
    </defs>

    {/* Paredes verde clínico */}
    <rect x="0" y="0" width="1080" height="1490" fill="url(#s5-wall)" />

    {/* Ventanal de observación (fondo, con reflejo oblicuo) */}
    <rect x="740" y="500" width="250" height="360" rx="8" fill="#05070C" stroke="#285458" strokeWidth="10" />
    <rect x="758" y="518" width="214" height="324" fill="url(#s5-window)" />
    <line x1="768" y1="830" x2="940" y2="530" stroke="#A8C2E0" strokeWidth="10" opacity="0.18" />
    <line x1="788" y1="830" x2="960" y2="548" stroke="#A8C2E0" strokeWidth="5" opacity="0.12" />

    {/* Luz fluorescente superior con leve variación de brillo */}
    <rect x="180" y="236" width="720" height="26" rx="10" fill="#0B1416" stroke="#285458" strokeWidth="2.5" />
    <rect x="200" y="243" width="680" height="12" rx="6" fill="#DCEBFF" opacity={fluo * 0.5} />
    <polygon points="300,269 780,269 1080,900 0,900" fill="#DCEBFF" opacity={fluo * 0.05} style={{ mixBlendMode: "screen" }} />

    {/* Cama metálica en perspectiva lateral (izquierda) */}
    <g>
      <rect x="150" y="1200" width="18" height="290" fill="#2A3A3E" stroke="#05070C" strokeWidth="2.5" />
      <rect x="420" y="1200" width="18" height="290" fill="#2A3A3E" stroke="#05070C" strokeWidth="2.5" />
      <rect x="140" y="1150" width="310" height="26" rx="6" fill="#2A3A3E" stroke="#05070C" strokeWidth="2.5" />
      <rect x="140" y="1180" width="310" height="34" rx="8" fill="#355B60" stroke="#05070C" strokeWidth="2.5" />
      <path d="M 150 1160 L 168 1330 M 300 1160 L 318 1330 M 430 1160 L 412 1330" stroke="#285458" strokeWidth="2" opacity="0.5" />
      <ellipse cx="295" cy="1490" rx="210" ry="16" fill="#020405" opacity="0.5" />
    </g>

    {/* Suelo estéril */}
    <rect x="0" y="1490" width="1080" height="430" fill="url(#s5-floor)" />
    <line x1="0" y1="1490" x2="1080" y2="1490" stroke="#285458" strokeWidth="2" opacity="0.4" />
    {[0, 1, 2].map((i) => (
      <line key={i} x1="0" y1={1600 + i * 120} x2="1080" y2={1600 + i * 120} stroke="#0A1214" strokeWidth="2" opacity="0.5" />
    ))}
  </svg>
);

/** Etiqueta clínica con línea guía hasta un punto del cuerpo. */
const ClinicalLabel: React.FC<{
  label: string;
  sub?: string;
  top: number;
  target: { x: number; y: number };
  opacity: number;
  accent: string;
}> = ({ label, sub, top, target, opacity, accent }) => (
  <div style={{ opacity, pointerEvents: "none" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <line x1={250} y1={top + 26} x2={target.x} y2={target.y} stroke={accent} strokeWidth="1.5" opacity="0.55" />
      <circle cx={target.x} cy={target.y} r="5" fill={accent} opacity="0.85" />
    </svg>
    <div style={{ position: "absolute", left: 64, top, textAlign: "left" }}>
      <div
        style={{
          fontFamily: FONT_MONO,
          fontWeight: 800,
          fontSize: 26,
          letterSpacing: 2,
          color: "#F2EFE9",
          textShadow: "0 2px 10px rgba(0,0,0,0.9)",
        }}
      >
        {label}
      </div>
      {sub ? (
        <div
          style={{
            marginTop: 2,
            fontFamily: FONT_MONO,
            fontWeight: 600,
            fontSize: 16,
            letterSpacing: 2,
            color: accent,
            opacity: 0.9,
          }}
        >
          {sub}
        </div>
      ) : null}
    </div>
  </div>
);

export const Scene5ItalyParasite: React.FC = () => {
  const frame = useCurrentFrame();

  // Mutación progresiva limpia: 0 (local 40) → 1 (local 420).
  const mut = interpolate(frame, [40, 420], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    ...CLAMP,
  });
  const emotion = frame < 300 ? "startled" : "panic";

  // BPM sube suavemente de 82 a 134.
  const bpm = Math.round(
    interpolate(frame, [40, 440], [82, 134], {
      easing: Easing.inOut(Easing.cubic),
      ...CLAMP,
    })
  );

  // Cámara: establecimiento (0–335) → zoom cinematográfico al rostro (335–473).
  let scale: number;
  let fx: number;
  let fy: number;
  if (frame <= 335) {
    scale = 1;
    fx = 540;
    fy = 960;
  } else {
    const k = interpolate(frame, [335, 473], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      ...CLAMP,
    });
    scale = 1 + 0.95 * k;
    fx = 540 + (570 - 540) * k;
    fy = 960 + (1106 - 960) * k;
  }
  const ax = 540;
  const ay = 960;
  const TX = ax - fx * scale;
  const TY = ay - fy * scale;
  const toScreen = (wx: number, wy: number) => ({
    x: (wx - fx) * scale + ax,
    y: (wy - fy) * scale + ay,
  });

  // Paciente de cuerpo entero parado firmemente sobre floorY = 1490.
  // (offset de plantas = width * (600/360) = 500 px).
  const PAT = { left: 420, top: FLOOR_Y - 500, width: 300 };
  const s = PAT.width / 360;
  const armWorld = { x: PAT.left + (180 - 46) * s, y: PAT.top + 236 * s };
  const handWorld = { x: PAT.left + (180 - 40) * s, y: PAT.top + 356 * s };
  const faceWorld = { x: PAT.left + 180 * s, y: PAT.top + 134 * s };

  const armScreen = toScreen(armWorld.x, armWorld.y);
  const handScreen = toScreen(handWorld.x, handWorld.y);
  const faceScreen = toScreen(faceWorld.x, faceWorld.y);

  // Micro-beats clínicos.
  const mbNec = interpolate(frame, [210, 222, 258, 270], [0, 1, 1, 0], { ...CLAMP });
  const mbElo = interpolate(frame, [265, 277, 323, 335], [0, 1, 1, 0], { ...CLAMP });
  const mbEye = interpolate(frame, [335, 350], [0, 1], { ...CLAMP });

  // Luz fluorescente con leve variación (sin parpadeo estridente).
  const fluo = 0.82 + 0.1 * Math.sin(frame * 0.05);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      {/* Mundo 2.5D bajo la cámara */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${TX.toFixed(2)}px, ${TY.toFixed(2)}px) scale(${scale.toFixed(4)})`,
          transformOrigin: "0 0",
        }}
      >
        <IsolationRoom fluo={fluo} />
        <HumanBase
          variant="patient"
          facing="right"
          rimColor="#5EEAD4"
          mutationProgress={mut}
          emotion={emotion}
          idPrefix="s5-patient"
          style={{
            position: "absolute",
            left: PAT.left,
            top: PAT.top,
            width: PAT.width,
            height: (PAT.width * 640) / 360,
          }}
        />
      </div>

      {/* Expediente clínico ITALIA · 2010 en zona segura superior */}
      <div
        style={{
          position: "absolute",
          top: 355,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <ClinicalDossier2010 bpm={bpm} localFrame={frame} style={{ width: 420, height: 130 }} />
      </div>

      {/* Micro-beats clínicos minimalistas */}
      <ClinicalLabel
        label="NECROSIS"
        sub="MORDIDA · PIEL"
        top={560}
        target={armScreen}
        opacity={mbNec}
        accent="#5EEAD4"
      />
      <ClinicalLabel
        label="ELONGACIÓN ÓSEA"
        sub="MANOS OSCURECIDAS"
        top={660}
        target={handScreen}
        opacity={mbElo}
        accent="#5EEAD4"
      />
      <ClinicalLabel
        label="OJOS NEGROS · 100%"
        sub="MUTACIÓN COMPLETA"
        top={760}
        target={faceScreen}
        opacity={mbEye}
        accent="#DC2626"
      />

      {/* Anclaje de la escena: oscurecimiento inferior limpio */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, transparent 55%, rgba(4,5,7,0.55) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
