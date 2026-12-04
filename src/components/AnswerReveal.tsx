import React from "react";
import { useCurrentFrame } from "remotion";
import { enter } from "../lib/anim";
import { cueFrame, useScene } from "../lib/scene";
import { color } from "../theme";
import { FormulaSteps } from "./FormulaSteps";
import { MathText } from "./MathText";
import { OptionsRow } from "./QuestionCard";
import { Stage } from "./Stage";

/** Pilihan benar menyala hijau, lalu pembahasan langkah demi langkah. */
export const AnswerReveal: React.FC<{ stepSize?: number }> = ({ stepSize = 60 }) => {
  const s = useScene();
  const frame = useCurrentFrame();
  const correctAt = s.answerCue ? cueFrame(s, s.answerCue) : 6;
  const p = enter(frame, 0);
  return (
    <Stage justify="center" gap={40}>
      <div style={{ display: "flex", alignItems: "center", gap: 56, opacity: p }}>
        <div style={{ fontSize: 72, fontWeight: 800, color: color.ink, whiteSpace: "nowrap" }}>
          <MathText text={s.question ?? ""} fractions={s.fractions} />
        </div>
      </div>
      <OptionsRow options={s.options ?? []} size={44} start={-100} answer={s.answer} correctAt={correctAt} fractions={s.fractions} gap={20} width={210} />
      <div style={{ marginTop: 18, paddingLeft: 8, borderLeft: `6px solid ${color.grid}` }}>
        <div style={{ paddingLeft: 32 }}>
          <FormulaSteps lines={s.screen.map((_, i) => i)} fontSize={stepSize} gap={10} />
        </div>
      </div>
    </Stage>
  );
};
