import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { HumanBase } from "../components/stock/HumanBase";
import { RakeRig } from "../components/stock/RakeRig";
import { DigitalVoiceRecorder } from "../components/stock/RakeProps";
import { FONT_MONO, FONT_SANS, SafeCentered } from "../components/SafeZone";

/**
 * Scene4FamilyRecorder (frames 1089–1605, 36.30–53.50s) — Caso de la Familia
 * y Grabadora Nocturna.
 *
 * Sub-bloque A (local 0–325): pasillo nocturno 100% vectorial con puerta de
 * dormitorio abierta que lanza un haz triangular de luz fría (#7e96b8) sobre
 * las tablas de madera (floorY = 1480). La madre (recoil_panic) está apoyada
 * en el piso izquierdo; The Rake (stalk_low) se acerca desde la puerta
 * (0–248, cota "30 CM" en 160–248) y cruza velozmente con destello carmesí
 * contenido (248–325). SIN shake.
 *
 * Sub-bloque B (local 325–516): corte limpio a escritorio nocturno. La madre
 * (sweater, hold_recorder, exhausted) sostiene la DigitalVoiceRecorder frente
 * a su pecho; de 365–485 hay un zoom cinematográfico suave (1.0 → 1.75) hacia
 * la grabadora mientras aparece un panel de espectrograma "AUDIO LOG · 03:41 AM"
 * en zona segura superior (top:345) con la cita afirmativa "SOY EL RASTRILLO" (410–516)
 * y un Waveform Dive limpio hacia Escena 5 (494–516).
 */

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ============================ Sub-bloque A ============================ */

/** Fondo vectorial del pasillo nocturno (puerta abierta + haz de luz fría). */
const HallwayBackdrop: React.FC = () => (
  <svg
    width="1080"
    height="1920"
    viewBox="0 0 1080 1920"
    style={{ position: "absolute", inset: 0 }}
  >
    <defs>
      <linearGradient id="s4-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#05070C" />
        <stop offset="70%" stopColor="#0A0E16" />
        <stop offset="100%" stopColor="#0A0E16" />
      </linearGradient>
      <linearGradient id="s4-door" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#A8C2E0" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#7E96B8" stopOpacity="0.55" />
      </linearGradient>
      <linearGradient id="s4-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#241A10" />
        <stop offset="100%" stopColor="#0A0E16" />
      </linearGradient>
    </defs>

    {/* Pared en perspectiva */}
    <rect x="0" y="0" width="1080" height="1480" fill="url(#s4-wall)" />
    <path d="M 300 700 L 60 1480" stroke="#0E1726" strokeWidth="4" opacity="0.5" />
    <path d="M 780 700 L 1020 1480" stroke="#0E1726" strokeWidth="4" opacity="0.5" />
    <path d="M 540 640 L 540 1480" stroke="#0E1726" strokeWidth="3" opacity="0.35" />
    <line x1="0" y1="1480" x2="1080" y2="1480" stroke="#7E96B8" strokeWidth="2" opacity="0.22" />

    {/* Puerta del dormitorio abierta (derecha) */}
    <rect x="700" y="600" width="220" height="780" fill="url(#s4-door)" />
    <rect x="700" y="600" width="220" height="780" fill="none" stroke="#05070C" strokeWidth="8" />
    <path d="M 700 600 L 640 620 L 640 1390 L 700 1380 Z" fill="#0C1420" stroke="#05070C" strokeWidth="4" />

    {/* Haz triangular de luz fría sobre el piso */}
    <polygon points="700,1380 940,1380 1080,1920 330,1920" fill="#7E96B8" opacity="0.1" style={{ mixBlendMode: "screen" }} />
    <polygon points="740,1380 900,1380 980,1920 430,1920" fill="#7E96B8" opacity="0.08" style={{ mixBlendMode: "screen" }} />

    {/* Piso de madera */}
    <rect x="0" y="1480" width="1080" height="440" fill="url(#s4-floor)" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <line key={i} x1="0" y1={1530 + i * 68} x2="1080" y2={1530 + i * 68} stroke="#0A0705" strokeWidth="2.5" opacity="0.5" />
    ))}
    {[150, 320, 470, 610, 760, 900].map((x, i) => (
      <line key={i} x1={x} y1="1480" x2={x + (i % 2 ? -18 : 22)} y2="1920" stroke="#120C08" strokeWidth="3" opacity="0.4" />
    ))}
  </svg>
);

