import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp } from "../lib/anim";
import type { Caption } from "../lib/timeline";
import { color, layout, type as t } from "../theme";

/** Takarir dari teks VO: per kalimat, waktu dibagi proporsional dengan panjangnya. */
export const Captions: React.FC<{ captions: Caption[] }> = ({ captions }) => {
  const frame = useCurrentFrame();
  const c = captions.find((x) => frame >= x.from && frame < x.to);
  if (!c) return null;
  const o = interpolate(frame, [c.from, c.from + 5, c.to - 5, c.to], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: layout.captionBottom, pointerEvents: "none" }}>
      <div
        style={{
          maxWidth: 1500,
          background: "rgba(255,255,255,0.85)",
          borderRadius: 18,
          padding: "14px 34px",
          fontSize: t.caption,
          lineHeight: 1.35,
          fontWeight: 600,
          color: color.ink,
          textAlign: "center",
          opacity: o,
          boxShadow: "0 2px 12px rgba(27,20,22,0.06)",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {c.text}
      </div>
    </AbsoluteFill>
  );
};
