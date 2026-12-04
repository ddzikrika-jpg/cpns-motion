# EP04 · TIU · Silogisme & Logika: Lupakan Dunia Nyata

- **Durasi target:** ±5 menit
- **Tujuan:** penonton bisa menarik kesimpulan yang sah, mengenali dua jebakan klasik, dan menyusun ingkaran dengan benar.
- **Folder audio:** `public/vo/ep04/`

---

## S01 · title · Pembuka
**VO:**
> Aturan pertama silogisme: lupakan dunia nyata. Kesimpulan hanya boleh lahir dari premis yang tertulis di soal. Pilihan jawaban yang terdengar masuk akal belum tentu benar, kalau premisnya tidak mendukung.

**Layar:** `Silogisme & Logika` · `Kesimpulan hanya dari premis`

**Visual & motion:** Dua kartu premis bergerak masuk dan menyatu, menghasilkan kartu kesimpulan. Kartu "pengetahuan umum" yang mencoba ikut masuk ditolak dan memantul keluar.

---

## S02 · formula · Tiga pola jika-maka yang sah
**VO:**
> Ada tiga pola jika-maka yang sah. Pertama, modus ponens: jika p maka q, p terjadi, maka q. Kedua, modus tollens: jika p maka q, q tidak terjadi, maka p juga tidak terjadi. Ketiga, silogisme: jika p maka q, jika q maka r, maka jika p, r.

**Layar:**
- `Ponens: p → q, p ∴ q`
- `Tollens: p → q, bukan q ∴ bukan p`
- `Silogisme: p → q, q → r ∴ p → r`

**Visual & motion:** Rantai panah p → q → r. Untuk tollens, rantai berbalik arah dan setiap huruf diberi tanda coret ("bukan").

---

## S03 · trap · Dua jebakan klasik
**VO:**
> Sekarang dua jebakannya. Jika hujan, jalan basah. Jalanan basah. Apakah pasti hujan? Belum tentu, bisa saja jalan disiram. Ini jebakan membenarkan akibat. Jebakan kedua: jika hujan, jalan basah. Hari ini tidak hujan. Apakah jalan pasti kering? Juga belum tentu. Ini jebakan menyangkal sebab. Untuk keduanya, jawabannya: tidak dapat disimpulkan.

**Layar:**
- `p → q, q ∴ p ✗`
- `p → q, bukan p ∴ bukan q ✗`
- `→ tidak dapat disimpulkan`

**Visual & motion:** Ilustrasi sederhana awan hujan dan jalan basah; muncul ikon selang air sebagai sebab lain. `TrapAlert` kuning.

---

## S04 · concept · Semua, sebagian, tidak ada
**VO:**
> Untuk premis dengan kata semua, sebagian, atau tidak ada, gambar diagram Venn. Semua A adalah B: lingkaran A di dalam B. Sebagian A adalah B: dua lingkaran beririsan. Tidak ada A yang B: dua lingkaran terpisah.

**Layar:** tiga panel Venn berlabel.

**Visual & motion:** `VennDiagram`, tiga panel muncul satu per satu sesuai VO.

---

## S05 · concept · Tiga aturan cepat
**VO:**
> Lalu hafalkan tiga aturan cepat. Satu, kalau ada premis sebagian, kesimpulannya juga sebagian. Dua, kalau ada premis negatif, kesimpulannya juga negatif. Tiga, kalau kedua premisnya sebagian, atau keduanya negatif, tidak dapat disimpulkan.

**Layar:**
1. Ada "sebagian" → kesimpulan "sebagian"
2. Ada negatif → kesimpulan negatif
3. Dua "sebagian" / dua negatif → tidak dapat disimpulkan

---

## S06 · example · Dua "semua" ke B
**VO:**
> Satu pola lagi yang sering menjebak. Semua A adalah B. Semua C adalah B. Apakah A dan C berhubungan? Lihat diagramnya. A dan C sama-sama di dalam B, tapi bisa terpisah, bisa juga beririsan. Karena gambarnya punya lebih dari satu kemungkinan, jawabannya tidak dapat disimpulkan.

**Layar:** Venn B besar dengan A di dalamnya; C muncul di dalam B, lalu bergeser antara posisi terpisah dan beririsan dengan A.

**Visual & motion:** Lingkaran C bergerak bolak-balik pelan dua kali untuk menunjukkan dua kemungkinan.

---

## S07 · concept · Ingkaran
**VO:**
> Sekarang ingkaran. Ingkaran dari semua adalah ada yang tidak. Ingkaran dari ada adalah semua tidak. Ingkaran dari p dan q adalah bukan p atau bukan q. Ingkaran dari p atau q adalah bukan p dan bukan q. Dan ingkaran dari jika p maka q adalah p dan bukan q.

**Layar (tabel):**

| Pernyataan | Ingkaran |
| --- | --- |
| Semua A adalah B | Ada A yang bukan B |
| Ada A yang B | Semua A bukan B |
| p dan q | bukan p atau bukan q |
| p atau q | bukan p dan bukan q |
| Jika p maka q | p dan bukan q |

