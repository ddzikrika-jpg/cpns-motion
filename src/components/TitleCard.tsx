import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { clamp, enter, rise } from "../lib/anim";
import { lineCue, useScene } from "../lib/scene";
import { color, type as t } from "../theme";
import { Stage } from "./Stage";

/** Stopwatch kecil yang berputar cepat 0:00 → 0:30 lalu berhenti. */
export const Stopwatch: React.FC<{ start: number; size?: number }> = ({ start, size = 360 }) => {
  const frame = useCurrentFrame();
  const runFrames = 40;
  const p = interpolate(frame, [start, start + runFrames], [0, 1], { ...clamp, easing: Easing.bezier(0.45, 0, 0.2, 1) });
  const secs = Math.round(p * 30);
  const appear = enter(frame, start - 10);
  // "klik": tombol tertekan sebentar saat berhenti
  const click = interpolate(frame, [start + runFrames, start + runFrames + 3, start + runFrames + 8], [0, 8, 0], clamp);
  const done = frame >= start + runFrames;
  const r = 150;
  return (
    <div style={{ width: size, opacity: appear, scale: String(0.9 + 0.1 * appear) }}>
      <svg viewBox="-180 -210 360 400" width={size} height={size * 1.12}>
        <rect x={-22} y={-200 + click} width={44} height={30} rx={8} fill={color.ink} />
        <rect x={-8} y={-176} width={16} height={20} fill={color.ink} />
        <circle r={r + 14} fill={color.card} stroke={color.ink} strokeWidth={10} />
        {/* busur waktu berjalan */}
        <circle
          r={r - 22}
          fill="none"
          stroke={done ? color.green : color.red}
          strokeWidth={22}
          strokeDasharray={`${2 * Math.PI * (r - 22) * (p * 0.5)} 9999`}
          transform="rotate(-90)"
          opacity={0.9}
        />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={0} y1={-r + 4} x2={0} y2={-r + 16} stroke={color.muted} strokeWidth={4} transform={`rotate(${i * 30})`} strokeLinecap="round" />
        ))}
        <line x1={0} y1={18} x2={0} y2={-r + 30} stroke={color.ink} strokeWidth={8} strokeLinecap="round" transform={`rotate(${p * 180})`} />
        <circle r={12} fill={color.ink} />
      </svg>
      <div style={{ marginTop: 10, textAlign: "center", fontSize: 64, fontWeight: 800, color: done ? color.green : color.ink, fontVariantNumeric: "tabular-nums" }}>
        0:{String(secs).padStart(2, "0")}
      </div>
    </div>
  );
};

export const TitleCard: React.FC<{ withStopwatch?: boolean }> = ({ withStopwatch }) => {
  const s = useScene();
  const frame = useCurrentFrame();
  const t0 = Math.min(lineCue(s, 0), 4);
  const t1 = lineCue(s, 1);
  const lineP = interpolate(frame, [t0 + 8, t0 + 30], [0, 1], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  return (
    <Stage justify="center">
      <div style={{ display: "flex", width: "100%", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ maxWidth: withStopwatch ? 1160 : 1680 }}>
          <div style={{ ...rise(frame, t0, 30), fontSize: t.title + 8, fontWeight: 800, color: color.ink, lineHeight: 1.05, letterSpacing: -2 }}>{s.screen[0]}</div>
          <div style={{ height: 12, width: 420 * lineP, background: color.red, borderRadius: 6, margin: "34px 0 34px" }} />
          <div style={{ ...rise(frame, t1), fontSize: t.subtitle + 4, fontWeight: 600, color: color.muted, lineHeight: 1.3 }}>{s.screen[1]}</div>
        </div>
        {withStopwatch ? <Stopwatch start={t1} /> : null}
      </div>
    </Stage>
  );
};
