import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BEATS } from "../data/episodeConfig";
import { EditingSuite2005Bg } from "../components/stock/RedMistProps";
import { HumanBase } from "../components/stock/HumanBase";

export const Scene1EditSuite2005: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cinta Betacam entra con golpe mecánico seco en BEATS.interns2005Frame (410).
  const insertLocal = frame - BEATS.interns2005Frame;
  const tapeInsertProgress =
    insertLocal <= 0
      ? 0
      : spring({ frame: insertLocal, fps, config: { stiffness: 260, damping: 18 } });

  // Título se corrompe saltando 0 -> 1 en BEATS.unreleasedEpFrame (503) revelando RED MIST.
  const corruptLocal = frame - BEATS.unreleasedEpFrame;
  const titleCorruptProgress =
    corruptLocal <= 0
      ? 0
      : spring({ frame: corruptLocal, fps, config: { stiffness: 300, damping: 20 } });

  // Zoom suave hacia el CRT en frames 575..632.
  const zoom = interpolate(frame, [575, 632], [1, 2.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const revealed = frame >= BEATS.unreleasedEpFrame;

  return (
    <AbsoluteFill style={{ backgroundColor: "#02040a" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: "50% 36%",
        }}
      >
        <EditingSuite2005Bg
          tapeInsertProgress={tapeInsertProgress}
          titleCorruptProgress={titleCorruptProgress}
        />

        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0, overflow: "visible" }}
        >
          <HumanBase
            preset="nick_intern_2005"
            pose={revealed ? "freeze_horror" : "watch_casual"}
            emotion={revealed ? "horrified" : "curious"}
            facing="left"
            x={110}
            y={865}
            scale={0.85}
            showContactShadow
            rimLightColor="#f87171"
          />
          <HumanBase
            preset="lead_editor_2005"
            pose="operate_console_scrub"
            emotion="intense"
            facing="right"
            x={575}
            y={855}
            scale={0.86}
            showContactShadow
            rimLightColor="#60a5fa"
          />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
