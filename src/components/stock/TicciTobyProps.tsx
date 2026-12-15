import React from "react";
import { random, useCurrentFrame } from "remotion";

/**
 * TicciTobyProps v11 — Atrezzo y Escenarios Densos de 3 Capas (100% Vectorial 2.5D)
 *
 * Paleta sombría coherente:
 *   - Azul nocturno profundo: #0c1320
 *   - Ámbar de farola / fuego: #e86a17
 *   - Verde pinos oscuros: #10241c
 *   - Carmesí contenido: #9e1b24
 *   - Gris ceniza: #2a313c / #9aa5b4
 *
 * Exporta:
 *   - CarInteriorOverlay (asiento trasero, ventanilla con bosque en paralaje y espejo retrovisor con Connie)
 *   - RogersHouseFacade (fachada azul casa Rogers con ventanas blancas, pinos y auto viejo)
 *   - TobyBedroomBackdrop (cuarto nocturno denso con cama, armario, fotos familiares y ventana al farol)
 *   - DiningTableEmptyChair (mesa del comedor con silla vacía y luz tenue)
 *   - GarageWorkbenchBackdrop (garaje lleno de herramientas, frascos con clavos, dos hachas y bidón)
 *   - FireWall3Layer (muro de llamas de 3 capas, humo volumétrico y brasas ascendentes)
 *   - DistantPatrolLights (destellos azul-rojo lejanos de patrulla entre pinos)
 *   - DiagnosisCards (tarjetas clínicas minimalistas: INSENSIBILIDAD AL DOLOR / SÍNDROME DE TOURETTE)
 *   - NewsBroadcastTv (televisor de sala con ÚLTIMA HORA · BOSQUE DE PINOS, hacha vieja y ficha de Toby)
 */

const INK = "#07090f";

