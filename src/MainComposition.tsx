import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { AudioMaster } from "./components/AudioMaster";
import { KineticSubtitles } from "./components/KineticSubtitles";
import { SceneTransitions } from "./components/SceneTransitions";
import { VhsPostProcess } from "./components/VhsPostProcess";
import { SCENES } from "./data/episodeConfig";
import { Scene1EditSuite2005 } from "./scenes/Scene1EditSuite2005";
import { Scene2ConcertLensShift } from "./scenes/Scene2ConcertLensShift";
import { Scene3MoaiBedroomZoom } from "./scenes/Scene3MoaiBedroomZoom";
import { Scene4ForensicXray } from "./scenes/Scene4ForensicXray";
import { Scene5FnfRevival } from "./scenes/Scene5FnfRevival";
import { Scene6RaroyArchive } from "./scenes/Scene6RaroyArchive";
import { Scene7OutroCta } from "./scenes/Scene7OutroCta";

/**
 * MainComposition — Orquestador maestro v12 (SIN SHAKE).
 *
 * Monta las 7 escenas con renderizado condicional directo por ventana global
 * (frame >= start && frame < end), de modo que CADA escena recibe el frame
 * global exacto sin desfase de <Sequence>. Encima se apilan las transiciones,
 * los subtítulos cinéticos, el post-proceso VHS y la mezcla de audio.
 */

interface SceneSpec {
  start: number;
  end: number;
  Component: React.FC;
}

const SCENE_SPECS: SceneSpec[] = [
  { start: SCENES.scene1.start, end: SCENES.scene1.end, Component: Scene1EditSuite2005 },
  { start: SCENES.scene2.start, end: SCENES.scene2.end, Component: Scene2ConcertLensShift },
  { start: SCENES.scene3.start, end: SCENES.scene3.end, Component: Scene3MoaiBedroomZoom },
  { start: SCENES.scene4.start, end: SCENES.scene4.end, Component: Scene4ForensicXray },
  { start: SCENES.scene5.start, end: SCENES.scene5.end, Component: Scene5FnfRevival },
  { start: SCENES.scene6.start, end: SCENES.scene6.end, Component: Scene6RaroyArchive },
  { start: SCENES.scene7.start, end: SCENES.scene7.end, Component: Scene7OutroCta },
];

export const MainComposition: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#040507" }}>
      {/* Escenas con renderizado condicional directo (frame global exacto) */}
      {SCENE_SPECS.map(({ start, end, Component }, i) =>
        frame >= start && frame < end ? (
          <AbsoluteFill key={i} style={{ overflow: "hidden" }}>
            <Component />
          </AbsoluteFill>
        ) : null
      )}

      {/* Transiciones limpias entre escenas (SIN SHAKE) */}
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
