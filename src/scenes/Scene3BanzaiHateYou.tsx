import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import {
  BloodTextBanner,
  CastleCorridorBlocks,
  SmwHudBar,
} from "../components/stock/SmwHorrorProps";
import { MarioRig } from "../components/stock/MarioLuigiHorrorRigs";
import {
  BleedingBanzaiBillRig,
  FuriousGiantBooRig,
} from "../components/stock/SmwCursedEnemiesRigs";

/**
 * Scene3BanzaiHateYou — Escena 3 (frames globales 1037..1476, local 0..439).
 *
 *  0..135 : Banzai Bill gigante sangrante irrumpe desde la derecha; Mario
 *           cambia a star_invincible en 118 y la destruye en 130 con un
 *           destello cálido-azul y lluvia de chispas vectoriales.
 * 140..280 : Cartel sangriento "I HATE YOU" mientras Mario corre invencible.
 * 250..439 : Dos FuriousGiantBooRig persiguen a Mario; en 315 el cartel
 *           cambia a "WHY WON'T YOU DIE?!".
 */

/* Fondo de cámara de fortaleza oscura (pilares, bloques rotos, grietas) */
const FortressBg: React.FC = () => {
  return (
    <g>
      <defs>
        <radialGradient id="fortressFog" cx="50%" cy="42%" r="70%">
          <stop offset="0%" stopColor="#1e1530" stopOpacity="0.35" />
          <stop offset="55%" stopColor="#3a0d14" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#05030a" stopOpacity="0.55" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1080" height="1920" fill="#0a0610" />
      {/* Niebla roja-azul profunda */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#fortressFog)" />
      {/* Pilares de piedra */}
      {[60, 300, 560, 820, 1020].map((px, i) => (
        <g key={i}>
          <rect x={px - 34} y="220" width="68" height="820" fill="#241a28" stroke="#0a050c" strokeWidth="3" />
          <rect x={px - 46} y="200" width="92" height="28" fill="#35242e" stroke="#0a050c" strokeWidth="3" />
          <path d={`M ${px - 34} 320 L ${px} 300 L ${px + 34} 320 M ${px - 34} 560 L ${px} 540 L ${px + 34} 560`} stroke="#0a050c" strokeWidth="3" fill="none" />
        </g>
      ))}
      {/* Bloques rotos */}
      <rect x="180" y="1180" width="120" height="90" fill="#2a1f2e" stroke="#0a050c" strokeWidth="3" transform="rotate(-8 240 1225)" />
      <rect x="800" y="1160" width="90" height="70" fill="#221a28" stroke="#0a050c" strokeWidth="3" transform="rotate(9 845 1195)" />
      {/* Grietas en las paredes */}
      <path d="M 520 760 L 560 830 L 540 900 M 640 700 L 600 780 M 900 500 L 930 580" stroke="#0a050c" strokeWidth="4" fill="none" />
    </g>
  );
};

export const Scene3BanzaiHateYou: React.FC = () => {
  const frame = useCurrentFrame();

  // Mario: run_narrow hasta 118, luego star_invincible.
  const marioMode: "run_narrow" | "star_invincible" =
    frame < 118 ? "run_narrow" : "star_invincible";

  // Mario se mantiene a la izquierda durante el ataque y luego corre a la derecha.
  const marioX =
    frame < 135
      ? 300
      : interpolate(frame, [135, 439], [300, 760], {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // Banzai Bill irrumpe desde la derecha y es destruida en el frame 130.
  const banzaiX = interpolate(frame, [0, 130], [1200, 520], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const banzaiOpacity =
    frame < 130
      ? 1
      : interpolate(frame, [130, 136], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // Destello cálido-azul del impacto (frame 130).
  const impactFlash = interpolate(frame, [130, 133, 142], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Carteles sangrientos.
  const showIHateYou = frame >= 140 && frame < 315;
  const showWhy = frame >= 315;

  // Dos Boos gigantes persiguiendo a Mario desde la izquierda/arriba.
  const boo1Op = interpolate(frame, [250, 258], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const boo2Op = interpolate(frame, [270, 278], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const boo1X = interpolate(frame, [250, 400], [-260, 420], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const boo2X = interpolate(frame, [270, 420], [-170, 640], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Lluvia de chispas vectoriales deterministas tras la destrucción.
  const sparks = Array.from({ length: 36 }).map((_, k) => {
    const age = frame - 130;
    if (age < 0) {
      return null;
    }
    const ang = random(k * 47 + 3) * Math.PI * 2;
    const speed = 4 + random(k * 13 + 9) * 12;
    const life = 22 + random(k * 7 + 5) * 20;
    if (age > life) {
      return null;
    }
    const dist = speed * age;
    const sx = 580 + Math.cos(ang) * dist;
    const sy = 700 + Math.sin(ang) * dist - age * 1.2;
    const op = 1 - age / life;
    const col = k % 3 === 0 ? "#fde047" : k % 3 === 1 ? "#7dd3fc" : "#ffffff";
    const r = 3 + random(k * 11 + 2) * 4;
    return <circle key={k} cx={sx} cy={sy} r={r} fill={col} opacity={op} />;
  });

  // Chispas de estrella azul-blancas volando (primer plano).
  const starSparks = Array.from({ length: 10 }).map((_, k) => {
    const sx = random(k * 23 + 4) * 1080;
    const baseY = random(k * 41 + 7) * 1900;
    const cy = (baseY + frame * 0.9 + k * 180) % 1900;
    const r = 2 + random(k * 9 + 1) * 3;
    const op = 0.4 + 0.5 * (0.5 + 0.5 * Math.sin(frame * 0.22 + k * 1.9));
    return (
      <circle
        key={k}
        cx={sx + Math.sin(frame * 0.13 + k) * 26}
        cy={cy}
        r={r}
        fill={k % 2 === 0 ? "#e0f2fe" : "#38bdf8"}
        opacity={op}
      />
    );
  });

  // Gotas de sangre cayendo (primer plano).
  const bloodDrops = Array.from({ length: 5 }).map((_, k) => {
    const dx = 130 + k * 200;
    const phase = (frame * 4 + k * 55) % 190;
    const dy = Math.min(phase, 170);
    const op = phase < 170 ? 0.85 : 0;
    return (
      <path
        key={k}
        d={`M ${dx - 4} ${240 + dy} Q ${dx} ${240 + dy + 16} ${dx + 4} ${240 + dy} Z`}
        fill="#dc2626"
        opacity={op}
      />
    );
  });

  // Humo espectral azulado.
  const smoke = Array.from({ length: 3 }).map((_, k) => {
    const sx = 200 + k * 340;
    const rise = (frame * 0.6 + k * 300) % 1900;
    const cy = 1900 - rise;
    return (
      <ellipse
        key={k}
        cx={sx + Math.sin(frame * 0.08 + k * 2) * 40}
        cy={cy}
        rx={60 + k * 22}
        ry={26 + k * 8}
        fill="#1e3a8a"
        opacity={0.1 + 0.12 * (1 - rise / 1900)}
      />
    );
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0610", overflow: "hidden" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <FortressBg />
        {/* Suelo de bloques ensangrentado */}
        <CastleCorridorBlocks x={0} y={1040} width={1080} rows={2} bloody />

        {/* Humo espectral (tras los personajes) */}
        {smoke}

        {/* Banzai Bill gigante sangrante */}
        {frame < 136 && (
          <g opacity={banzaiOpacity}>
            <BleedingBanzaiBillRig scale={1.55} x={banzaiX} y={470} />
          </g>
        )}

        {/* Mario */}
        <MarioRig mode={marioMode} facing="right" x={marioX} y={736} scale={1} />

        {/* Dos Boos gigantes furiosos (debajo de WHY WON'T YOU DIE?!) */}
        <g opacity={boo1Op}>
          <FuriousGiantBooRig scale={1.02} x={boo1X - 90} y={515} facing="right" />
        </g>
        <g opacity={boo2Op}>
          <FuriousGiantBooRig scale={0.92} x={boo2X - 110} y={625} facing="right" />
        </g>

        {/* Chispas de impacto + chispas de estrella */}
        {sparks}
        {starSparks}

        {/* Gotas de sangre */}
        {bloodDrops}
      </svg>

      {/* HUD */}
      <SmwHudBar top={302} reserveItem="star" time="000" cursedTint />

      {/* Carteles sangrientos */}
      {showIHateYou && (
        <BloodTextBanner text="I HATE YOU" top={425} fontSize={86} dripping />
      )}
      {showWhy && (
        <BloodTextBanner text="WHY WON'T YOU DIE?!" top={420} fontSize={62} dripping />
      )}

      {/* Destello cálido-azul del impacto */}
      {impactFlash > 0.01 && (
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              left: 580,
              top: 700,
              transform: "translate(-50%, -50%)",
              width: 520,
              height: 520,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(224,242,254,0.9), rgba(59,130,246,0.42) 42%, transparent 72%)",
              opacity: impactFlash,
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