// =========================================================================
// 1. INTERIOR DEL AUTO Y CARRETERA BOSCOSA (CarInteriorOverlay)
// =========================================================================
export const CarInteriorOverlay: React.FC<{
  speed?: number;
  showMirrorConnie?: boolean;
  headlightFlash?: number;
  frameOverride?: number;
}> = ({ speed = 1, showMirrorConnie = true, headlightFlash = 0, frameOverride }) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const scrollFar = (frame * 3.2 * speed) % 540;
  const scrollNear = (frame * 9.5 * speed) % 540;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="carNightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070c16" />
          <stop offset="55%" stopColor="#0e1a2b" />
          <stop offset="100%" stopColor="#10241c" />
        </linearGradient>
        <linearGradient id="carSeatGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c222d" />
          <stop offset="100%" stopColor="#0c0f15" />
        </linearGradient>
        <clipPath id="carWindowClip">
          <path d="M 64 460 L 930 430 Q 1005 430 1018 520 L 1018 1060 L 64 1080 Z" />
        </clipPath>
      </defs>

      {/* Fondo interior de cabina oscura */}
      <rect width="1080" height="1920" fill="#0b0f17" />

      {/* Ventanilla con carretera boscosa de pinos en paralaje de 2 capas */}
      <g clipPath="url(#carWindowClip)">
        <rect x="64" y="420" width="960" height="680" fill="url(#carNightSky)" />
        {/* Luna velada y neblina nocturna */}
        <circle cx="840" cy="540" r="44" fill="#cbd5e1" opacity="0.24" />
        <ellipse cx="520" cy="890" rx="560" ry="130" fill="#1b302b" opacity="0.45" />

        {/* Capa lejana de pinos */}
        {[0, 1, 2].map((tile) => (
          <g key={`far-${tile}`} transform={`translate(${-scrollFar + tile * 540}, 0)`}>
            {[40, 140, 235, 340, 445].map((px, i) => (
              <path
                key={i}
                d={`M ${px} 960 L ${px + 42} ${620 + (i % 2) * 40} L ${px + 84} 960 Z`}
                fill="#0b1b15"
              />
            ))}
          </g>
        ))}

        {/* Capa cercana de pinos rápidos */}
        {[0, 1, 2].map((tile) => (
          <g key={`near-${tile}`} transform={`translate(${-scrollNear + tile * 540}, 0)`}>
            {[0, 170, 350].map((px, i) => (
              <g key={i} transform={`translate(${px}, 0)`}>
                <rect x="66" y="880" width="22" height="190" fill="#060c0a" />
                <path d="M 10 920 L 77 560 L 144 920 Z" fill="#091612" />
                <path d="M 22 810 L 77 520 L 132 810 Z" fill="#10241c" />
              </g>
            ))}
          </g>
        ))}

        {/* Barandilla de carretera y reflectores ámbar pasando */}
        <rect x="60" y="965" width="960" height="24" fill="#1f2937" stroke={INK} strokeWidth="3" />
        {[0, 1, 2, 3, 4].map((i) => {
          const rx = 1040 - ((frame * 16 * speed + i * 240) % 1140);
          return <rect key={i} x={rx} y="972" width="26" height="8" rx="3" fill="#e86a17" opacity="0.88" />;
        })}

        {/* Reflejos diagonales en el cristal */}
        <path d="M 210 440 L 110 1060 L 175 1060 L 275 440 Z" fill="#93c5fd" opacity="0.06" />
        <path d="M 620 430 L 500 1060 L 535 1060 L 655 430 Z" fill="#93c5fd" opacity="0.05" />

        {/* Destello de faros en el instante previo al impacto */}
        {headlightFlash > 0.01 && (
          <rect x="60" y="420" width="960" height="680" fill="#fef3c7" opacity={headlightFlash * 0.85} />
        )}
      </g>

      {/* Marco de puerta y pilar B del auto */}
      <path
        d="M 0 0 L 1080 0 L 1080 1920 L 0 1920 Z M 64 460 L 64 1080 L 1018 1060 L 1018 520 Q 1005 430 930 430 Z"
        fill="#0d121b"
        fillRule="evenodd"
      />
      <path d="M 64 460 L 930 430 Q 1005 430 1018 520 L 1018 1060 L 64 1080 Z" fill="none" stroke="#1e293b" strokeWidth="10" />

      {/* Panel inferior de puerta y manija */}
      <rect x="0" y="1068" width="1080" height="852" fill="#111722" />
      <rect x="50" y="1105" width="980" height="28" rx="10" fill="#1e2736" stroke={INK} strokeWidth="3" />
      {/* Asiento trasero izquierdo (soporte físico para Toby) */}
      <path
        d="M 590 790 Q 600 680 715 680 L 980 680 Q 1050 680 1060 800 L 1060 1540 L 560 1540 Z"
        fill="url(#carSeatGrad)"
        stroke={INK}
        strokeWidth="5"
      />
      {/* Cabecera del asiento */}
      <rect x="680" y="545" width="230" height="145" rx="34" fill="#181f2b" stroke={INK} strokeWidth="5" />
      <rect x="742" y="685" width="16" height="32" fill="#64748b" />
      <rect x="832" y="685" width="16" height="32" fill="#64748b" />

      {/* Espejo retrovisor superior central con reflejo de los ojos tristes de Connie */}
      {showMirrorConnie && (
        <g transform="translate(270, 310)">
          {/* Soporte al techo */}
          <rect x="248" y="-90" width="24" height="96" fill="#111621" stroke={INK} strokeWidth="4" />
          {/* Carcasa del espejo */}
          <rect x="0" y="0" width="520" height="128" rx="22" fill="#151b26" stroke="#334155" strokeWidth="5" />
          {/* Cristal del retrovisor */}
          <rect x="16" y="14" width="488" height="100" rx="14" fill="#162133" stroke={INK} strokeWidth="3" />
          {/* Silueta del rostro de Connie reflejada en el espejo */}
          <g transform="translate(260, 68)">
            <ellipse cx="0" cy="4" rx="108" ry="44" fill="#c9a58c" opacity="0.88" />
            {/* Cabello oscuro enmarcando arriba */}
            <path d="M -112 -8 Q -64 -48 0 -46 Q 64 -48 112 -8 L 96 -28 Q 0 -36 -96 -28 Z" fill="#3a271c" />
            {/* Ojeras de tristeza */}
            <path d="M -62 18 Q -42 28 -22 18" stroke="#473345" strokeWidth="4" fill="none" opacity="0.65" />
            <path d="M 22 18 Q 42 28 62 18" stroke="#473345" strokeWidth="4" fill="none" opacity="0.65" />
            {/* Ojos verdes tristes de Connie */}
            <ellipse cx="-42" cy="4" rx="20" ry="11" fill="#f1f5f9" stroke={INK} strokeWidth="2.5" />
            <ellipse cx="42" cy="4" rx="20" ry="11" fill="#f1f5f9" stroke={INK} strokeWidth="2.5" />
            <circle cx="-40" cy="4" r="8" fill="#2d7a56" />
            <circle cx="40" cy="4" r="8" fill="#2d7a56" />
            <circle cx="-40" cy="4" r="4" fill={INK} />
            <circle cx="40" cy="4" r="4" fill={INK} />
            <circle cx="-43" cy="1" r="2" fill="#ffffff" />
            <circle cx="37" cy="1" r="2" fill="#ffffff" />
            {/* Cejas inclinadas de preocupación */}
            <path d="M -66 -12 L -20 -18" stroke="#3a271c" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 20 -18 L 66 -12" stroke="#3a271c" strokeWidth="4.5" strokeLinecap="round" />
          </g>
          {/* Reflejo de vidrio sutil */}
          <path d="M 48 16 L 18 112 L 56 112 L 86 16 Z" fill="#e2e8f0" opacity="0.1" />
        </g>
      )}
    </svg>
  );
};

