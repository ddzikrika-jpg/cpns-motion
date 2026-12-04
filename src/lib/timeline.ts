import type { Episode, Scene } from "../data/types";
import { motion, timing, video } from "../theme";
import { captionChunks, cuePosition, wordCount } from "./text";

export type TransitionKind = "fade" | "slide" | "none";

export type ResolvedScene = Scene & {
  index: number;
  from: number; // frame mulai absolut
  durationInFrames: number;
  voStart: number; // frame lokal VO mulai
  voFrames: number; // durasi VO (asli atau estimasi)
  hasAudio: boolean;
  transitionOut: TransitionKind;
  transitionOutFrames: number;
};

export type Caption = { text: string; from: number; to: number };
export type ChapterMark = { name: string; from: number };

export type Timeline = {
  scenes: ResolvedScene[];
  durationInFrames: number;
  captions: Caption[];
  chapters: ChapterMark[];
};

/** Durasi audio per adegan (detik), kalau file VO ada. */
export type AudioDurations = Record<string, number | undefined>;

export const transitionBetween = (a: Scene, b: Scene | undefined): [TransitionKind, number] => {
  if (!b) return ["none", 0];
  if (a.chapter !== b.chapter) return ["slide", motion.slideFrames];
  return ["fade", motion.fadeFrames];
};

export const estimateVoSeconds = (vo: string) => wordCount(vo) / timing.wordsPerSecond;

export const buildTimeline = (ep: Episode, audio: AudioDurations): Timeline => {
  const fps = video.fps;
  const scenes: ResolvedScene[] = [];
  let cursor = 0;
  ep.scenes.forEach((s, i) => {
    const [tKind, tFrames] = transitionBetween(s, ep.scenes[i + 1]);
    const audioSec = audio[s.id];
    let voFrames = 0;
    let body: number;
    const voStart = s.vo ? timing.leadFrames : 0;
    if (s.kind === "pause") {
      body = Math.round((s.pauseSeconds ?? 8) * fps);
    } else {
      const sec = audioSec ?? (s.vo ? estimateVoSeconds(s.vo) : 2);
      voFrames = Math.round(sec * fps);
      body = voStart + voFrames + Math.round(timing.breathSeconds * fps);
    }
    const durationInFrames = body + tFrames;
    scenes.push({
      ...s,
      index: i,
      from: cursor,
      durationInFrames,
      voStart,
      voFrames,
      hasAudio: audioSec !== undefined,
      transitionOut: tKind,
      transitionOutFrames: tFrames,
    });
    cursor += durationInFrames - tFrames;
  });
  const last = scenes[scenes.length - 1];
  const durationInFrames = last.from + last.durationInFrames;

  const captions: Caption[] = [];
  for (const s of scenes) {
    if (!s.vo) continue;
    const chunks = captionChunks(s.vo);
    const total = chunks.reduce((a, c) => a + c.length, 0);
    let acc = 0;
    for (const c of chunks) {
      const a = s.from + s.voStart + Math.round((acc / total) * s.voFrames);
      acc += c.length;
      const b = s.from + s.voStart + Math.round((acc / total) * s.voFrames);
      captions.push({ text: c, from: a, to: b });
    }
  }
  // takarir terakhir tiap adegan bertahan sampai napas selesai
  for (let i = 0; i < captions.length; i++) {
    const next = captions[i + 1];
    const extra = Math.round(timing.breathSeconds * fps);
    captions[i].to = next ? Math.min(captions[i].to + extra, next.from) : captions[i].to + extra;
  }

  const chapters: ChapterMark[] = [];
  for (const s of scenes) {
    if (!chapters.length || chapters[chapters.length - 1].name !== s.chapter) {
      // mulai bab dihitung dari tengah transisi masuk
      const prev = scenes[s.index - 1];
      const shift = prev ? Math.round(prev.transitionOutFrames / 2) : 0;
      chapters.push({ name: s.chapter, from: s.from + shift });
    }
  }

  return { scenes, durationInFrames, captions, chapters };
};

/** Frame lokal saat frasa isyarat diucapkan. */
export const cueFrame = (s: ResolvedScene, phrase: string) => {
  if (!s.vo) return 0;
  return Math.round(s.voStart + cuePosition(s.vo, phrase, s.id) * s.voFrames);
};

/** Frame lokal untuk isyarat baris ke-i (atau potongan ke-j). */
export const lineCue = (s: ResolvedScene, i: number, j = 0): number => {
  const c = s.cues?.[i];
  if (c === undefined) return s.voStart + i * 20;
  if (Array.isArray(c)) return cueFrame(s, c[Math.min(j, c.length - 1)]);
  return cueFrame(s, c) + j * motion.stagger;
};

export const formatTime = (frames: number, fps = video.fps) => {
  const sec = Math.floor(frames / fps);
  return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
};
