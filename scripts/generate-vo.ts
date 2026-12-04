// Buat VO per adegan lewat ElevenLabs (ikuti 06-PANDUAN-VO.md).
// Butuh ELEVENLABS_API_KEY dan ELEVENLABS_VOICE_ID di .env.
// Pakai: npx tsx scripts/generate-vo.ts EP01 [--only S03,S08] [--force]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { episodes } from "../src/data";
import { arg, root } from "./lib";

const loadEnv = () => {
  const f = path.join(root, ".env");
  if (!existsSync(f)) return;
  for (const line of readFileSync(f, "utf8").split("\n")) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
};

// Kamus pelafalan: hanya untuk teks yang dikirim; takarir tetap memakai teks asli.
const DICT: [string, string][] = [
  ["TIU", "te i u"], ["TWK", "te we ka"], ["SKD", "es ka de"], ["SKB", "es ka be"], ["UUD", "u u de"],
  ["MPR", "em pe er"], ["DPR", "de pe er"], ["DPD", "de pe de"], ["BPK", "be pe ka"], ["KPU", "ka pe u"],
  ["WNI", "we en i"], ["RUU", "er u u"], ["APBN", "a pe be en"], ["Perppu", "perpu"], ["CPNS", "ce pe en es"],
  ["natema", "na te ma"], ["kapakabataku", "ka pa ka ba ta ku"],
  ["p", "pe"], ["q", "ki"], ["r", "er"], ["x", "eks"], ["b", "be"], ["v", "ve"],
];
export const pronounce = (text: string) => {
  let out = text;
  for (const [from, to] of DICT) {
    const single = from.length === 1;
    // huruf tunggal: hanya kalau berdiri sendiri sebagai kata
    const re = new RegExp(`(?<![\\p{L}\\p{N}])${from}(?![\\p{L}\\p{N}])`, single ? "gu" : "giu");
    out = out.replace(re, to);
  }
  return out;
};

const main = async () => {
  loadEnv();
  const id = process.argv[2] ?? "EP01";
  const key = process.env.ELEVENLABS_API_KEY;
  const voice = process.env.ELEVENLABS_VOICE_ID;
  if (!key || !voice) {
    console.log("ELEVENLABS_API_KEY / ELEVENLABS_VOICE_ID belum ada di .env — durasi memakai estimasi jumlah kata.");
    return;
  }
  const only = arg("only")?.split(",");
  const force = process.argv.includes("--force");
  const ep = episodes[id];
  const voScenes = ep.scenes.filter((s) => s.vo && s.audio);
  for (let i = 0; i < voScenes.length; i++) {
    const s = voScenes[i];
    if (only && !only.includes(s.id)) continue;
    const out = path.join(root, "public", s.audio!);
    if (existsSync(out) && !force) {
      console.log(`${s.id}: sudah ada, dilewati`);
      continue;
    }
    mkdirSync(path.dirname(out), { recursive: true });
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`, {
      method: "POST",
      headers: { "xi-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({
        text: pronounce(s.vo!),
        model_id: "eleven_multilingual_v2",
        previous_text: voScenes[i - 1]?.vo ? pronounce(voScenes[i - 1].vo!) : undefined,
        next_text: voScenes[i + 1]?.vo ? pronounce(voScenes[i + 1].vo!) : undefined,
        voice_settings: { stability: 0.5, similarity_boost: 0.75, style: 0.15, use_speaker_boost: true, speed: 0.95 },
      }),
    });
    if (!res.ok) throw new Error(`${s.id}: ${res.status} ${await res.text()}`);
    writeFileSync(out, Buffer.from(await res.arrayBuffer()));
    console.log(`${s.id}: ${path.relative(root, out)}`);
  }
  console.log("Selesai. Normalkan ke −16 LUFS: npm run vo:normalize -- " + id);
};
if (require.main === module) main().catch((e) => {
  console.error(e);
  process.exit(1);
});