// =========================================================================
// 2. CASA ROGERS, DORMITORIO DENSO Y COMEDOR (RogersHouseProps)
// =========================================================================
export const RogersHouseFacade: React.FC<{ showPorchLight?: boolean }> = ({
  showPorchLight = true,
}) => (
  <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="houseSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#080e1a" />
        <stop offset="60%" stopColor="#122036" />
        <stop offset="100%" stopColor="#0c1522" />
      </linearGradient>
      <radialGradient id="porchGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#e86a17" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#e86a17" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="1080" height="1920" fill="url(#houseSky)" />
    {/* Bosque de pinos tras la casa */}
    {[40, 150, 260, 770, 890, 980].map((px, i) => (
      <path key={i} d={`M ${px - 65} 1260 L ${px} ${680 + (i % 3) * 70} L ${px + 65} 1260 Z`} fill="#0d1e17" />
    ))}
    {/* Césped nocturno y entrada asfaltada */}
    <rect x="0" y="1240" width="1080" height="680" fill="#0d1916" />
    <path d="M 600 1240 L 1080 1240 L 1080 1720 L 420 1720 Z" fill="#1a212c" />

    {/* Fachada azul de la casa Rogers (2 pisos, perspectiva 2.5D) */}
    <g transform="translate(115, 560)">
      {/* Tejado triangular oscuro */}
      <path d="M -30 220 L 340 20 L 710 220 Z" fill="#161d29" stroke={INK} strokeWidth="5" />
      <path d="M 340 20 L 710 220 L 780 235 L 405 32 Z" fill="#0e131c" stroke={INK} strokeWidth="4" />
      {/* Cuerpo azul apagado con tablas horizontales */}
      <rect x="10" y="218" width="660" height="480" fill="#2c4a6b" stroke={INK} strokeWidth="5" />
      {/* Lateral 2.5D sombreado */}
      <path d="M 670 218 L 765 236 L 765 698 L 670 698 Z" fill="#1d334c" stroke={INK} strokeWidth="5" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((row) => (
        <line key={row} x1="14" y1={260 + row * 44} x2="666" y2={260 + row * 44} stroke="#1c324a" strokeWidth="2.5" opacity="0.6" />
      ))}
      {/* Ventanas blancas superiores (cuarto de Toby con luz fría tenue) */}
      <g>
        <rect x="85" y="280" width="128" height="142" fill="#172438" stroke="#e2e8f0" strokeWidth="9" />
        <line x1="149" y1="280" x2="149" y2="422" stroke="#e2e8f0" strokeWidth="6" />
        <line x1="85" y1="351" x2="213" y2="351" stroke="#e2e8f0" strokeWidth="6" />

        <rect x="445" y="280" width="128" height="142" fill="#1f324d" stroke="#e2e8f0" strokeWidth="9" />
        <line x1="509" y1="280" x2="509" y2="422" stroke="#e2e8f0" strokeWidth="6" />
        <line x1="445" y1="351" x2="573" y2="351" stroke="#e2e8f0" strokeWidth="6" />
      </g>
      {/* Porche y puerta principal */}
      <rect x="275" y="485" width="122" height="213" fill="#2b211b" stroke="#e2e8f0" strokeWidth="7" />
      <rect x="80" y="492" width="136" height="136" fill="#e86a17" fillOpacity="0.28" stroke="#e2e8f0" strokeWidth="9" />
      <line x1="148" y1="492" x2="148" y2="628" stroke="#e2e8f0" strokeWidth="6" />
      <line x1="80" y1="560" x2="216" y2="560" stroke="#e2e8f0" strokeWidth="6" />
      {showPorchLight && (
        <g>
          <circle cx="416" cy="526" r="78" fill="url(#porchGlow)" />
          <circle cx="416" cy="526" r="9" fill="#fed7aa" />
        </g>
      )}
    </g>

    {/* Auto viejo estacionado en la entrada */}
    <g transform="translate(560, 1185)">
      <ellipse cx="215" cy="148" rx="225" ry="24" fill="#030508" opacity="0.7" />
      <path d="M 18 92 L 72 34 L 285 26 L 368 78 L 418 86 L 424 134 L 10 134 Z" fill="#3a4554" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M 88 46 L 178 42 L 178 82 L 58 82 Z" fill="#162133" stroke={INK} strokeWidth="3" />
      <path d="M 196 42 L 278 40 L 336 80 L 196 82 Z" fill="#162133" stroke={INK} strokeWidth="3" />
      <circle cx="102" cy="134" r="34" fill="#0d1118" stroke={INK} strokeWidth="4" />
      <circle cx="102" cy="134" r="15" fill="#64748b" />
      <circle cx="342" cy="134" r="34" fill="#0d1118" stroke={INK} strokeWidth="4" />
      <circle cx="342" cy="134" r="15" fill="#64748b" />
    </g>
  </svg>
);

