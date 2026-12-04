import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { clamp, rise } from "../lib/anim";
import { useScene } from "../lib/scene";
import { color } from "../theme";
import { Stage } from "./Stage";

export const Outro: React.FC = () => {
  const s = useScene();
  const frame = useCurrentFrame();
  const [lead, rest] = s.screen[0].split(/:\s*/);
  const line = interpolate(frame, [14, 40], [0, 1], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  return (
    <Stage justify="center" align="center">
      <div style={{ ...rise(frame, 4), fontSize: 52, fontWeight: 700, color: color.muted }}>{lead}:</div>
      <div style={{ ...rise(frame, 9, 30), fontSize: 112, fontWeight: 800, color: color.ink, marginTop: 16, letterSpacing: -2 }}>{rest}</div>
      <div style={{ height: 12, width: 360 * line, background: color.red, borderRadius: 6, marginTop: 36 }} />
    </Stage>
  );
};
