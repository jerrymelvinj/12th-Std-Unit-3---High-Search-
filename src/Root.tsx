import React from "react";
import { Composition } from "remotion";
import { KambaLyricVideo } from "./Video";
import { AUDIO_DURATION_SEC, FPS } from "./lyrics";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="KambaLyricVideo"
    component={KambaLyricVideo}
    durationInFrames={Math.ceil(AUDIO_DURATION_SEC * FPS)}
    fps={FPS}
    width={1920}
    height={1080}
  />
);
