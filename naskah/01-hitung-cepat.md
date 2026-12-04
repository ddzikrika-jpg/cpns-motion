# EP01 · TIU · Hitung Cepat: 6 Jalan Pintas

- **Durasi target:** ±5 menit
- **Tujuan:** penonton bisa menyelesaikan soal hitung cepat di bawah 30 detik tanpa menghitung panjang.
- **Folder audio:** `public/vo/ep01/`

---

## S01 · title · Pembuka
**VO:**
> Soal hitung cepat di TIU jarang menuntut kamu menghitung panjang. Kalau kamu tahu jalan pintasnya, satu soal bisa selesai di bawah tiga puluh detik. Di video ini, kita bahas enam jalan pintas yang paling sering terpakai.

**Layar:** `Hitung Cepat TIU` · `6 jalan pintas, di bawah 30 detik per soal`

**Visual & motion:** Judul muncul. Stopwatch kecil di kanan berputar cepat dari 0:00 ke 0:30, lalu berhenti dengan "klik".

---

## S02 · map · Peta materi
**VO:**
> Ini enam jalan pintasnya. Satu, urutan operasi. Dua, pecahan dan persen. Tiga, trik persen bolak-balik. Empat, akar bilangan besar. Lima, trik perkalian. Dan enam, cek angka satuan untuk mencoret pilihan.

**Layar:**
1. Urutan operasi
2. Pecahan ↔ persen
3. x% dari y = y% dari x
4. Akar bilangan besar
5. Trik perkalian
6. Cek angka satuan

**Visual & motion:** `MapList`, setiap butir muncul tepat saat disebut VO.

---

## S03 · formula · Urutan operasi
**VO:**
> Jalan pintas pertama sebenarnya aturan. Ingat singkatan kapakabataku: kurung, pangkat dan akar, lalu kali dan bagi dari kiri, baru tambah dan kurang. Contohnya, tiga per empat dibagi nol koma dua lima, lalu ditambah setengah. Bagi dulu: nol koma tujuh lima dibagi nol koma dua lima sama dengan tiga. Baru ditambah setengah, hasilnya tiga koma lima.

**Layar:**
- `KaPaKaBaTaKu`
- `Kurung → Pangkat/akar → Kali-Bagi → Tambah-Kurang`
- `3/4 : 0,25 + 1/2`
- `= 0,75 : 0,25 + 0,5`
- `= 3 + 0,5`
- `= 3,5`

**Visual & motion:** Singkatan muncul huruf demi huruf, lalu masing-masing suku kata membuka menjadi kata lengkap. `FormulaSteps` untuk perhitungan; stabilo di "bagi dulu".

---

## S04 · trap · Jebakan urutan operasi
**VO:**
> Hati-hati. Banyak orang langsung menjumlah setengah dan nol koma dua lima lebih dulu. Hasilnya jadi salah, dan pilihan jawaban yang salah itu biasanya sudah disiapkan pembuat soal.

**Layar:** `⚠ Jangan tambah dulu sebelum kali-bagi`

**Visual & motion:** `TrapAlert` kuning, getar sekali.

---

## S05 · concept · Pecahan ke persen
**VO:**
> Jalan pintas kedua, hafalkan pecahan yang sering muncul. Satu per delapan sama dengan dua belas koma lima persen. Tiga per delapan, tiga puluh tujuh koma lima. Lima per delapan, enam puluh dua koma lima. Tujuh per delapan, delapan puluh tujuh koma lima. Satu per enam, kira-kira enam belas koma enam tujuh. Dan satu per tiga, kira-kira tiga puluh tiga koma tiga tiga.

**Layar (tabel):**

| Pecahan | Persen |
| --- | --- |
| 1/8 | 12,5% |
| 3/8 | 37,5% |
| 5/8 | 62,5% |
| 7/8 | 87,5% |
| 1/6 | ≈16,67% |
| 1/3 | ≈33,33% |

**Visual & motion:** `TableReveal`, baris muncul sesuai VO. Kelompok per delapan diberi kurung kurawal merah bertuliskan "naik 25 tiap langkah".

---

## S06 · formula · Pakai pecahan untuk menghitung
**VO:**
> Gunanya apa? Kalau ada soal dua belas koma lima persen dari enam ratus empat puluh, jangan kalikan desimal. Ubah jadi seperdelapan. Enam ratus empat puluh dibagi delapan, hasilnya delapan puluh. Selesai dalam lima detik.

**Layar:**
- `12,5% × 640`
- `= 1/8 × 640`
- `= 80`

**Visual & motion:** "12,5%" berubah bentuk (morph) menjadi "1/8". Angka 80 naik dari 0.

