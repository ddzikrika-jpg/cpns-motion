import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { color, layout, video } from "../theme";

/** Latar kertas berkisi; kisi bergeser 1 px tiap 2 detik. */
export const PaperBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const shift = (frame / (2 * video.fps)) % layout.gridSize;
  const g = layout.gridSize;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: color.paper,
        backgroundImage: `linear-gradient(${color.grid} 1px, transparent 1px), linear-gradient(90deg, ${color.grid} 1px, transparent 1px)`,
        backgroundSize: `${g}px ${g}px`,
        backgroundPosition: `${shift}px ${shift}px`,
      }}
    >
      {/* vinyet sangat tipis supaya mata ke tengah */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(251,250,248,0) 55%, rgba(236,232,230,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};
