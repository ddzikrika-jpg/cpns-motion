// Cetak waktu mulai setiap bab (mm:ss Nama bab). Pakai: npx tsx scripts/chapters.ts EP01 [EP02 ...]
import { episodes } from "../src/data";
import { formatTime } from "../src/lib/timeline";
import { chapterList, timelineFor } from "./lib";

const ids = process.argv.slice(2).filter((a) => !a.startsWith("--"));
for (const id of ids.length ? ids : Object.keys(episodes)) {
  const { ep, tl } = timelineFor(id);
  console.log(`\n${ep.compositionId}  (durasi ${formatTime(tl.durationInFrames)})`);
  console.log(chapterList(id));
}
