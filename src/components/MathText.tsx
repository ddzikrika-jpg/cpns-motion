import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { clamp } from "../lib/anim";
import { color, motion } from "../theme";

export type HighlightRange = { start: number; end: number; frame: number };

type Props = {
  text: string;
  fractions?: boolean;
  highlights?: HighlightRange[];
  /** offset karakter teks ini di dalam baris aslinya (untuk sorotan) */
  offset?: number;
  /** boleh pindah baris (untuk kalimat, bukan rumus) */
  wrap?: boolean;
};

// Glyph yang tidak ada di Plus Jakarta Sans digambar sebagai SVG agar tampilannya seragam.
const Arrow: React.FC<{ both?: boolean }> = ({ both }) => (
  <svg viewBox="0 0 100 40" style={{ height: "0.55em", width: "1.15em", margin: "0 0.12em", verticalAlign: "0.12em", overflow: "visible" }}>
    <path d="M6 20 H92" stroke="currentColor" strokeWidth={7} strokeLinecap="round" fill="none" />
    <path d="M76 6 L94 20 L76 34" stroke="currentColor" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    {both ? <path d="M24 6 L6 20 L24 34" stroke="currentColor" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" /> : null}
  </svg>
);

const Approx: React.FC = () => (
  <svg viewBox="0 0 60 40" style={{ height: "0.45em", width: "0.62em", margin: "0 0.06em", verticalAlign: "0.14em", overflow: "visible" }}>
    <path d="M4 14 C16 2, 26 26, 56 10" stroke="currentColor" strokeWidth={6.5} strokeLinecap="round" fill="none" />
    <path d="M4 32 C16 20, 26 44, 56 28" stroke="currentColor" strokeWidth={6.5} strokeLinecap="round" fill="none" />
  </svg>
);

const Stabilo: React.FC<{ frame: number; children: React.ReactNode }> = ({ frame, children }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [frame, frame + motion.stabiloFrames], [0, 1], clamp);
  return (
    <span
      style={{
        backgroundImage: `linear-gradient(${color.stabilo}, ${color.stabilo})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: `${p * 100}% 62%`,
        backgroundPosition: "0 78%",
        borderRadius: 6,
        padding: "0 0.08em",
        margin: "0 -0.08em",
        boxDecorationBreak: "clone",
      }}
    >
      {children}
    </span>
  );
};

/** Teks biasa: ganti glyph khusus dengan SVG. */
const Glyphs: React.FC<{ s: string }> = ({ s }) => {
  const out: React.ReactNode[] = [];
  let buf = "";
  const flush = () => {
    if (buf) out.push(buf);
    buf = "";
  };
  for (const ch of s) {
    if (ch === "→") {
      flush();
      out.push(<Arrow key={out.length} />);
    } else if (ch === "↔") {
      flush();
      out.push(<Arrow key={out.length} both />);
    } else if (ch === "≈") {
      flush();
      out.push(<Approx key={out.length} />);
    } else buf += ch;
  }
  flush();
  return <>{out}</>;
};

type Seg =
  | { t: "text"; s: string; at: number }
  | { t: "frac"; num: string; den: string; at: number; len: number }
  | { t: "root"; inner: string; at: number; len: number };

const tokenize = (text: string, fractions: boolean): Seg[] => {
  const re = fractions ? /√([\d.,]+)|(\d+)\/(\d+)/g : /√([\d.,]+)/g;
  const segs: Seg[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) segs.push({ t: "text", s: text.slice(last, m.index), at: last });
    if (m[1] !== undefined) segs.push({ t: "root", inner: m[1], at: m.index, len: m[0].length });
    else segs.push({ t: "frac", num: m[2], den: m[3], at: m.index, len: m[0].length });
    last = m.index + m[0].length;
  }
  if (last < text.length) segs.push({ t: "text", s: text.slice(last), at: last });
  return segs;
};

/** Potong teks biasa menurut rentang sorotan. */
const TextWithHighlights: React.FC<{ s: string; at: number; hl: HighlightRange[] }> = ({ s, at, hl }) => {
  const cuts = new Set<number>([0, s.length]);
  for (const h of hl) {
    const a = h.start - at;
    const b = h.end - at;
    if (b > 0 && a < s.length) {
      cuts.add(Math.max(0, a));
      cuts.add(Math.min(s.length, b));
    }
  }
  const sorted = [...cuts].sort((x, y) => x - y);
  const nodes: React.ReactNode[] = [];
  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i];
    const b = sorted[i + 1];
    const piece = s.slice(a, b);
    const h = hl.find((r) => r.start <= at + a && r.end >= at + b);
    nodes.push(
      h ? (
        <Stabilo key={i} frame={h.frame}>
          <Glyphs s={piece} />
        </Stabilo>
      ) : (
        <Glyphs key={i} s={piece} />
      ),
    );
  }
  return <>{nodes}</>;
};

export const Fraction: React.FC<{ num: string; den: string }> = ({ num, den }) => (
  <span
    style={{
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      verticalAlign: "middle",
      fontSize: "0.62em",
      lineHeight: 1,
      margin: "0 0.12em",
      position: "relative",
      top: "-0.08em",
    }}
  >
    <span style={{ padding: "0 0.14em" }}>{num}</span>
    <span style={{ alignSelf: "stretch", height: "0.09em", background: "currentColor", borderRadius: 4, margin: "0.06em 0" }} />
    <span style={{ padding: "0 0.14em" }}>{den}</span>
  </span>
);

const Root: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ display: "inline-flex", alignItems: "stretch", verticalAlign: "bottom", margin: "0 0.04em" }}>
    <svg viewBox="0 0 50 100" preserveAspectRatio="none" style={{ width: "0.5em", height: "1.08em", overflow: "visible", alignSelf: "flex-end" }}>
      <path d="M2 62 L12 55 L26 96 L48 4" stroke="currentColor" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" fill="none" />
    </svg>
    <span style={{ borderTop: "0.07em solid currentColor", padding: "0.04em 0.06em 0 0.04em", marginTop: "0.01em", lineHeight: 1 }}>
      {children}
    </span>
  </span>
);

export const MathText: React.FC<Props> = ({ text, fractions = false, highlights = [], offset = 0, wrap = false }) => {
  const hl = highlights.map((h) => ({ ...h, start: h.start - offset, end: h.end - offset }));
  const segs = tokenize(text, fractions);
  return (
    <span style={{ fontVariantNumeric: "tabular-nums", whiteSpace: wrap ? "pre-wrap" : "pre" }}>
      {segs.map((seg, i) => {
        if (seg.t === "text") {
          if (wrap && !hl.length) {
            // jangan memutus kata berhubung (mis. "kali-bagi") di tanda hubung
            return (
              <React.Fragment key={i}>
                {seg.s.split(/(\s+)/).map((w, k) =>
                  /-/.test(w) ? (
                    <span key={k} style={{ whiteSpace: "nowrap" }}>
                      <Glyphs s={w} />
                    </span>
                  ) : (
                    <Glyphs key={k} s={w} />
                  ),
                )}
              </React.Fragment>
            );
          }
          return <TextWithHighlights key={i} s={seg.s} at={seg.at} hl={hl} />;
        }
        if (seg.t === "frac") {
          const h = hl.find((r) => r.start <= seg.at && r.end >= seg.at + seg.len);
          const node = <Fraction num={seg.num} den={seg.den} />;
          return h ? (
            <Stabilo key={i} frame={h.frame}>
              {node}
            </Stabilo>
          ) : (
            <React.Fragment key={i}>{node}</React.Fragment>
          );
        }
        return (
          <Root key={i}>
            <TextWithHighlights s={seg.inner} at={seg.at + 1} hl={hl} />
          </Root>
        );
      })}
    </span>
  );
};
