// Semua angka desain dikumpulkan di sini.
export const color = {
  paper: "#FBFAF8",
  grid: "#ECE8E6",
  ink: "#1B1416",
  muted: "#6B5F62",
  red: "#C8102E",
  green: "#11734A",
  amber: "#E0A100",
  soft: "#FDE8EB",
  // turunan
  amberSoft: "#FFF4D6",
  greenSoft: "#E3F3EA",
  card: "#FFFFFF",
  line: "#D9D2D0",
  stabilo: "rgba(255, 214, 10, 0.55)",
} as const;

export const video = {
  width: 1920,
  height: 1080,
  fps: 30,
} as const;

export const layout = {
  safe: 120, // zona aman dari tepi
  gridSize: 48,
  progressHeight: 6,
  chapterTop: 44,
  contentTop: 170, // batas atas area isi (di bawah penanda bab)
  contentBottom: 810, // batas bawah area isi (di atas takarir)
  captionBottom: 120,
} as const;

export const type = {
  title: 112,
  subtitle: 52,
  body: 56,
  formula: 80,
  formulaSmall: 64,
  caption: 40,
  chapter: 28,
  weightTitle: 800,
  weightBody: 600,
} as const;

export const motion = {
  stagger: 5, // frame antar-elemen
  springDamping: 200,
  stabiloFrames: 12,
  countUpFrames: 18,
  shakeFrames: 3,
  shakePx: 6,
  dimOpacity: 0.4,
  fadeFrames: 10, // transisi antaradegan
  slideFrames: 15, // transisi antarbab
} as const;

export const timing = {
  wordsPerSecond: 2.3, // estimasi kalau VO belum ada
  breathSeconds: 0.6, // jeda napas setelah VO
  leadFrames: 6, // VO mulai sedikit setelah adegan muncul
  minHoldSeconds: 1.5, // teks bertahan setelah VO selesai membacanya
} as const;

export const audioMix = {
  vo: 1,
  musicBase: 0.06,
  musicUnderVo: 0.03,
  musicPause: 0.1,
  musicFadeIn: 1,
  musicFadeOut: 2,
  sfx: 0.25,
} as const;