**Visual & motion:** `TableReveal`. Saat VO menyebut "dan" ↔ "atau", kedua kata itu bertukar posisi dengan gerak melengkung.

---

## S08 · concept · Kontraposisi dan kata pengecoh
**VO:**
> Bentuk yang setara dengan jika p maka q hanya dua: jika bukan q maka bukan p, yang disebut kontraposisi, dan bukan p atau q. Sedangkan jika q maka p, atau jika bukan p maka bukan q, tidak setara. Hati-hati juga dengan kata hanya jika. P hanya jika q, artinya jika p maka q.

**Layar:**
- `Setara: bukan q → bukan p ✓ · bukan p atau q ✓`
- `Tidak setara: q → p ✗ · bukan p → bukan q ✗`
- `"p hanya jika q" = p → q`

---

## S09 · practice · Latihan 1
**VO:**
> Giliranmu. Jika lulus SKD, peserta mengikuti SKB. Rina mengikuti SKB. Kesimpulan yang tepat adalah?

**Layar:** `Jika lulus SKD, peserta mengikuti SKB. Rina mengikuti SKB.`
**Pilihan:** `A. Rina lulus SKD · B. Rina tidak lulus SKD · C. Tidak dapat disimpulkan bahwa Rina lulus SKD · D. Rina tidak mendaftar CPNS · E. Semua peserta SKB lulus SKD`

## S10 · pause · Jeda
**Jeda:** 10 detik.

## S11 · reveal · Pembahasan 1
**VO:**
> Jawabannya C. Ini jebakan membenarkan akibat. Premisnya hanya bilang lulus SKD membuat orang ikut SKB, bukan sebaliknya. Di dunia nyata mungkin kamu tahu cuma yang lulus SKD yang ikut SKB, tapi ingat aturan pertama: lupakan dunia nyata.

**Jawaban:** C · **Layar:** `p → q, q ∴ ? → tidak dapat disimpulkan`

---

## S12 · practice · Latihan 2
**VO:**
> Latihan kedua. Ingkaran dari pernyataan: semua berkas lengkap dan sudah diverifikasi.

**Layar:** `"Semua berkas lengkap dan sudah diverifikasi"`
**Pilihan:** `A. Semua berkas tidak lengkap dan tidak diverifikasi · B. Ada berkas yang tidak lengkap atau belum diverifikasi · C. Ada berkas yang tidak lengkap dan belum diverifikasi · D. Tidak ada berkas yang lengkap · E. Semua berkas lengkap atau belum diverifikasi`

## S13 · pause · Jeda
**Jeda:** 10 detik.

## S14 · reveal · Pembahasan 2
**VO:**
> Jawabannya B. Ada dua perubahan sekaligus. Semua berubah menjadi ada yang tidak, dan kata dan berubah menjadi atau. Pilihan C keliru karena masih memakai dan.

**Jawaban:** B · **Layar:** `semua → ada yang tidak · dan → atau`

---

## S15 · practice · Latihan 3
**VO:**
> Latihan ketiga. Tidak ada pejabat yang korupsi. Sebagian pegawai adalah pejabat. Kesimpulannya?

**Layar:** `Tidak ada pejabat yang korupsi. Sebagian pegawai adalah pejabat.`
**Pilihan:** `A. Semua pegawai tidak korupsi · B. Sebagian pegawai korupsi · C. Sebagian pegawai tidak korupsi · D. Tidak ada pegawai yang korupsi · E. Semua pejabat adalah pegawai`

## S16 · pause · Jeda
**Jeda:** 10 detik.

## S17 · reveal · Pembahasan 3
**VO:**
> Jawabannya C. Ada premis sebagian, jadi kesimpulannya sebagian. Ada premis negatif, jadi kesimpulannya negatif. Gabungkan keduanya: sebagian pegawai tidak korupsi.

**Jawaban:** C · **Layar:** Venn: lingkaran pejabat terpisah dari korupsi; lingkaran pegawai beririsan dengan pejabat. Irisan pegawai-pejabat menyala hijau.

---

## S18 · tips · Tips
**VO:**
> Tiga tips terakhir. Ubah kalimat jika-maka menjadi rantai panah. Gambar Venn untuk soal semua dan sebagian. Dan kalau dua pilihan terdengar sama-sama benar, pilih yang paling sedikit klaimnya, yang benar-benar dijamin premis.

**Layar:**
- ✓ Jika-maka → rantai panah
- ✓ Semua/sebagian → diagram Venn
- ✓ Ragu? Pilih klaim paling sempit yang dijamin premis

## S19 · recap · Rangkuman
**VO:**
> Rangkumannya: ponens maju, tollens mundur sambil dibalik, waspadai dua jebakan, dan ingkaran mengubah semua menjadi ada yang tidak, serta dan menjadi atau.

## S20 · outro · Penutup
**VO:**
> Sampai jumpa di episode terakhir: pasal-pasal UUD 1945.

**Layar:** `Berikutnya: EP05 · TWK Pasal UUD 1945`
