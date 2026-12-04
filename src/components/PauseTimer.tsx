import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { clamp, enter } from "../lib/anim";
import { useScene } from "../lib/scene";
import { color, video } from "../theme";
import { OptionsRow } from "./QuestionCard";
import { MathText } from "./MathText";
import { Stage } from "./Stage";

/** Cincin hitung mundur dan ajakan mengerjakan; soal tetap terlihat. */
export const PauseTimer: React.FC = () => {
  const s = useScene();
  const frame = useCurrentFrame();
  const total = (s.pauseSeconds ?? 8) * video.fps;
  const p = interpolate(frame, [0, total], [0, 1], clamp);
  const remaining = Math.max(0, Math.ceil((total - frame) / video.fps));
  const r = 150;
  const circ = 2 * Math.PI * r;
  const appear = enter(frame, 0);
  const lastThree = remaining <= 3 && frame < total;
  // denyut kecil di tiap detik 3 terakhir
  const local = frame % video.fps;
  const pulse = lastThree ? interpolate(local, [0, 4, 12], [1, 1.06, 1], clamp) : 1;
  const text = s.pauseText ?? "Jeda video, kerjakan dulu";
  return (
    <Stage justify="center">
      <div style={{ display: "flex", width: "100%", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 44, opacity: 0.9 * appear }}>
          <div style={{ fontSize: 100, fontWeight: 800, color: color.ink }}>
            <MathText text={s.question ?? ""} fractions={s.fractions} />
          </div>
          <OptionsRow options={s.options ?? []} size={48} start={-100} fractions={s.fractions} gap={20} width={214} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, opacity: appear, scale: String(0.92 + 0.08 * appear) }}>
          <svg width={2 * r + 40} height={2 * r + 40} viewBox={`${-r - 20} ${-r - 20} ${2 * r + 40} ${2 * r + 40}`} style={{ scale: String(pulse) }}>
            <circle r={r} fill={color.card} stroke={color.grid} strokeWidth={22} />
            <circle
              r={r}
              fill="none"
              stroke={lastThree ? color.amber : color.red}
              strokeWidth={22}
              strokeLinecap="round"
              strokeDasharray={`${circ} ${circ}`}
              strokeDashoffset={circ * p}
              transform="rotate(-90)"
            />
            <text y={40} textAnchor="middle" fontSize={120} fontWeight={800} fill={color.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
              {remaining}
            </text>
          </svg>
          <div style={{ fontSize: 40, fontWeight: 700, color: color.muted, whiteSpace: "nowrap", textAlign: "center", lineHeight: 1.25 }}>{text}</div>
        </div>
      </div>
    </Stage>
  );
};
