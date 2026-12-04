# Prompt untuk Claude Code — Seri Video Motion "Belajar SKD"

> Salin seluruh isi file ini ke Claude Code, bersama folder `naskah/` (file 01–05) dan `06-PANDUAN-VO.md`.

---

## Tugasmu

Buat **seri 5 video motion graphic penjelasan materi SKD CPNS** dengan **Remotion (React + TypeScript)**. Videonya akan ditonton berulang kali untuk belajar, jadi harus jelas, tenang, enak dilihat, dan enak didengar. Kualitasnya setara video edukasi profesional, bukan slideshow.

Naskah setiap episode ada di folder `naskah/`:

| File | Episode | Durasi target |
| --- | --- | --- |
| `01-hitung-cepat.md` | TIU · Hitung cepat | ±5 menit |
| `02-soal-cerita.md` | TIU · Soal cerita | ±6 menit |
| `03-perbandingan-kuantitatif.md` | TIU · Perbandingan kuantitatif | ±4 menit |
| `04-silogisme-logika.md` | TIU · Silogisme & logika | ±5 menit |
| `05-twk-pasal-uud.md` | TWK · Pasal-pasal UUD 1945 | ±6 menit |

Setiap naskah dibagi per adegan (`S01`, `S02`, …). Setiap adegan berisi:
- **VO**: teks yang diucapkan (juga dipakai sebagai teks takarir).
- **Layar**: teks, angka, atau rumus yang tampil di layar.
- **Visual & motion**: arahan animasi.
- **Jeda** (hanya di adegan latihan): hitung mundur tanpa VO agar penonton sempat mengerjakan.

Ikuti naskah **kata per kata** untuk VO dan isi layar. Jangan mengubah angka, rumus, atau jawaban. Kalau menurutmu ada yang salah, tanyakan dulu sebelum mengubahnya.

---

## Langkah kerja

1. **Siapkan proyek** di `Documents\cpns-motion` (Windows): `npx create-video@latest` dengan template blank TypeScript. Pasang `@remotion/google-fonts`, `@remotion/transitions`, `@remotion/media-utils`, dan `zod`.
2. **Ubah naskah menjadi data.** Baca kelima file naskah, lalu buat `src/data/ep01.ts` … `ep05.ts` berisi array adegan bertipe (lihat *Model data*). Jangan mem-parsing markdown saat render; cukup konversi sekali dan simpan sebagai TypeScript.
3. **Buat VO.** Ikuti `06-PANDUAN-VO.md`. Kalau ada `ELEVENLABS_API_KEY` di `.env`, buat `scripts/generate-vo.ts` yang menghasilkan satu file MP3 per adegan ke `public/vo/ep01/s01.mp3` dan seterusnya. Kalau belum ada kunci API, lanjutkan dengan estimasi durasi (langkah 4), lalu tukar dengan audio asli nanti.
4. **Atur durasi otomatis.** Pakai `calculateMetadata` per komposisi: durasi adegan = durasi audio VO + 0,6 detik jeda napas. Kalau file audio belum ada, perkirakan dari jumlah kata (2,3 kata per detik). Adegan jeda memakai durasi tetap yang tertulis di naskah.
5. **Bangun komponen** (lihat *Komponen*), lalu rakit tiap episode sebagai `<Composition id="EP01-HitungCepat" …>` dan seterusnya.
6. **Periksa** dengan langkah di bagian *QA*, lalu render kelima episode.

---

## Model data

```ts
type Scene = {
  id: string;            // "S01"
  kind: 'title' | 'map' | 'concept' | 'formula' | 'example' | 'practice' | 'pause' | 'reveal' | 'trap' | 'tips' | 'recap' | 'outro';
  chapter: string;       // nama bab untuk penanda progres, mis. "Akar besar"
  vo?: string;           // teks VO apa adanya dari naskah
  screen: string[];      // baris-baris teks/rumus di layar, berurutan sesuai kemunculan
  options?: string[];    // pilihan jawaban (adegan practice/reveal)
  answer?: number;       // indeks jawaban benar (adegan reveal)
  pauseSeconds?: number; // adegan pause
  audio?: string;        // "vo/ep01/s01.mp3"
};
```

---

## Arah visual

**Konsep:** "Buku catatan pintar". Latar kertas bersih dengan kisi tipis, seperti buku tulis bergaris kotak. Rumus muncul seolah ditulis langkah demi langkah, dan bagian penting disapu stabilo. Tenang, rapi, fokus. Tidak ramai.

**Warna** (sama dengan halaman belajar SKD yang sudah ada):

| Token | Hex | Dipakai untuk |
| --- | --- | --- |
| `paper` | `#FBFAF8` | Latar |
| `grid` | `#ECE8E6` | Garis kisi (1 px, jarak 48 px) |
| `ink` | `#1B1416` | Teks utama |
| `muted` | `#6B5F62` | Teks sekunder |
| `red` | `#C8102E` | Aksen utama, judul bab, angka penting |
| `green` | `#11734A` | Jawaban benar, langkah selesai |
| `amber` | `#E0A100` | Jebakan, peringatan, stabilo |
| `soft` | `#FDE8EB` | Latar kartu aksen |