export const TobyBedroomBackdrop: React.FC<{
  showStreetlightGlow?: boolean;
  crackedLyraFrame?: boolean;
}> = ({ showStreetlightGlow = true, crackedLyraFrame = true }) => (
  <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="roomWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0f1726" />
        <stop offset="100%" stopColor="#0a0f18" />
      </linearGradient>
      <radialGradient id="lampHalo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.82" />
        <stop offset="45%" stopColor="#e86a17" stopOpacity="0.34" />
        <stop offset="100%" stopColor="#e86a17" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Pared del dormitorio */}
    <rect width="1080" height="1920" fill="url(#roomWall)" />
    {/* Zócalo y piso de madera oscura */}
    <rect x="0" y="1320" width="1080" height="600" fill="#171412" />
    <rect x="0" y="1308" width="1080" height="22" fill="#231d19" stroke={INK} strokeWidth="3" />

    {/* Ventana grande mirando hacia la calle nocturna, bosque de pinos y farol encendido */}
    <g transform="translate(465, 340)">
      <rect x="0" y="0" width="445" height="610" fill="#08101c" stroke="#2c3748" strokeWidth="14" />
      {/* Bosque nocturno fuera de la ventana */}
      <path d="M 8 598 L 76 340 L 146 598 Z" fill="#0b1a14" />
      <path d="M 110 598 L 190 290 L 270 598 Z" fill="#10241c" />
      <path d="M 275 598 L 358 310 L 438 598 Z" fill="#0c1c16" />
      {/* Farol de la calle encendido */}
      <rect x="334" y="152" width="12" height="448" fill="#1f2937" />
      <path d="M 284 152 L 346 152 L 346 164 L 294 164 Z" fill="#334155" />
      {showStreetlightGlow && (
        <g>
          <circle cx="290" cy="176" r="158" fill="url(#lampHalo)" />
          <ellipse cx="290" cy="170" rx="18" ry="8" fill="#fef3c7" />
          {/* Cono de luz bajando hacia el suelo */}
          <path d="M 274 176 L 176 598 L 414 598 L 306 176 Z" fill="#e86a17" opacity="0.14" />
        </g>
      )}
      {/* Cruces del marco de ventana */}
      <line x1="222" y1="0" x2="222" y2="610" stroke="#232c3b" strokeWidth="10" />
      <line x1="0" y1="305" x2="445" y2="305" stroke="#232c3b" strokeWidth="10" />
      {/* Cortinas laterales oscuras */}
      <path d="M -24 -16 L 62 -16 L 44 634 L -24 634 Z" fill="#1c2433" stroke={INK} strokeWidth="4" />
      <path d="M 386 -16 L 470 -16 L 470 634 L 404 634 Z" fill="#1c2433" stroke={INK} strokeWidth="4" />
    </g>

    {/* Pared izquierda llena de fotos familiares enmarcadas (una agrietada de Lyra) */}
    <g transform="translate(86, 400)">
      {/* Foto 1 */}
      <rect x="0" y="0" width="126" height="156" rx="4" fill="#2e241d" stroke={INK} strokeWidth="4" />
      <rect x="12" y="12" width="102" height="132" fill="#223044" />
      <circle cx="44" cy="60" r="16" fill="#d9c2ae" />
      <circle cx="82" cy="64" r="15" fill="#e5cbb5" />
      <path d="M 24 140 Q 44 92 64 140 M 62 140 Q 82 96 102 140" fill="#334155" />

      {/* Foto 2 — Retrato de Lyra (con grieta en el vidrio) */}
      <rect x="154" y="34" width="144" height="178" rx="4" fill="#362820" stroke={INK} strokeWidth="4" />
      <rect x="168" y="48" width="116" height="150" fill="#2b3d54" />
      <circle cx="226" cy="108" r="22" fill="#ecd0bc" />
      <path d="M 200 100 Q 226 68 252 100 L 258 134 L 194 134 Z" fill="#d1ab62" />
      <path d="M 192 194 Q 226 142 260 194 Z" fill="#64748b" />
      {crackedLyraFrame && (
        <path
          d="M 172 62 L 222 118 L 204 166 L 234 196 M 222 118 L 278 134"
          stroke="#f8fafc"
          strokeWidth="2.5"
          fill="none"
          opacity="0.82"
        />
      )}

      {/* Foto 3 inferior */}
      <rect x="18" y="186" width="112" height="134" rx="4" fill="#271e19" stroke={INK} strokeWidth="4" />
      <rect x="28" y="196" width="92" height="114" fill="#1d2838" />
      <circle cx="74" cy="242" r="18" fill="#d6b9a3" />
      <path d="M 46 308 Q 74 268 102 308 Z" fill="#3b5263" />
    </g>

    {/* Armario izquierdo y cama en plano medio */}
    <rect x="44" y="800" width="230" height="530" fill="#1e1815" stroke={INK} strokeWidth="5" />
    <line x1="159" y1="800" x2="159" y2="1330" stroke={INK} strokeWidth="4" />
    <circle cx="144" cy="1065" r="7" fill="#64748b" />
    <circle cx="174" cy="1065" r="7" fill="#64748b" />

    {/* Cama deshecha de Toby */}
    <g transform="translate(245, 1085)">
      <rect x="0" y="70" width="620" height="185" rx="12" fill="#232c3d" stroke={INK} strokeWidth="5" />
      <path d="M 10 92 Q 160 54 340 82 Q 490 60 612 94 L 612 224 L 10 224 Z" fill="#2c3a50" stroke={INK} strokeWidth="4" />
      <rect x="26" y="42" width="142" height="56" rx="18" fill="#cbd5e1" stroke={INK} strokeWidth="4" />
      <rect x="0" y="0" width="28" height="276" rx="6" fill="#2b211b" stroke={INK} strokeWidth="4" />
      <rect x="596" y="130" width="28" height="146" rx="6" fill="#2b211b" stroke={INK} strokeWidth="4" />
    </g>
  </svg>
);

