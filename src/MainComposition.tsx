import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { SCENES } from "./data/episodeConfig";
import { AudioMaster } from "./components/AudioMaster";
import { KineticSubtitles } from "./components/KineticSubtitles";
import { SceneTransitions } from "./components/SceneTransitions";
import { VhsPostProcess } from "./components/VhsPostProcess";
import { Scene1RainHyrule } from "./scenes/Scene1RainHyrule";
import { Scene2KokiriPowerOff } from "./scenes/Scene2KokiriPowerOff";
import { Scene3PrincessSociety } from "./scenes/Scene3PrincessSociety";
import { Scene4AdamBrian } from "./scenes/Scene4AdamBrian";
import { Scene5EllieKingdom } from "./scenes/Scene5EllieKingdom";
import { Scene6CarverOrigin } from "./scenes/Scene6CarverOrigin";
import { Scene7DanielStream } from "./scenes/Scene7DanielStream";
import { Scene8ForumTruth } from "./scenes/Scene8ForumTruth";

/**
 * MainComposition v11 — Especial +2 min "La Princesa" (100% Vectorial 2.5D, CERO SHAKE).
 *
 * Conecta las 8 escenas densamente decoradas sobre los límites exactos de SCENES,
 * más transiciones ancladas a objetos, post-procesado limpio sin vibración,
 * subtítulos cinéticos centrados en Zona Segura (y=1235) y mezcla balanceada AudioMaster.
 */
export const MainComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#04050a", overflow: "hidden" }}>
      <Sequence
        from={SCENES.scene1.start}
        durationInFrames={SCENES.scene1.end - SCENES.scene1.start}
      >
        <Scene1RainHyrule />
      </Sequence>

      <Sequence
        from={SCENES.scene2.start}
        durationInFrames={SCENES.scene2.end - SCENES.scene2.start}
      >
        <Scene2KokiriPowerOff />
      </Sequence>

      <Sequence
        from={SCENES.scene3.start}
        durationInFrames={SCENES.scene3.end - SCENES.scene3.start}
      >
        <Scene3PrincessSociety />
      </Sequence>

      <Sequence
        from={SCENES.scene4.start}
        durationInFrames={SCENES.scene4.end - SCENES.scene4.start}
      >
        <Scene4AdamBrian />
      </Sequence>

      <Sequence
        from={SCENES.scene5.start}
        durationInFrames={SCENES.scene5.end - SCENES.scene5.start}
      >
        <Scene5EllieKingdom />
      </Sequence>

      <Sequence
        from={SCENES.scene6.start}
        durationInFrames={SCENES.scene6.end - SCENES.scene6.start}
      >
        <Scene6CarverOrigin />
      </Sequence>

      <Sequence
        from={SCENES.scene7.start}
        durationInFrames={SCENES.scene7.end - SCENES.scene7.start}
      >
        <Scene7DanielStream />
      </Sequence>

      <Sequence
        from={SCENES.scene8.start}
        durationInFrames={SCENES.scene8.end - SCENES.scene8.start}
      >
        <Scene8ForumTruth />
      </Sequence>

      {/* Capas globales limpias (CERO screen shake) */}
      <SceneTransitions />
      <VhsPostProcess />
      <KineticSubtitles />
      <AudioMaster />
    </AbsoluteFill>
  );
};
