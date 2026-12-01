import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { HumanBase } from "../components/stock/HumanBase";
import {
  CartridgeStack,
  CrtTelevision,
  NesCartridgeProp,
  NesConsoleSetup,
  ZachRoomBackdrop,
} from "../components/stock/NesGodzillaProps";
import { FONT_MONO } from "../components/SafeZone";

/**
 * Scene1NesIntro (frames globales 0..699, local 699 frames = 23.30 s):
 *  - Beat A (0..265):  Cuarto nocturno de Zach, CRT con bloques 8-bit y silueta
 *                      roja parpadeando, consola NES, pila de cartuchos y Zach
 *                      sentado jugando. Zoom-in suave hacia la TV.
 *  - Beat B (265..520): Estudio retro cálido de Cosbydaf (2011) dibujando
 *                      pixel-art en un editor de sprites.
 *  - Beat C (520..699): Billy entrega el cartucho de 1988 y Zach lo inserta;
 *                      zoom cinematográfico final hacia la pantalla del CRT.
 */

const INK = "#07090e";

// Polvo atmosférico determinista del primer plano (compartido por los 3 beats).
const DUST = Array.from({ length: 24 }, (_, i) => ({
  x: random(i * 3 + 1) * 1080,
  y0: 700 + random(i * 7 + 2) * 700,
  r: 1.5 + random(i * 5 + 3) * 2.4,
  speed: 0.4 + random(i * 9 + 4) * 0.9,
  phase: random(i * 13 + 5) * 500,
}));

// Zoom hacia un punto (cx, cy) con factor s.
const zoomTo = (s: number, cx: number, cy: number): string =>
  `translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`;

const DustField: React.FC<{ frame: number; tint: string }> = ({ frame, tint }) => (
  <g pointerEvents="none">
    {DUST.map((d, i) => {
      const y = d.y0 - ((frame * d.speed + d.phase) % 500);
      const op = 0.08 + 0.22 * Math.abs(Math.sin(frame * 0.05 + i * 1.1));
      return (
        <circle
          key={i}
          cx={d.x}
          cy={y}
          r={d.r}
          fill={tint}
          opacity={op}
        />
      );
    })}
  </g>
);

/* ---------------------------------------------------------------------------
 * BEAT A — Cuarto nocturno de Zach (0..265)
 * ------------------------------------------------------------------------ */