const HallwayFrame: React.FC = () => {
  const frame = useCurrentFrame();

  // The Rake se acerca desde la puerta (derecha) hacia la madre (izquierda).
  const rakeX =
    frame < 248
      ? interpolate(frame, [0, 248], [820, 500], {
          easing: Easing.inOut(Easing.cubic),
          ...CLAMP,
        })
      : interpolate(frame, [248, 325], [500, 150], {
          easing: Easing.inOut(Easing.cubic),
          ...CLAMP,
        });

  // Destello carmesí contenido al cruzar (248–325).
  const flash = interpolate(frame, [248, 268, 300, 325], [0, 0.42, 0.28, 0], {
    ...CLAMP,
  });

  // Sello del caso (visible solo local < 318).
  const seal =
    interpolate(frame, [0, 18], [0, 1], { ...CLAMP }) *
    interpolate(frame, [300, 318], [1, 0], { ...CLAMP });

  // Cota cinética "30 CM" (160–248).
  const cm = interpolate(frame, [160, 174, 234, 248], [0, 1, 1, 0], { ...CLAMP });

  // Empuje sutil de cámara (sin shake).
  const push = 1 + 0.05 * interpolate(frame, [0, 325], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    ...CLAMP,
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${push.toFixed(4)})`,
          transformOrigin: "50% 50%",
        }}
      >
        <HallwayBackdrop />

        {/* Madre en pánico, firme sobre el piso izquierdo */}
        <HumanBase
          variant="mother"
          outfit="pajama"
          pose="recoil_panic"
          emotion="panic"
          facing="right"
          rimColor="#7E96B8"
          idPrefix="s4-mother"
          style={{
            position: "absolute",
            left: 270,
            top: 980,
            width: 300,
            height: (300 * 640) / 360,
          }}
        />

        {/* The Rake acercándose desde la puerta */}
        <RakeRig
          mode="stalk_low"
          facing="left"
          rimColor="#7E96B8"
          eyeGlint={0.7}
          idPrefix="s4-rake"
          style={{
            position: "absolute",
            left: rakeX,
            top: 1120,
            width: 360,
            height: (360 * 460) / 420,
          }}
        />

        {/* Destello carmesí contenido */}
        <AbsoluteFill
          style={{ background: "#A11C2C", opacity: flash, mixBlendMode: "screen" }}
        />

        {/* Sello discreto en zona segura superior */}
        <div style={{ opacity: seal, pointerEvents: "none" }}>
          <SafeCentered top={345} zIndex={6}>
            <div
              style={{
                display: "inline-block",
                fontFamily: FONT_MONO,
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: 4,
                color: "#C99B63",
                border: "1px solid rgba(201,155,99,0.5)",
                borderRadius: 8,
                padding: "10px 22px",
                background: "rgba(5,7,12,0.55)",
                textShadow: "0 2px 10px rgba(0,0,0,0.9)",
              }}
            >
              CASO NIAGARA · 2003
            </div>
          </SafeCentered>
        </div>

        {/* Cota cinética 30 CM */}
        <div style={{ opacity: cm, position: "absolute", left: 400, top: 950, pointerEvents: "none" }}>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontWeight: 800,
              fontSize: 34,
              letterSpacing: 2,
              color: "#FDE047",
              textShadow: "0 0 18px rgba(253,224,71,0.5), 0 2px 10px rgba(0,0,0,0.9)",
            }}
          >
            30 CM
          </div>
          <svg width="220" height="110" viewBox="0 0 220 110" style={{ overflow: "visible" }}>
            <line x1="60" y1="14" x2="40" y2="100" stroke="rgba(253,224,71,0.7)" strokeWidth="2" />
            <line x1="150" y1="14" x2="172" y2="100" stroke="rgba(253,224,71,0.7)" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================ Sub-bloque B ============================ */

/** Pared + lámpara tenue del escritorio nocturno. */
const RecorderWall: React.FC = () => (
  <svg
    width="1080"
    height="1920"
    viewBox="0 0 1080 1920"
    style={{ position: "absolute", inset: 0 }}
  >
    <defs>
      <linearGradient id="s4b-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#05070C" />
        <stop offset="70%" stopColor="#0A0E16" />
        <stop offset="100%" stopColor="#0A0E16" />
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="1080" height="1920" fill="url(#s4b-wall)" />
    {/* Lámpara tenue (derecha) */}
    <rect x="860" y="760" width="16" height="300" fill="#0E1726" stroke="#05070C" strokeWidth="3" />
    <path d="M 830 760 L 906 760 L 926 812 L 810 812 Z" fill="#1B2434" stroke="#05070C" strokeWidth="3" />
    <ellipse cx="868" cy="814" rx="58" ry="12" fill="#C99B63" opacity="0.4" />
    {/* Cono cálido tenue */}
    <polygon points="790,814 950,814 1080,1560 660,1560" fill="#C99B63" opacity="0.06" style={{ mixBlendMode: "screen" }} />
  </svg>
);

/** Mesa del escritorio (capa frontal que ancla a la madre). */
const RecorderDesk: React.FC = () => (
  <svg
    width="1080"
    height="1920"
    viewBox="0 0 1080 1920"
    style={{ position: "absolute", inset: 0 }}
  >
    <defs>
      <linearGradient id="s4b-desk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1B130E" />
        <stop offset="100%" stopColor="#0A0E16" />
      </linearGradient>
    </defs>
    <rect x="0" y="1180" width="1080" height="90" fill="url(#s4b-desk)" stroke="#05070C" strokeWidth="3" />
    <rect x="0" y="1270" width="1080" height="180" fill="#120E18" />
    <line x1="0" y1="1180" x2="1080" y2="1180" stroke="#C99B63" strokeWidth="2" opacity="0.3" />
  </svg>
);

/** Panel de espectrograma vectorial minimalista en zona segura superior. */
const SpectrogramHud: React.FC = () => {
  const frame = useCurrentFrame();
  const panelOp = interpolate(frame, [365, 380], [0, 1], { ...CLAMP });
  const quoteOp = interpolate(frame, [410, 424], [0, 1], { ...CLAMP });

  const bars = Array.from({ length: 26 }, (_, i) => {
    const h =
      8 +
      34 *
        Math.abs(
          Math.sin(frame * 0.35 + i * 0.55) * Math.cos(frame * 0.16 - i * 0.3)
        );
    return Math.min(44, Math.max(6, h));
  });

  return (
    <div style={{ opacity: panelOp, position: "absolute", top: 0, left: 0, right: 0, pointerEvents: "none" }}>
      <SafeCentered top={345} zIndex={8}>
        <div
          style={{
            background: "rgba(4,5,7,0.88)",
            border: "1px solid rgba(220,38,38,0.35)",
            borderRadius: 14,
            padding: "14px 22px 16px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 20, letterSpacing: 3, color: "#F2EFE9", fontWeight: 700 }}>
              AUDIO LOG · 03:41 AM
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 13, letterSpacing: 2, color: "#DC2626", fontWeight: 700 }}>
              ● REC
            </span>
          </div>
          <svg width="100%" height="52" viewBox="0 0 600 52" preserveAspectRatio="none" style={{ marginTop: 8 }}>
            {bars.map((h, i) => (
              <rect
                key={i}
                x={i * (600 / 26)}
                y={26 - h / 2}
                width={600 / 26 - 3}
                height={h}
                rx={2}
                fill="#DC2626"
              />
            ))}
          </svg>
          <div
            style={{
              marginTop: 10,
              opacity: quoteOp,
              textAlign: "center",
              fontFamily: FONT_SANS,
              fontWeight: 900,
              fontSize: 46,
              letterSpacing: 1,
              color: "#F2EFE9",
              textShadow: "0 0 26px rgba(220,38,38,0.55)",
            }}
          >
            SOY EL RASTRILLO
          </div>
        </div>
      </SafeCentered>
    </div>
  );
};

/** Waveform Dive limpio: expansión fluida de anillos de onda hacia Escena 5. */
const WaveDiveRings: React.FC = () => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [494, 516], [0, 1], { ...CLAMP });
  if (t <= 0) {
    return null;
  }
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {[0, 1, 2, 3, 4].map((k) => {
        const rr = interpolate(t, [0, 1], [60 + k * 30, 900 + k * 160], {
          easing: Easing.in(Easing.cubic),
        });
        const o = (1 - t) * (0.6 - k * 0.1);
        return (
          <div
            key={k}
            style={{
              position: "absolute",
              left: "50%",
              top: 1008,
              width: rr * 2,
              height: rr * 2,
              transform: "translate(-50%,-50%)",
              borderRadius: "50%",
              border: `3px solid ${k % 2 === 0 ? "rgba(34,211,238,0.7)" : "rgba(220,38,38,0.7)"}`,
              opacity: Math.max(0, o),
              filter: "blur(0.5px)",
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 1008,
          width: 120,
          height: 120,
          transform: `translate(-50%,-50%) scale(${(1 + t * 1.6).toFixed(3)})`,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(200,245,255,0.8), rgba(34,211,238,0.35) 55%, transparent 75%)",
          opacity: 1 - t,
        }}
      />
    </AbsoluteFill>
  );
};

const RecorderFrame: React.FC = () => {
  const frame = useCurrentFrame();

  const zoomK = interpolate(frame, [365, 485], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    ...CLAMP,
  });
  const scale = 1 + 0.75 * zoomK;
  const wave = interpolate(frame, [325, 406], [0.25, 0.95], { ...CLAMP });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${scale.toFixed(4)})`,
          transformOrigin: "540px 1008px",
        }}
      >
        <RecorderWall />
        <HumanBase
          variant="mother"
          outfit="sweater"
          pose="hold_recorder"
          emotion="exhausted"
          facing="right"
          rimColor="#7E96B8"
          idPrefix="s4-mother2"
          style={{
            position: "absolute",
            left: 220,
            top: 560,
            width: 640,
            height: (640 * 640) / 360,
          }}
        />
        <DigitalVoiceRecorder
          waveIntensity={wave}
          showQuote={false}
          localFrame={frame}
          style={{ position: "absolute", left: 470, top: 900, width: 140, height: 216 }}
        />
        <RecorderDesk />
      </div>

      <SpectrogramHud />
      <WaveDiveRings />
    </AbsoluteFill>
  );
};

export const Scene4FamilyRecorder: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 325) {
    return <HallwayFrame />;
  }
  return <RecorderFrame />;
};
