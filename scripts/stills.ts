// Render satu gambar diam per adegan ke preview/<ep>/. Pakai: npx tsx scripts/stills.ts EP01
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { arg, root, timelineFor } from "./lib";

const main = async () => {
  const id = process.argv[2] ?? "EP01";
  const only = arg("only")?.split(",");
  const { ep, tl } = timelineFor(id);
  const outDir = path.join(root, "preview", id.toLowerCase());
  mkdirSync(outDir, { recursive: true });
  const browserExecutable = process.env.CHROME_PATH || null;
  const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts") });
  const composition = await selectComposition({ serveUrl, id: ep.compositionId, inputProps: { episodeId: ep.id }, browserExecutable });
  for (const s of tl.scenes) {
    if (only && !only.includes(s.id)) continue;
    // frame setelah semua elemen muncul, sebelum transisi keluar
    const local = s.kind === "pause" ? Math.round(s.durationInFrames * 0.45) : s.durationInFrames - s.transitionOutFrames - 4;
    const frame = s.from + local;
    const output = path.join(outDir, `${s.id}-${s.kind}.jpg`);
    await renderStill({ serveUrl, composition, frame, output, imageFormat: "jpeg", jpegQuality: 88, inputProps: { episodeId: ep.id }, browserExecutable });
    console.log(`${s.id} frame ${frame} → ${path.relative(root, output)}`);
  }
};
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
