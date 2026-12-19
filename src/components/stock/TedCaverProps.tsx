import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

/**
 * TedCaverProps.tsx — Props Físicos v12, Web Angelfire 2001, Kodak Chaos->Snap,
 * Teléfono de Campo + Glow Stick y Tarjeta CTA YouTube (Anecdo-Pastas).
 */

export interface Angelfire2001SiteCardProps {
  /** Fecha mostrada en el contador del diario (p. ej. "23 MAR 2001" o "28 ABR 2001") */
  dateLabel?: string;
  /** Modo final con nota parpadeando y contador de años sin actualizaciones */
  finalUpdateMode?: boolean;
  /** Año mostrado en el contador (p. ej. 2001 -> 2026) */
  yearCounter?: number;
  /** Escala y posición opcional */
  width?: number;
  frameOverride?: number;
}

export const Angelfire2001SiteCard: React.FC<Angelfire2001SiteCardProps> = ({
  dateLabel = "23 MAR 2001",
  finalUpdateMode = false,
  yearCounter,
  width = 810,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const blink = Math.floor(frame / 14) % 2 === 0;

  return (
    <div
      style={{
        width,
        background: "#121015",
        border: "3px solid #6b7280",
        boxShadow: "0 20px 55px rgba(0,0,0,0.85), inset 0 0 0 2px #1f2937",
        borderRadius: 6,
        overflow: "hidden",
        fontFamily: "monospace",
        color: "#e5e7eb",
      }}
    >
      {/* Barra clásica navegador Windows 98 / IE 5 (2001) */}
      <div
        style={{
          background: "linear-gradient(90deg, #1d3557 0%, #3b5998 100%)",
          padding: "8px 14px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "2px solid #0f172a",
        }}
      >
        <span style={{ fontSize: 16, fontWeight: 700, color: "#f8fafc", letterSpacing: 0.5 }}>
          Ted&apos;s Caving Page — Microsoft Internet Explorer
        </span>
        <div style={{ display: "flex", gap: 6 }}>
          {["_", "□", "×"].map((b) => (
            <span
              key={b}
              style={{
                width: 22,
                height: 22,
                background: "#cbd5e1",
                color: "#0f172a",
                fontWeight: 900,
                fontSize: 14,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid #475569",
              }}
            >
              {b}
            </span>
          ))}
        </div>
      </div>

      {/* Barra URL Angelfire */}
      <div
        style={{
          background: "#d1d5db",
          padding: "7px 14px",
          display: "flex",
          alignItems: "center",
          gap: 10,
          borderBottom: "2px solid #4b5563",
        }}
      >
        <span style={{ color: "#1f2937", fontSize: 14, fontWeight: 700 }}>Dirección:</span>
        <div
          style={{
            flex: 1,
            background: "#ffffff",
            color: "#111827",
            padding: "4px 10px",
            fontSize: 16,
            border: "2px inset #9ca3af",
            fontWeight: 700,
          }}
        >
          http://www.angelfire.com/trek/caver/
        </div>
      </div>

      {/* Contenido de la página retro oscura de 2001 */}
      <div
        style={{
          padding: "24px 28px 26px",
          background: "radial-gradient(circle at 50% 0%, #1c1922 0%, #0b0a0e 85%)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <span
            style={{
              fontFamily: "Georgia, serif",
              fontSize: 30,
              fontWeight: 900,
              color: "#f59e0b",
              letterSpacing: 1,
            }}
          >
            TED&apos;S CAVING JOURNAL
          </span>
          <span
            style={{
              background: "#271a07",
              border: "1.5px solid #f59e0b",
              color: "#fde68a",
              padding: "4px 12px",
              fontSize: 16,
              fontWeight: 800,
            }}
          >
            {dateLabel}
          </span>
        </div>

        <div style={{ height: 2, background: "#3f3f46", marginBottom: 16 }} />

        {!finalUpdateMode ? (
          <div style={{ fontFamily: "Georgia, serif", fontSize: 21, lineHeight: 1.48, color: "#d6d3d1" }}>
            <p style={{ margin: "0 0 12px" }}>
              <strong style={{ color: "#fbbf24" }}>Entrada #1 · Diciembre 2000:</strong> B y yo encontramos
              un agujero del tamaño de un puño al fondo de la cueva. Sale viento helado y un sonido
              imposible desde el otro lado...
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: "monospace",
                fontSize: 15,
                color: "#94a3b8",
                background: "#18181b",
                border: "1px solid #3f3f46",
                padding: "8px 12px",
                marginTop: 12,
              }}
            >
              <span>UBICACIÓN: LA TUMBA DE FLOYD</span>
              <span style={{ color: "#f59e0b" }}>GRIETAS: 20 CM</span>
            </div>
          </div>
        ) : (
          <div>
            <p
              style={{
                fontFamily: "Georgia, serif",
                fontSize: 23,
                lineHeight: 1.45,
                color: "#e7e5e4",
                margin: "0 0 16px",
              }}
            >
              &ldquo;Regresaré a la cueva con la cámara. Prometo escribir una actualización en cuanto vuelva a casa...&rdquo;
            </p>
            <div
              style={{
                background: "#240a0e",
                border: "2px solid #ef4444",
                padding: "12px 16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  color: "#fca5a5",
                  fontSize: 17,
                  fontWeight: 900,
                  opacity: blink ? 1 : 0.48,
                }}
              >
                ESO ES TODO POR AHORA · ÚLTIMA ACTUALIZACIÓN: 2001
              </span>
              {typeof yearCounter === "number" && (
                <span
                  style={{
                    background: "#7f1d1d",
                    color: "#ffffff",
                    padding: "4px 10px",
                    fontSize: 18,
                    fontWeight: 900,
                    marginLeft: 10,
                  }}
                >
                  {yearCounter}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export interface KodakPhotoGridProps {
  /** 0 = fotos explotando en caos, 1 = encajadas limpiamente en cuadrícula 3x2 (Chaos -> Snap) */
  snapProgress?: number;
  /** Progreso del barrido de la lupa forense sobre las 3 fotos en blanco (0..1) */
  lensProgress?: number;
  frameOverride?: number;
}

export const KodakPhotoGrid: React.FC<KodakPhotoGridProps> = ({
  snapProgress = 1,
  lensProgress = 0.65,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const pSnap = Math.max(0, Math.min(1, snapProgress));
  const pLens = Math.max(0, Math.min(1, lensProgress));

  const photos = [
    { id: "IMG_01", label: "POZO 15M", blank: false, chaosX: -240, chaosY: -180, chaosRot: -26, col: 0, row: 0 },
    { id: "IMG_02", label: "TÚNEL FLOYD", blank: false, chaosX: 30, chaosY: -220, chaosRot: 18, col: 1, row: 0 },
    { id: "IMG_03", label: "GRIETA 20CM", blank: false, chaosX: 250, chaosY: -160, chaosRot: 28, col: 2, row: 0 },
    { id: "IMG_04", label: "JEROGLÍFICOS", blank: true, chaosX: -230, chaosY: 210, chaosRot: -22, col: 0, row: 1 },
    { id: "IMG_05", label: "SALA VIRGEN", blank: true, chaosX: 20, chaosY: 245, chaosRot: 14, col: 1, row: 1 },
    { id: "IMG_06", label: "ROCA REDONDA", blank: true, chaosX: 245, chaosY: 195, chaosRot: -24, col: 2, row: 1 },
  ];

  // Lupa recorre las 3 fotos inferiores en blanco (col 0 -> 1 -> 2)
  const lensX = interpolate(pLens, [0, 1], [150, 700]);
  const lensY = 485 + Math.sin(frame * 0.14) * 10;

  return (
    <svg viewBox="0 0 860 660" width="860" height="660" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="kodakYellow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#ca8a04" />
        </linearGradient>
      </defs>

      {/* Cámara desechable Kodak amarilla/negra 2001 arriba centrada */}
      <g transform="translate(275, 0)">
        <rect x="0" y="16" width="310" height="122" rx="14" fill="#18181b" stroke="#090c12" strokeWidth="5" />
        <rect x="18" y="18" width="212" height="118" rx="8" fill="url(#kodakYellow)" stroke="#090c12" strokeWidth="3.5" />
        {/* Franja roja Kodak */}
        <rect x="18" y="42" width="212" height="24" fill="#dc2626" />
        <text x="124" y="60" textAnchor="middle" fill="#fef08a" fontFamily="sans-serif" fontSize="14.5" fontWeight="900" letterSpacing="1.2">
          KODAK FUNSAVER · 2001
        </text>
        {/* Visor y flash */}
        <rect x="242" y="34" width="46" height="34" rx="5" fill="#e2e8f0" stroke="#090c12" strokeWidth="3" />
        <circle cx="136" cy="96" r="24" fill="#111827" stroke="#52525b" strokeWidth="4" />
        <circle cx="136" cy="96" r="11" fill="#38bdf8" opacity="0.45" />
        {/* Botón disparador */}
        <rect x="244" y="6" width="36" height="12" rx="3" fill="#dc2626" stroke="#090c12" strokeWidth="2.5" />
      </g>

      {/* 6 Fotos reveladas (Chaos -> Snap a cuadrícula 3x2) */}
      {photos.map((ph, idx) => {
        const gridX = 48 + ph.col * 260;
        const gridY = 178 + ph.row * 228;
        const px = interpolate(pSnap, [0, 1], [gridX + ph.chaosX, gridX]);
        const py = interpolate(pSnap, [0, 1], [gridY + ph.chaosY, gridY]);
        const rot = interpolate(pSnap, [0, 1], [ph.chaosRot, (idx % 2 === 0 ? -1.2 : 1.2)]);

        return (
          <g key={ph.id} transform={`translate(${px + 112}, ${py + 96}) rotate(${rot}) translate(-112, -96)`}>
            {/* Marco blanco Polaroid/Kodak 35mm */}
            <rect x="0" y="0" width="224" height="196" rx="4" fill="#f1f5f9" stroke="#090c12" strokeWidth="4" />
            {ph.blank ? (
              /* FOTO COMPLETAMENTE EN BLANCO */
              <g>
                <rect x="14" y="14" width="196" height="134" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
                <line x1="20" y1="20" x2="204" y2="142" stroke="#ef4444" strokeWidth="2" opacity="0.22" />
                <line x1="204" y1="20" x2="20" y2="142" stroke="#ef4444" strokeWidth="2" opacity="0.22" />
                <rect x="26" y="64" width="172" height="32" rx="3" fill="#fef2f2" stroke="#dc2626" strokeWidth="2" />
                <text x="112" y="85" textAnchor="middle" fill="#b91c1c" fontFamily="monospace" fontSize="14" fontWeight="900">
                  [NEGATIVO EN BLANCO]
                </text>
              </g>
            ) : (
              /* FOTO NORMAL DE PASAJES DE CUEVA (variada por índice) */
              <g>
                <rect x="14" y="14" width="196" height="134" fill="#1b1817" stroke="#0f172a" strokeWidth="2" />
                {idx === 0 && (
                  <>
                    <path d="M 14 14 L 70 14 L 58 148 L 14 148 Z M 154 14 L 210 14 L 210 148 L 166 148 Z" fill="#3c342e" />
                    <line x1="112" y1="14" x2="112" y2="148" stroke="#e5d5b3" strokeWidth="3.5" strokeDasharray="6 4" />
                    <circle cx="112" cy="70" r="34" fill="#fef08a" opacity="0.2" />
                  </>
                )}
                {idx === 1 && (
                  <>
                    <path d="M 14 106 L 76 58 L 142 86 L 210 52 L 210 148 L 14 148 Z" fill="#443c35" />
                    <ellipse cx="122" cy="84" rx="22" ry="16" fill="#060508" stroke="#645348" strokeWidth="2.5" />
                    <circle cx="112" cy="84" r="32" fill="#fde68a" opacity="0.22" />
                  </>
                )}
                {idx === 2 && (
                  <>
                    <path d="M 14 14 L 210 14 L 210 62 L 14 70 Z" fill="#3a322d" />
                    <path d="M 14 102 L 210 96 L 210 148 L 14 148 Z" fill="#473d36" />
                    <circle cx="152" cy="82" r="24" fill="#fef08a" opacity="0.28" />
                  </>
                )}
              </g>
            )}
            <text x="16" y="178" fill="#0f172a" fontFamily="monospace" fontSize="14" fontWeight="800">
              {ph.id} · {ph.label}
            </text>
          </g>
        );
      })}

      {/* Lupa forense inspeccionando las 3 fotos en blanco */}
      {pSnap > 0.72 && (
        <g
          transform={`translate(${lensX}, ${lensY})`}
          opacity={interpolate(pSnap, [0.72, 0.95], [0, 1], { extrapolateRight: "clamp" })}
        >
          {/* Mango */}
          <line x1="48" y1="48" x2="108" y2="108" stroke="#090c12" strokeWidth="22" strokeLinecap="round" />
          <line x1="48" y1="48" x2="108" y2="108" stroke="#334155" strokeWidth="14" strokeLinecap="round" />
          {/* Aro metálico y vidrio */}
          <circle cx="0" cy="0" r="68" fill="#e0f2fe" fillOpacity="0.18" stroke="#090c12" strokeWidth="14" />
          <circle cx="0" cy="0" r="68" fill="none" stroke="#94a3b8" strokeWidth="7" />
          <path d="M -38 -32 A 48 48 0 0 1 22 -42" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.65" />
          {/* Mira forense roja */}
          <line x1="-22" y1="0" x2="22" y2="0" stroke="#ef4444" strokeWidth="2" opacity="0.8" />
          <line x1="0" y1="-22" x2="0" y2="22" stroke="#ef4444" strokeWidth="2" opacity="0.8" />
        </g>
      )}
    </svg>
  );
};

export interface FieldPhoneAndGlowStickProps {
  /** false = CONECTADO (verde), true = SIN SEÑAL (rojo parpadeando) */
  signalLost?: boolean;
  /** 0 = apagada, 1 = quebrada y brillante verde químico */
  crackProgress?: number;
  /** 0 = en mano/inicio, 1 = lanzada en arco parabólico */
  throwProgress?: number;
  frameOverride?: number;
}

export const FieldPhoneAndGlowStick: React.FC<FieldPhoneAndGlowStickProps> = ({
  signalLost = false,
  crackProgress = 1,
  throwProgress = 0,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const pCrack = Math.max(0, Math.min(1, crackProgress));
  const pThrow = Math.max(0, Math.min(1, throwProgress));
  const blink = Math.floor(frame / 10) % 2 === 0;

  // Trayectoria parabólica del glow stick al lanzarlo
  const stickX = 360 + pThrow * 260;
  const stickY = 120 - Math.sin(pThrow * Math.PI) * 145 + pThrow * 60;
  const stickRot = -18 + pThrow * 420;

  return (
    <svg viewBox="0 0 700 320" width="700" height="320" style={{ overflow: "visible" }}>
      {/* Teléfono de rescate de campo con cable */}
      <g transform="translate(24, 30)">
        <rect x="0" y="0" width="270" height="236" rx="14" fill="#1f2428" stroke="#090c12" strokeWidth="5" />
        <rect x="16" y="16" width="238" height="44" rx="6" fill="#0d1117" stroke="#334155" strokeWidth="2.5" />
        {/* LED y estado CONECTADO / SIN SEÑAL */}
        <circle
          cx="40"
          cy="38"
          r="9"
          fill={signalLost ? (blink ? "#ef4444" : "#450a0a") : "#22c55e"}
          stroke="#090c12"
          strokeWidth="2"
        />
        <text
          x="62"
          y="45"
          fill={signalLost ? "#fca5a5" : "#86efac"}
          fontFamily="monospace"
          fontSize="20"
          fontWeight="900"
        >
          {signalLost ? "SIN SEÑAL" : "CONECTADO"}
        </text>

        {/* Bobina de cable telefónico girando */}
        <g transform="translate(76, 146)">
          <circle cx="0" cy="0" r="52" fill="#27272a" stroke="#090c12" strokeWidth="4" />
          <circle cx="0" cy="0" r="36" fill="none" stroke="#eab308" strokeWidth="10" strokeDasharray="12 5" />
          <circle cx="0" cy="0" r="14" fill="#94a3b8" stroke="#090c12" strokeWidth="3" />
          <path d="M 52 14 Q 95 45 145 36" stroke="#eab308" strokeWidth="5" fill="none" />
        </g>

        {/* Auricular militar lateral */}
        <rect x="168" y="84" width="68" height="128" rx="16" fill="#14181d" stroke="#090c12" strokeWidth="4" />
        <circle cx="202" cy="112" r="14" fill="#27272a" stroke="#52525b" strokeWidth="2.5" />
        <circle cx="202" cy="184" r="14" fill="#27272a" stroke="#52525b" strokeWidth="2.5" />
      </g>

      {/* Barra luminosa verde química (Glow Stick) con física de quiebre y arco parabólico */}
      <g transform={`translate(${stickX}, ${stickY}) rotate(${stickRot})`}>
        {pCrack > 0.1 && (
          <>
            <circle cx="0" cy="0" r={84 * pCrack} fill="#3dff7a" opacity={0.22 * pCrack} />
            <circle cx="0" cy="0" r={42 * pCrack} fill="#3dff7a" opacity={0.42 * pCrack} />
          </>
        )}
        {/* Tubo del glow stick */}
        <rect
          x="-62"
          y="-13"
          width="124"
          height="26"
          rx="13"
          fill={pCrack > 0.1 ? "#3dff7a" : "#1f3a29"}
          stroke={pCrack > 0.1 ? "#dcfce7" : "#4b5563"}
          strokeWidth="3.5"
        />
        <rect x="-46" y="-5" width="90" height="10" rx="5" fill="#ffffff" opacity={0.78 * pCrack} />
        <rect x="50" y="-15" width="18" height="30" rx="4" fill="#18181b" stroke="#090c12" strokeWidth="2.5" />
        {/* Destello de quiebre */}
        {pCrack > 0.15 && pCrack < 0.75 && (
          <g stroke="#dcfce7" strokeWidth="3.5" strokeLinecap="round">
            <line x1="0" y1="-26" x2="0" y2="-46" />
            <line x1="18" y1="-18" x2="34" y2="-34" />
            <line x1="-18" y1="-18" x2="-34" y2="-34" />
            <line x1="0" y1="26" x2="0" y2="46" />
          </g>
        )}
      </g>
    </svg>
  );
};

export interface ChannelCtaCardProps {
  /** Progreso de entrada spring (0..1) */
  enterProgress?: number;
  frameOverride?: number;
}

export const ChannelCtaCard: React.FC<ChannelCtaCardProps> = ({
  enterProgress = 1,
  frameOverride,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const p = Math.max(0, Math.min(1, enterProgress));
  const pulse = 0.85 + 0.15 * Math.sin(frame * 0.15);

  return (
    <div
      style={{
        width: 760,
        padding: "32px 34px",
        borderRadius: 16,
        background: "linear-gradient(145deg, rgba(14,18,16,0.96) 0%, rgba(10,12,16,0.98) 100%)",
        border: "2.5px solid rgba(61, 255, 122, 0.72)",
        boxShadow: `0 22px 60px rgba(0,0,0,0.88), 0 0 ${Math.round(34 * pulse)}px rgba(61,255,122,0.22)`,
        position: "relative",
        transform: `scale(${0.86 + 0.14 * p}) translateY(${(1 - p) * 28}px)`,
        opacity: p,
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* 4 nodos técnicos de evidencia en esquinas */}
      {[
        { top: -6, left: -6 },
        { top: -6, right: -6 },
        { bottom: -6, left: -6 },
        { bottom: -6, right: -6 },
      ].map((pos, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 12,
            height: 12,
            background: "#3dff7a",
            border: "2px solid #052e16",
            ...pos,
          }}
        />
      ))}

      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        {/* Botón Play estilo YouTube en estética terror oscura */}
        <div
          style={{
            width: 96,
            height: 70,
            borderRadius: 16,
            background: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 8px 24px rgba(220,38,38,0.45)",
            flexShrink: 0,
          }}
        >
          <svg width="36" height="36" viewBox="0 0 36 36">
            <polygon points="11,7 30,18 11,29" fill="#ffffff" />
          </svg>
        </div>

        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 16,
              fontWeight: 800,
              color: "#3dff7a",
              letterSpacing: 2.5,
              marginBottom: 6,
            }}
          >
            ARCHIVO DE TERROR · YOUTUBE
          </div>
          <div
            style={{
              fontSize: 42,
              fontWeight: 900,
              color: "#f8fafc",
              letterSpacing: 1.2,
              lineHeight: 1.05,
            }}
          >
            ANECDO-PASTAS
          </div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 600,
              color: "#cbd5e1",
              marginTop: 8,
            }}
          >
            Más creepypastas e historias oscuras en el canal
          </div>
        </div>
      </div>

      {/* Píldora SUSCRÍBETE EN YOUTUBE */}
      <div
        style={{
          marginTop: 22,
          padding: "13px 22px",
          borderRadius: 10,
          background: "linear-gradient(90deg, #b91c1c 0%, #dc2626 50%, #b91c1c 100%)",
          color: "#ffffff",
          fontWeight: 900,
          fontSize: 22,
          letterSpacing: 2,
          textAlign: "center",
          boxShadow: "0 6px 20px rgba(220,38,38,0.4)",
        }}
      >
        SUSCRÍBETE EN YOUTUBE
      </div>
    </div>
  );
};
