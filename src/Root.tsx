import React from "react";
import { Composition } from "remotion";
import { episodes } from "./data";
import { calculateEpisodeMetadata, EpisodeVideo, episodeSchema } from "./Episode";
import { video } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {Object.values(episodes).map((ep) => (
        <Composition
          key={ep.id}
          id={ep.compositionId}
          component={EpisodeVideo}
          schema={episodeSchema}
          durationInFrames={300}
          fps={video.fps}
          width={video.width}
          height={video.height}
          defaultProps={{ episodeId: ep.id }}
          calculateMetadata={calculateEpisodeMetadata}
        />
      ))}
    </>
  );
};
