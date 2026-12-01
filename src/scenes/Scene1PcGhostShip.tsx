import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import {
  GhostShipExitRig,
  RetroPcRoomBg,
  SmwHudBar,
} from "../components/stock/SmwHorrorProps";
import { HumanBase } from "../components/stock/HumanBase";
import { MarioRig } from "../components/stock/MarioLuigiHorrorRigs";
import { BlindBooRig } from "../components/stock/SmwCursedEnemiesRigs";

/**
 * Scene1PcGhostShip — Escena 1 (frames globales 0..681, local 0..681).
 *
 * Fase A (0..295)  : habitación nocturna de 1996 (PC beige + CRT) con el
 *                    jugador sentado, Super Mario World en pantalla y la
 *                    sombra de Luigi.
 * Fase B (295..390): zoom cinematográfico suave 1.0 → 2.35 hacia el cristal
 *                    del monitor CRT (transformOrigin 67% 46%).
 * Fase C (385..681): interior denso del final del Barco Fantasma, con el
 *                    Blind Boo sin ojos bloqueando la tubería de salida y el
 *                    vórtice abriéndose sobre el techo (560..681).
 */

/* Mini vectorial de Super Mario World + Luigi en la sombra (0..380 x 0..270) */
const SmwScreenMini: React.FC = () => {
  return (
    <g>
      <rect x="0" y="0" width="380" height="270" fill="#0b1030" />
      {/* Cielo nocturno + luna */}
      <rect x="0" y="0" width="380" height="200" fill="#14204f" />
      <circle cx="300" cy="46" r="20" fill="#dbeafe" opacity="0.85" />
      <circle cx="308" cy="42" r="16" fill="#14204f" />
      {/* Colinas SNES oscuras */}
      <ellipse cx="80" cy="208" rx="128" ry="54" fill="#123c2a" />
      <ellipse cx="282" cy="214" rx="156" ry="62" fill="#0f3224" />
      {/* Suelo */}
      <rect x="0" y="196" width="380" height="74" fill="#1c4a2a" />
      <rect x="0" y="196" width="380" height="8" fill="#2f6b3a" />
      {/* Tubería verde */}
      <g transform="translate(296, 150)">
        <rect x="6" y="26" width="44" height="46" fill="#15803d" stroke="#0b0d14" strokeWidth="2.5" />
        <rect x="0" y="0" width="56" height="28" rx="4" fill="#16a34a" stroke="#0b0d14" strokeWidth="2.5" />
        <rect x="14" y="3" width="12" height="22" fill="#86efac" opacity="0.7" />
      </g>
      {/* Mario corriendo */}
      <g transform="translate(86, 148)">
        <ellipse cx="20" cy="48" rx="26" ry="6" fill="rgba(0,0,0,0.5)" />
        <rect x="12" y="10" width="18" height="20" rx="4" fill="#dc2626" />
        <rect x="7" y="28" width="11" height="20" fill="#1d4ed8" />
        <rect x="24" y="28" width="11" height="20" fill="#1d4ed8" />
        <circle cx="21" cy="4" r="9" fill="#f5cba7" />
        <rect x="5" y="-7" width="32" height="11" rx="5" fill="#dc2626" />
        <circle cx="21" cy="-9" r="4" fill="#f8fafc" />
      </g>
      {/* Luigi en la sombra (figura oscura al fondo derecha) */}
      <g transform="translate(220, 130)" opacity="0.9">
        <path d="M 16 0 C 16 -15, 34 -15, 34 0 L 32 32 L 18 32 Z" fill="#0a0f1e" />
        <rect x="6" y="32" width="10" height="30" fill="#0a0f1e" />
        <rect x="34" y="32" width="10" height="30" fill="#0a0f1e" />
        <circle cx="25" cy="-7" r="10" fill="#0a0f1e" />
        <circle cx="22" cy="-8" r="2" fill="#ef4444" opacity="0.9" />
        <circle cx="29" cy="-8" r="2" fill="#ef4444" opacity="0.9" />
      </g>
      {/* Scanlines ligeras del CRT */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <line key={i} x1="0" y1={i * 30} x2="380" y2={i * 30} stroke="#ffffff" strokeWidth="1" opacity="0.05" />
      ))}
    </g>
  );
};

