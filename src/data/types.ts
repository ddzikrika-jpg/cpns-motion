export type SceneKind =
  | "title"
  | "map"
  | "concept"
  | "formula"
  | "example"
  | "practice"
  | "pause"
  | "reveal"
  | "trap"
  | "tips"
  | "recap"
  | "outro";

/** Sorotan stabilo pada potongan teks di satu baris layar. */
export type Highlight = {
  line: number;
  text: string;
  nth?: number; // kemunculan ke-n di baris itu (mulai 0)
  cue: string; // frasa VO yang memicu sapuan stabilo
};

/** Visual khusus per adegan (di luar tata letak bawaan jenis adegan). */
export type Special =
  | { type: "stopwatch" }
  | { type: "acronym"; acronym: string; syllables: string[] }
  | { type: "morph"; line: number; from: string; to: string }
  | { type: "swap" }
  | { type: "numberLine"; from: number; to: number; tens: string; candidates: number[]; compare: number; answer: number; cues: { range: string; candidates: string; compare: string; answer: string } }
  | { type: "multiplyCards" }
  | { type: "eliminate"; choices: string[]; strikeFirst: number[]; strikeSecond: number[]; keep: number; cues: [string, string, string] };

export type Table = {
  header: string[];
  rows: string[][];
  /** "rows": baris muncul bertahap; "columns": kolom muncul bertahap */
  reveal: "rows" | "columns";
  fractions?: boolean;
  brace?: { from: number; to: number; label: string; cue: string };
};

export type Scene = {
  id: string; // "S01"
  kind: SceneKind;
  chapter: string; // nama bab untuk penanda progres
  vo?: string; // teks VO apa adanya dari naskah
  /**
   * Baris teks/rumus di layar, berurutan sesuai kemunculan.
   * Tanda "¦" memecah satu baris menjadi potongan yang ditulis bertahap;
   * tanda ini dibuang saat tampil, jadi teksnya tetap sama persis dengan naskah.
   */
  screen: string[];
  options?: string[]; // pilihan jawaban (practice/reveal)
  answer?: number; // indeks jawaban benar (reveal)
  pauseSeconds?: number; // adegan pause
  audio?: string; // "vo/ep01/s01.mp3"

  // --- tambahan untuk penyelarasan animasi ---
  /** Frasa VO yang memicu kemunculan tiap baris (atau tiap potongan "¦"). */
  cues?: (string | string[])[];
  highlights?: Highlight[];
  /** Frasa VO yang memicu kemunculan baris/kolom tabel (header dulu). */
  tableCues?: string[];
  /** Frasa VO saat jawaban benar dinyalakan (reveal). */
  answerCue?: string;
  table?: Table;
  special?: Special;
  /** Untuk practice/pause/reveal: soal yang dirujuk */
  question?: string;
  /** Untuk pause: teks ajakan */
  pauseText?: string;
  /** Baris rumus memakai tampilan pecahan bertumpuk */
  fractions?: boolean;
  /** Angka di baris terakhir naik dari 0 */
  countUp?: boolean;
};

export type Episode = {
  id: string; // "EP01"
  compositionId: string; // "EP01-HitungCepat"
  label: string; // "EP01 · TIU"
  title: string;
  scenes: Scene[];
};
