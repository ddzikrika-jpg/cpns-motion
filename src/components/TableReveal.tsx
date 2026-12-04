import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { clamp, enter } from "../lib/anim";
import { cueFrame, useScene } from "../lib/scene";
import { color, type as t } from "../theme";
import { MathText } from "./MathText";

/** Tabel kecil yang baris (atau kolomnya) muncul bertahap sesuai VO. */
export const TableReveal: React.FC<{ fontSize?: number; rowHeight?: number; colWidths?: number[] }> = ({ fontSize = t.body - 4, rowHeight = 76, colWidths }) => {
  const s = useScene();
  const frame = useCurrentFrame();
  const tb = s.table!;
  const cues = (s.tableCues ?? []).map((c) => cueFrame(s, c));
  const at = (i: number) => cues[i] ?? i * 10;
  const nCols = tb.header.length;
  const widths = colWidths ?? Array(nCols).fill(300);
  const totalW = widths.reduce((a, b) => a + b, 0);

  // kapan sel (r = -1 untuk header) muncul
  const cellStart = (r: number, c: number) => (tb.reveal === "rows" ? at(r + 1) : at(c));
  // baris/kolom aktif (paling baru muncul)
  const activeIdx = (() => {
    let a = -1;
    cues.forEach((f, i) => {
      if (frame >= f) a = i;
    });
    return a;
  })();

  const cell = (text: string, r: number, c: number) => {
    const st = cellStart(r, c);
    const p = enter(frame, st);
    const isHeader = r === -1;
    const active = !isHeader && (tb.reveal === "rows" ? activeIdx === r + 1 : activeIdx === c && c > 0);
    const isLabelCol = tb.reveal === "columns" && c === 0;
    return (
      <div
        key={`${r}-${c}`}
        style={{
          width: widths[c],
          height: rowHeight,
          display: "flex",
          alignItems: "center",
          justifyContent: isLabelCol ? "flex-start" : "center",
          paddingLeft: isLabelCol ? 28 : 0,
          boxSizing: "border-box",
          fontSize: isHeader || isLabelCol ? fontSize - 12 : fontSize,
          fontWeight: isHeader || isLabelCol ? 700 : 700,
          color: isHeader || isLabelCol ? color.muted : active ? color.red : color.ink,
          background: active ? color.soft : "transparent",
          opacity: p,
          translate: tb.reveal === "rows" ? `${(1 - p) * 30}px 0px` : `0px ${(1 - p) * 20}px`,
          borderLeft: c > 0 ? `2px solid ${color.grid}` : "none",
        }}
      >
        <MathText text={text} fractions={tb.fractions && !isHeader} />
      </div>
    );
  };

  const brace = tb.brace;
  const braceStart = brace ? cueFrame(s, brace.cue) : 0;
  const braceP = interpolate(frame, [braceStart, braceStart + 16], [0, 1], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  const headerH = tb.reveal === "rows" ? rowHeight - 12 : rowHeight;

  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 36 }}>
      <div style={{ width: totalW, background: color.card, borderRadius: 24, border: `3px solid ${color.grid}`, overflow: "hidden", boxShadow: "0 6px 24px rgba(27,20,22,0.05)" }}>
        <div style={{ display: "flex", height: headerH, alignItems: "center", background: "#F6F3F2", borderBottom: `3px solid ${color.grid}` }}>
          {tb.header.map((h, c) => cell(h, -1, c))}
        </div>
        {tb.rows.map((row, r) => (
          <div key={r} style={{ display: "flex", borderTop: r > 0 ? `2px solid ${color.grid}` : "none" }}>
            {row.map((v, c) => cell(v, r, c))}
          </div>
        ))}
      </div>
      {brace ? (
        <div style={{ marginTop: headerH + 3 + brace.from * (rowHeight + 2), height: (brace.to - brace.from + 1) * (rowHeight + 2), display: "flex", alignItems: "center", gap: 20, opacity: braceP }}>
          <svg width={44} height={(brace.to - brace.from + 1) * (rowHeight + 2)} viewBox={`0 0 44 ${(brace.to - brace.from + 1) * (rowHeight + 2)}`}>
            {(() => {
              const h = (brace.to - brace.from + 1) * (rowHeight + 2);
              const m = h / 2;
              return (
                <path
                  d={`M4 6 Q22 6 22 26 L22 ${m - 18} Q22 ${m} 40 ${m} Q22 ${m} 22 ${m + 18} L22 ${h - 26} Q22 ${h - 6} 4 ${h - 6}`}
                  stroke={color.red}
                  strokeWidth={6}
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={h * 1.4}
                  strokeDashoffset={h * 1.4 * (1 - braceP)}
                />
              );
            })()}
          </svg>
          <div style={{ fontSize: 44, fontWeight: 800, color: color.red, width: 440, lineHeight: 1.2, translate: `${(1 - braceP) * -16}px 0px` }}>{brace.label}</div>
        </div>
      ) : null}
    </div>
  );
};