---

## S07 · formula · Persen bolak-balik
**VO:**
> Jalan pintas ketiga, persen bisa dibalik. X persen dari Y, sama dengan Y persen dari X. Contoh, delapan persen dari dua puluh lima. Balik saja: dua puluh lima persen dari delapan, yaitu seperempat dari delapan, hasilnya dua. Coba yang lebih besar: delapan persen dari tiga ratus tujuh puluh lima. Balik jadi tiga ratus tujuh puluh lima persen dari delapan. Tiga koma tujuh lima kali delapan, hasilnya tiga puluh.

**Layar:**
- `x% dari y = y% dari x`
- `8% × 25 = 25% × 8 = 2`
- `8% × 375 = 375% × 8 = 3,75 × 8 = 30`

**Visual & motion:** Angka x dan y bertukar tempat dengan gerak melengkung, seperti diputar.

---

## S08 · formula · Akar kuadrat bilangan besar
**VO:**
> Jalan pintas keempat, akar bilangan besar. Misalnya akar dari dua ribu seratus enam belas. Langkah satu, cari puluhannya. Empat puluh kuadrat itu seribu enam ratus, lima puluh kuadrat dua ribu lima ratus. Jadi jawabannya empat puluhan. Langkah dua, lihat angka satuan: enam. Bilangan yang kuadratnya berakhiran enam adalah empat atau enam. Jadi kandidatnya empat puluh empat atau empat puluh enam. Langkah tiga, bandingkan dengan empat puluh lima kuadrat, yaitu dua ribu dua puluh lima. Karena dua ribu seratus enam belas lebih besar, jawabannya empat puluh enam.

**Layar:**
- `√2.116 = ?`
- `40² = 1.600   50² = 2.500 → 4…`
- `satuan 6 → akhiran 4 atau 6 → 44 / 46`
- `45² = 2.025 < 2.116 → 46`

**Visual & motion:** Garis bilangan dari 40 sampai 50; penanda bergerak ke posisi 46. Angka satuan "6" disorot stabilo.

---

## S09 · concept · Tabel satuan akar
**VO:**
> Simpan tabel ini. Kalau satuan bilangannya satu, akarnya berakhiran satu atau sembilan. Empat, berakhiran dua atau delapan. Sembilan, tiga atau tujuh. Enam, empat atau enam. Lima, pasti lima. Untuk akar pangkat tiga lebih mudah lagi: satuannya selalu tunggal. Yang perlu dihafal cuma dua pasangan: delapan ke dua, dan tujuh ke tiga.

**Layar (tabel):**

| Satuan bilangan | 1 | 4 | 9 | 6 | 5 |
| --- | --- | --- | --- | --- | --- |
| Satuan akarnya | 1/9 | 2/8 | 3/7 | 4/6 | 5 |

`Akar pangkat tiga: 8 ↔ 2 · 7 ↔ 3 · sisanya sama`

**Visual & motion:** `TableReveal` per kolom.

---

## S10 · formula · Trik perkalian
**VO:**
> Jalan pintas kelima, trik perkalian. Kali lima: kalikan sepuluh, lalu bagi dua. Kali sebelas: sisipkan jumlah kedua digit di tengah. Lima puluh tiga kali sebelas, lima, delapan, tiga: lima ratus delapan puluh tiga. Kuadrat berakhiran lima: enam puluh lima kuadrat, enam kali tujuh empat puluh dua, tempel dua puluh lima di belakang: empat ribu dua ratus dua puluh lima. Dan selisih kuadrat: empat puluh tujuh kali lima puluh tiga sama dengan lima puluh kuadrat dikurangi tiga kuadrat, yaitu dua ribu empat ratus sembilan puluh satu.

**Layar:**
- `48 × 5 = 480 : 2 = 240`
- `53 × 11 → 5 (5+3) 3 = 583`
- `65² → 6 × 7 = 42 → 4.225`
- `47 × 53 = 50² − 3² = 2.491`

**Visual & motion:** Empat kartu muncul bergiliran; tiap kartu animasinya sesuai trik (digit "8" menyelip di tengah 53; "25" menempel ke "42").

---

## S11 · formula · Cek angka satuan dan perkiraan
**VO:**
> Jalan pintas keenam, untuk mencoret pilihan. Empat ratus delapan puluh tujuh kali dua puluh tiga. Jangan dihitung dulu. Lihat satuannya: tujuh kali tiga, dua puluh satu. Jadi jawabannya pasti berakhiran satu. Lalu perkirakan: kira-kira lima ratus kali dua puluh tiga, sebelas ribu lima ratus. Pilih yang berakhiran satu dan sedikit di bawah sebelas ribu lima ratus: sebelas ribu dua ratus satu.

