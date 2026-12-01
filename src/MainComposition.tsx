import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { SCENES } from "./data/episodeConfig";
import { Scene1PcGhostShip } from "./scenes/Scene1PcGhostShip";
import { Scene2BowserMapCorridor } from "./scenes/Scene2BowserMapCorridor";
import { Scene3BanzaiHateYou } from "./scenes/Scene3BanzaiHateYou";
import { Scene4UnderwaterFortress } from "./scenes/Scene4UnderwaterFortress";
import { Scene5LuigiBetrayalLava } from "./scenes/Scene5LuigiBetrayalLava";
import { Scene6CursedTheEnd } from "./scenes/Scene6CursedTheEnd";
import { Scene7DeletedSecretOutro } from "./scenes/Scene7DeletedSecretOutro";
import { SceneTransitions } from "./components/SceneTransitions";
import { KineticSubtitles } from "./components/KineticSubtitles";
import { VhsPostProcess } from "./components/VhsPostProcess";
import { AudioMaster } from "./components/AudioMaster";

/**
 * MainComposition — Super Mario World: I HATE YOU (Estándar v11).
 * 7 escenas densas 100% vectoriales 2.5D SNES Horror, CERO screen shake global,
 * subtítulos cinéticos en Zona Segura y audio balanceado con ducking suave.
 */
export const MainComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#03050a", overflow: "hidden" }}>
      <Sequence
        from={SCENES.scene1.start}
        durationInFrames={SCENES.scene1.end - SCENES.scene1.start}
      >
        <Scene1PcGhostShip />
      </Sequence>

      <Sequence
        from={SCENES.scene2.start}
        durationInFrames={SCENES.scene2.end - SCENES.scene2.start}
      >
        <Scene2BowserMapCorridor />
      </Sequence>

      <Sequence
        from={SCENES.scene3.start}
        durationInFrames={SCENES.scene3.end - SCENES.scene3.start}
      >
        <Scene3BanzaiHateYou />
      </Sequence>

      <Sequence
        from={SCENES.scene4.start}
        durationInFrames={SCENES.scene4.end - SCENES.scene4.start}
      >
        <Scene4UnderwaterFortress />
      </Sequence>

      <Sequence
        from={SCENES.scene5.start}
        durationInFrames={SCENES.scene5.end - SCENES.scene5.start}
      >
        <Scene5LuigiBetrayalLava />
      </Sequence>

      <Sequence
        from={SCENES.scene6.start}
        durationInFrames={SCENES.scene6.end - SCENES.scene6.start}
      >
        <Scene6CursedTheEnd />
      </Sequence>

      <Sequence
        from={SCENES.scene7.start}
        durationInFrames={SCENES.scene7.end - SCENES.scene7.start}
      >
        <Scene7DeletedSecretOutro />
      </Sequence>

      <SceneTransitions />
      <KineticSubtitles />
      <VhsPostProcess />
      <AudioMaster />
    </AbsoluteFill>
  );
};
