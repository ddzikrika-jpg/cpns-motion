import { Easing, interpolate, spring } from "remotion";
import { motion, video } from "../theme";

/** Kemajuan masuk 0→1 dengan spring halus tanpa pantulan. */
export const enter = (frame: number, start: number, durationInFrames = 18) =>
  spring({
    frame: frame - start,
    fps: video.fps,
    config: { damping: motion.springDamping },
    durationInFrames,
  });

/** Gaya masuk standar: muncul + naik sedikit. */
export const rise = (frame: number, start: number, distance = 24) => {
  const p = enter(frame, start);
  return {
    opacity: p,
    translate: `0px ${(1 - p) * distance}px`,
  } as const;
};

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Opasitas meredup ke 40% setelah langkah berikutnya aktif. */
export const dimAfter = (frame: number, nextStart: number | undefined) =>
  nextStart === undefined
    ? 1
    : interpolate(frame, [nextStart, nextStart + 10], [1, motion.dimOpacity], {
        ...clamp,
        easing: Easing.bezier(0.33, 1, 0.68, 1),
      });

/** Getar sekali (3 frame, ±6 px). */
export const shake = (frame: number, start: number) => {
  const f = frame - start;
  if (f < 0 || f >= motion.shakeFrames * 2) return 0;
  return [motion.shakePx, -motion.shakePx, motion.shakePx * 0.6, -motion.shakePx * 0.6, motion.shakePx * 0.3, 0][f] ?? 0;
};
