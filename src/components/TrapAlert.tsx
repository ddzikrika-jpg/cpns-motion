import React from "react";
import { useCurrentFrame } from "remotion";
import { enter, shake } from "../lib/anim";
import { lineCue, useScene } from "../lib/scene";
import { color, type as t } from "../theme";
import { WarnIcon } from "./Icons";
import { MathText } from "./MathText";
import { Stage } from "./Stage";

/** Kartu jebakan berlatar kuning: ikon segitiga, getar sekali. */
export const TrapAlert: React.FC = () => {
  const s = useScene();
  const frame = useCurrentFrame();
  const start = lineCue(s, 0);
  const p = enter(frame, start);
  const dx = shake(frame, start + 14);
  const text = s.screen[0].replace(/^⚠\s*/, "");
  return (
    <Stage justify="center" align="center">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 48,
          background: color.amberSoft,
          border: `5px solid ${color.amber}`,
          borderRadius: 36,
          padding: "64px 80px",
          maxWidth: 1560,
          opacity: p,
          scale: String(0.94 + 0.06 * p),
          translate: `${dx}px 0px`,
          boxShadow: "0 10px 40px rgba(224,161,0,0.18)",
        }}
      >
        <WarnIcon size={150} />
        <div style={{ fontSize: t.body + 16, fontWeight: 800, color: color.ink, lineHeight: 1.2 }}>
          <MathText text={text} wrap />
        </div>
      </div>
    </Stage>
  );
};
