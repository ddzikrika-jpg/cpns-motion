// Pemeriksaan data vs naskah: VO kata per kata, teks layar, pilihan, jawaban, dan semua frasa isyarat.
// Pakai: npx tsx scripts/check.ts EP01
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { lineHighlights } from "../src/lib/scene";
import { plain } from "../src/lib/text";
import { cueFrame, lineCue } from "../src/lib/timeline";
import { root, timelineFor } from "./lib";

const id = process.argv[2] ?? "EP01";
const { ep, tl } = timelineFor(id);
const num = id.slice(2);
const file = readdirSync(path.join(root, "naskah")).find((f) => f.startsWith(num));
const md = readFileSync(path.join(root, "naskah", file!), "utf8");
const sections = new Map<string, string>();
for (const chunk of md.split(/\n(?=## S\d+)/)) {
  const m = /^## (S\d+)/.exec(chunk);
  if (m) sections.set(m[1], chunk);
}

let errors = 0;
const fail = (msg: string) => {
  errors++;
  console.log(`✗ ${msg}`);
};
const norm = (s: string) => s.replace(/\s+/g, " ").trim();

for (const s of tl.scenes) {
  const sec = sections.get(s.id);
  if (!sec) {
    fail(`${s.id}: tidak ada di naskah`);
    continue;
  }
  const kindInMd = /^## S\d+ · (\w+)/.exec(sec)![1];
  if (kindInMd !== s.kind) fail(`${s.id}: jenis ${s.kind} ≠ naskah ${kindInMd}`);
  // VO
  const vo = [...sec.matchAll(/^> (.*)$/gm)].map((m) => m[1]).join(" ");
  if (norm(vo) !== norm(s.vo ?? "")) fail(`${s.id}: VO berbeda dari naskah`);
  // teks layar: setiap baris harus ada di naskah (kecuali adegan yang naskahnya tidak menulis teks layar persis)
  const derived = /langkah seperti|lima butir singkat/.test(sec);
  for (const line of s.screen) {
    const t = plain(line).replace(/^✓\s*/, "");
    if (!sec.includes(t)) {
      if (derived) console.log(`  · ${s.id}: teks turunan (naskah tidak menulis teks layar persis): "${t}"`);
      else fail(`${s.id}: teks layar "${t}" tidak ada di naskah`);
    }
  }
  if (s.table) {
    for (const cell of [...s.table.header, ...s.table.rows.flat()]) {
      if (!sec.includes(`| ${cell} |`) && !sec.includes(`| ${cell}\n`)) fail(`${s.id}: sel tabel "${cell}" tidak ada di naskah`);
    }
    if (s.table.brace && !sec.includes(s.table.brace.label)) fail(`${s.id}: label kurung "${s.table.brace.label}" tidak ada`);
  }
  if (s.options) {
    const L = ["A", "B", "C", "D", "E"];
    const q = s.kind === "practice" ? sec : sections.get(tl.scenes.find((x) => x.kind === "practice" && x.question === s.question)!.id)!;
    s.options.forEach((o, i) => {
      if (!q.includes(`${L[i]}. ${o}`)) fail(`${s.id}: pilihan ${L[i]}. ${o} tidak cocok`);
    });
    if (s.question && !q.includes(s.question)) fail(`${s.id}: soal "${s.question}" tidak cocok`);
  }
  if (s.answer !== undefined) {
    const m = /\*\*Jawaban:\*\* ([A-E])/.exec(sec);
    if (!m || "ABCDE".indexOf(m[1]) !== s.answer) fail(`${s.id}: jawaban tidak cocok`);
  }
  if (s.pauseSeconds !== undefined) {
    const m = /\*\*Jeda:\*\* (\d+) detik/.exec(sec);
    if (!m || +m[1] !== s.pauseSeconds) fail(`${s.id}: durasi jeda tidak cocok`);
  }
  if (s.special?.type === "eliminate") for (const c of s.special.choices) if (!sec.includes(c)) fail(`${s.id}: pilihan ${c} tidak ada`);
  // semua isyarat dan sorotan harus bisa ditemukan
  try {
    s.screen.forEach((_, i) => {
      const c = s.cues?.[i];
      const n = Array.isArray(c) ? c.length : 1;
      for (let j = 0; j < n; j++) lineCue(s, i, j);
    });
    s.tableCues?.forEach((c) => cueFrame(s, c));
    if (s.answerCue) cueFrame(s, s.answerCue);
    s.screen.forEach((_, i) => lineHighlights(s, i));
    if (s.table?.brace) cueFrame(s, s.table.brace.cue);
    const sp = s.special as { cues?: unknown } | undefined;
    if (sp?.cues) Object.values(sp.cues as Record<string, string>).forEach((c) => cueFrame(s, c));
  } catch (e) {
    fail((e as Error).message);
  }
  // potongan "¦" harus sama jumlahnya dengan isyarat array
  s.screen.forEach((line, i) => {
    const n = line.split("¦").length;
    const c = s.cues?.[i];
    if (n > 1 && (!Array.isArray(c) || c.length !== n)) fail(`${s.id}: baris ${i} punya ${n} potongan tapi isyaratnya tidak ${n}`);
  });
}
const missing = [...sections.keys()].filter((k) => !tl.scenes.some((s) => s.id === k));
if (missing.length) fail(`Adegan naskah yang belum ada di data: ${missing.join(", ")}`);
console.log(errors ? `\n${errors} masalah.` : `\n${ep.id}: ${tl.scenes.length} adegan cocok dengan naskah.`);
process.exit(errors ? 1 : 0);
