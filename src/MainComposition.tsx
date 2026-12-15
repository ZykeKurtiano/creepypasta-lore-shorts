import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AudioMaster } from "./components/AudioMaster";
import { Camera25D } from "./components/Camera25D";
import { KineticSubtitles } from "./components/KineticSubtitles";
import { SceneTransitions } from "./components/SceneTransitions";
import { VhsPostProcess } from "./components/VhsPostProcess";
import { SCENES } from "./data/episodeConfig";
import { Scene1TobyDisorders } from "./scenes/Scene1TobyDisorders";
import { Scene2LyraCrashHome } from "./scenes/Scene2LyraCrashHome";
import { Scene3SlendermanDecay } from "./scenes/Scene3SlendermanDecay";
import { Scene4KitchenGarage } from "./scenes/Scene4KitchenGarage";
import { Scene5FireWallSirens } from "./scenes/Scene5FireWallSirens";
import { Scene6ProxyBirth } from "./scenes/Scene6ProxyBirth";
import { Scene7NewsForestOutro } from "./scenes/Scene7NewsForestOutro";

/**
 * MainComposition v11 — Orquestador maestro del Ticci-Toby Lore Short.
 *
 * Monta las 7 escenas 2.5D en <Sequence> usando los límites exactos de SCENES
 * (episodeConfig.ts), envuelve cada una con Camera25D (zoomDrift 0.04, CERO
 * shake) y apila encima las transiciones físicas, los subtítulos cinéticos,
 * el post-proceso VHS y la mezcla de audio.
 */

interface SceneSpec {
  scene: { start: number; end: number };
  Component: React.FC;
}

const SCENE_SPECS: SceneSpec[] = [
  { scene: SCENES.scene1, Component: Scene1TobyDisorders },
  { scene: SCENES.scene2, Component: Scene2LyraCrashHome },
  { scene: SCENES.scene3, Component: Scene3SlendermanDecay },
  { scene: SCENES.scene4, Component: Scene4KitchenGarage },
  { scene: SCENES.scene5, Component: Scene5FireWallSirens },
  { scene: SCENES.scene6, Component: Scene6ProxyBirth },
  { scene: SCENES.scene7, Component: Scene7NewsForestOutro },
];

export const MainComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#040507" }}>
      {/* Las 7 escenas envueltas en <Sequence> + <Camera25D> (sin shake) */}
      {SCENE_SPECS.map(({ scene, Component }, i) => (
        <Sequence
          key={i}
          from={scene.start}
          durationInFrames={scene.end - scene.start}
        >
          <Camera25D
            sceneStart={scene.start}
            sceneEnd={scene.end}
            zoomDrift={0.04}
          >
            <Component />
          </Camera25D>
        </Sequence>
      ))}

      {/* Transiciones físicas limpias entre escenas */}
      <SceneTransitions />

      {/* Subtítulos cinéticos palabra por palabra */}
      <KineticSubtitles />

      {/* Post-procesado VHS + HUD */}
      <VhsPostProcess />

      {/* Mezcla de audio */}
      <AudioMaster />
    </AbsoluteFill>
  );
};