const BeatA: React.FC<{ frame: number }> = ({ frame }) => {
  // Zoom-in cinematográfico suave hacia la TV.
  const zoom = interpolate(frame, [0, 265], [1, 1.14], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const redFlicker = 0.55 + 0.45 * Math.sin(frame * 0.5);
  const screenGlow = 0.8 + 0.2 * Math.sin(frame * 0.33);

  const tvX = 130;
  const tvY = 400;
  const tvW = 700;
  const tvH = 500;
  const tvCx = tvX + tvW / 2;
  const tvCy = tvY + tvH / 2;

  // Bloques 8-bit dentro de la pantalla del CRT (deterministas).
  const blockColors = ["#0f172a", "#1e3a8a", "#0e7490", "#7f1d1d", "#4d6b3c", "#1f2937"];

  return (
    <g transform={zoomTo(zoom, tvCx, tvCy)}>
      {/* FONDO: habitación nocturna densa de Zach */}
      <ZachRoomBackdrop timeOfDay="night" showLaptop={false} />

      {/* PLANO MEDIO: televisor CRT con bloques 8-bit + silueta roja */}
      <CrtTelevision x={tvX} y={tvY} width={tvW} height={tvH} screenGlow="#1e293b">
        <g>
          {/* Rejilla de bloques 8-bit */}
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 10 }).map((__, c) => (
              <rect
                key={`blk-${r}-${c}`}
                x={56 + c * 60}
                y={56 + r * 56}
                width={52}
                height={48}
                rx={3}
                fill={blockColors[(r * 7 + c * 3) % blockColors.length]}
                stroke={INK}
                strokeWidth={2}
                opacity={0.9}
              />
            ))
          )}
          {/* Silueta roja amenazante parpadeando */}
          <g opacity={redFlicker} transform="translate(300, 150)">
            <path
              d="M 40 190 C 10 130, 20 60, 70 30 C 110 6, 170 14, 200 50
                 C 226 82, 220 140, 190 168 L 170 190 L 130 192 L 90 188 Z"
              fill="#7f1d1d"
              stroke="#dc2626"
              strokeWidth={4}
              opacity={0.9}
            />
            <path d="M 92 84 L 118 70 L 128 96 Z" fill="#fde047" />
            <path d="M 150 82 L 176 70 L 186 96 Z" fill="#fde047" />
            <path d="M 60 140 L 220 120 L 200 170 L 80 175 Z" fill="#450a0a" opacity={0.7} />
          </g>
          {/* Barrido CRT sutil */}
          <rect x={48} y={44} width={604} height={378} fill={`rgba(56,189,248,${0.05 * screenGlow})`} />
        </g>
      </CrtTelevision>

      {/* Consola NES con LED rojo sobre el mueble */}
      <NesConsoleSetup x={640} y={900} scale={0.72} powerOn />

      {/* Pila de cartuchos */}
      <CartridgeStack x={80} y={820} scale={0.72} />

      {/* Silla de madera donde Zach se apoya (sentado, sin flotar) */}
      <g>
        <rect x={400} y={1156} width={172} height={40} rx={8} fill="#4b3222" stroke={INK} strokeWidth={5} />
        <rect x={406} y={1184} width={20} height={176} fill="#352116" stroke={INK} strokeWidth={4} />
        <rect x={546} y={1184} width={20} height={176} fill="#352116" stroke={INK} strokeWidth={4} />
        <rect x={386} y={1352} width={200} height={42} rx={8} fill="#4b3222" stroke={INK} strokeWidth={5} />
        <rect x={396} y={1394} width={20} height={332} fill="#352116" stroke={INK} strokeWidth={4} />
        <rect x={556} y={1394} width={20} height={332} fill="#352116" stroke={INK} strokeWidth={4} />
      </g>

      {/* Zach sentado en la silla */}
      <g transform="translate(150, 700)">
        <HumanBase
          preset="zach"
          pose="sit_play_nes"
          emotion="unease"
          facing="right"
          scale={1.7}
          x={30}
          y={40}
          showContactShadow
          rimLightColor="#dc2626"
        />
      </g>

      {/* PRIMER PLANO: polvo + cono de luz del CRT */}
      <DustField frame={frame} tint="#9fc8e8" />
      <rect
        x={0}
        y={900}
        width={1080}
        height={1020}
        fill="rgba(56,120,180,0.06)"
      />
    </g>
  );
};

/* ---------------------------------------------------------------------------
 * BEAT B — Estudio retro cálido de Cosbydaf 2011 (265..520)
 * ------------------------------------------------------------------------ */
