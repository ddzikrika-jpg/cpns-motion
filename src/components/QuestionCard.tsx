import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { clamp, enter } from "../lib/anim";
import { color } from "../theme";
import { CheckIcon } from "./Icons";
import { MathText } from "./MathText";

export const LETTERS = ["A", "B", "C", "D", "E"];

export type OptionState = { start: number; correctAt?: number; strikeAt?: number };

/** Satu kartu pilihan A–E. */
export const OptionCard: React.FC<{ letter?: string; text: string; size: number; state: OptionState; fractions?: boolean; width?: number }> = ({
  letter,
  text,
  size,
  state,
  fractions,
  width,
}) => {
  const frame = useCurrentFrame();
  const p = enter(frame, state.start);
  const g = state.correctAt === undefined ? 0 : interpolate(frame, [state.correctAt, state.correctAt + 10], [0, 1], clamp);
  const check = state.correctAt === undefined ? 0 : enter(frame, state.correctAt + 8, 16);
  const strike = state.strikeAt === undefined ? 0 : interpolate(frame, [state.strikeAt, state.strikeAt + 10], [0, 1], { ...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1) });
  const mix = (a: string, b: string) => (g > 0.5 ? b : a);
  return (
    <div
      style={{
        position: "relative",
        width,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: size * 0.35,
        padding: `${size * 0.32}px ${size * 0.45}px`,
        borderRadius: size * 0.42,
        background: mix(color.card, color.greenSoft),
        border: `${Math.max(3, size * 0.06)}px solid ${g > 0 ? color.green : color.grid}`,
        boxShadow: g > 0 ? `0 0 0 ${g * 8}px rgba(17,115,74,0.15)` : "0 4px 16px rgba(27,20,22,0.05)",
        opacity: p * (1 - strike * 0.6),
        translate: `0px ${(1 - p) * 24}px`,
        boxSizing: "border-box",
      }}
    >
      {letter ? (
        <div style={{ fontSize: size * 0.78, fontWeight: 800, color: g > 0.5 ? color.green : color.red }}>{letter}.</div>
      ) : null}
      <div style={{ fontSize: size, fontWeight: 700, color: g > 0.5 ? color.green : color.ink }}>
        <MathText text={text} fractions={fractions} />
      </div>
      {state.correctAt !== undefined ? (
        <div style={{ position: "absolute", right: -size * 0.32, top: -size * 0.32 }}>
          <CheckIcon size={size * 0.9} scale={check} />
        </div>
      ) : null}
      {strike > 0 ? (
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }} viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1={6} y1={58} x2={6 + 88 * strike} y2={42} stroke={color.red} strokeWidth={5} vectorEffect="non-scaling-stroke" strokeLinecap="round" style={{ strokeWidth: 7 }} />
        </svg>
      ) : null}
    </div>
  );
};

/** Deretan 5 pilihan. */
export const OptionsRow: React.FC<{
  options: string[];
  size: number;
  start: number;
  answer?: number;
  correctAt?: number;
  fractions?: boolean;
  gap?: number;
  width?: number;
}> = ({ options, size, start, answer, correctAt, fractions, gap = 28, width }) => (
  <div style={{ display: "flex", gap, flexWrap: "nowrap" }}>
    {options.map((o, i) => (
      <OptionCard
        key={i}
        letter={LETTERS[i]}
        text={o}
        size={size}
        width={width}
        fractions={fractions}
        state={{ start: start + i * 5, correctAt: i === answer ? correctAt : undefined }}
      />
    ))}
  </div>
);

/** Soal dan 5 pilihan A–E. */
export const QuestionCard: React.FC<{ question: string; options: string[]; start: number; fractions?: boolean; qSize?: number; oSize?: number; optWidth?: number; align?: "center" | "flex-start" }> = ({
  question,
  options,
  start,
  fractions,
  qSize = 104,
  oSize = 56,
  optWidth = 280,
  align = "center",
}) => {
  const frame = useCurrentFrame();
  const p = enter(frame, start);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: align, gap: 70 }}>
      <div style={{ fontSize: qSize, fontWeight: 800, color: color.ink, opacity: p, translate: `0px ${(1 - p) * 24}px` }}>
        <MathText text={question} fractions={fractions} />
      </div>
      <OptionsRow options={options} size={oSize} start={start + 14} fractions={fractions} width={optWidth} />
    </div>
  );
};
