import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HumanBase } from "../components/stock/HumanBase";
import { HerobrineRig } from "../components/stock/HerobrineRig";
import { BrocraftLavaRoom } from "../components/stock/MinecraftWorldRigs";

/**
 * Scene4NotchAndStream — Escena 4 (frames locales 0..270 · globales 1593..1863)
 *
 *  · Micro-beat 1 (0..195)  : Archivo de rumor de 2010 dentro de un pozo de código
 *    Alpha en 3 capas (bloques wireframe 2.5D + líneas Java de EntityPlayer.java +
 *    partículas + viñeta). Al llegar a 136 (global 1729) una barra roja diagonal
 *    tacha el rumor con spring y aparece la aclaración oficial de Notch.
 *  · Micro-beat 2 (195..270): Livestream de Brocraft 2010. El cuadro pixelado se
 *    corre (doorOpen 0.05 -> 1.0 entre 198 y 234) revelando a Herobrine inmóvil
 *    en el umbral de lava, con webcam del streamer y chat frenético de 2010.
 *
 *  CERO shake: sólo zooms/paneos suaves motivados (Easing.inOut(Easing.cubic)).
 *  Todo el texto/HUD vive entre y=296 y y=1140 y dentro de x=68..910.
 */

const BEAT2_START = 195;

const CODE_A = [
  "package net.minecraft.src;",
  "",
  "public class EntityPlayer",
  "        extends EntityLiving {",
  "",
  "    public String username;",
  "    public boolean isHerobrine;",
  "",
  "    public void onLivingUpdate()",
  "    {",
  "        super.onLivingUpdate();",
  "        if (this.username == null)",
  "            return;",
  "    }",
  "",
  "    // NOTE: skin = default",
  "    // NOTE: no nametag",
  "    // DO NOT REMOVE",
  "}",
];

const CODE_B = [
  "/* Mojang archives - 2010 */",
  "static final boolean SIBLING =",
  "        false;",
  "",
  "class EntitySibling {",
  "    // never instantiated",
  "}",
  "",
  "/* rumour.txt */",
  '"notch has a dead brother"',
  '"he lives in the code"',
  "",
  "if (player.seesEntity == null) {",
  "    server.ban(player);",
  "}",
];

const OUTLINE = "#080b12";

/* ============================================================================
 * Utilidades visuales
 * ========================================================================== */

const WireCube: React.FC<{
  x: number;
  y: number;
  s: number;
  color: string;
  opacity: number;
}> = ({ x, y, s, color, opacity }) => {
  const dx = s * 0.34;
  const dy = -s * 0.22;
  return (
    <g
      opacity={opacity}
      stroke={color}
      strokeWidth={2.2}
      fill="none"
      strokeLinejoin="round"
    >
      <polygon points={`${x},${y} ${x + s},${y} ${x + s},${y + s} ${x},${y + s}`} />
      <polygon
        points={`${x},${y} ${x + dx},${y + dy} ${x + s + dx},${y + dy} ${x + s},${y}`}
      />
      <polygon
        points={`${x + s},${y} ${x + s + dx},${y + dy} ${x + s + dx},${y + s + dy} ${x + s},${y + s}`}
      />
    </g>
  );
};

const ParticleField: React.FC<{ frame: number; count?: number }> = ({
  frame,
  count = 26,
}) => {
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => {
        const rx = random(`hb_s4_px_${i}`);
        const ry = random(`hb_s4_py_${i}`);
        const rs = random(`hb_s4_ps_${i}`);
        const drift = (frame * (0.22 + rs * 0.5) + ry * 900) % 900;
        const px = 70 + rx * 830 + Math.sin(frame * 0.02 + i) * 6;
        const py = 1160 - drift;
        const size = 3 + Math.floor(rs * 4);
        return (
          <rect
            key={i}
            x={px}
            y={py}
            width={size}
            height={size}
            fill={i % 3 === 0 ? "#fecaca" : "#93c5fd"}
            opacity={0.18 + rs * 0.26}
          />
        );
      })}
    </g>
  );
};

/* ============================================================================
 * Micro-beat 1 — El rumor del hermano de Notch en el código
 * ========================================================================== */