export const DiningTableEmptyChair: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
    {/* Fondo comedor nocturno opresivo */}
    <rect width="1080" height="1920" fill="#0e1420" />
    {/* Lámpara colgante central con luz ámbar fría */}
    <line x1="540" y1="0" x2="540" y2="410" stroke="#1e293b" strokeWidth="6" />
    <path d="M 465 462 L 496 408 L 584 408 L 615 462 Z" fill="#292524" stroke={INK} strokeWidth="4" />
    <path d="M 472 462 L 180 1340 L 900 1340 L 608 462 Z" fill="#e86a17" opacity="0.09" />
    {/* Marco vacío / foto familiar en la pared */}
    <rect x="430" y="540" width="220" height="150" fill="#211a16" stroke={INK} strokeWidth="4" />
    <rect x="444" y="554" width="192" height="122" fill="#182334" />
    {/* Silla VACÍA de Lyra (izquierda de la mesa) */}
    <g transform="translate(150, 955)">
      <rect x="0" y="0" width="20" height="390" rx="5" fill="#3a281c" stroke={INK} strokeWidth="4" />
      <rect x="14" y="20" width="118" height="24" rx="4" fill="#4d3525" stroke={INK} strokeWidth="3" />
      <rect x="14" y="76" width="118" height="22" rx="4" fill="#4d3525" stroke={INK} strokeWidth="3" />
      <rect x="10" y="196" width="156" height="26" rx="6" fill="#4d3525" stroke={INK} strokeWidth="4" />
      <rect x="138" y="220" width="20" height="170" rx="4" fill="#3a281c" stroke={INK} strokeWidth="4" />
    </g>
    {/* Mesa de comedor de madera */}
    <rect x="190" y="1095" width="700" height="36" rx="8" fill="#4a3322" stroke={INK} strokeWidth="5" />
    <rect x="235" y="1131" width="28" height="240" fill="#362417" stroke={INK} strokeWidth="4" />
    <rect x="815" y="1131" width="28" height="240" fill="#362417" stroke={INK} strokeWidth="4" />
    {/* Plato intacto frente a la silla vacía */}
    <ellipse cx="306" cy="1093" rx="58" ry="12" fill="#cbd5e1" stroke={INK} strokeWidth="3" />
    <ellipse cx="306" cy="1093" rx="36" ry="6" fill="#94a3b8" />
    {/* Botella y vaso en el lado del padre */}
    <path d="M 736 998 L 750 998 L 752 1022 L 764 1038 L 764 1094 L 722 1094 L 722 1038 L 734 1022 Z" fill="#1c2a1e" stroke={INK} strokeWidth="3.2" />
    <rect x="676" y="1054" width="28" height="40" rx="3" fill="#94a3b8" fillOpacity="0.35" stroke="#cbd5e1" strokeWidth="2.5" />
  </svg>
);

