import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AudioMaster } from "./components/AudioMaster";
import { KineticSubtitles } from "./components/KineticSubtitles";
import { SceneTransitions } from "./components/SceneTransitions";
import { VhsPostProcess } from "./components/VhsPostProcess";
import { SCENES } from "./data/episodeConfig";
import { Scene1FogCapture } from "./scenes/Scene1FogCapture";
import { Scene2Anomalies } from "./scenes/Scene2Anomalies";
import { Scene3ForumStop } from "./scenes/Scene3ForumStop";
import { Scene4NotchAndStream } from "./scenes/Scene4NotchAndStream";
import { Scene5ChangelogsAndSeed } from "./scenes/Scene5ChangelogsAndSeed";
import { Scene6ModernRetakes } from "./scenes/Scene6ModernRetakes";
import { Scene7FinalQuestion } from "./scenes/Scene7FinalQuestion";

/**
 * MainComposition v11 — Orquestador maestro del episodio Herobrine.
 *
 * Monta las 7 escenas 2.5D mediante <Sequence> con los límites exactos de
 * `SCENES` (0..2683 @ 30 fps), envuelve el contenido visual con
 * <VhsPostProcess> (SIN shake) y apila encima las transiciones ancladas a
 * objetos, los subtítulos cinéticos y la mezcla de audio.
 *
 * CERO screen shake: no hay translate(sin/cos) ni rotate(sin) oscilatorio;
 * todo el movimiento vive dentro de cada escena como zoom/paneo motivado.
 */

interface SceneSpec {
  start: number;
  end: number;
  Component: React.FC;
}

const SCENE_SPECS: SceneSpec[] = [
  {
    start: SCENES.scene1.start,
    end: SCENES.scene1.end,
    Component: Scene1FogCapture,
  },
  {
    start: SCENES.scene2.start,
    end: SCENES.scene2.end,
    Component: Scene2Anomalies,
  },
  {
    start: SCENES.scene3.start,
    end: SCENES.scene3.end,
    Component: Scene3ForumStop,
  },
  {
    start: SCENES.scene4.start,
    end: SCENES.scene4.end,
    Component: Scene4NotchAndStream,
  },
  {
    start: SCENES.scene5.start,
    end: SCENES.scene5.end,
    Component: Scene5ChangelogsAndSeed,
  },
  {
    start: SCENES.scene6.start,
    end: SCENES.scene6.end,
    Component: Scene6ModernRetakes,
  },
  {
    start: SCENES.scene7.start,
    end: SCENES.scene7.end,
    Component: Scene7FinalQuestion,
  },
];

export const MainComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#040507" }}>
      {/* Contenido visual con post-procesado VHS suave (cero shake) */}
      <VhsPostProcess>
        {SCENE_SPECS.map(({ start, end, Component }) => (
          <Sequence
            key={start}
            from={start}
            durationInFrames={end - start}
          >
            <Component />
          </Sequence>
        ))}
      </VhsPostProcess>

      {/* Transiciones ancladas a objetos entre escenas */}
      <SceneTransitions />

      {/* Subtítulos cinéticos palabra por palabra */}
      <KineticSubtitles />

      {/* Mezcla de audio: narración + música con ducking + SFX suaves */}
      <AudioMaster />
    </AbsoluteFill>
  );
};