const CodeVaultBg: React.FC<{ frame: number }> = ({ frame }) => {
  const drift = Math.sin(frame * 0.016) * 10;
  return (
    <svg
      viewBox="0 0 1080 1920"
      width="1080"
      height="1920"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="s4_vault_bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070d18" />
          <stop offset="46%" stopColor="#0b1424" />
          <stop offset="100%" stopColor="#04060c" />
        </linearGradient>
        <radialGradient id="s4_vault_light" cx="50%" cy="26%" r="62%">
          <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.28" />
          <stop offset="58%" stopColor="#1e3a8a" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#02040a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="s4_vault_vignette" cx="50%" cy="48%" r="66%">
          <stop offset="0%" stopColor="#02040a" stopOpacity="0" />
          <stop offset="62%" stopColor="#02040a" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#010206" stopOpacity="0.88" />
        </radialGradient>
      </defs>

      {/* CAPA 1 — pozo de código en perspectiva */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#s4_vault_bg)" />
      <g opacity={0.5} stroke="#1e3a8a" strokeWidth="1.6" fill="none">
        {[-260, -40, 180, 400, 620, 840, 1060, 1280].map((vx) => (
          <line key={vx} x1={540} y1={760} x2={vx} y2={1920} />
        ))}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const y = 760 + Math.pow(i / 6, 1.7) * 1160;
          return <line key={i} x1={0} y1={y} x2={1080} y2={y} />;
        })}
      </g>

      <g transform={`translate(${drift}, 0)`}>
        <WireCube x={96} y={1230} s={210} color="#2563eb" opacity={0.22} />
        <WireCube x={120} y={430} s={120} color="#38bdf8" opacity={0.16} />
        <WireCube x={790} y={1180} s={230} color="#2563eb" opacity={0.2} />
        <WireCube x={860} y={470} s={110} color="#60a5fa" opacity={0.15} />
        <WireCube x={720} y={860} s={86} color="#93c5fd" opacity={0.12} />
      </g>

      {/* CAPA 2 — líneas Java tenues de EntityPlayer.java (dentro de zona segura) */}
      <g fontFamily="monospace" fontSize={16} fill="#3b82f6" opacity={0.24}>
        {CODE_A.map((line, i) => (
          <text key={`a${i}`} x={76} y={318 + i * 40}>
            {line}
          </text>
        ))}
      </g>
      <g fontFamily="monospace" fontSize={16} fill="#60a5fa" opacity={0.17}>
        {CODE_B.map((line, i) => (
          <text key={`b${i}`} x={632} y={356 + i * 44}>
            {line}
          </text>
        ))}
      </g>

      {/* CAPA 3 — partículas flotantes + viñeta */}
      <ParticleField frame={frame} />
      <rect x="0" y="0" width="1080" height="1920" fill="url(#s4_vault_light)" />
      <rect x="0" y="0" width="1080" height="1920" fill="url(#s4_vault_vignette)" />
    </svg>
  );
};

const WhiteEyesIcon: React.FC<{ x: number; y: number; s: number; dim: number }> = ({
  x,
  y,
  s,
  dim,
}) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <rect x="0" y="0" width="132" height="132" rx="6" fill="#131b2b" stroke={OUTLINE} strokeWidth="4" />
      {/* escaneo de archivo corrupto */}
      <rect x="6" y="14" width="120" height="4" fill="#ef4444" opacity={0.32 * (1 - dim * 0.5)} />
      <rect x="6" y="104" width="120" height="3" fill="#38bdf8" opacity="0.3" />
      {/* hombros cúbicos */}
      <path d="M 22 132 L 22 112 L 40 96 L 92 96 L 110 112 L 110 132 Z" fill="#0c1320" stroke={OUTLINE} strokeWidth="4" />
      {/* cabeza cúbica */}
      <path d="M 34 34 L 98 34 L 98 96 L 34 96 Z" fill="#171f2e" stroke={OUTLINE} strokeWidth="4" />
      <path d="M 34 34 L 98 34 L 98 44 L 34 52 Z" fill="#222c3f" opacity="0.7" />
      {/* ojos blancos brillantes */}
      <rect x="43" y="58" width="20" height="10" fill="#ffffff" opacity={0.92 * (1 - dim * 0.35)} />
      <rect x="69" y="58" width="20" height="10" fill="#ffffff" opacity={0.92 * (1 - dim * 0.35)} />
      <rect x="43" y="58" width="46" height="10" fill="#dbeafe" opacity={0.16 * (1 - dim * 0.4)} />
    </g>
  );
};

const RumorBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const baseZoom = interpolate(frame, [0, BEAT2_START], [1, 1.035], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const punch = Math.max(
    0,
    Math.min(
      1,
      spring({
        frame: Math.max(0, frame - 136),
        fps,
        config: { damping: 16, stiffness: 120, mass: 0.7 },
      })
    )
  );

  const cardEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 92, mass: 0.9 },
  });
  const cardOpacity = interpolate(frame, [0, 14], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardLift = (1 - Math.min(1, Math.max(0, cardEnter))) * 42;

  const strike = Math.max(
    0,
    Math.min(
      1,
      spring({
        frame: Math.max(0, frame - 136),
        fps,
        config: { damping: 14, stiffness: 110, mass: 0.75 },
      })
    )
  );
  const strikeOpacity = interpolate(frame, [136, 144], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const truthEnter = spring({
    frame: Math.max(0, frame - 142),
    fps,
    config: { damping: 17, stiffness: 100, mass: 0.85 },
  });
  const truthOpacity = interpolate(frame, [142, 154], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const truthLift = (1 - Math.min(1, Math.max(0, truthEnter))) * 34;

  const dim = strike;

  const zoom = baseZoom + punch * 0.04;

  return (
    <AbsoluteFill style={{ backgroundColor: "#04060b" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformOrigin: "540px 700px",
          transform: `scale(${zoom})`,
        }}
      >
        <CodeVaultBg frame={frame} />

        {/* TARJETA DE RUMOR 2010 (y: 330..852) */}
        <div
          style={{
            position: "absolute",
            top: 330,
            left: 86,
            width: 808,
            height: 522,
            opacity: cardOpacity,
            transform: `translateY(${cardLift}px) scale(${0.97 + 0.03 * Math.min(1, Math.max(0, cardEnter))})`,
            transformOrigin: "404px 261px",
          }}
        >
          <svg
            viewBox="0 0 808 522"
            width={808}
            height={522}
            style={{ position: "absolute", inset: 0 }}
          >
            <rect
              x="0"
              y="0"
              width="808"
              height="522"
              rx="10"
              fill="#0b0d15"
              fillOpacity="0.97"
              stroke={dim > 0.4 ? "#b91c1c" : "#475569"}
              strokeWidth="4"
            />
            {/* Cabecera del archivo */}
            <rect x="0" y="0" width="808" height="64" rx="10" fill="#2a0d12" />
            <rect x="0" y="46" width="808" height="18" fill="#2a0d12" />
            <rect x="22" y="18" width="28" height="28" rx="4" fill="#dc2626" />
            <text x="26" y="40" fontSize="18" fontFamily="monospace" fontWeight="900" fill="#ffffff">
              !
            </text>
            <text
              x="64"
              y="41"
              fontSize="23"
              fontFamily="monospace"
              fontWeight="800"
              fill="#fecaca"
              letterSpacing="1.6"
            >
              ARCHIVO DE RUMOR · MINECRAFT ALPHA · 2010
            </text>

            {/* Icono de silueta con ojos blancos */}
            <WhiteEyesIcon x={116} y={104} s={1.02} dim={dim} />

            {/* Titular del rumor */}
            <g fontFamily="monospace" fontWeight="900" fill={dim > 0.5 ? "#94a3b8" : "#f8fafc"}>
              <text x="278" y="140" fontSize="38">
                HERMANO FALLECIDO
              </text>
              <text x="278" y="186" fontSize="38" fill={dim > 0.5 ? "#94a3b8" : "#fecaca"}>
                DE NOTCH
              </text>
              <text x="278" y="232" fontSize="38">
                EN EL CÓDIGO
              </text>
            </g>
            <text x="278" y="268" fontSize="20" fontFamily="monospace" fontWeight="700" fill="#ef4444">
              RUMOR 2010 · FUENTE ANÓNIMA
            </text>

            <line x1="30" y1="290" x2="778" y2="290" stroke="#1e293b" strokeWidth="3" />

            {/* Archivo Java citado */}
            <text x="116" y="328" fontSize="21" fontFamily="monospace" fill="#60a5fa">
              net.minecraft.src.EntityPlayer.java · L.404
            </text>

            {/* Cita del foro */}
            <rect x="116" y="346" width="676" height="102" rx="6" fill="#0d1524" stroke="#1e3a8a" strokeWidth="2.5" />
            <rect x="116" y="346" width="7" height="102" fill="#dc2626" />
            <text x="142" y="386" fontSize="23" fontFamily="monospace" fontWeight="700" fill="#e2e8f0">
              &quot;Notch&apos;s dead brother is hidden&quot;
            </text>
            <text x="142" y="420" fontSize="23" fontFamily="monospace" fontWeight="700" fill="#e2e8f0">
              &quot;in the code.&quot;
            </text>
            <text x="142" y="440" fontSize="16" fontFamily="monospace" fill="#64748b">
              — minecraftforum.net, agosto de 2010
            </text>

            {/* Chips de evidencia */}
            {[
              { x: 116, label: "INFO: NONE" },
              { x: 342, label: "NAMETAG: NONE" },
              { x: 588, label: "CHAT: SILENT" },
            ].map((chip) => (
              <g key={chip.label}>
                <rect
                  x={chip.x}
                  y="466"
                  width={chip.label.length * 9.6 + 26}
                  height="36"
                  rx="5"
                  fill="#111a2a"
                  stroke="#334155"
                  strokeWidth="2"
                />
                <text
                  x={chip.x + 13}
                  y="491"
                  fontSize="16"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#94a3b8"
                >
                  {chip.label}
                </text>
              </g>
            ))}

            {/* Barra roja diagonal que tacha el rumor (spring) */}
            {strikeOpacity > 0 && (
              <g opacity={strikeOpacity}>
                <g transform="translate(404, 300) rotate(-11)">
                  <rect
                    x={-390}
                    y="-9"
                    width={780 * strike}
                    height="18"
                    fill="#7f1d1d"
                    opacity="0.55"
                  />
                  <rect
                    x={-390}
                    y="-5"
                    width={780 * strike}
                    height="9"
                    fill="#ef4444"
                  />
                  <rect
                    x={-390}
                    y="-5"
                    width={780 * strike}
                    height="9"
                    fill="#fecaca"
                    opacity="0.35"
                  />
                </g>
                {strike > 0.86 && (
                  <g transform="translate(468, 392) rotate(-7)">
                    <rect
                      x="0"
                      y="0"
                      width="290"
                      height="58"
                      rx="5"
                      fill="#2a0a0a"
                      fillOpacity="0.9"
                      stroke="#ef4444"
                      strokeWidth="4"
                    />
                    <text
                      x="145"
                      y="39"
                      textAnchor="middle"
                      fontSize="24"
                      fontFamily="monospace"
                      fontWeight="900"
                      fill="#fecaca"
                      letterSpacing="2"
                    >
                      RUMOR REFUTADO
                    </text>
                  </g>
                )}
              </g>
            )}
          </svg>
        </div>

        {/* ACLARACIÓN OFICIAL DE NOTCH (y: 884..1128) */}
        {truthOpacity > 0 && (
          <div
            style={{
              position: "absolute",
              top: 884,
              left: 86,
              width: 808,
              height: 244,
              opacity: truthOpacity,
              transform: `translateY(${truthLift}px)`,
            }}
          >
            <svg
              viewBox="0 0 808 244"
              width={808}
              height={244}
              style={{ position: "absolute", inset: 0 }}
            >
              <rect
                x="0"
                y="0"
                width="808"
                height="244"
                rx="10"
                fill="#0a1220"
                fillOpacity="0.97"
                stroke="#f59e0b"
                strokeWidth="4"
              />
              <rect x="0" y="0" width="10" height="244" fill="#f59e0b" />
              <text
                x="40"
                y="42"
                fontSize="19"
                fontFamily="monospace"
                fontWeight="800"
                fill="#fbbf24"
                letterSpacing="2.2"
              >
                DECLARACIÓN OFICIAL · MOJANG
              </text>
              <line x1="40" y1="58" x2="768" y2="58" stroke="#78350f" strokeWidth="2" />
              <text
                x="40"
                y="106"
                fontSize="35"
                fontFamily="monospace"
                fontWeight="900"
                fill="#ffffff"
                letterSpacing="0.5"
              >
                NO TENGO UN HERMANO
              </text>
              <text
                x="40"
                y="148"
                fontSize="35"
                fontFamily="monospace"
                fontWeight="900"
                fill="#fde68a"
                letterSpacing="0.5"
              >
                FALLECIDO
              </text>
              <text x="40" y="190" fontSize="21" fontFamily="monospace" fontWeight="700" fill="#cbd5e1">
                — Markus &quot;Notch&quot; Persson · Mojang
              </text>
              <text x="40" y="220" fontSize="17" fontFamily="monospace" fill="#94a3b8">
                &quot;Es solo una leyenda creada por la comunidad.&quot;
              </text>

              <g transform="translate(586, 168)">
                <rect x="0" y="0" width="188" height="46" rx="5" fill="#1c2a1a" stroke="#84cc16" strokeWidth="2.5" />
                <text
                  x="94"
                  y="30"
                  textAnchor="middle"
                  fontSize="15"
                  fontFamily="monospace"
                  fontWeight="900"
                  fill="#bef264"
                  letterSpacing="1"
                >
                  ✔ VERIFICADO
                </text>
              </g>
            </svg>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * Micro-beat 2 — Brocraft LIVE 2010 y la puerta de lava
 * ========================================================================== */

const BrocraftStreamBeat: React.FC = () => {
  const frame = useCurrentFrame();

  const doorOpen = interpolate(frame, [198, 234], [0.05, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const streamZoom = interpolate(frame, [BEAT2_START, 270], [1.05, 1.0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cutFlash = interpolate(frame, [BEAT2_START, 200, 214], [0.82, 0.42, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const recBlink = frame % 30 < 20 ? 0.95 : 0.25;
  const chatRows = [
    { user: "xX_alpha_Xx", text: "OMG WHAT IS THAT?!", hot: true },
    { user: "notch_fan01", text: "NO NAMETAG!!", hot: true },
    { user: "brocraft_mod", text: "RUN!!!", hot: true },
    { user: "seedhunter", text: "HEROBRINE IS REAL", hot: false },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0708" }}>
      {/* Fondo principal del stream */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformOrigin: "540px 900px",
          transform: `scale(${streamZoom})`,
        }}
      >
        <BrocraftLavaRoom doorOpenProgress={doorOpen} />

        {/* Entidad inmóvil en el umbral entre el resplandor de la lava */}
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <HerobrineRig
            mode="lava_room_reveal"
            x={320}
            y={530}
            scale={1.08}
          />
        </svg>
      </div>

      {/* Viñeta cinematográfica del reproductor */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 52%, rgba(0,0,0,0) 34%, rgba(4,2,2,0.55) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Chrome del livestream 2010 */}
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Barra superior: BROCRAFT LIVE + badge de viewers */}
        <g transform="translate(68, 296)">
          <rect
            x="0"
            y="0"
            width="844"
            height="64"
            rx="8"
            fill="#0b0f16"
            fillOpacity="0.9"
            stroke="#7f1d1d"
            strokeWidth="3"
          />
          <text
            x="24"
            y="43"
            fontSize="26"
            fontFamily="monospace"
            fontWeight="900"
            fill="#f8fafc"
            letterSpacing="1.5"
          >
            BROCRAFT LIVE · 2010
          </text>

          <g transform="translate(398, 10)">
            <rect x="0" y="0" width="420" height="44" rx="6" fill="#b91c1c" />
            <circle cx="24" cy="22" r="7" fill="#ffffff" opacity={recBlink} />
            <text
              x="42"
              y="30"
              fontSize="21"
              fontFamily="monospace"
              fontWeight="900"
              fill="#ffffff"
              letterSpacing="0.6"
            >
              ● LIVE ● 4,812 VIEWERS
            </text>
          </g>
        </g>

        {/* Chat frenético de 2010 (arriba-izquierda) */}
        <g transform="translate(72, 392)">
          <rect
            x="0"
            y="0"
            width="268"
            height="252"
            rx="7"
            fill="#070b12"
            fillOpacity="0.9"
            stroke="#334155"
            strokeWidth="3"
          />
          <rect x="0" y="0" width="268" height="40" rx="7" fill="#1e293b" />
          <rect x="0" y="26" width="268" height="14" fill="#1e293b" />
          <text
            x="14"
            y="27"
            fontSize="17"
            fontFamily="monospace"
            fontWeight="900"
            fill="#e2e8f0"
            letterSpacing="1.2"
          >
            LIVE CHAT
          </text>
          <circle cx="244" cy="20" r="5" fill="#ef4444" opacity={recBlink} />

          {chatRows.map((row, i) => (
            <g key={row.text} transform={`translate(0, ${48 + i * 50})`}>
              <rect x="8" y="0" width="252" height="44" rx="4" fill={row.hot ? "#150a10" : "#0b1420"} />
              <text x="18" y="17" fontSize="13" fontFamily="monospace" fontWeight="700" fill="#60a5fa">
                {row.user}
              </text>
              <text
                x="18"
                y="35"
                fontSize="16"
                fontFamily="monospace"
                fontWeight="900"
                fill={row.hot ? "#fca5a5" : "#e2e8f0"}
              >
                {row.text}
              </text>
            </g>
          ))}
        </g>

        {/* Recuadro webcam 2010 del streamer (y: 860..1150) */}
        <g>
          <rect x="62" y="854" width="352" height="302" rx="6" fill="#0a0e15" stroke="#334155" strokeWidth="5" />
          <svg
            x="68"
            y="860"
            width="340"
            height="290"
            viewBox="0 0 360 620"
            preserveAspectRatio="xMidYMin slice"
            style={{ overflow: "hidden" }}
          >
            <rect x="0" y="0" width="360" height="620" fill="#0c1018" />
            <HumanBase
              preset="streamer_2010"
              pose="sit_stream_webcam"
              emotion="horrified"
              x={-20}
              y={-20}
              scale={0.78}
              showChair
              rimLightColor="#fb923c"
            />
          </svg>
          {/* Etiqueta de cámara */}
          <g transform="translate(78, 868)">
            <rect x="0" y="0" width="232" height="30" rx="4" fill="#05080f" fillOpacity="0.82" />
            <circle cx="14" cy="15" r="5" fill="#ef4444" opacity={recBlink} />
            <text
              x="28"
              y="21"
              fontSize="15"
              fontFamily="monospace"
              fontWeight="800"
              fill="#f8fafc"
              letterSpacing="0.8"
            >
              WEBCAM · BROCRAFT
            </text>
          </g>
          <text
            x="392"
            y="878"
            textAnchor="end"
            fontSize="14"
            fontFamily="monospace"
            fontWeight="700"
            fill="#94a3b8"
          >
            240p
          </text>
        </g>

        {/* Progreso de apertura del cuadro secreto */}
        <g transform="translate(68, 1170)">
          <rect x="0" y="0" width="844" height="8" rx="4" fill="#111827" stroke="#0b0f16" strokeWidth="1.5" />
          <rect x="0" y="0" width={844 * ((doorOpen - 0.05) / 0.95)} height="8" rx="4" fill="#f97316" opacity="0.9" />
        </g>
      </svg>

      {/* Flash de corte del directo */}
      <AbsoluteFill
        style={{ backgroundColor: "#0b0406", opacity: cutFlash, pointerEvents: "none" }}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * Maestro
 * ========================================================================== */

export const Scene4NotchAndStream: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#04060b" }}>
      {frame < BEAT2_START ? <RumorBeat /> : <BrocraftStreamBeat />}
    </AbsoluteFill>
  );
};