**Layar:**
- `487 × 23 = ?`
- `satuan: 7 × 3 = 21 → berakhiran 1`
- `perkiraan: 500 × 23 ≈ 11.500`
- Pilihan: `11.201 · 11.204 · 11.501 · 10.807 · 12.201` → yang tersisa `11.201`

**Visual & motion:** Pilihan yang tidak berakhiran 1 dicoret garis merah satu per satu, lalu pilihan yang terlalu jauh dari perkiraan. Tersisa satu, menyala hijau.

---

## S12 · practice · Latihan 1
**VO:**
> Sekarang giliranmu. Akar dari dua ribu tiga ratus empat sama dengan berapa?

**Layar:** `√2.304 = …`
**Pilihan:** `A. 46 · B. 48 · C. 52 · D. 42 · E. 58`

## S13 · pause · Jeda
**Jeda:** 8 detik. `PauseTimer`: "Jeda dulu, kerjakan sendiri."

## S14 · reveal · Pembahasan 1
**VO:**
> Jawabannya B, empat puluh delapan. Puluhannya empat, karena empat puluh kuadrat seribu enam ratus dan lima puluh kuadrat dua ribu lima ratus. Satuannya empat, jadi akhiran dua atau delapan. Empat puluh lima kuadrat dua ribu dua puluh lima, lebih kecil dari dua ribu tiga ratus empat. Maka empat puluh delapan.

**Jawaban:** B · **Layar:** langkah seperti S08.

---

## S15 · practice · Latihan 2
**VO:**
> Latihan kedua. Enam puluh lima kuadrat dikurangi tiga puluh lima kuadrat, hasilnya?

**Layar:** `65² − 35² = …`
**Pilihan:** `A. 900 · B. 2.800 · C. 3.000 · D. 3.250 · E. 1.600`

## S16 · pause · Jeda
**Jeda:** 8 detik.

## S17 · reveal · Pembahasan 2
**VO:**
> Jawabannya C, tiga ribu. Jangan kuadratkan satu per satu. Pakai selisih kuadrat: enam puluh lima dikurangi tiga puluh lima, tiga puluh. Enam puluh lima ditambah tiga puluh lima, seratus. Tiga puluh kali seratus, tiga ribu.

**Jawaban:** C · **Layar:** `(65 − 35)(65 + 35) = 30 × 100 = 3.000`

---

## S18 · practice · Latihan 3
**VO:**
> Latihan ketiga. Nol koma tujuh lima dibagi tiga per delapan, lalu dikali satu koma lima.

**Layar:** `0,75 : 3/8 × 1,5 = …`
**Pilihan:** `A. 2 · B. 3 · C. 4,5 · D. 1,33 · E. 0,5`

## S19 · pause · Jeda
**Jeda:** 8 detik.

## S20 · reveal · Pembahasan 3
**VO:**
> Jawabannya B, tiga. Kali dan bagi dikerjakan dari kiri. Tiga per delapan itu nol koma tiga tujuh lima. Nol koma tujuh lima dibagi nol koma tiga tujuh lima, dua. Lalu dua kali satu koma lima, tiga.

**Jawaban:** B · **Layar:** `0,75 : 0,375 = 2 → 2 × 1,5 = 3`

---

## S21 · tips · Tips latihan harian
**VO:**
> Supaya semua ini jadi refleks, latih sepuluh menit setiap hari. Hafalkan kuadrat sebelas sampai tiga puluh, dan kubik satu sampai sepuluh. Lalu, setiap kali mengerjakan soal hitung, biasakan melihat pilihan jawaban dulu. Sering kali angka satuan saja sudah cukup.

**Layar:**
- ✓ 10 menit latihan kilat per hari
- ✓ Hafal kuadrat 11–30 dan kubik 1–10
- ✓ Lihat pilihan dulu, coret dengan angka satuan

---

## S22 · recap · Rangkuman
**VO:**
> Rangkumannya: kerjakan kali-bagi sebelum tambah-kurang, ubah persen jadi pecahan, balik persen kalau angkanya lebih enak, tebak akar dari puluhan dan satuannya, dan pakai angka satuan untuk mencoret pilihan.

**Layar:** lima butir singkat, masing-masing dengan ikon centang.

## S23 · outro · Penutup
**VO:**
> Ulangi video ini sampai kamu bisa menebak langkahnya sebelum aku menyebutkannya. Sampai jumpa di episode soal cerita.

**Layar:** `Berikutnya: EP02 · Soal Cerita`