// =========================================================================
// 3. GARAJE LLENO DE HERRAMIENTAS E INCENDIO 3 CAPAS (GarageAndFireProps)
// =========================================================================
export const GarageWorkbenchBackdrop: React.FC<{
  showHatchetsOnBench?: boolean;
}> = ({ showHatchetsOnBench = true }) => (
  <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
    <rect width="1080" height="1920" fill="#10151e" />
    {/* Pared de bloques de cemento */}
    {[0, 1, 2, 3, 4, 5, 6, 7].map((r) => (
      <line key={r} x1="0" y1={320 + r * 115} x2="1080" y2={320 + r * 115} stroke="#1d2432" strokeWidth="3" />
    ))}
    {/* Panel perforado (pegboard) lleno de herramientas */}
    <rect x="78" y="420" width="820" height="470" rx="8" fill="#231c16" stroke={INK} strokeWidth="5" />
    {/* Llaves inglesas, martillo y serrucho colgados */}
    <g stroke={INK} strokeWidth="3">
      <rect x="132" y="478" width="16" height="145" rx="6" fill="#64748b" />
      <circle cx="140" cy="472" r="20" fill="#64748b" />
      <rect x="208" y="492" width="14" height="130" rx="5" fill="#94a3b8" />
      <rect x="184" y="476" width="62" height="24" rx="4" fill="#475569" />
      {/* Serrucho */}
      <path d="M 308 485 L 352 485 L 344 745 L 314 730 Z" fill="#94a3b8" />
      <rect x="296" y="465" width="66" height="32" rx="8" fill="#7c4a26" />
      {/* Destornilladores */}
      {[420, 466, 512].map((dx, i) => (
        <g key={i}>
          <rect x={dx} y="535" width="8" height="96" fill="#cbd5e1" />
          <rect x={dx - 7} y="482" width="22" height="58" rx="6" fill={i === 1 ? "#dc2626" : "#eab308"} />
        </g>
      ))}
    </g>

    {/* Estante superior lleno de frascos de vidrio con clavos y tornillos */}
    <rect x="570" y="695" width="315" height="22" fill="#3a2a1e" stroke={INK} strokeWidth="4" />
    {[592, 668, 744, 818].map((jx, idx) => (
      <g key={idx} transform={`translate(${jx}, 608)`}>
        <rect x="0" y="14" width="56" height="72" rx="10" fill="#93c5fd" fillOpacity="0.2" stroke="#cbd5e1" strokeWidth="2.8" />
        <rect x="6" y="2" width="44" height="14" rx="3" fill="#64748b" stroke={INK} strokeWidth="2.5" />
        {/* Clavos dentro del frasco */}
        <path d="M 12 78 L 22 44 M 24 78 L 32 48 M 36 78 L 44 46 M 18 78 L 40 58" stroke="#94a3b8" strokeWidth="3" />
      </g>
    ))}

    {/* Mesa de taller en primer/medio plano */}
    <rect x="46" y="1060" width="988" height="44" rx="6" fill="#443022" stroke={INK} strokeWidth="5" />
    <rect x="86" y="1104" width="38" height="440" fill="#2c1e15" stroke={INK} strokeWidth="4" />
    <rect x="920" y="1104" width="38" height="440" fill="#2c1e15" stroke={INK} strokeWidth="4" />

    {/* Bidón rojo de gasolina + caja de fósforos + dos hachas sobre la mesa */}
    {showHatchetsOnBench && (
      <g>
        {/* Bidón rojo */}
        <g transform="translate(755, 922)">
          <path d="M 0 32 L 24 0 L 92 0 L 116 24 L 116 138 L 0 138 Z" fill="#b91c1c" stroke={INK} strokeWidth="4" />
          <path d="M 24 0 L 32 -22 L 78 -22 L 86 0" stroke="#dc2626" strokeWidth="10" fill="none" />
          <path d="M 88 2 L 118 -24 L 128 -14 L 98 12 Z" fill="#eab308" stroke={INK} strokeWidth="3" />
          <path d="M 22 44 L 92 114 M 92 44 L 22 114" stroke="#7f1d1d" strokeWidth="7" opacity="0.7" />
        </g>
        {/* Caja de fósforos */}
        <g transform="translate(615, 1022)">
          <rect x="0" y="0" width="76" height="36" rx="4" fill="#d97706" stroke={INK} strokeWidth="3" />
          <rect x="10" y="8" width="56" height="20" fill="#fef3c7" />
          <circle cx="38" cy="18" r="6" fill="#dc2626" />
        </g>
        {/* Hacha nueva mango naranja */}
        <g transform="translate(260, 1032) rotate(-6)">
          <rect x="0" y="0" width="210" height="22" rx="8" fill="#ea580c" stroke={INK} strokeWidth="3.5" />
          <rect x="0" y="0" width="72" height="22" rx="6" fill="#1e2229" stroke={INK} strokeWidth="3" />
          <path d="M 168 -18 L 216 -16 L 234 54 Q 192 66 154 44 L 166 20 Z" fill="#cbd5e1" stroke={INK} strokeWidth="3.5" />
        </g>
        {/* Hacha vieja mango madera */}
        <g transform="translate(290, 956) rotate(8)">
          <rect x="0" y="0" width="204" height="22" rx="8" fill="#7c5636" stroke={INK} strokeWidth="3.5" />
          <path d="M 162 -16 L 208 -14 L 222 50 Q 184 62 148 42 L 160 18 Z" fill="#6b7280" stroke={INK} strokeWidth="3.5" />
          <path d="M 166 8 L 202 18 L 194 42 L 160 32 Z" fill="#92400e" opacity="0.6" />
        </g>
      </g>
    )}
  </svg>
);