const BeatB: React.FC<{ frame: number }> = ({ frame }) => {
  const zoom = interpolate(frame, [265, 520], [1, 1.1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lampFlicker = 0.9 + 0.1 * Math.sin(frame * 0.25);
  const cursorBlink = Math.floor(frame / 14) % 2 === 0 ? 1 : 0.25;

  return (
    <g transform={zoomTo(zoom, 540, 800)}>
      {/* FONDO: pared cálida del estudio */}
      <defs>
        <linearGradient id="s1b2-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a1c10" />
          <stop offset="100%" stopColor="#1a1109" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#s1b2-wall)" />
      {/* Franjas de papel tapiz retro */}
      {Array.from({ length: 9 }).map((_, i) => (
        <rect key={`wb-${i}`} x={i * 120} y={0} width={52} height={1180} fill="#fef3c7" opacity={0.03} />
      ))}

      {/* Pósters pixel-art en la pared */}
      <g transform="translate(90, 330)">
        <rect x={0} y={0} width={210} height={250} fill="#0c0a08" stroke="#5b4632" strokeWidth={4} />
        <rect x={12} y={12} width={186} height={226} fill="#1c130c" />
        {Array.from({ length: 8 }).map((_, i) =>
          Array.from({ length: 8 }).map((__, j) => (
            <rect key={`px-${i}-${j}`} x={24 + j * 22} y={24 + i * 22} width={18} height={18} fill={((i * 5 + j * 3) % 4 === 0) ? "#dc2626" : "#0e7490"} opacity={0.85} />
          ))
        )}
        <text x={105} y={262} textAnchor="middle" fill="#fbbf24" fontFamily={FONT_MONO} fontSize={20} fontWeight={900}>
          KAIJU
        </text>
      </g>

      {/* Estantes con libros y cartuchos */}
      <g transform="translate(360, 300)">
        <rect x={0} y={0} width={360} height={14} fill="#5b4632" stroke={INK} strokeWidth={3} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={`bk-${i}`} x={10 + i * 30} y={-72 + (i % 2) * 8} width={26} height={70 - (i % 2) * 8} fill={i % 3 === 0 ? "#7f1d1d" : i % 3 === 1 ? "#1e3a8a" : "#334155"} stroke={INK} strokeWidth={2.4} />
        ))}
        <rect x={230} y={-86} width={34} height={24} fill="#0e7490" stroke={INK} strokeWidth={2.4} />
        <rect x={268} y={-86} width={34} height={24} fill="#7f1d1d" stroke={INK} strokeWidth={2.4} />
      </g>

      {/* Lámpara cálida */}
      <g transform="translate(760, 300)">
        <path d="M 60 90 L 90 24 L 150 24 L 174 90 Z" fill="#5b4632" stroke={INK} strokeWidth={4} />
        <path d="M 40 90 L 210 90 L 260 260 L -6 260 Z" fill="#fbbf24" opacity={0.16 * lampFlicker} />
        <circle cx={118} cy={104} r={26} fill="#fde047" opacity={lampFlicker} />
      </g>

      {/* Monitor CRT de computadora con editor de sprites */}
      <g transform="translate(240, 495)">
        <rect x={0} y={0} width={600} height={430} rx={20} fill="#26282e" stroke={INK} strokeWidth={6} />
        <rect x={22} y={22} width={556} height={330} rx={10} fill="#0a0e14" stroke="#3f434e" strokeWidth={3} />
        {/* Grid del editor pixel-art */}
        {Array.from({ length: 16 }).map((_, i) =>
          Array.from({ length: 16 }).map((__, j) => {
            const inSprite = j >= 4 && j <= 11 && i >= 3 && i <= 12;
            const head = j >= 5 && j <= 10 && i >= 4 && i <= 7;
            const eye = (j === 7 || j === 9) && i === 5;
            return (
              <rect
                key={`grid-${i}-${j}`}
                x={34 + j * 34}
                y={34 + i * 19}
                width={30}
                height={15}
                fill={head ? "#5ff2f2" : eye ? "#fde047" : inSprite ? "#0d5c6b" : "#111827"}
                stroke="#1f2937"
                strokeWidth={1.5}
              />
            );
          })
        )}
        {/* Cursor parpadeante */}
        <rect x={34 + 6 * 34} y={34 + 9 * 19} width={30} height={15} fill="none" stroke="#fde047" strokeWidth={3} opacity={cursorBlink} />
        <rect x={22} y={362} width={556} height={44} fill="#1a1d24" />
        <text x={34} y={391} fill="#fbbf24" fontFamily={FONT_MONO} fontSize={20} fontWeight={700}>
          SPRITE_EDITOR.PCX
        </text>
      </g>

      {/* Escritorio */}
      <rect x={0} y={1010} width={1080} height={36} fill="#4a3121" stroke={INK} strokeWidth={5} />
      <rect x={40} y={1046} width={40} height={250} fill="#352116" stroke={INK} strokeWidth={4} />
      <rect x={1000} y={1046} width={40} height={250} fill="#352116" stroke={INK} strokeWidth={4} />

      {/* Suelo del estudio */}
      <rect x={0} y={1296} width={1080} height={624} fill="#241812" />
      <rect x={0} y={1296} width={1080} height={18} fill="#3a2418" stroke={INK} strokeWidth={3} />

      {/* Silla de madera de Cosbydaf */}
      <g>
        <rect x={334} y={1140} width={172} height={40} rx={8} fill="#4b3222" stroke={INK} strokeWidth={5} />
        <rect x={340} y={1168} width={20} height={190} fill="#352116" stroke={INK} strokeWidth={4} />
        <rect x={480} y={1168} width={20} height={190} fill="#352116" stroke={INK} strokeWidth={4} />
        <rect x={320} y={1352} width={200} height={42} rx={8} fill="#4b3222" stroke={INK} strokeWidth={5} />
        <rect x={330} y={1394} width={20} height={326} fill="#352116" stroke={INK} strokeWidth={4} />
        <rect x={490} y={1394} width={20} height={326} fill="#352116" stroke={INK} strokeWidth={4} />
      </g>

      {/* Cosbydaf dibujando pixel-art */}
      <g transform="translate(150, 810)">
        <HumanBase
          preset="cosbydaf"
          pose="draw_pixelart"
          emotion="nostalgic_smile"
          facing="right"
          scale={1.5}
          x={0}
          y={0}
          showContactShadow
        />
      </g>

      {/* Placa retro discreta en zona segura */}
      <g transform="translate(0, 310)">
        <rect x={390} y={0} width={300} height={44} rx={6} fill="#0c0a08" stroke="#fbbf24" strokeWidth={3} />
        <text x={540} y={29} textAnchor="middle" fill="#fde047" fontFamily={FONT_MONO} fontWeight={900} fontSize={20} letterSpacing={3}>
          2011 // COSBYDAF
        </text>
      </g>

      {/* PRIMER PLANO: polvo cálido */}
      <DustField frame={frame} tint="#fcd34d" />
      <rect x={0} y={900} width={1080} height={1020} fill="rgba(251,191,36,0.05)" />
    </g>
  );
};

