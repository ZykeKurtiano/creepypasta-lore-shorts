import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AudioMaster } from "./components/AudioMaster";
import { KineticSubtitles } from "./components/KineticSubtitles";
import { SceneTransitions } from "./components/SceneTransitions";
import { VhsPostProcess } from "./components/VhsPostProcess";
import { SCENES } from "./data/episodeConfig";
import { Scene1VaultMaltin } from "./scenes/Scene1VaultMaltin";
import { Scene2MinuteSixGrin } from "./scenes/Scene2MinuteSixGrin";
import { Scene3MusicBoxAssistant } from "./scenes/Scene3MusicBoxAssistant";
import { Scene4YoutubeFnfLegacy } from "./scenes/Scene4YoutubeFnfLegacy";
import { Scene5Retake1928Theft } from "./scenes/Scene5Retake1928Theft";
import { Scene6FestivalRevenge } from "./scenes/Scene6FestivalRevenge";
import { Scene7OutroCta } from "./scenes/Scene7OutroCta";

/**
 * MainComposition v11 — Orquestador maestro (Estándar v11).
 *
 * Monta las 7 escenas 2.5D en <Sequence> con los límites exactos de SCENES,
 * apila las transiciones físicas limpias, los subtítulos cinéticos, el
 * post-proceso de celuloide (SIN SHAKE) y la mezcla de audio.
 *
 * CERO shake / translate / rotate global: ningún movimiento de cámara
 * continuo en este nivel; los zooms y paneos suaves motivados viven dentro
 * de cada escena con Easing.inOut(Easing.cubic).
 */

interface SceneSpec {
  start: number;
  end: number;
  Component: React.FC;
}

const SCENE_SPECS: SceneSpec[] = [
  { start: SCENES.scene1.start, end: SCENES.scene1.end, Component: Scene1VaultMaltin },
  { start: SCENES.scene2.start, end: SCENES.scene2.end, Component: Scene2MinuteSixGrin },
  { start: SCENES.scene3.start, end: SCENES.scene3.end, Component: Scene3MusicBoxAssistant },
  { start: SCENES.scene4.start, end: SCENES.scene4.end, Component: Scene4YoutubeFnfLegacy },
  { start: SCENES.scene5.start, end: SCENES.scene5.end, Component: Scene5Retake1928Theft },
  { start: SCENES.scene6.start, end: SCENES.scene6.end, Component: Scene6FestivalRevenge },
  { start: SCENES.scene7.start, end: SCENES.scene7.end, Component: Scene7OutroCta },
];

export const MainComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#040507" }}>
      {/* Las 7 escenas, cada una con sus límites exactos de SCENES */}
      {SCENE_SPECS.map(({ start, end, Component }, i) => (
        <Sequence
          key={i}
          from={start}
          durationInFrames={end - start}
          style={{ position: "absolute", inset: 0 }}
        >
          <Component />
        </Sequence>
      ))}

      {/* Transiciones físicas limpias entre escenas (SIN SHAKE) */}
      <SceneTransitions />

      {/* Subtítulos cinéticos palabra por palabra */}
      <KineticSubtitles />

      {/* Post-procesado de celuloide + HUD (SIN SHAKE) */}
      <VhsPostProcess />

      {/* Mezcla de audio */}
      <AudioMaster />
    </AbsoluteFill>
  );
};
