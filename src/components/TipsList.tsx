import React from "react";
import { useCurrentFrame } from "remotion";
import { enter } from "../lib/anim";
import { lineCue, useScene } from "../lib/scene";
import { color, type as t } from "../theme";
import { CheckIcon } from "./Icons";
import { MathText } from "./MathText";
import { Stage } from "./Stage";

/** Daftar tips/rangkuman dengan ikon centang. */
export const TipsList: React.FC<{ fontSize?: number; gap?: number }> = ({ fontSize = t.body, gap = 34 }) => {
  const s = useScene();
  const frame = useCurrentFrame();
  return (
    <Stage justify="center" gap={gap}>
      {s.screen.map((line, i) => {
        const start = lineCue(s, i);
        const p = enter(frame, start);
        const c = enter(frame, start + 6, 14);
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 32, opacity: p, translate: `${(1 - p) * 40}px 0px` }}>
            <CheckIcon size={fontSize + 10} scale={c} />
            <div style={{ fontSize, fontWeight: 700, color: color.ink, lineHeight: 1.2 }}>
              <MathText text={line.replace(/^✓\s*/, "")} wrap />
            </div>
          </div>
        );
      })}
    </Stage>
  );
};
