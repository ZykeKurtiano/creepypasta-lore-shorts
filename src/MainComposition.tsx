import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AudioMaster } from "./components/AudioMaster";
import { KineticSubtitles } from "./components/KineticSubtitles";
import { SceneTransitions } from "./components/SceneTransitions";
import { VhsPostProcess } from "./components/VhsPostProcess";
import { SCENES } from "./data/episodeConfig";
import { Scene1KyleDiscTitle } from "./scenes/Scene1KyleDiscTitle";
import { Scene2SelectTailsHill } from "./scenes/Scene2SelectTailsHill";
import { Scene3KnucklesMetalRun } from "./scenes/Scene3KnucklesMetalRun";
import { Scene4RobotnikIamGod } from "./scenes/Scene4RobotnikIamGod";
import { Scene5Round2PlushieBed } from "./scenes/Scene5Round2PlushieBed";
import { Scene6SpiritsAndRetake } from "./scenes/Scene6SpiritsAndRetake";
import { Scene7SplitDebateOutro } from "./scenes/Scene7SplitDebateOutro";

/**
 * MainComposition — Orquestador maestro (Estándar v11, 7 escenas).
 *
 * Conecta las 7 escenas 2.5D en <Sequence> con sus límites exactos y apila
 * encima las transiciones, los subtítulos cinéticos, el post-proceso VHS
 * (SIN SHAKE) y la mezcla de audio. CERO vibración continua: cada escena
 * gestiona internamente sus zooms/paneos suaves con Easing.inOut(Easing.cubic).
 */

interface SceneSpec {
  start: number;
  end: number;
  Component: React.FC;
}

const SCENE_SPECS: SceneSpec[] = [
  { start: SCENES.scene1.start, end: SCENES.scene1.end, Component: Scene1KyleDiscTitle },
  { start: SCENES.scene2.start, end: SCENES.scene2.end, Component: Scene2SelectTailsHill },
  { start: SCENES.scene3.start, end: SCENES.scene3.end, Component: Scene3KnucklesMetalRun },
  { start: SCENES.scene4.start, end: SCENES.scene4.end, Component: Scene4RobotnikIamGod },
  { start: SCENES.scene5.start, end: SCENES.scene5.end, Component: Scene5Round2PlushieBed },
  { start: SCENES.scene6.start, end: SCENES.scene6.end, Component: Scene6SpiritsAndRetake },
  { start: SCENES.scene7.start, end: SCENES.scene7.end, Component: Scene7SplitDebateOutro },
];

export const MainComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#040507" }}>
      {/* Escenas 2.5D con sus límites exactos */}
      {SCENE_SPECS.map(({ start, end, Component }) => (
        <Sequence key={start} from={start} durationInFrames={end - start}>
          <Component />
        </Sequence>
      ))}

      {/* Transiciones limpias entre escenas */}
      <SceneTransitions />

      {/* Subtítulos cinéticos palabra por palabra (Zona Segura) */}
      <KineticSubtitles />

      {/* Post-procesado VHS SIN SHAKE */}
      <VhsPostProcess />

      {/* Mezcla de audio */}
      <AudioMaster />
    </AbsoluteFill>
  );
};
