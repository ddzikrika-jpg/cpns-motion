import React from "react";
import { useCurrentFrame } from "remotion";
import { enter } from "../lib/anim";
import { lineCue, lineHighlights, useScene } from "../lib/scene";
import { color, type as t } from "../theme";
import { MathText } from "./MathText";

/** Kartu konsep beraksen: 1–3 baris isi (baris layar dipilih lewat `lines`). */
export const ConceptCard: React.FC<{ lines: number[]; title?: string; fontSize?: number }> = ({ lines, title, fontSize = t.body }) => {
  const s = useScene();
  const frame = useCurrentFrame();
  const start = lineCue(s, lines[0]);
  const p = enter(frame, start);
  return (
    <div
      style={{
        background: color.soft,
        borderLeft: `10px solid ${color.red}`,
        borderRadius: 24,
        padding: "30px 44px",
        opacity: p,
        translate: `0px ${(1 - p) * 24}px`,
      }}
    >
      {title ? <div style={{ fontSize: 34, fontWeight: 800, color: color.red, marginBottom: 12 }}>{title}</div> : null}
      {lines.map((ln) => (
        <div key={ln} style={{ fontSize, fontWeight: 700, color: color.ink, lineHeight: 1.3, opacity: enter(frame, lineCue(s, ln)) }}>
          <MathText text={s.screen[ln]} fractions={s.fractions} highlights={lineHighlights(s, ln)} wrap />
        </div>
      ))}
    </div>
  );
};
