import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { clamp, dimAfter, enter, rise } from "../lib/anim";
import { cueFrame, lineCue, lineHighlights, useScene } from "../lib/scene";
import { parts, plain } from "../lib/text";
import { color, motion } from "../theme";
import { FormulaLine } from "./FormulaSteps";
import { MathText } from "./MathText";
import { OptionCard } from "./QuestionCard";

/* ---------- Singkatan: huruf demi huruf, suku kata menyala saat kata lengkapnya muncul ---------- */
export const Acronym: React.FC<{ acronym: string; syllables: string[]; line: number; chipsLine: number }> = ({ acronym, syllables, line, chipsLine }) => {
  const s = useScene();
  const frame = useCurrentFrame();
  const start = lineCue(s, line);
  const letters = acronym.split("");
  // indeks grup untuk tiap huruf
  const groupOf: number[] = [];
  syllables.forEach((g, gi) => g.split("").forEach(() => groupOf.push(gi)));
  const groupStart = syllables.map((_, gi) => lineCue(s, chipsLine, gi));
  let active = -1;
  groupStart.forEach((f, gi) => {
    if (frame >= f) active = gi;
  });
  return (
    <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: 2, display: "flex" }}>
      {letters.map((ch, i) => {
        const p = enter(frame, start + i * 3, 14);
        const g = groupOf[i];
        const on = g === active;
        return (
          <span
            key={i}
            style={{
              opacity: p,
              translate: `0px ${(1 - p) * 20}px`,
              color: on ? color.red : g <= active ? color.ink : ch === ch.toUpperCase() ? color.red : color.ink,
              textDecoration: on ? `underline ${color.red} 8px` : "none",
              textUnderlineOffset: 14,
            }}
          >
            {ch}
          </span>
        );
      })}
    </div>
  );
};

/* ---------- Morph: "12,5%" berubah bentuk menjadi "1/8" ---------- */
export const MorphToken: React.FC<{ from: string; to: string; start: number; fractions?: boolean }> = ({ from, to, start, fractions }) => {
  const frame = useCurrentFrame();
  const a = start + 10;
  const p = interpolate(frame, [a, a + 14], [0, 1], { ...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1) });
  return (
    <span style={{ display: "inline-grid", verticalAlign: "middle" }}>
      <span style={{ gridArea: "1/1", opacity: 1 - p, filter: `blur(${p * 10}px)`, scale: String(1 - 0.25 * p), color: color.amber, justifySelf: "center", alignSelf: "center", width: 0, display: "flex", justifyContent: "center", overflow: "visible" }}>
        <MathText text={from} />
      </span>
      <span style={{ gridArea: "1/1", opacity: p, filter: `blur(${(1 - p) * 10}px)`, scale: String(1.25 - 0.25 * p), color: color.red, justifySelf: "center", alignSelf: "center" }}>
        <MathText text={to} fractions={fractions} />
      </span>
    </span>
  );
};

/* ---------- Swap: x dan y bertukar tempat dengan gerak melengkung ---------- */
export const SwapFormula: React.FC<{ line: number; fontSize: number }> = ({ line, fontSize }) => {
  const s = useScene();
  const frame = useCurrentFrame();
  const start = lineCue(s, line);
  // "x% dari y = y% dari x"
  const txt = plain(s.screen[line]);
  const [lhs] = txt.split(" = ");
  const m = /^(\S+?)(%.*?\s)(\S+)$/.exec(lhs)!; // x | % dari | y
  const [, X, mid, Y] = m;
  const slot = 0.72; // em
  const midW = 3.3; // em
  const dist = slot + midW; // em
  const swapStart = start + 24;
  const p = interpolate(frame, [swapStart, swapStart + 22], [0, 1], { ...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1) });
  const lift = Math.sin(p * Math.PI) * 0.9; // em
  const rhsIn = enter(frame, start + 10);
  const lhsIn = enter(frame, start);
  const Slot: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
    <span style={{ display: "inline-block", width: `${slot}em`, textAlign: "center", ...style }}>{children}</span>
  );
  const Mid = () => <span style={{ display: "inline-block", width: `${midW}em`, whiteSpace: "pre" }}>{mid}</span>;
  return (
    <div style={{ fontSize, fontWeight: 800, color: color.ink, display: "flex", alignItems: "center", whiteSpace: "nowrap" }}>
      <span style={{ opacity: lhsIn }}>
        <Slot style={{ color: color.red }}>{X}</Slot>
        <Mid />
        <Slot style={{ color: color.green }}>{Y}</Slot>
      </span>
      <span style={{ opacity: rhsIn, margin: "0 0.5em" }}>=</span>
      <span style={{ opacity: rhsIn, position: "relative" }}>
        <Slot>
          <span style={{ display: "inline-block", opacity: 0 }}>{X}</span>
        </Slot>
        <Mid />
        <Slot>
          <span style={{ display: "inline-block", opacity: 0 }}>{Y}</span>
        </Slot>
        {/* x berpindah ke kanan lewat atas, y ke kiri lewat bawah */}
        <span style={{ position: "absolute", left: 0, top: 0, width: `${slot}em`, textAlign: "center", color: color.red, translate: `${p * dist}em ${-lift}em` }}>{X}</span>
        <span style={{ position: "absolute", left: `${dist}em`, top: 0, width: `${slot}em`, textAlign: "center", color: color.green, translate: `${-p * dist}em ${lift}em` }}>{Y}</span>
      </span>
    </div>
  );
};

