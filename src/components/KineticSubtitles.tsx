import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TRANSCRIPT_WORDS, WordTiming } from "../data/transcript";

type Block = { words: WordTiming[]; start: number; end: number };

const buildBlocks = (): Block[] => {
  const blocks: Block[] = [];
  let i = 0;
  while (i < TRANSCRIPT_WORDS.length) {
    let j = i;
    while (
      j < TRANSCRIPT_WORDS.length &&
      j - i < 4 &&
      TRANSCRIPT_WORDS[j].scene === TRANSCRIPT_WORDS[i].scene
    ) {
      j += 1;
    }
    const words = TRANSCRIPT_WORDS.slice(i, j);
    blocks.push({ words, start: words[0].start, end: words[words.length - 1].end });
    i = j;
  }
  return blocks;
};

const BLOCKS = buildBlocks();

const EvidenceWord: React.FC<{
  word: WordTiming;
  active: boolean;
  fps: number;
  frame: number;
}> = ({ word, active, fps, frame }) => {
  const local = frame - Math.round(word.start * fps);
  const s = spring({ frame: local, fps, config: { stiffness: 320, damping: 18 } });
  const borderColor = word.emphasis === "yellow" ? "#f8fafc" : "#ef4444";
  const scale = 0.88 + 0.12 * s;

  const node: React.CSSProperties = {
    position: "absolute",
    width: 7,
    height: 7,
    background: borderColor,
    boxShadow: "0 0 6px rgba(239,68,68,0.9)",
  };

  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        margin: "0 3px",
        transform: `scale(${scale})`,
        transformOrigin: "center center",
        verticalAlign: "baseline",
      }}
    >
      <span
        style={{
          display: "inline-block",
          padding: "5px 14px",
          border: `2px solid ${borderColor}`,
          borderRadius: 3,
          background: "rgba(2,6,23,0.55)",
          color: active ? "#ffffff" : "#e2e8f0",
          textShadow: "0 2px 8px rgba(0,0,0,0.75)",
        }}
      >
        {word.word}
      </span>
      {/* 4 nodos cuadrados de 7x7 px en las esquinas */}
      <span style={{ ...node, top: -5, left: -5 }} />
      <span style={{ ...node, top: -5, right: -5 }} />
      <span style={{ ...node, bottom: -5, left: -5 }} />
      <span style={{ ...node, bottom: -5, right: -5 }} />
    </span>
  );
};

export const KineticSubtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const block = BLOCKS.find((b) => t >= b.start && t <= b.end);
  if (!block) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 1235,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 500,
      }}
    >
      <div
        style={{
          maxWidth: 740,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          columnGap: 18,
          rowGap: 10,
          backgroundColor: "rgba(6, 9, 14, 0.56)",
          padding: "10px 22px",
          borderRadius: 16,
          fontSize: 52,
          lineHeight: 1.16,
          fontFamily: "'Inter','Segoe UI',sans-serif",
          fontWeight: 700,
        }}
      >
        {block.words.map((w) => {
          const active = t >= w.start && t <= w.end;
          if (w.evidenceBox) {
            return (
              <EvidenceWord
                key={`${w.start}-${w.word}`}
                word={w}
                active={active}
                fps={fps}
                frame={frame}
              />
            );
          }
          const color = active
            ? w.emphasis === "blood"
              ? "#f87171"
              : w.emphasis === "yellow"
                ? "#fde047"
                : "#f8fafc"
            : "rgba(226,232,240,0.6)";
          return (
            <span
              key={`${w.start}-${w.word}`}
              style={{
                display: "inline-block",
                margin: "0 2px",
                color,
                textShadow: "0 2px 8px rgba(0,0,0,0.75)",
                transform: active ? "scale(1.05)" : "scale(1)",
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
