import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { clamp, dimAfter, rise } from "../lib/anim";
import { lineCue, lineHighlights, useScene } from "../lib/scene";
import { formatId, parseId, parts } from "../lib/text";
import { color, motion, type as t } from "../theme";
import { MathText } from "./MathText";

/** Angka naik dari 0 ke nilai akhir dalam 18 frame. */
export const CountUp: React.FC<{ token: string; start: number }> = ({ token, start }) => {
  const frame = useCurrentFrame();
  const { value, decimals, thousands } = parseId(token);
  const v = interpolate(frame, [start, start + motion.countUpFrames], [0, value], clamp);
  const shown = frame >= start + motion.countUpFrames ? token : formatId(v, decimals, thousands);
  return <span style={{ color: color.red }}>{shown}</span>;
};

type LineProps = {
  line: number;
  fontSize?: number;
  /** angka terakhir naik dari 0 */
  countUp?: boolean;
  /** kustomisasi potongan tertentu */
  renderPart?: (partIndex: number, text: string, start: number, line: number) => React.ReactNode | undefined;
  color?: string;
};

/** Satu baris rumus; potongan "¦" muncul bertahap sesuai isyarat VO. */
export const FormulaLine: React.FC<LineProps> = ({ line, fontSize = t.formula, countUp, renderPart, color: c = color.ink }) => {
  const s = useScene();
  const frame = useCurrentFrame();
  const ps = parts(s.screen[line]);
  const hl = lineHighlights(s, line);
  let offset = 0;
  return (
    <div style={{ fontSize, fontWeight: 700, color: c, lineHeight: 1.25, display: "flex", alignItems: "center", flexWrap: "nowrap" }}>
      {ps.map((p, j) => {
        const start = lineCue(s, line, j);
        const myOffset = offset;
        offset += p.length;
        const isLast = j === ps.length - 1;
        const custom = renderPart?.(j, p, start, line);
        let content: React.ReactNode = custom ?? <MathText text={p} fractions={s.fractions} highlights={hl} offset={myOffset} />;
        if (!custom && countUp && isLast) {
          const m = /^(.*?)(\d[\d.,]*)(\s*)$/.exec(p);
          if (m) {
            content = (
              <>
                <MathText text={m[1]} fractions={s.fractions} highlights={hl} offset={myOffset} />
                <CountUp token={m[2]} start={start} />
              </>
            );
          }
        }
        return (
          <span key={j} style={{ ...rise(frame, start, 18), display: "inline-block", whiteSpace: "pre" }}>
            {content}
          </span>
        );
      })}
    </div>
  );
};

/** Rumus langkah demi langkah: langkah lama meredup ke 40%, langkah aktif penuh. */
export const FormulaSteps: React.FC<{
  lines: number[];
  fontSize?: number;
  gap?: number;
  countUpLast?: boolean;
  keepFirst?: boolean; // baris pertama (soal) tidak ikut meredup
  align?: "flex-start" | "center";
  renderPart?: LineProps["renderPart"];
}> = ({ lines, fontSize = t.formula, gap = 18, countUpLast, keepFirst, align = "flex-start", renderPart }) => {
  const s = useScene();
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap, alignItems: align }}>
      {lines.map((ln, k) => {
        const next = lines[k + 1];
        const nextStart = next === undefined ? undefined : lineCue(s, next, 0);
        const o = keepFirst && k === 0 ? 1 : dimAfter(frame, nextStart);
        return (
          <div key={ln} style={{ opacity: o }}>
            <FormulaLine line={ln} fontSize={fontSize} countUp={countUpLast && k === lines.length - 1} renderPart={renderPart} />
          </div>
        );
      })}
    </div>
  );
};
