# Panduan VO — supaya suaranya enak didengar

Video belajar yang ditonton berulang kali butuh suara yang **hangat, tenang, dan tidak terburu-buru**, seperti kakak tingkat yang sabar menjelaskan. Hindari gaya iklan yang terlalu bersemangat, karena cepat melelahkan kalau diputar berkali-kali.

---

## Pilihan A — ElevenLabs (disarankan, paling cepat)

### 1. Pilih satu suara untuk seluruh seri

Dari suara yang sudah kamu simpan (Thahira, Vosa, Zahid, Sifa, Clara, Brenda), tes 2–3 suara dengan kalimat yang sama, lalu pilih yang paling enak didengar lama:

> Kalau kamu tahu jalan pintasnya, satu soal bisa selesai di bawah tiga puluh detik.

Kriteria memilih: artikulasi jelas, nada hangat, tidak mendesah, dan tidak terdengar seperti iklan. Pakai **suara yang sama** untuk kelima episode.

### 2. Pengaturan suara

| Pengaturan | Nilai | Alasan |
| --- | --- | --- |
| Model | `eleven_multilingual_v2` | Stabil untuk bahasa Indonesia dan konsisten antaradegan |
| Stability | 0,50 | Cukup ekspresif tapi tidak berubah-ubah antarfile |
| Similarity | 0,75 | Mempertahankan karakter suara |
| Style | 0,15 | Sedikit ekspresi tanpa berlebihan |
| Speaker boost | aktif | Suara lebih jernih |
| Speed | 0,95 | Sedikit lebih lambat, supaya rumus sempat dicerna |

### 3. Satu file per adegan

Buat **satu file MP3 per adegan**, misalnya `public/vo/ep01/s01.mp3`, `s03.mp3`, dan seterusnya. Adegan `pause` tidak punya VO. Dengan begitu, animasi mudah disinkronkan, dan kalau satu kalimat salah ucap, cukup adegan itu yang diulang.

Kalau Claude Code yang membuat VO lewat API:
- simpan kunci di `.env` sebagai `ELEVENLABS_API_KEY`, dan ID suara pilihanmu sebagai `ELEVENLABS_VOICE_ID`;
- endpoint `POST https://api.elevenlabs.io/v1/text-to-speech/{voice_id}` dengan `model_id` dan `voice_settings` sesuai tabel di atas;
- kirim juga `previous_text` dan `next_text` (VO adegan sebelum dan sesudahnya) supaya intonasi antarfile terdengar menyambung;
- terapkan **kamus pelafalan** di bawah ke teks sebelum dikirim, tetapi takarir di video tetap memakai teks asli.

### 4. Kamus pelafalan

Teks VO sudah ditulis dengan angka dan rumus dalam bentuk kata (misalnya "akar dari dua ribu seratus enam belas"), supaya tidak salah baca. Yang perlu diubah sebelum dikirim ke ElevenLabs hanya singkatan berikut:

| Di naskah | Dikirim sebagai |
| --- | --- |
| TIU | te i u |
| TWK | te we ka |
| SKD | es ka de |
| SKB | es ka be |
| UUD | u u de |
| MPR | em pe er |
| DPR | de pe er |
| DPD | de pe de |
| BPK | be pe ka |
| KPU | ka pe u |
| WNI | we en i |
| RUU | er u u |
| APBN | a pe be en |
| Perppu | perpu |
| CPNS | ce pe en es |
| natema | na te ma |
| kapakabataku | ka pa ka ba ta ku |
| p (huruf tunggal) | pe |
| q (huruf tunggal) | ki |
| r (huruf tunggal) | er |
| x (huruf tunggal) | eks |
| b (huruf tunggal) | be |
| v (huruf tunggal) | ve |

Ganti huruf tunggal hanya kalau berdiri sendiri sebagai kata (pakai pencocokan batas kata), supaya kata lain tidak ikut berubah.

Dengarkan hasil EP01 dulu. Kalau ada kata lain yang terdengar aneh, tambahkan ke tabel ini, lalu buat ulang hanya adegan itu.

### 5. Cek kualitas

- Putar 3 adegan acak dengan headphone. Pastikan tidak ada napas aneh, kata terpotong, atau intonasi bertanya di akhir kalimat pernyataan.
- Pastikan volume antarfile setara. Kalau perlu, minta Claude Code menormalkan semua VO ke sekitar −16 LUFS dengan ffmpeg (`loudnorm`).

---

## Pilihan B — Suaramu sendiri

Kalau ingin memakai suaramu sendiri, seperti rencanamu untuk video running economy:

1. **Ruangan:** kamar kecil dengan banyak kain (lemari baju terbuka, kasur, gorden) supaya suara tidak menggema.
2. **Jarak:** mulut sekitar 15–20 cm dari mikrofon, sedikit menyamping supaya bunyi "p" dan "b" tidak meletup.
3. **Rekam per adegan:** satu file per adegan dengan nama yang sama seperti di Pilihan A. Kalau salah ucap, ulangi kalimatnya; sisa yang salah bisa dipotong nanti.
4. **Gaya bicara:** senyum sedikit saat membaca (terdengar lebih hangat), beri jeda setengah detik setelah setiap angka hasil, dan baca rumus pelan-pelan.
5. **Format:** WAV 48 kHz. Minta Claude Code membersihkan derau dan menormalkan ke −16 LUFS dengan ffmpeg sebelum dipakai.

---

## Musik latar (opsional)

Pilih musik instrumental lo-fi atau piano lembut, tanpa vokal, 70–90 BPM, dari sumber bebas royalti (misalnya YouTube Audio Library). Simpan sebagai `public/music/bed.mp3`. Prompt Claude Code sudah mengatur volumenya supaya tidak menutupi suara.
