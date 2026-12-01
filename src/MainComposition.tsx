import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AudioMaster } from "./components/AudioMaster";
import { Camera25D } from "./components/Camera25D";
import { KineticSubtitles } from "./components/KineticSubtitles";
import { SceneTransitions } from "./components/SceneTransitions";
import { VhsPostProcess } from "./components/VhsPostProcess";
import { SCENES } from "./data/episodeConfig";
import { Scene1NesIntro } from "./scenes/Scene1NesIntro";
import { Scene2NotGezora } from "./scenes/Scene2NotGezora";
import { Scene3WorldsAllies } from "./scenes/Scene3WorldsAllies";
import { Scene4RedRun } from "./scenes/Scene4RedRun";
import { Scene5MelissaCemetery } from "./scenes/Scene5MelissaCemetery";
import { Scene6ZenithPain } from "./scenes/Scene6ZenithPain";
import { Scene7AcaciusTriumph } from "./scenes/Scene7AcaciusTriumph";
import { Scene8TributeOutro } from "./scenes/Scene8TributeOutro";

/**
 * MainComposition — Orquestador maestro (Estándar v11).
 *
 * Monta las 8 escenas 2.5D en <Sequence> (límites exactos desde `SCENES`),
 * envuelve cada una con la Camera25D (deriva de zoom cinematográfica suave,
 * SIN SHAKE) y apila encima las transiciones, los subtítulos cinéticos, el
 * post-procesado VHS y la mezcla de audio.
 */

interface SceneSpec {
  start: number;
  end: number;
  Component: React.FC;
}

const SCENE_SPECS: SceneSpec[] = [
  { start: SCENES.scene1.start, end: SCENES.scene1.end, Component: Scene1NesIntro },
  { start: SCENES.scene2.start, end: SCENES.scene2.end, Component: Scene2NotGezora },
  { start: SCENES.scene3.start, end: SCENES.scene3.end, Component: Scene3WorldsAllies },
  { start: SCENES.scene4.start, end: SCENES.scene4.end, Component: Scene4RedRun },
  { start: SCENES.scene5.start, end: SCENES.scene5.end, Component: Scene5MelissaCemetery },
  { start: SCENES.scene6.start, end: SCENES.scene6.end, Component: Scene6ZenithPain },
  { start: SCENES.scene7.start, end: SCENES.scene7.end, Component: Scene7AcaciusTriumph },
  { start: SCENES.scene8.start, end: SCENES.scene8.end, Component: Scene8TributeOutro },
];

export const MainComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#040507" }}>
      {SCENE_SPECS.map(({ start, end, Component }, i) => (
        <Sequence key={i} from={start} durationInFrames={end - start}>
          <Camera25D sceneStart={start} sceneEnd={end} zoomDrift={0.04}>
            <Component />
          </Camera25D>
        </Sequence>
      ))}

      {/* Transiciones suaves entre escenas */}
      <SceneTransitions />

      {/* Subtítulos cinéticos palabra por palabra */}
      <KineticSubtitles />

      {/* Post-procesado VHS + viñeta */}
      <VhsPostProcess />

      {/* Mezcla de audio */}
      <AudioMaster />
    </AbsoluteFill>
  );
};
