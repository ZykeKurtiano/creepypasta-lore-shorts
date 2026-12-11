import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { SCENES } from "../data/episodeConfig";

/**
 * SceneTransitions v11 — Transiciones limpias ancladas a objetos (SIN SHAKE).
 *
 * Cada corte de `SCENES` se cubre con un recurso físico motivado:
 *   1005  FogBankWipe      → banco de niebla gris volumétrico cruzando el encuadre.
 *   1308  BrowserZoomWipe  → cortinilla de ventana web 2010 (foro).
 *   1593  BrowserZoomWipe  → cortinilla de cambio a archivo / livestream.
 *   1863  LavaFlashWipe    → destello cálido anaranjado hacia los changelogs.
 *   2181  FogBankWipe      → niebla fría cubriendo la pantalla.
 *   2502  MistyDarkFade    → fundido suave a oscuridad brumosa.
 *
 * Todo el movimiento deriva de `useCurrentFrame()` + `interpolate()`.
 * Cero `translate(sin/cos)` continuo, cero rotaciones oscilatorias.
 */

const HALF = 14;

interface Mix {
  t: number;
  a: number;
}

/** t = avance 0..1 dentro de la ventana del corte; a = envolvente de opacidad. */
const mixAt = (frame: number, cut: number, half = HALF): Mix => {
  const t = interpolate(frame, [cut - half, cut + half], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const a = interpolate(
    frame,
    [cut - half, cut - half + 5, cut + half - 5, cut + half],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  return { t, a };
};

/* ============================================================================
 * 1. FogBankWipe — bancos de niebla gris volumétricos cruzando el encuadre
 * ========================================================================== */

const FogBankWipe: React.FC<Mix> = ({ t, a }) => {
  const bands = [0, 1, 2, 3, 4, 5];
  return (
    <AbsoluteFill style={{ opacity: a, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(148,163,184,0.12) 0%, rgba(203,213,225,0.44) 46%, rgba(71,85,105,0.34) 100%)",
        }}
      />
      {bands.map((k) => {
        const forward = k % 2 === 0;
        const x = forward
          ? interpolate(t, [0, 1], [-1500 - k * 150, 1180 + k * 180])
          : interpolate(t, [0, 1], [1420 + k * 160, -1260 - k * 150]);
        const top = 90 + k * 292 - (k % 2) * 64;
        const width = 920 + (k % 4) * 210;
        const height = 430 + (k % 3) * 150;
        return (
          <div
            key={k}
            style={{
              position: "absolute",
              left: x,
              top,
              width,
              height,
              background:
                "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(226,232,240,0.92) 0%, rgba(203,213,225,0.56) 45%, rgba(148,163,184,0) 78%)",
              filter: "blur(28px)",
              opacity: 0.52 + (k % 3) * 0.13,
            }}
          />
        );
      })}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 56%, rgba(226,232,240,0.24) 0%, rgba(15,23,42,0.5) 82%)",
        }}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 2. BrowserZoomWipe — cortinilla oscura de ventana web 2010
 * ========================================================================== */

const BrowserZoomWipe: React.FC<Mix & { accent?: string; label?: string }> = ({
  a,
  accent = "#38bdf8",
  label = "http://minecraftforum.net/viewtopic.php?f=3&t=201008",
}) => {
  const offset = (1 - a) * 1010;
  const dot = (bg: string) => (
    <div
      style={{
        width: 18,
        height: 18,
        borderRadius: 9,
        background: bg,
        marginRight: 12,
      }}
    />
  );

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Mitad superior: barra de título + barra de direcciones */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 962,
          transform: `translateY(${-offset}px)`,
          background: "linear-gradient(180deg, #070b12 0%, #0d1420 100%)",
          borderBottom: `2px solid ${accent}44`,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 70% 45% at 50% 100%, rgba(56,189,248,0.14), rgba(7,11,18,0) 72%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: 66,
            background: "#111a28",
            borderBottom: "1px solid #1f2b3d",
            display: "flex",
            alignItems: "center",
            paddingLeft: 30,
          }}
        >
          {dot("#ef4444")}
          {dot("#eab308")}
          {dot("#22c55e")}
          <div
            style={{
              marginLeft: 26,
              flex: 1,
              marginRight: 40,
              height: 34,
              borderRadius: 6,
              background: "#0b1019",
              border: "1px solid #27364b",
              color: "#94a3b8",
              fontFamily: "monospace",
              fontSize: 17,
              lineHeight: "34px",
              paddingLeft: 16,
              overflow: "hidden",
              whiteSpace: "nowrap",
            }}
          >
            {label}
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 84,
            right: 84,
            bottom: 30,
            height: 3,
            background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
            opacity: 0.85,
          }}
        />
      </div>

      {/* Mitad inferior: barra de estado / taskbar 2010 */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 962,
          transform: `translateY(${offset}px)`,
          background: "linear-gradient(0deg, #060a11 0%, #0c1320 100%)",
          borderTop: `2px solid ${accent}44`,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(56,189,248,0.12), rgba(6,10,17,0) 72%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 58,
            background: "#101827",
            borderTop: "1px solid #1f2b3d",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingInline: 32,
            color: "#7c8ea6",
            fontFamily: "monospace",
            fontSize: 16,
          }}
        >
          <span>start</span>
          <span>MC FORUMS — 02:14 AM</span>
        </div>
        <div
          style={{
            position: "absolute",
            left: 84,
            right: 84,
            top: 30,
            height: 3,
            background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
            opacity: 0.85,
          }}
        />
      </div>

      {/* Costura luminosa del cierre */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 958,
          height: 4,
          background: accent,
          opacity: a * 0.9,
          boxShadow: `0 0 26px ${accent}`,
        }}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 3. LavaFlashWipe — destello cálido anaranjado con brasas ascendentes
 * ========================================================================== */