/* ---------------------------------------------------------------------------
 * BEAT C — Billy entrega el cartucho 1988 y Zach lo inserta (520..699)
 * ------------------------------------------------------------------------ */
const BeatC: React.FC<{ frame: number }> = ({ frame }) => {
  const doorOpen = frame < 665;
  const consoleX = 380;
  const consoleY = 1120;

  // El cartucho GODZILLA se muestra recién cuando Billy lo entrega (a partir del
  // frame 605), deslizándose desde su mano hacia la ranura abierta de la consola
  // (x≈420), lejos de la cabeza de Billy.
  const showFlyingCart = frame >= 605;
  const cartT = interpolate(frame, [605, 665], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cartX = interpolate(cartT, [0, 1], [720, 420]);
  const cartY = interpolate(cartT, [0, 1], [860, consoleY - 52]);
  const cartScale = interpolate(cartT, [0, 1], [1, 0.72]);

  // Zoom final (últimos 35 frames) hacia la pantalla del televisor CRT.
  const zoom = interpolate(frame, [664, 699], [1, 1.5], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <g transform={zoomTo(zoom, 540, 590)}>
      {/* FONDO: habitación nocturna de Zach */}
      <ZachRoomBackdrop timeOfDay="night" showLaptop={false} />

      {/* Televisor CRT mostrando el arranque del juego */}
      <CrtTelevision x={200} y={360} width={680} height={460} screenGlow="#0f172a">
        <g>
          <rect x={48} y={44} width={584} height={338} fill="#05070c" />
          <rect x={56} y={56} width={40} height={40} fill="#0e7490" />
          <rect x={104} y={56} width={40} height={40} fill="#7f1d1d" />
          <rect x={56} y={104} width={40} height={40} fill="#4d6b3c" />
          <rect x={104} y={104} width={40} height={40} fill="#1e3a8a" />
          <text x={340} y={210} textAnchor="middle" fill="#e2e8f0" fontFamily={FONT_MONO} fontSize={28} fontWeight={900}>
            GODZILLA
          </text>
          <text x={340} y={250} textAnchor="middle" fill="#fde047" fontFamily={FONT_MONO} fontSize={18}>
            INSERT CARTRIDGE
          </text>
        </g>
      </CrtTelevision>

      {/* Pila de cartuchos apoyada sobre el escritorio */}
      <CartridgeStack x={80} y={896} scale={0.72} />

      {/* Consola NES con tapa cerrándose al insertar */}
      <NesConsoleSetup x={consoleX} y={consoleY} scale={1} powerOn doorOpen={doorOpen} />

      {/* Cartucho GODZILLA entrando en la consola (oculto hasta la entrega) */}
      {showFlyingCart && (
        <g transform={`translate(${cartX} ${cartY}) scale(${cartScale})`}>
          <NesCartridgeProp game="GODZILLA" />
        </g>
      )}

      {/* Billy entregando el cartucho (de pie, firme en el suelo) */}
      <HumanBase
        preset="billy"
        pose="hand_cartridge"
        emotion="friendly_smile"
        facing="left"
        scale={1.45}
        x={1020}
        y={758}
        showContactShadow
      />

      {/* Zach mirando con expectativa; recibe el cartucho a partir del frame 605 */}
      <HumanBase
        preset="zach"
        pose={frame >= 605 ? "hold_cartridge_dilemma" : "stand_moon_trance"}
        emotion="nostalgic_smile"
        facing="right"
        scale={1.5}
        x={140}
        y={748}
        showContactShadow
        rimLightColor="#fde047"
      />

      {/* PRIMER PLANO: polvo nocturno */}
      <DustField frame={frame} tint="#9fc8e8" />
    </g>
  );
};

export const Scene1NesIntro: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040507" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {frame < 265 ? (
          <BeatA frame={frame} />
        ) : frame < 520 ? (
          <BeatB frame={frame} />
        ) : (
          <BeatC frame={frame} />
        )}
      </svg>
    </AbsoluteFill>
  );
};