export const FireWall3Layer: React.FC<{
  intensity?: number;
  frameOverride?: number;
}> = ({ intensity = 1, frameOverride }) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;

  const flicker1 = Math.sin(frame * 0.24) * 18;
  const flicker2 = Math.cos(frame * 0.31 + 1.1) * 22;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <defs>
        <linearGradient id="fireDeep" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#9e1b24" stopOpacity={0.92 * intensity} />
          <stop offset="55%" stopColor="#d9531e" stopOpacity={0.78 * intensity} />
          <stop offset="100%" stopColor="#e86a17" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="fireMid" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#e86a17" stopOpacity={0.95 * intensity} />
          <stop offset="65%" stopColor="#f59e0b" stopOpacity={0.75 * intensity} />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Capa trasera de humo oscuro volumétrico */}
      {[0, 1, 2, 3, 4].map((i) => {
        const sy = 1040 - ((frame * 2.4 + i * 190) % 680);
        const sx = 120 + i * 215 + Math.sin(frame * 0.05 + i) * 28;
        return <circle key={i} cx={sx} cy={sy} r={130 + (i % 2) * 35} fill="#1b1f26" opacity={0.28 * intensity} />;
      })}

      {/* Capa 1: Llamas profundas carmesí-ámbar */}
      <path
        d={`M -40 1920 L -40 1320 Q 110 ${1060 + flicker1} 230 1280 Q 380 ${980 - flicker2} 540 1240 Q 700 ${1010 + flicker2} 860 1270 Q 980 ${1080 - flicker1} 1120 1300 L 1120 1920 Z`}
        fill="url(#fireDeep)"
      />
      {/* Capa 2: Llamas medias naranjas brillantes */}
      <path
        d={`M -40 1920 L -40 1440 Q 140 ${1210 - flicker2} 290 1400 Q 450 ${1140 + flicker1} 610 1380 Q 770 ${1180 - flicker1} 930 1420 Q 1030 ${1250 + flicker2} 1120 1440 L 1120 1920 Z`}
        fill="url(#fireMid)"
      />
      {/* Capa 3: Núcleo incandescente inferior */}
      <path
        d={`M -40 1920 L -40 1580 Q 180 ${1420 + flicker1} 360 1540 Q 540 ${1360 - flicker2} 720 1540 Q 900 ${1410 + flicker2} 1120 1560 L 1120 1920 Z`}
        fill="#fde047"
        opacity={0.48 * intensity}
      />

      {/* Brasas flotantes deterministas ascendiendo */}
      {Array.from({ length: 24 }).map((_, idx) => {
        const seed = idx * 37 + 11;
        const baseX = random(seed) * 1020 + 30;
        const speedY = 3.2 + random(seed + 1) * 4.6;
        const y = 1860 - ((frame * speedY + random(seed + 2) * 1500) % 1620);
        const x = baseX + Math.sin(frame * 0.08 + idx) * 26;
        const r = 2.5 + random(seed + 3) * 4.5;
        return (
          <circle
            key={idx}
            cx={x}
            cy={y}
            r={r}
            fill={idx % 3 === 0 ? "#fef08a" : "#f97316"}
            opacity={0.78 * intensity}
          />
        );
      })}
    </svg>
  );
};

export const DistantPatrolLights: React.FC<{
  opacity?: number;
  frameOverride?: number;
}> = ({ opacity = 0.72, frameOverride }) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const redPulse = Math.max(0, Math.sin(frame * 0.34));
  const bluePulse = Math.max(0, -Math.sin(frame * 0.34));

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <defs>
        <radialGradient id="sirenRed" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#dc2626" stopOpacity={0.72 * redPulse * opacity} />
          <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sirenBlue" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2563eb" stopOpacity={0.72 * bluePulse * opacity} />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="240" cy="760" r="320" fill="url(#sirenRed)" />
      <circle cx="820" cy="740" r="320" fill="url(#sirenBlue)" />
    </svg>
  );
};

// =========================================================================
// 4. FICHAS CLÍNICAS Y TELEVISOR DE NOTICIERO (DiagnosisCards & NewsBroadcastTv)
// =========================================================================
export const DiagnosisCards: React.FC<{
  showPainCard?: boolean;
  showTouretteCard?: boolean;
  showSchoolEcho?: boolean;
}> = ({ showPainCard = true, showTouretteCard = true, showSchoolEcho = false }) => (
  <div
    style={{
      position: "absolute",
      top: 308,
      left: 74,
      width: 828,
      display: "flex",
      flexDirection: "column",
      gap: 14,
      pointerEvents: "none",
    }}
  >
    {showPainCard && (
      <div
        style={{
          background: "rgba(12, 19, 32, 0.9)",
          border: "2px solid #9e1b24",
          borderLeft: "8px solid #dc2626",
          borderRadius: 10,
          padding: "14px 22px",
          color: "#f1f5f9",
          fontFamily: "system-ui, sans-serif",
          boxShadow: "0 12px 30px rgba(0,0,0,0.55)",
        }}
      >
        <div style={{ fontSize: 18, letterSpacing: 2.5, color: "#f87171", fontWeight: 700 }}>
          EXPEDIENTE CLÍNICO · CIPA
        </div>
        <div style={{ fontSize: 30, fontWeight: 900, letterSpacing: 1 }}>
          INSENSIBILIDAD AL DOLOR
        </div>
      </div>
    )}

    {showTouretteCard && (
      <div
        style={{
          background: "rgba(12, 19, 32, 0.9)",
          border: "2px solid #e86a17",
          borderLeft: "8px solid #f59e0b",
          borderRadius: 10,
          padding: "14px 22px",
          color: "#f1f5f9",
          fontFamily: "system-ui, sans-serif",
          boxShadow: "0 12px 30px rgba(0,0,0,0.55)",
        }}
      >
        <div style={{ fontSize: 18, letterSpacing: 2.5, color: "#fbbf24", fontWeight: 700 }}>
          TRASTORNO NEUROLÓGICO · TICS MOTORES
        </div>
        <div style={{ fontSize: 30, fontWeight: 900, letterSpacing: 1 }}>
          SÍNDROME DE TOURETTE
        </div>
      </div>
    )}

    {showSchoolEcho && (
      <div
        style={{
          alignSelf: "flex-end",
          background: "rgba(158, 27, 36, 0.9)",
          border: "2px solid #fecaca",
          borderRadius: 8,
          padding: "10px 20px",
          color: "#ffffff",
          fontFamily: "monospace",
          fontSize: 28,
          fontWeight: 900,
          letterSpacing: 3,
        }}
      >
        “TICCI-TOBY”
      </div>
    )}
  </div>
);