/* Fondo denso del interior del Barco Fantasma (capa 1) */
const GhostShipBg: React.FC = () => {
  return (
    <g>
      <rect x="0" y="0" width="1080" height="1920" fill="#1a0f0a" />
      <rect x="0" y="0" width="1080" height="720" fill="#0d0806" />
      {/* Tablones verticales del casco */}
      {Array.from({ length: 10 }).map((_, i) => (
        <g key={i}>
          <rect x={i * 108} y="0" width="108" height="1280" fill={i % 2 === 0 ? "#241510" : "#1d100c"} />
          <line x1={i * 108} y1="0" x2={i * 108} y2="1280" stroke="#0a0503" strokeWidth="3" />
          <line x1={i * 108 + 54} y1="40" x2={i * 108 + 54} y2="1280" stroke="#3a2318" strokeWidth="2" opacity="0.5" />
        </g>
      ))}
      {/* Vigas de madera horizontales */}
      <rect x="0" y="440" width="1080" height="54" fill="#331d13" stroke="#0a0503" strokeWidth="4" />
      <rect x="0" y="470" width="1080" height="10" fill="#4a2c1c" />
      <rect x="0" y="1210" width="1080" height="58" fill="#331d13" stroke="#0a0503" strokeWidth="4" />
      <rect x="0" y="1240" width="1080" height="10" fill="#4a2c1c" />
      {/* Ojos de buey (portillos) */}
      {[170, 540, 910].map((px, i) => (
        <g key={i} transform={`translate(${px}, ${i % 2 === 0 ? 290 : 330})`}>
          <circle cx="0" cy="0" r="74" fill="#0a141f" stroke="#5c3a21" strokeWidth="12" />
          <circle cx="0" cy="0" r="66" fill="#0a141f" stroke="#3a2318" strokeWidth="5" />
          <circle cx="0" cy="0" r="58" fill="#0d2033" />
          <path d="M -58 16 Q 0 -4 58 16 L 58 58 L -58 58 Z" fill="#0a1a2a" />
          <circle cx="-16" cy="-16" r="9" fill="#cfe6ff" opacity="0.45" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 70} cy={Math.sin((a * Math.PI) / 180) * 70} r="4" fill="#6b4426" />
          ))}
        </g>
      ))}
      {/* Telarañas en esquinas */}
      <g stroke="#8b7a66" strokeWidth="1.5" fill="none" opacity="0.5">
        <path d="M 0 0 L 120 0 M 0 0 L 60 120 M 0 0 L 0 90" />
        <path d="M 1080 0 L 960 0 M 1080 0 L 1020 120 M 1080 0 L 1080 90" />
        <path d="M 0 440 L 110 440 M 0 440 L 40 360" />
        <path d="M 1080 440 L 970 440 M 1080 440 L 1040 360" />
      </g>
      {/* Suelo de tablones */}
      <rect x="0" y="1280" width="1080" height="640" fill="#170d09" />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1={i * 120} y1="1280" x2={i * 120} y2="1920" stroke="#0a0503" strokeWidth="4" />
      ))}
      <line x1="0" y1="1280" x2="1080" y2="1280" stroke="#3a2318" strokeWidth="6" />
      <line x1="0" y1="1500" x2="1080" y2="1500" stroke="#0a0503" strokeWidth="3" />
      <line x1="0" y1="1700" x2="1080" y2="1700" stroke="#0a0503" strokeWidth="3" />
    </g>
  );
};

export const Scene1PcGhostShip: React.FC = () => {
  const frame = useCurrentFrame();

  const zoom = interpolate(frame, [295, 390], [1, 2.35], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const roomOpacity = interpolate(frame, [300, 385], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shipOpacity = interpolate(frame, [360, 400], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const vortex = interpolate(frame, [560, 681], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const unease = frame >= 180;
  const emotion: "curious" | "unease" = unease ? "unease" : "curious";

  // Polvo fantasmal flotante determinista (primer plano, capa 3).
  const dust = Array.from({ length: 12 }).map((_, k) => {
    const sx = random(k * 17 + 5) * 1080;
    const baseY = random(k * 31 + 11) * 1900;
    const cy = (baseY + frame * 0.5 + k * 160) % 1900;
    const r = 2 + random(k * 7 + 3) * 6;
    const op = 0.15 + 0.2 * (0.5 + 0.5 * Math.sin(frame * 0.16 + k * 2.1));
    return (
      <circle
        key={k}
        cx={sx + Math.sin(frame * 0.1 + k) * 22}
        cy={cy}
        r={r}
        fill="#cfe6ff"
        opacity={op}
      />
    );
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#04050a", overflow: "hidden" }}>
      {/* ===== FASE A/B — Habitación nocturna 1996 + zoom al CRT ===== */}
      <AbsoluteFill
        style={{
          opacity: roomOpacity,
          transform: `scale(${zoom})`,
          transformOrigin: "67% 46%",
        }}
      >
        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          <RetroPcRoomBg
            crtGlowColor={unease ? "#f87171" : "#38bdf8"}
            showCheatOverlay={frame >= 150}
            darknessLevel={unease ? 0.44 : 0.3}
            screenContent={<SmwScreenMini />}
          />
          <HumanBase
            preset="player_96"
            pose="sit_playing_focused"
            emotion={emotion}
            facing="right"
            x={72}
            y={950}
            scale={1.06}
            showChair
            showContactShadow
            rimLightColor={unease ? "#f87171" : "#7dd3fc"}
          />
        </svg>
      </AbsoluteFill>

      {/* ===== FASE C — Interior del Barco Fantasma ===== */}
      <AbsoluteFill style={{ opacity: shipOpacity }}>
        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          <GhostShipBg />
          {/* Plano medio: salida del Barco Fantasma + Mario + Blind Boo (despejando y=1185) */}
          <GhostShipExitRig x={98} y={455} scale={1.26} vortexProgress={vortex} />
          <MarioRig mode="run_narrow" facing="right" x={295} y={850} scale={1.06} />
          <BlindBooRig scale={0.85} x={625} y={915} facing="left" />
          {/* Primer plano: polvo fantasmal */}
          {dust}
        </svg>
        <SmwHudBar top={302} />
        {/* Viñeta CRT ligera del interior */}
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 58%, rgba(2,3,5,0.5) 100%)",
            pointerEvents: "none",
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