/* ---------- Garis bilangan untuk akar ---------- */
export const NumberLine: React.FC<{ width?: number }> = ({ width = 1500 }) => {
  const s = useScene();
  const frame = useCurrentFrame();
  const sp = s.special;
  if (!sp || sp.type !== "numberLine") return null;
  const n = sp.to - sp.from;
  const pad = 60;
  const x = (v: number) => pad + ((v - sp.from) / n) * (width - 2 * pad);
  const f = {
    show: lineCue(s, 1),
    range: cueFrame(s, sp.cues.range),
    cand: cueFrame(s, sp.cues.candidates),
    cmp: cueFrame(s, sp.cues.compare),
    ans: cueFrame(s, sp.cues.answer),
  };
  const show = enter(frame, f.show);
  const range = interpolate(frame, [f.range, f.range + 14], [0, 1], clamp);
  const cand = enter(frame, f.cand);
  const cmp = enter(frame, f.cmp);
  const move = interpolate(frame, [f.ans, f.ans + 18], [0, 1], { ...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1) });
  const markerX = x(sp.compare) + (x(sp.answer) - x(sp.compare)) * move;
  const done = frame >= f.ans + 18;
  const y = 70;
  return (
    <svg width={width} height={150} viewBox={`0 0 ${width} 150`} style={{ opacity: show, overflow: "visible" }}>
      {/* rentang puluhan */}
      <rect x={x(sp.from)} y={y - 16} width={(x(sp.to) - x(sp.from)) * range} height={32} rx={16} fill={color.soft} />
      <line x1={pad - 30} y1={y} x2={width - pad + 30} y2={y} stroke={color.ink} strokeWidth={5} strokeLinecap="round" />
      {Array.from({ length: n + 1 }).map((_, i) => {
        const v = sp.from + i;
        const major = i === 0 || i === n;
        const isCand = sp.candidates.includes(v);
        return (
          <g key={v}>
            <line x1={x(v)} y1={y - (major ? 22 : 14)} x2={x(v)} y2={y + (major ? 22 : 14)} stroke={color.ink} strokeWidth={major ? 5 : 3} />
            <text
              x={x(v)}
              y={y + 70}
              textAnchor="middle"
              fontSize={major ? 44 : 34}
              fontWeight={major ? 800 : 600}
              fill={isCand && cand > 0.5 ? color.amber : major ? color.ink : color.muted}
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {v}
            </text>
            {isCand ? <circle cx={x(v)} cy={y} r={16 * cand} fill={color.amber} /> : null}
          </g>
        );
      })}
      {/* penanda: muncul di posisi pembanding, lalu bergerak ke jawaban */}
      <g opacity={cmp} transform={`translate(${markerX} ${y - 34})`}>
        <path d="M-20 -34 H20 V-6 L0 12 L-20 -6 Z" fill={done ? color.green : color.red} />
      </g>
      {cmp > 0 ? <line x1={x(sp.compare)} y1={y - 60} x2={x(sp.compare)} y2={y + 30} stroke={color.muted} strokeWidth={3} strokeDasharray="8 8" opacity={cmp * 0.8} /> : null}
    </svg>
  );
};