const LavaFlashWipe: React.FC<Mix> = ({ t, a }) => {
  const embers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
  return (
    <AbsoluteFill
      style={{ opacity: a, overflow: "hidden", mixBlendMode: "screen" }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 86% 58% at 50% 80%, rgba(251,146,60,0.88) 0%, rgba(220,38,38,0.4) 45%, rgba(15,23,42,0) 82%)",
        }}
      />
      {embers.map((k) => {
        const seed = random(k * 31 + 7);
        const rise = 0.7 + random(k * 17 + 3) * 0.6;
        const x = 90 + seed * 900 + Math.sin((t + seed) * Math.PI * 2) * 26;
        const y = interpolate(t, [0, 1], [1540 - seed * 620, 430 - seed * 260]);
        const size = 5 + random(k * 13 + 5) * 9;
        return (
          <div
            key={k}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size * rise,
              background: "#fed7aa",
              boxShadow: "0 0 14px #fb923c",
              opacity: 0.35 + random(k * 7 + 11) * 0.45,
            }}
          />
        );
      })}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 40%, rgba(24,10,4,0.55) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 4. MistyDarkFade — fundido suave a oscuridad brumosa
 * ========================================================================== */

const MistyDarkFade: React.FC<Mix> = ({ t, a }) => {
  const wisps = [0, 1, 2, 3, 4];
  return (
    <AbsoluteFill style={{ opacity: a, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(4,7,12,0.94) 0%, rgba(10,16,26,0.97) 55%, rgba(3,5,9,0.98) 100%)",
        }}
      />
      {wisps.map((k) => {
        const forward = k % 2 === 0;
        const x = forward
          ? interpolate(t, [0, 1], [-620 - k * 120, 640 + k * 150])
          : interpolate(t, [0, 1], [720 + k * 140, -680 - k * 130]);
        return (
          <div
            key={k}
            style={{
              position: "absolute",
              left: x,
              top: 240 + k * 320,
              width: 760,
              height: 400,
              background:
                "radial-gradient(ellipse 58% 48% at 50% 50%, rgba(148,163,184,0.24) 0%, rgba(100,116,139,0.1) 48%, rgba(15,23,42,0) 80%)",
              filter: "blur(34px)",
              opacity: 0.6,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * Maestro
 * ========================================================================== */

export const SceneTransitions: React.FC = () => {
  const frame = useCurrentFrame();

  const cut1 = mixAt(frame, SCENES.scene1.end);
  const cut2 = mixAt(frame, SCENES.scene2.end);
  const cut3 = mixAt(frame, SCENES.scene3.end);
  const cut4 = mixAt(frame, SCENES.scene4.end);
  const cut5 = mixAt(frame, SCENES.scene5.end);
  const cut6 = mixAt(frame, SCENES.scene6.end);

  return (
    <AbsoluteFill style={{ zIndex: 40, pointerEvents: "none" }}>
      {cut1.a > 0.002 ? <FogBankWipe {...cut1} /> : null}
      {cut2.a > 0.002 ? (
        <BrowserZoomWipe
          {...cut2}
          accent="#38bdf8"
          label="http://minecraftforum.net/viewtopic.php?f=3&t=201008"
        />
      ) : null}
      {cut3.a > 0.002 ? (
        <BrowserZoomWipe
          {...cut3}
          accent="#f97316"
          label="file:///D:/2010/livestream/brocraft_session_03.avi"
        />
      ) : null}
      {cut4.a > 0.002 ? <LavaFlashWipe {...cut4} /> : null}
      {cut5.a > 0.002 ? <FogBankWipe {...cut5} /> : null}
      {cut6.a > 0.002 ? <MistyDarkFade {...cut6} /> : null}
    </AbsoluteFill>
  );
};
