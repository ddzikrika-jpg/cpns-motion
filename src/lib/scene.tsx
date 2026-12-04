import React, { createContext, useContext } from "react";
import type { HighlightRange } from "../components/MathText";
import { plain } from "./text";
import { cueFrame, lineCue, type ResolvedScene } from "./timeline";

const Ctx = createContext<ResolvedScene | null>(null);

export const SceneProvider: React.FC<{ scene: ResolvedScene; children: React.ReactNode }> = ({ scene, children }) => (
  <Ctx.Provider value={scene}>{children}</Ctx.Provider>
);

export const useScene = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error("useScene di luar SceneProvider");
  return s;
};

/** Rentang sorotan stabilo untuk baris layar ke-i. */
export const lineHighlights = (s: ResolvedScene, line: number): HighlightRange[] =>
  (s.highlights ?? [])
    .filter((h) => h.line === line)
    .map((h) => {
      const txt = plain(s.screen[line]);
      let idx = -1;
      for (let n = 0; n <= (h.nth ?? 0); n++) idx = txt.indexOf(h.text, idx + 1);
      if (idx < 0) throw new Error(`[${s.id}] Sorotan "${h.text}" tidak ada di baris ${line}`);
      return { start: idx, end: idx + h.text.length, frame: cueFrame(s, h.cue) };
    });

export { cueFrame, lineCue };
