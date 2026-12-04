import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { episodes } from "../src/data";
import type { Episode } from "../src/data/types";
import { buildTimeline, formatTime, type AudioDurations } from "../src/lib/timeline";

export const root = path.resolve(__dirname, "..");

/** Durasi file VO yang sudah ada (ffprobe), sama seperti calculateMetadata. */
export const audioDurations = (ep: Episode): AudioDurations => {
  const out: AudioDurations = {};
  for (const s of ep.scenes) {
    if (!s.audio) continue;
    const f = path.join(root, "public", s.audio);
    if (!existsSync(f)) continue;
    const d = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString().trim();
    out[s.id] = parseFloat(d);
  }
  return out;
};

export const timelineFor = (id: string) => {
  const ep = episodes[id];
  if (!ep) throw new Error(`Episode ${id} tidak ada`);
  return { ep, tl: buildTimeline(ep, audioDurations(ep)) };
};

export const chapterList = (id: string) => {
  const { tl } = timelineFor(id);
  return tl.chapters.map((c) => `${formatTime(c.from)} ${c.name}`).join("\n");
};

export const arg = (name: string, def?: string) => {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : def;
};