**Tipografi:** Plus Jakarta Sans (lewat `@remotion/google-fonts`). Judul 800, isi 600, angka memakai `font-variant-numeric: tabular-nums`. Ukuran di kanvas 1920×1080: judul 96–120 px, isi 52–64 px, rumus 72–96 px, takarir 40 px. Satu layar maksimal sekitar 18 kata.

**Tata letak:**
- Zona aman 120 px dari tepi.
- Penanda bab di kiri atas (nomor episode + nama bab, 28 px, `muted`).
- Bilah progres tipis 6 px di atas layar, dengan titik penanda setiap bab.
- Takarir di bawah: maksimal 2 baris, di atas pita semi-transparan putih 85%.

**Prinsip motion:**
- Masuk dengan `spring({ damping: 200 })`: halus, tanpa pantulan. Elemen bertahap muncul selang 5 frame.
- Paling banyak 3 elemen bergerak bersamaan. Mata harus tahu ke mana melihat.
- Rumus ditulis langkah demi langkah. Langkah sebelumnya meredup ke 40%, langkah aktif tetap penuh.
- Stabilo kuning tersapu dari kiri ke kanan (12 frame) di kata atau angka kunci yang disebut VO.
- Jawaban benar: kartu pilihan berubah hijau, lalu muncul centang dengan skala 0 → 1.
- Jebakan: ikon segitiga kuning dan sedikit getaran (3 frame, ±6 px), sekali saja.
- Angka hasil berhitung naik dari 0 ke nilai akhir dalam 18 frame.
- Transisi antaradegan: `fade` 10 frame. Antarbab: `slide` dari kanan 15 frame.
- Teks tetap di layar minimal 1,5 detik setelah VO selesai membacanya.

---

## Komponen

| Komponen | Fungsi |
| --- | --- |
| `PaperBackground` | Latar kertas dan kisi; kisi bergeser sangat pelan (1 px per 2 detik) agar tidak terasa statis |
| `ChapterBar` | Bilah progres dan penanda bab |
| `TitleCard` | Judul episode dan subjudul, garis merah yang memanjang |
| `MapList` | Daftar isi bab, muncul satu per satu dengan nomor |
| `FormulaSteps` | Rumus atau perhitungan langkah demi langkah dengan stabilo |
| `ConceptCard` | Kartu konsep dengan judul dan 1–3 baris isi |
| `TableReveal` | Tabel kecil (misalnya pecahan → persen) yang barisnya muncul bertahap |
| `VennDiagram` | Diagram Venn untuk silogisme (A di dalam B, beririsan, terpisah) |
| `BuildingFloors` | Gedung bertingkat untuk episode pasal UUD; lantai aktif menyala merah |
| `QuestionCard` | Soal dan 5 pilihan A–E |
| `PauseTimer` | Cincin hitung mundur dan tulisan "Jeda video, kerjakan dulu" |
| `AnswerReveal` | Pilihan benar menyala hijau, lalu pembahasan langkah demi langkah |
| `TrapAlert` | Kartu jebakan berlatar kuning |
| `TipsList` | Daftar tips dengan ikon centang |
| `Captions` | Takarir dari teks VO: dipecah per kalimat, waktunya dibagi proporsional dengan panjang kalimat |

Simpan semua angka desain di `src/theme.ts`.

---

## Audio

- VO: `<Audio src={staticFile(scene.audio)} />` di setiap adegan, volume 1.
- Musik latar (opsional): kalau ada `public/music/bed.mp3`, putar sepanjang episode dengan volume 0,06, fade in 1 detik dan fade out 2 detik. Turunkan ke 0,03 saat ada VO, naikkan ke 0,10 saat adegan jeda. Pakai musik instrumental lo-fi atau piano lembut, tanpa vokal.
- Efek suara halus (opsional, volume 0,25): "pop" lembut saat jawaban benar muncul, "tick" pelan di 3 detik terakhir hitung mundur. Jangan pakai efek lain.

---

## Render

- Kanvas 1920×1080, 30 fps.
- Render setiap episode: `npx remotion render EP01-HitungCepat out/EP01-hitung-cepat.mp4`, dan seterusnya.
- Setelah render, cetak daftar waktu mulai setiap bab (format `mm:ss Nama bab`) untuk tiap episode, supaya mudah melompat saat menonton ulang.

---

## QA sebelum render final

1. Render satu gambar diam (`npx remotion still`) dari setiap adegan EP01, lalu periksa: tidak ada teks terpotong, tidak ada yang keluar zona aman, takarir tidak menutupi rumus.
2. Pastikan setiap angka dan jawaban di layar sama persis dengan naskah.
3. Putar EP01 di Remotion Studio dari awal sampai akhir. Pastikan VO dan animasi sinkron, dan tidak ada jeda hening lebih dari 1,5 detik kecuali di adegan `pause`.
4. Kalau semua baik, lanjut ke EP02–EP05 dengan komponen yang sama.

Tunjukkan hasil EP01 dulu sebelum mengerjakan episode lain.
