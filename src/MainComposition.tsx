import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { SCENES } from "./data/episodeConfig";
import { Scene1DiaryAndFistHole } from "./scenes/Scene1DiaryAndFistHole";
import { Scene2WarningsAndScream } from "./scenes/Scene2WarningsAndScream";
import { Scene3Squeeze20cm } from "./scenes/Scene3Squeeze20cm";
import { Scene4SecretChamberKodak } from "./scenes/Scene4SecretChamberKodak";
import { Scene5JoeTrauma } from "./scenes/Scene5JoeTrauma";
import { Scene6PhoneBlackoutGlowstick } from "./scenes/Scene6PhoneBlackoutGlowstick";
import { Scene7BoulderMovedAndRopeCut } from "./scenes/Scene7BoulderMovedAndRopeCut";
import { Scene8DiaryOutroAndCta } from "./scenes/Scene8DiaryOutroAndCta";
import { SceneTransitions } from "./components/SceneTransitions";
import { KineticSubtitles } from "./components/KineticSubtitles";
import { VhsPostProcess } from "./components/VhsPostProcess";
import { AudioMaster } from "./components/AudioMaster";

/**
 * MainComposition — Ted el Espeleólogo (Estándar v12).
 *
 *  Conecta las 8 escenas en <Sequence> usando los límites exactos de SCENES
 *  (cada escena controla su propia cámara suave motivada, SIN Camera25D
 *  handheld). Encima: SceneTransitions, KineticSubtitles, VhsPostProcess
 *  (SIN shake) y AudioMaster.
 */
export const MainComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#040507" }}>
      <Sequence
        from={SCENES.scene1.start}
        durationInFrames={SCENES.scene1.end - SCENES.scene1.start}
      >
        <Scene1DiaryAndFistHole />
      </Sequence>
      <Sequence
        from={SCENES.scene2.start}
        durationInFrames={SCENES.scene2.end - SCENES.scene2.start}
      >
        <Scene2WarningsAndScream />
      </Sequence>
      <Sequence
        from={SCENES.scene3.start}
        durationInFrames={SCENES.scene3.end - SCENES.scene3.start}
      >
        <Scene3Squeeze20cm />
      </Sequence>
      <Sequence
        from={SCENES.scene4.start}
        durationInFrames={SCENES.scene4.end - SCENES.scene4.start}
      >
        <Scene4SecretChamberKodak />
      </Sequence>
      <Sequence
        from={SCENES.scene5.start}
        durationInFrames={SCENES.scene5.end - SCENES.scene5.start}
      >
        <Scene5JoeTrauma />
      </Sequence>
      <Sequence
        from={SCENES.scene6.start}
        durationInFrames={SCENES.scene6.end - SCENES.scene6.start}
      >
        <Scene6PhoneBlackoutGlowstick />
      </Sequence>
      <Sequence
        from={SCENES.scene7.start}
        durationInFrames={SCENES.scene7.end - SCENES.scene7.start}
      >
        <Scene7BoulderMovedAndRopeCut />
      </Sequence>
      <Sequence
        from={SCENES.scene8.start}
        durationInFrames={SCENES.scene8.end - SCENES.scene8.start}
      >
        <Scene8DiaryOutroAndCta />
      </Sequence>

      <SceneTransitions />
      <KineticSubtitles />
      <VhsPostProcess />
      <AudioMaster />
    </AbsoluteFill>
  );
};
