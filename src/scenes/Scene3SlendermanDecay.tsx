import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { HumanBase, HUMAN_VIEWBOX } from "../components/stock/HumanBase";
import {
  SlendermanProxyRig,
  SLENDER_VIEWBOX,
} from "../components/stock/SlendermanProxyRig";
import { TicciTobyRig, TOBY_VIEWBOX } from "../components/stock/TicciTobyRig";
import { TobyBedroomBackdrop } from "../components/stock/TicciTobyProps";

/**
 * Scene3SlendermanDecay (frames globales 1032–1542, 34.40–51.40s).
 *
 *  - Beat 3A (1032–1233): cuarto de Toby y Slenderman bajo el farol.
 *  - Beat 3B (1233–1348): Macro-Zoom 2.4x al rostro liso de Slenderman.
 *  - Beat 3C (1348–1453): lagunas mentales (vendas con Connie) y consulta
 *    psiquiátrica con la Dra. Oliver.
 *  - Beat 3D (1453–1542): pasillo nocturno de pesadilla con Slenderman y
 *    Lyra espectral, y cortina de humo cerrando hacia la cocina.
 */

const FINE_LINES = [0.18, 0.34, 0.46, 0.61, 0.73, 0.85, 0.92];

const BedroomSubscene: React.FC<{ local: number }> = ({ local }) => {
  // Slenderman aparece inmóvil bajo el farol desde streetlightFigureFrame (1117).
  const slenderOpacity = interpolate(local, [85, 102], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Macro-Zoom cinematográfico 1.0 -> 2.4x desde slendermanStaticFrame (1233).
  const macroZoom = interpolate(local, [201, 316], [1, 2.4], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const staticLines = interpolate(local, [220, 316], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${macroZoom})`,
          // Origen: rostro blanco de Slenderman dentro del vano de la ventana.
          transformOrigin: "70.4% 26.5%",
        }}
      >
        <TobyBedroomBackdrop showStreetlightGlow crackedLyraFrame />

        {/* Slenderman bajo el cono de luz del farol, dentro de la ventana */}
        <div
          style={{
            position: "absolute",
            left: 640,
            top: 440,
            opacity: slenderOpacity,
          }}
        >
          <svg
            viewBox={SLENDER_VIEWBOX}
            width={460}
            height={820}
            style={{ overflow: "visible" }}
          >
            <SlendermanProxyRig
              mode="streetlight_watch"
              scale={0.52}
              rimLightColor="#e86a17"
            />
          </svg>
        </div>

        {/* Toby en primer plano izquierdo observando aterrado */}
        <div style={{ position: "absolute", left: 70, top: 780 }}>
          <svg
            viewBox={TOBY_VIEWBOX}
            width={420}
            height={680}
            style={{ overflow: "visible" }}
          >
            <TicciTobyRig
              stage="hospital_civilian"
              action="room_distress"
              facing="right"
              scale={0.95}
              rimLightColor="#60a5fa"
            />
          </svg>
        </div>
      </div>

      {/* Finas líneas horizontales de estética (SIN shake) durante el macro-zoom */}
      {FINE_LINES.map((fy, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: fy * 1920,
            height: 2,
            background: "rgba(226,232,240,0.7)",
            opacity: staticLines * (0.1 + (i % 3) * 0.05),
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

const ConnieSubscene: React.FC<{ local: number }> = ({ local }) => {
  // Viñeta de laguna mental (pulso oscuro de entrada).
  const lapse = interpolate(local, [316, 328, 360], [0.85, 0.35, 0.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0a0d14" }}>
      {/* Interior doméstico nocturno */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #0c111b 0%, #0a0e16 60%, #06080d 100%)",
        }}
      />
      {/* Lámpara cálida */}
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 420,
          width: 240,
          height: 520,
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(245,158,11,0.26), rgba(232,106,23,0.06) 60%, transparent 80%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 520,
          width: 4,
          height: 360,
          background: "#1e293b",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 360,
          left: 490,
          width: 64,
          height: 46,
          background: "#292524",
          borderRadius: "10px 10px 4px 4px",
        }}
      />
      {/* Sofá / sillón silueta */}
      <div
        style={{
          position: "absolute",
          top: 1120,
          left: 120,
          width: 700,
          height: 260,
          background: "#151a24",
          borderRadius: 26,
        }}
      />

      {/* Connie (izquierda, preocupada, mirando hacia Toby) */}
      <div style={{ position: "absolute", left: 130, top: 560 }}>
        <svg
          viewBox={HUMAN_VIEWBOX}
          width={360}
          height={620}
          style={{ overflow: "visible" }}
        >
          <HumanBase
            preset="connie_mom"
            emotion="worried"
            facing="right"
            scale={1.18}
            rimLightColor="#f59e0b"
          />
        </svg>
      </div>

      {/* Toby (derecha, mostrando sus manos vendadas) */}
      <div style={{ position: "absolute", left: 540, top: 640 }}>
        <svg
          viewBox={TOBY_VIEWBOX}
          width={420}
          height={680}
          style={{ overflow: "visible" }}
        >
          <TicciTobyRig
            stage="hospital_civilian"
            action="room_distress"
            facing="left"
            scale={0.92}
            rimLightColor="#f59e0b"
          />
        </svg>
      </div>

      {/* Viñeta de laguna mental oscura */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(3,4,8,0.55) 72%, rgba(2,3,5,0.95) 100%)",
          opacity: lapse,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

const OfficeSubscene: React.FC<{ local: number }> = ({ local }) => {
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0b0e14" }}>
      {/* Consultorio psiquiátrico minimalista vectorial */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #0e131c 0%, #0b0e15 55%, #080a0f 100%)",
        }}
      />
      {/* Estante de expedientes */}
      <div style={{ position: "absolute", top: 380, left: 150, width: 420, height: 22, background: "#241d17" }} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: 406,
            left: 170 + i * 66,
            width: 46,
            height: 150,
            background: i % 2 === 0 ? "#2b3446" : "#3a3026",
            borderRadius: 4,
          }}
        />
      ))}
      {/* Lámpara cálida de escritorio */}
      <div
        style={{
          position: "absolute",
          top: 640,
          left: 760,
          width: 200,
          height: 400,
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(245,158,11,0.24), transparent 70%)",
        }}
      />
      {/* Sillón del paciente */}
      <div
        style={{
          position: "absolute",
          top: 900,
          left: 140,
          width: 360,
          height: 260,
          background: "#1a2a33",
          borderRadius: "40px 40px 20px 20px",
        }}
      />

      {/* Toby sentado (izquierda) */}
      <div style={{ position: "absolute", left: 180, top: 560 }}>
        <svg
          viewBox={TOBY_VIEWBOX}
          width={420}
          height={680}
          style={{ overflow: "visible" }}
        >
          <TicciTobyRig
            stage="hospital_civilian"
            action="room_distress"
            facing="left"
            scale={0.8}
            rimLightColor="#f59e0b"
          />
        </svg>
      </div>

      {/* Dra. Oliver (derecha, tomando notas) */}
      <div style={{ position: "absolute", left: 620, top: 540 }}>
        <svg
          viewBox={HUMAN_VIEWBOX}
          width={360}
          height={620}
          style={{ overflow: "visible" }}
        >
          <HumanBase
            preset="dr_oliver"
            pose="hold_clipboard_pen"
            emotion="worried"
            facing="left"
            scale={1.2}
            rimLightColor="#f59e0b"
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

const HallwaySubscene: React.FC<{ local: number }> = ({ local }) => {
  // Avance de Lyra espectral hacia cámara.
  const lyraProg = interpolate(local, [421, 470], [0.25, 0.95], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lyraScale = 0.7 + lyraProg * 0.6;
  const lyraY = 520 + lyraProg * 420;

  // Cortina de humo oscuro cerrando hacia la cocina (1520–1542).
  const smoke = interpolate(local, [488, 509], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#05070b" }}>
      {/* Pasillo oscuro en perspectiva 2.5D */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #0a0d14 0%, #080a10 52%, #06080d 100%)",
        }}
      />
      {/* Punto de fuga central */}
      <div
        style={{
          position: "absolute",
          top: 560,
          left: 540,
          width: 8,
          height: 8,
          borderRadius: 4,
          background: "#141a26",
        }}
      />
      {/* Paredes y suelo convergentes */}
      <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <path d="M 0 620 L 532 560 L 548 560 L 1080 620 L 1080 1920 L 0 1920 Z" fill="#0d1018" />
        <path d="M 0 620 L 532 560 L 548 560 L 1080 620 L 1080 760 L 0 760 Z" fill="#131826" />
        <path d="M 0 1920 L 532 560 L 548 560 L 1080 1920 Z" fill="#080a0f" />
        {/* Puertas sombrías laterales */}
        <rect x="120" y="720" width="180" height="360" rx="6" fill="#10141d" stroke="#1b2330" strokeWidth="4" />
        <rect x="760" y="760" width="200" height="380" rx="6" fill="#0e121a" stroke="#1b2330" strokeWidth="4" />
        <rect x="230" y="1120" width="240" height="460" rx="6" fill="#0b0e15" stroke="#141a24" strokeWidth="3" />
        <rect x="620" y="1180" width="250" height="440" rx="6" fill="#0b0e15" stroke="#141a24" strokeWidth="3" />
      </svg>

      {/* Neblina gris-azul en el piso */}
      {[0.32, 0.5, 0.68, 0.82].map((fy, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            bottom: 80 + i * 60,
            left: 160 + i * 60,
            width: 760 - i * 120,
            height: 140,
            background:
              "radial-gradient(ellipse at center, rgba(120,140,170,0.10), transparent 70%)",
            filter: "blur(10px)",
          }}
        />
      ))}

      {/* Slenderman alzándose al fondo */}
      <div style={{ position: "absolute", left: 380, top: 220 }}>
        <svg
          viewBox={SLENDER_VIEWBOX}
          width={460}
          height={820}
          style={{ overflow: "visible" }}
        >
          <SlendermanProxyRig
            mode="nightmare_tower"
            scale={0.42}
            rimLightColor="#64748b"
          />
        </svg>
      </div>

      {/* Lyra espectral avanzando en plano medio hacia cámara */}
      <div
        style={{
          position: "absolute",
          left: 340,
          top: lyraY,
          transform: `scale(${lyraScale})`,
          transformOrigin: "50% 100%",
        }}
      >
        <svg
          viewBox={HUMAN_VIEWBOX}
          width={360}
          height={620}
          style={{ overflow: "visible" }}
        >
          <HumanBase
            preset="lyra_sister"
            pose="spectral_reach"
            spectral
            scale={1}
            showContactShadow={false}
          />
        </svg>
      </div>

      {/* Cortina de humo oscuro cerrando hacia la cocina */}
      {smoke > 0.004 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(3,4,7,0.0) 0%, rgba(3,4,7,0.55) 42%, rgba(2,3,5,0.96) 78%)",
            opacity: smoke,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export const Scene3SlendermanDecay: React.FC = () => {
  const local = useCurrentFrame();

  if (local < 316) {
    return <BedroomSubscene local={local} />;
  }
  if (local < 372) {
    return <ConnieSubscene local={local} />;
  }
  if (local < 421) {
    return <OfficeSubscene local={local} />;
  }
  return <HallwaySubscene local={local} />;
};
