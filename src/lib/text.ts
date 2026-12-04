// Utilitas teks: penanda potongan "¦", pencarian frasa isyarat, format angka.

export const PART_MARK = "¦";

/** Teks baris apa adanya (penanda potongan dibuang). */
export const plain = (line: string) => line.split(PART_MARK).join("");

/** Potongan-potongan satu baris (dipakai untuk ditulis bertahap). */
export const parts = (line: string) => line.split(PART_MARK);

const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .replace(/-/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/**
 * Posisi relatif (0..1) sebuah frasa di dalam VO, diukur dari jumlah huruf.
 * Melempar galat kalau frasa tidak ditemukan, supaya salah ketik di data langsung ketahuan.
 */
export const cuePosition = (vo: string, phrase: string, sceneId: string): number => {
  const v = normalize(vo);
  const p = normalize(phrase);
  // cocokkan per batas kata
  const re = new RegExp(`(^| )${p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}( |$)`);
  const m = re.exec(v);
  if (!m) {
    throw new Error(`[${sceneId}] Frasa isyarat tidak ditemukan di VO: "${phrase}"`);
  }
  const idx = m.index + m[1].length;
  return idx / v.length;
};

/** Pecah VO menjadi potongan takarir: per kalimat, kalimat panjang dipecah di koma/titik dua. */
export const captionChunks = (vo: string, maxChars = 96): string[] => {
  const sentences = vo.match(/[^.?!]+[.?!]+["”]?|[^.?!]+$/g)?.map((s) => s.trim()).filter(Boolean) ?? [vo];
  const out: string[] = [];
  for (const s of sentences) {
    if (s.length <= maxChars) {
      out.push(s);
      continue;
    }
    // pecah di koma / titik dua, lalu gabungkan lagi secukupnya
    const pieces = s.split(/(?<=[,:;])\s+/);
    const n = Math.ceil(s.length / maxChars);
    const target = s.length / n;
    let cur = "";
    for (const piece of pieces) {
      const next = cur ? `${cur} ${piece}` : piece;
      if (cur && (next.length > maxChars || cur.length >= target)) {
        out.push(cur);
        cur = piece;
      } else {
        cur = next;
      }
    }
    if (cur) out.push(cur);
  }
  return out;
};

export const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

/** Format angka gaya Indonesia: titik ribuan, koma desimal. */
export const formatId = (value: number, decimals: number, thousands: boolean) => {
  const fixed = value.toFixed(decimals);
  const [int, dec] = fixed.split(".");
  const intFmt = thousands ? int.replace(/\B(?=(\d{3})+(?!\d))/g, ".") : int;
  return dec ? `${intFmt},${dec}` : intFmt;
};

/** Baca token angka Indonesia ("3.000", "3,5") → nilai, desimal, pakai titik ribuan. */
export const parseId = (token: string) => {
  const thousands = /\d\.\d{3}/.test(token);
  const [int, dec] = token.replace(/\./g, "").split(",");
  return {
    value: parseFloat(`${int}.${dec ?? "0"}`),
    decimals: dec ? dec.length : 0,
    thousands,
  };
};