/* ---------- Empat kartu trik perkalian ---------- */
export const MultiplyCards: React.FC = () => {
  const s = useScene();
  const frame = useCurrentFrame();
  const fs = 64;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18, width: "100%" }}>
      {s.screen.map((_, i) => {
        const st = lineCue(s, i, 0);
        const next = s.screen[i + 1] !== undefined ? lineCue(s, i + 1, 0) : undefined;
        const p = enter(frame, st);
        const o = dimAfter(frame, next);
        const active = frame >= st && (next === undefined || frame < next);
        return (
          <div
            key={i}
            style={{
              opacity: p * o,
              translate: `${(1 - p) * 60}px 0px`,
              background: color.card,
              border: `3px solid ${active ? color.red : color.grid}`,
              borderRadius: 24,
              padding: "14px 40px",
              boxShadow: "0 4px 18px rgba(27,20,22,0.05)",
              display: "flex",
              alignItems: "center",
              gap: 30,
            }}
          >
            <div style={{ width: 56, height: 56, borderRadius: 28, background: active ? color.red : color.grid, color: active ? "#fff" : color.muted, fontSize: 30, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {i + 1}
            </div>
            <FormulaLine
              line={i}
              fontSize={fs}
              renderPart={(j, text, start) => {
                // "53 × 11 → 5 (5+3) 3": (5+3) menyelip di tengah 53
                if (i === 1 && j === 1) {
                  const m = /^(\s*→\s*\d)(\s*\(.*?\)\s*)(\d)$/.exec(text);
                  if (!m) return undefined;
                  const w = interpolate(frame, [start + 8, start + 22], [0, 1], { ...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1) });
                  return (
                    <>
                      <MathText text={m[1]} />
                      <span style={{ display: "inline-block", maxWidth: `${w * 4.2}em`, overflow: "hidden", verticalAlign: "bottom", color: color.red, opacity: w }}>
                        <span style={{ whiteSpace: "pre" }}>{m[2]}</span>
                      </span>
                      <MathText text={m[3]} />
                    </>
                  );
                }
                // "→ 4.225": "25" menempel ke "42"
                if (i === 2 && j === 2) {
                  const glue = interpolate(frame, [start + 6, start + 20], [0, 1], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) });
                  const settle = interpolate(frame, [start + 30, start + 38], [0, 1], clamp);
                  return (
                    <span style={{ display: "inline-grid" }}>
                      <span style={{ gridArea: "1/1", opacity: 1 - settle, whiteSpace: "pre" }}>
                        <MathText text="→ 42" />
                        <span style={{ display: "inline-block", color: color.red, translate: `${(1 - glue) * 80}px 0px`, opacity: glue, background: color.stabilo, borderRadius: 8 }}>25</span>
                      </span>
                      <span style={{ gridArea: "1/1", opacity: settle, whiteSpace: "pre" }}>
                        <MathText text={text} />
                      </span>
                    </span>
                  );
                }
                return undefined;
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

/* ---------- Coret pilihan dengan angka satuan dan perkiraan ---------- */
export const Eliminate: React.FC = () => {
  const s = useScene();
  const sp = s.special;
  if (!sp || sp.type !== "eliminate") return null;
  const first = cueFrame(s, sp.cues[0]);
  const second = cueFrame(s, sp.cues[1]);
  const keepAt = cueFrame(s, sp.cues[2]);
  const appear = lineCue(s, 0) + 12;
  return (
    <div style={{ display: "flex", gap: 26 }}>
      {sp.choices.map((c, i) => {
        const k1 = sp.strikeFirst.indexOf(i);
        const k2 = sp.strikeSecond.indexOf(i);
        const strikeAt = k1 >= 0 ? first + k1 * 10 : k2 >= 0 ? second + k2 * 10 : undefined;
        return <OptionCard key={i} text={c} size={52} width={286} state={{ start: appear + i * motion.stagger, strikeAt, correctAt: i === sp.keep ? keepAt : undefined }} />;
      })}
    </div>
  );
};

export { rise, parts, lineHighlights };
