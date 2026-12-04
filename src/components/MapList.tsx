import React from "react";
import { useCurrentFrame } from "remotion";
import { dimAfter, enter } from "../lib/anim";
import { lineCue, useScene } from "../lib/scene";
import { color, type as t } from "../theme";
import { MathText } from "./MathText";
import { Stage } from "./Stage";

/** Daftar isi bab: muncul satu per satu dengan nomor, tepat saat disebut VO. */
export const MapList: React.FC = () => {
  const s = useScene();
  const frame = useCurrentFrame();
  const half = Math.ceil(s.screen.length / 2);
  const cols = [s.screen.slice(0, half), s.screen.slice(half)];
  const all = s.screen.map((_, i) => lineCue(s, i));
  return (
    <Stage justify="center">
      <div style={{ display: "flex", gap: 48, width: "100%" }}>
        {cols.map((col, c) => (
          <div key={c} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 28 }}>
            {col.map((item, k) => {
              const i = c * half + k;
              const p = enter(frame, all[i]);
              const active = frame >= all[i] && (all[i + 1] === undefined || frame < all[i + 1]);
              const o = all[i + 1] === undefined ? 1 : Math.max(0.55, dimAfter(frame, all[i + 1]));
              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 28,
                    background: active ? color.soft : color.card,
                    border: `3px solid ${active ? color.red : color.grid}`,
                    borderRadius: 24,
                    padding: "22px 30px",
                    opacity: p * o,
                    translate: `${(1 - p) * 40}px 0px`,
                    boxShadow: "0 4px 18px rgba(27,20,22,0.05)",
                  }}
                >
                  <div
                    style={{
                      width: 76,
                      height: 76,
                      borderRadius: 38,
                      background: color.red,
                      color: "#fff",
                      fontSize: 44,
                      fontWeight: 800,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {i + 1}
                  </div>
                  <div style={{ fontSize: t.body - 2, fontWeight: 700, color: color.ink }}>
                    <MathText text={item} wrap />
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </Stage>
  );
};
