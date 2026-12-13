import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AUDIO_FILE } from "./lyrics";
import { buildSegments, sec, SceneKind } from "./timeline";
import { IntroScene } from "./scenes/Intro";
import { BrothersScene, SceneProps } from "./scenes/Brothers";
import { EmbraceScene } from "./scenes/Embrace";
import { LegacyScene } from "./scenes/Legacy";
import { RecapScene } from "./scenes/Recap";
import { LyricCard } from "./components/LyricCard";
import { SANS, TAMIL } from "./fonts";

const FADE = 14; // frames of cross-fade between scenes

const SCENES: Record<SceneKind, React.FC<SceneProps>> = {
  intro: IntroScene,
  brothers: BrothersScene,
  embrace: EmbraceScene,
  legacy: LegacyScene,
  recap: RecapScene,
};

const FadeIn: React.FC<{ children: React.ReactNode; enabled: boolean }> = ({ children, enabled }) => {
  const frame = useCurrentFrame();
  const o = enabled ? interpolate(frame, [0, FADE], [0, 1], { extrapolateRight: "clamp" }) : 1;
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

/** Small persistent chip, top-right, during the sung part */
const CourseChip: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const segs = buildSegments();
  const firstLyric = segs[1].start;
  const recap = segs[segs.length - 1].start;
  const o = interpolate(frame / fps, [firstLyric - 0.5, firstLyric + 0.5, recap - 0.5, recap], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        top: 64,
        right: 250,
        opacity: o * 0.92,
        padding: "10px 22px",
        borderRadius: 999,
        background: "rgba(6,16,13,0.55)",
        border: "1px solid rgba(255,209,102,0.4)",
        backdropFilter: "blur(8px)",
        color: "#FFE9B0",
        fontFamily: SANS,
        fontWeight: 600,
        fontSize: 20,
        letterSpacing: 1,
        textAlign: "right",
      }}
    >
      <span style={{ fontFamily: TAMIL, fontWeight: 700 }}>கம்பர்</span> · 12th Std Tamil · Memory Poem
    </div>
  );
};

export const KambaLyricVideo: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const segments = buildSegments();

  return (
    <AbsoluteFill style={{ background: "#020806" }}>
      <Audio src={staticFile(AUDIO_FILE)} />
      {segments.map((s, i) => {
        const Scene = SCENES[s.kind];
        const from = Math.max(0, sec(s.start) - (i === 0 ? 0 : FADE));
        const until = s.end === Infinity ? durationInFrames : Math.min(durationInFrames, sec(s.end) + FADE);
        const duration = Math.max(1, until - from);
        const marks: Record<number, number> = {};
        Object.entries(s.marks).forEach(([line, start]) => {
          marks[Number(line)] = sec(start) - from;
        });
        return (
          <Sequence key={`${s.kind}${i}`} from={from} durationInFrames={duration} name={`${s.kind} (${s.start.toFixed(2)}s)`}>
            <FadeIn enabled={i > 0}>
              <Scene marks={marks} duration={duration} pass={s.pass} />
            </FadeIn>
          </Sequence>
        );
      })}
      <CourseChip />
      <LyricCard />
    </AbsoluteFill>
  );
};
