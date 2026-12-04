import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, enter } from "../lib/anim";
import type { ChapterMark } from "../lib/timeline";
import { color, layout, type as t } from "../theme";

export const ChapterBar: React.FC<{ chapters: ChapterMark[]; total: number; episodeLabel: string }> = ({ chapters, total, episodeLabel }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, total - 1], [0, 1], clamp);
  let current = 0;
  chapters.forEach((c, i) => {
    if (frame >= c.from) current = i;
  });
  const ch = chapters[current];
  const labelIn = enter(frame, ch.from, 14);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* bilah progres */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: layout.progressHeight, background: color.grid }}>
        <div style={{ height: "100%", width: `${progress * 100}%`, background: color.red }} />
        {chapters.map((c, i) => {
          const x = (c.from / total) * 100;
          const passed = frame >= c.from;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `calc(${x}% - 7px)`,
                top: -4,
                width: 14,
                height: 14,
                borderRadius: 7,
                background: passed ? color.red : color.paper,
                border: `3px solid ${passed ? color.red : color.line}`,
                boxSizing: "border-box",
                display: i === 0 ? "none" : "block",
              }}
            />
          );
        })}
      </div>
      {/* penanda bab */}
      <div
        style={{
          position: "absolute",
          left: layout.safe,
          top: layout.chapterTop + 16,
          fontSize: t.chapter,
          fontWeight: 700,
          color: color.muted,
          letterSpacing: 0.5,
          display: "flex",
          gap: 14,
          alignItems: "center",
        }}
      >
        <span style={{ color: color.red }}>{episodeLabel}</span>
        <span style={{ width: 6, height: 6, borderRadius: 3, background: color.line }} />
        <span style={{ opacity: labelIn, translate: `${(1 - labelIn) * 12}px 0px` }}>{ch.name}</span>
      </div>
    </AbsoluteFill>
  );
};
