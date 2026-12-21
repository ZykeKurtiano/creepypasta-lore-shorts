import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AudioMaster } from "./components/AudioMaster";
import { Camera25D } from "./components/Camera25D";
import { KineticSubtitles } from "./components/KineticSubtitles";
import { SceneTransitions } from "./components/SceneTransitions";
import { VhsPostProcess } from "./components/VhsPostProcess";
import { SCENES } from "./data/episodeConfig";
import { Scene1MowglisPalace } from "./scenes/Scene1MowglisPalace";
import { Scene2PhotoNegativeMickey } from "./scenes/Scene2PhotoNegativeMickey";
import { Scene3FnatiMonitors } from "./scenes/Scene3FnatiMonitors";
import { Scene4FloridaBasement2007 } from "./scenes/Scene4FloridaBasement2007";
import { Scene5ForensicPaleSuit } from "./scenes/Scene5ForensicPaleSuit";
import { Scene6OfficerPhoneTwist } from "./scenes/Scene6OfficerPhoneTwist";
import { Scene7DualOutroCta } from "./scenes/Scene7DualOutroCta";

/**
 * MainComposition — Orquestador maestro (Estándar v12).
 *
 * Monta las 7 escenas 2.5D en <Sequence> (límites exactos de SCENES),
 * envuelve cada una con Camera25D (deriva/zoom suaves, SIN shake) y apila
 * encima las transiciones temáticas, los subtítulos cinéticos con marco de
 * evidencia, el post-proceso VHS (sin shake) y la mezcla de audio.
 */

interface SceneSpec {
  start: number;
  end: number;
  Component: React.FC;
}

const SCENE_SPECS: SceneSpec[] = [
  { start: SCENES.scene1.start, end: SCENES.scene1.end, Component: Scene1MowglisPalace },
  { start: SCENES.scene2.start, end: SCENES.scene2.end, Component: Scene2PhotoNegativeMickey },
  { start: SCENES.scene3.start, end: SCENES.scene3.end, Component: Scene3FnatiMonitors },
  { start: SCENES.scene4.start, end: SCENES.scene4.end, Component: Scene4FloridaBasement2007 },
  { start: SCENES.scene5.start, end: SCENES.scene5.end, Component: Scene5ForensicPaleSuit },
  { start: SCENES.scene6.start, end: SCENES.scene6.end, Component: Scene6OfficerPhoneTwist },
  { start: SCENES.scene7.start, end: SCENES.scene7.end, Component: Scene7DualOutroCta },
];

export const MainComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#040507" }}>
      {/* Escenas 2.5D en <Sequence> con cámara suave (sin shake) */}
      {SCENE_SPECS.map(({ start, end, Component }, i) => (
        <Sequence
          key={i}
          from={start}
          durationInFrames={end - start}
          premountFor={8}
        >
          <Camera25D sceneStart={start} sceneEnd={end}>
            <Component />
          </Camera25D>
        </Sequence>
      ))}

      {/* Transiciones narrativas temáticas entre escenas */}
      <SceneTransitions />

      {/* Subtítulos cinéticos palabra por palabra con marco de evidencia */}
      <KineticSubtitles />

      {/* Post-procesado VHS (viñeta, grano sutil y scanlines al 4%, SIN shake) */}
      <VhsPostProcess />

      {/* Mezcla de audio (narración + música con ducking + 5 SFX) */}
      <AudioMaster />
    </AbsoluteFill>
  );
};
