import React from "react";
import { AbsoluteFill } from "remotion";
import { useScene } from "../lib/scene";
import { color } from "../theme";
import { AnswerReveal } from "./AnswerReveal";
import { ConceptCard } from "./ConceptCard";
import { FormulaLine, FormulaSteps } from "./FormulaSteps";
import { MapList } from "./MapList";
import { MathText } from "./MathText";
import { Outro } from "./Outro";
import { PauseTimer } from "./PauseTimer";
import { QuestionCard } from "./QuestionCard";
import { Acronym, Eliminate, MorphToken, MultiplyCards, NumberLine, SwapFormula } from "./Specials";
import { Stage } from "./Stage";
import { TableReveal } from "./TableReveal";
import { TipsList } from "./TipsList";
import { TitleCard } from "./TitleCard";
import { TrapAlert } from "./TrapAlert";
import { lineCue } from "../lib/scene";

const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);

const FormulaScene: React.FC = () => {
  const s = useScene();
  const sp = s.special;
  const n = s.screen.length;
  switch (sp?.type) {
    case "acronym":
      return (
        <Stage justify="flex-start" gap={22} style={{ paddingTop: 6 }}>
          <Acronym acronym={sp.acronym} syllables={sp.syllables} line={0} chipsLine={1} />
          <div style={{ color: color.muted }}>
            <FormulaLine line={1} fontSize={46} color={color.muted} />
          </div>
          <div style={{ height: 8 }} />
          <FormulaSteps lines={range(2, n)} fontSize={66} gap={4} countUpLast={s.countUp} />
        </Stage>
      );
    case "morph":
      return (
        <Stage justify="center" gap={0}>
          <FormulaSteps
            lines={range(0, n)}
            fontSize={104}
            gap={26}
            countUpLast={s.countUp}
            renderPart={(_j, text, start, line) => {
              if (line !== sp.line) return undefined;
              const [pre, post] = text.split(sp.to);
              return (
                <>
                  <MathText text={pre} />
                  <MorphToken from={sp.from} to={sp.to} start={start} fractions={s.fractions} />
                  <MathText text={post} />
                </>
              );
            }}
          />
        </Stage>
      );
    case "swap":
      return (
        <Stage justify="center" gap={70}>
          <SwapFormula line={0} fontSize={96} />
          <FormulaSteps lines={range(1, n)} fontSize={70} gap={30} />
        </Stage>
      );
    case "numberLine":
      return (
        <Stage justify="flex-start" gap={14} style={{ paddingTop: 4 }}>
          <FormulaLine line={0} fontSize={92} />
          <FormulaSteps lines={range(1, n)} fontSize={56} gap={8} />
          <div style={{ marginTop: 26, alignSelf: "center" }}>
            <NumberLine width={1500} />
          </div>
        </Stage>
      );
    case "multiplyCards":
      return (
        <Stage justify="center">
          <MultiplyCards />
        </Stage>
      );
    case "eliminate":
      return (
        <Stage justify="flex-start" gap={56} style={{ paddingTop: 10 }}>
          <FormulaSteps lines={range(0, n)} fontSize={64} gap={10} keepFirst />
          <Eliminate />
        </Stage>
      );
    default:
      return (
        <Stage justify="center">
          <FormulaSteps lines={range(0, n)} countUpLast={s.countUp} />
        </Stage>
      );
  }
};

const ConceptScene: React.FC = () => {
  const s = useScene();
  if (s.table) {
    const cols = s.table.header.length;
    const isRows = s.table.reveal === "rows";
    return (
      <Stage justify="center" align="center" gap={44}>
        <TableReveal
          fontSize={isRows ? 54 : 60}
          rowHeight={isRows ? 80 : 112}
          colWidths={isRows ? [340, 420] : [470, ...Array(cols - 1).fill(196)]}
        />
        {s.screen.length ? <ConceptCard lines={range(0, s.screen.length)} fontSize={52} /> : null}
      </Stage>
    );
  }
  return (
    <Stage justify="center">
      <ConceptCard lines={range(0, s.screen.length)} />
    </Stage>
  );
};

export const SceneView: React.FC = () => {
  const s = useScene();
  let body: React.ReactNode;
  switch (s.kind) {
    case "title":
      body = <TitleCard withStopwatch={s.special?.type === "stopwatch"} />;
      break;
    case "map":
      body = <MapList />;
      break;
    case "formula":
    case "example":
      body = <FormulaScene />;
      break;
    case "concept":
      body = <ConceptScene />;
      break;
    case "trap":
      body = <TrapAlert />;
      break;
    case "practice":
      body = (
        <Stage justify="center" align="center">
          <QuestionCard question={s.question ?? s.screen[0]} options={s.options ?? []} start={lineCue(s, 0)} fractions={s.fractions} />
        </Stage>
      );
      break;
    case "pause":
      body = <PauseTimer />;
      break;
    case "reveal":
      body = <AnswerReveal />;
      break;
    case "tips":
      body = <TipsList fontSize={64} gap={48} />;
      break;
    case "recap":
      body = <TipsList fontSize={58} gap={30} />;
      break;
    case "outro":
      body = <Outro />;
      break;
  }
  return <AbsoluteFill>{body}</AbsoluteFill>;
};
