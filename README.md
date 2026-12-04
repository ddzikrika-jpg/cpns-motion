# cpns-motion

Seri video motion graphic **Belajar SKD** (Remotion + React + TypeScript). Arahan lengkap ada di `00-PROMPT-CLAUDE-CODE.md`, naskah di `naskah/`, panduan suara di `06-PANDUAN-VO.md`.

## Status

| Episode | Komposisi | Status |
| --- | --- | --- |
| EP01 · Hitung cepat | `EP01-HitungCepat` | Draf tanpa VO, menunggu persetujuan |
| EP02–EP05 | – | Belum dikerjakan |

Pratinjau EP01: `preview/EP01-preview-720p.mp4` dan gambar diam per adegan di `preview/ep01/`.

## Struktur

```
src/
  theme.ts            semua angka desain (warna, ukuran, motion, timing, audio)
  data/types.ts       model data adegan
  data/ep01.ts        naskah EP01 sebagai data (VO & teks layar kata per kata)
  lib/timeline.ts     durasi adegan, transisi, takarir, penanda bab
  components/         PaperBackground, ChapterBar, TitleCard, MapList, FormulaSteps,
                      ConceptCard, TableReveal, QuestionCard, PauseTimer, AnswerReveal,
                      TrapAlert, TipsList, Captions, Specials (visual khusus EP01)
  Episode.tsx         rakitan episode + calculateMetadata
scripts/
  check.ts            cocokkan data dengan naskah (VO, layar, pilihan, jawaban, isyarat)
  stills.ts           render satu gambar diam per adegan ke preview/<ep>/
  chapters.ts         cetak waktu mulai tiap bab (mm:ss Nama bab)
  generate-vo.ts      buat VO lewat ElevenLabs (butuh .env)
```

Catatan data: tanda `¦` di teks layar memecah satu baris menjadi potongan yang ditulis bertahap; tanda ini tidak tampil. `cues` berisi frasa VO yang memicu kemunculan tiap baris/potongan.

## Durasi

Durasi adegan = durasi VO + 0,6 detik napas. Kalau `public/vo/epXX/sYY.mp3` belum ada, durasi diperkirakan dari jumlah kata (2,3 kata/detik). Adegan jeda memakai durasi tetap dari naskah. Begitu file VO ditaruh, durasi dan sinkronisasi menyesuaikan sendiri.

## Perintah

```bash
npm i
npm run check -- EP01        # cocokkan dengan naskah
npm run stills -- EP01       # gambar diam per adegan (pakai $CHROME_PATH kalau ada)
npm run chapters -- EP01     # daftar bab
npx remotion studio          # pratinjau interaktif
npx remotion render EP01-HitungCepat out/EP01-hitung-cepat.mp4 --browser-executable "$CHROME_PATH"
```

Musik latar opsional: taruh `public/music/bed.mp3` (otomatis dipakai, volume 0,06 / 0,03 saat VO / 0,10 saat jeda).
