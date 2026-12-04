import { Audio } from "@remotion/media";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import React, { useMemo } from "react";
import { AbsoluteFill, CalculateMetadataFunction, interpolate, Sequence, staticFile } from "remotion";
import { z } from "zod";
import { Captions } from "./components/Captions";
import { ChapterBar } from "./components/ChapterBar";
import { PaperBackground } from "./components/PaperBackground";
import { SceneView } from "./components/SceneView";
import { episodes } from "./data";
import { clamp } from "./lib/anim";
import { SceneProvider, cueFrame } from "./lib/scene";
import { buildTimeline, type AudioDurations, type Timeline } from "./lib/timeline";
import { audioMix, color, type as t, video } from "./theme";

const { fontFamily } = loadFont("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });

export const episodeSchema = z.object({
  episodeId: z.string(),
  audioDurations: z.record(z.string(), z.number()).optional(),
  hasMusic: z.boolean().optional(),
  sfx: z.boolean().optional(),
});
export type EpisodeProps = z.infer<typeof episodeSchema>;

const tryDuration = async (path: string) => {
  try {
    return await getAudioDurationInSeconds(staticFile(path));
  } catch {
    return undefined;
  }
};

/** Durasi adegan = durasi VO + 0,6 detik napas; tanpa file VO, estimasi dari jumlah kata. */
export const calculateEpisodeMetadata: CalculateMetadataFunction<EpisodeProps> = async ({ props }) => {
  const ep = episodes[props.episodeId];
  const audioDurations: AudioDurations = {};
  await Promise.all(
    ep.scenes.map(async (s) => {
      if (!s.audio) return;
      const d = await tryDuration(s.audio);
      if (d !== undefined) audioDurations[s.id] = d;
    }),
  );
  const hasMusic = (await tryDuration("music/bed.mp3")) !== undefined;
  const tl = buildTimeline(ep, audioDurations);
  return {
    durationInFrames: tl.durationInFrames,
    props: { ...props, audioDurations: audioDurations as Record<string, number>, hasMusic },
    defaultOutName: `${ep.id}-${ep.compositionId.split("-")[1]}`,
  };
};

const Music: React.FC<{ tl: Timeline }> = ({ tl }) => {
  const total = tl.durationInFrames;
  const fps = video.fps;
  const level = (f: number) => {
    const s = tl.scenes.find((x) => f >= x.from && f < x.from + x.durationInFrames);
    if (!s) return audioMix.musicBase;
    if (s.kind === "pause") return audioMix.musicPause;
    const l = f - s.from;
    if (s.vo && l >= s.voStart && l < s.voStart + s.voFrames) return audioMix.musicUnderVo;
    return audioMix.musicBase;
  };
  return (
    <Audio
      src={staticFile("music/bed.mp3")}
      loop
      volume={(f) => {
        // rata-rata 15 frame supaya perubahan volume halus
        let acc = 0;
        for (let k = -7; k <= 7; k++) acc += level(Math.min(total - 1, Math.max(0, f + k)));
        const v = acc / 15;
        const fadeIn = interpolate(f, [0, audioMix.musicFadeIn * fps], [0, 1], clamp);
        const fadeOut = interpolate(f, [total - audioMix.musicFadeOut * fps, total], [1, 0], clamp);
        return v * fadeIn * fadeOut;
      }}
    />
  );
};

/** Efek suara halus: "pop" saat jawaban benar, "tick" di 3 detik terakhir hitung mundur. */
const SceneSfx: React.FC<{ s: Timeline["scenes"][number] }> = ({ s }) => {
  const fps = video.fps;
  if (s.kind === "reveal" && s.answerCue) {
    return (
      <Sequence from={cueFrame(s, s.answerCue) + 8} durationInFrames={fps} layout="none">
        <Audio src={staticFile("sfx/pop.wav")} volume={audioMix.sfx} />
      </Sequence>
    );
  }
  if (s.kind === "pause") {
    const total = (s.pauseSeconds ?? 8) * fps;
    return (
      <>
        {[3, 2, 1].map((k) => (
          <Sequence key={k} from={total - k * fps} durationInFrames={fps / 2} layout="none">
            <Audio src={staticFile("sfx/tick.wav")} volume={audioMix.sfx} />
          </Sequence>
        ))}
      </>
    );
  }
  return null;
};

export const EpisodeVideo: React.FC<EpisodeProps> = ({ episodeId, audioDurations, hasMusic, sfx = true }) => {
  const ep = episodes[episodeId];
  const tl = useMemo(() => buildTimeline(ep, audioDurations ?? {}), [ep, audioDurations]);
  return (
    <AbsoluteFill style={{ fontFamily, color: color.ink, fontWeight: t.weightBody }}>
      <PaperBackground />
      <TransitionSeries>
        {tl.scenes.flatMap((s, i) => {
          const els = [
            <TransitionSeries.Sequence key={s.id} durationInFrames={s.durationInFrames} name={`${s.id} · ${s.kind}`}>
              <SceneProvider scene={s}>
                <SceneView />
                {s.hasAudio && s.audio ? (
                  <Sequence from={s.voStart} layout="none">
                    <Audio src={staticFile(s.audio)} volume={audioMix.vo} />
                  </Sequence>
                ) : null}
                {sfx ? <SceneSfx s={s} /> : null}
              </SceneProvider>
            </TransitionSeries.Sequence>,
          ];
          if (i < tl.scenes.length - 1) {
            els.push(
              <TransitionSeries.Transition
                key={`${s.id}-t`}
                presentation={s.transitionOut === "slide" ? slide({ direction: "from-right" }) : fade()}
                timing={linearTiming({ durationInFrames: s.transitionOutFrames })}
              />,
            );
          }
          return els;
        })}
      </TransitionSeries>
      <ChapterBar chapters={tl.chapters} total={tl.durationInFrames} episodeLabel={ep.label} />
      <Captions captions={tl.captions} />
      {hasMusic ? <Music tl={tl} /> : null}
    </AbsoluteFill>
  );
};