export const NewsBroadcastTv: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  frameOverride?: number;
}> = ({ x = 0, y = 0, scale = 1, frameOverride }) => {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const blinkLive = Math.floor(frame / 15) % 2 === 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Mueble de sala y televisor 2010 */}
      <rect x="65" y="458" width="690" height="44" rx="8" fill="#2c221b" stroke={INK} strokeWidth="5" />
      <rect x="365" y="418" width="90" height="44" fill="#181d26" stroke={INK} strokeWidth="4" />
      {/* Marco exterior de TV */}
      <rect x="30" y="20" width="760" height="404" rx="18" fill="#141820" stroke="#334155" strokeWidth="6" />
      {/* Pantalla del noticiero */}
      <rect x="52" y="42" width="716" height="360" rx="8" fill="#101c2e" stroke={INK} strokeWidth="4" />

      {/* Banda roja superior ÚLTIMA HORA */}
      <rect x="52" y="42" width="716" height="58" fill="#9e1b24" />
      <circle cx="88" cy="71" r="9" fill={blinkLive ? "#fef08a" : "#7f1d1d"} />
      <text x="112" y="81" fill="#ffffff" fontSize="28" fontWeight="900" fontFamily="system-ui, sans-serif" letterSpacing="1.5">
        ÚLTIMA HORA · BOSQUE DE PINOS
      </text>

      {/* Panel izquierdo: Evidencia del hacha vieja oxidada hallada en el bosque */}
      <rect x="76" y="116" width="320" height="202" rx="6" fill="#0d1a16" stroke="#334155" strokeWidth="3" />
      {/* Fondo de pinos y tierra */}
      <path d="M 78 316 L 136 172 L 194 316 Z" fill="#10241c" />
      <path d="M 218 316 L 288 158 L 358 316 Z" fill="#132b21" />
      <rect x="78" y="266" width="316" height="50" fill="#1d2229" />
      {/* Hacha vieja oxidada resaltada con círculo de evidencia */}
      <g transform="translate(152, 232) rotate(-14)">
        <rect x="0" y="0" width="146" height="16" rx="6" fill="#7c5636" stroke={INK} strokeWidth="3" />
        <path d="M 114 -14 L 146 -12 L 158 34 Q 128 42 104 28 L 112 14 Z" fill="#6b7280" stroke={INK} strokeWidth="3" />
        <path d="M 118 4 L 144 12 L 138 28 L 112 20 Z" fill="#92400e" opacity="0.72" />
      </g>
      <rect x="86" y="124" width="176" height="28" rx="4" fill="rgba(7,10,16,0.8)" />
      <text x="96" y="144" fill="#fbbf24" fontSize="16" fontWeight="800" fontFamily="monospace">
        HACHA VIEJA HALLADA
      </text>

      {/* Panel derecho: Ficha de TOBY ROGERS (17) · DESAPARECIDO */}
      <rect x="414" y="116" width="330" height="202" rx="6" fill="#172336" stroke="#475569" strokeWidth="3" />
      {/* Retrato en blanco y negro de Toby */}
      <rect x="430" y="130" width="110" height="132" fill="#1e293b" stroke="#94a3b8" strokeWidth="2.5" />
      <path d="M 446 260 Q 485 212 524 260 Z" fill="#334155" stroke={INK} strokeWidth="2" />
      <rect x="477" y="202" width="16" height="20" fill="#b8c4d4" />
      <ellipse cx="485" cy="182" rx="23" ry="27" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      <path d="M 458 176 L 463 148 L 485 154 L 504 146 L 512 176 L 498 164 L 485 170 L 472 164 Z" fill="#171e2b" stroke={INK} strokeWidth="2" />
      <circle cx="477" cy="182" r="2.6" fill="#0f172a" />
      <circle cx="493" cy="182" r="2.6" fill="#0f172a" />
      <path d="M 479 196 L 491 196" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
      {/* Textos de la ficha */}
      <text x="556" y="160" fill="#f8fafc" fontSize="22" fontWeight="900" fontFamily="system-ui, sans-serif">
        TOBY ROGERS
      </text>
      <text x="556" y="188" fill="#cbd5e1" fontSize="19" fontWeight="700" fontFamily="monospace">
        EDAD: 17 AÑOS
      </text>
      <rect x="556" y="206" width="172" height="34" rx="4" fill="#9e1b24" />
      <text x="568" y="229" fill="#ffffff" fontSize="19" fontWeight="900" fontFamily="monospace">
        DESAPARECIDO
      </text>
      <text x="430" y="294" fill="#fde047" fontSize="17" fontWeight="800" fontFamily="monospace">
        4 VÍCTIMAS · SIN RASTRO
      </text>

      {/* Cinta inferior (Ticker) */}
      <rect x="52" y="340" width="716" height="62" fill="#09101c" />
      <rect x="52" y="340" width="716" height="4" fill="#e86a17" />
      <text x="410" y="379" textAnchor="middle" fill="#e2e8f0" fontSize="17.5" fontWeight="800" fontFamily="monospace">
        POLICÍA BUSCA EN EL BOSQUE · INCENDIO CONTROLADO
      </text>
    </g>
  );
};
