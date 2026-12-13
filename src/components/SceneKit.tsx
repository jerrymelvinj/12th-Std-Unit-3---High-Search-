import React from "react";
import { AbsoluteFill, interpolate, spring, useVideoConfig } from "remotion";
import { SANS, TAMIL } from "../fonts";
import { GOLD, GOLD_SOFT, clamp01 } from "../art/palette";

/** eased 0→1 progress between frame `start` and `start + dur` */
export const prog = (frame: number, start: number, dur: number) => {
  const t = clamp01((frame - start) / dur);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** viewBox that zooms by `z` around an origin given in % — avoids CSS-scaling huge layers */
export const zoomBox = (z: number, originX = 50, originY = 50) => {
  const w = 1920 / z;
  const h = 1080 / z;
  const ox = (1920 * originX) / 100;
  const oy = (1080 * originY) / 100;
  return `${ox - (ox * w) / 1920} ${oy - (oy * h) / 1080} ${w} ${h}`;
};

/** Full-frame SVG canvas with a gentle Ken-Burns camera */
export const Stage: React.FC<{
  frame: number;
  duration: number;
  zoomFrom?: number;
  zoomTo?: number;
  originX?: number;
  originY?: number;
  children: React.ReactNode;
}> = ({ frame, duration, zoomFrom = 1.0, zoomTo = 1.06, originX = 50, originY = 45, children }) => {
  const z = interpolate(frame, [0, Math.max(1, duration)], [zoomFrom, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox={zoomBox(z, originX, originY)}>
        {children}
      </svg>
    </AbsoluteFill>
  );
};

/** Brotherhood counter badge – "ஐவர் · 5" – with a short context caption */
export const CounterBadge: React.FC<{
  frame: number;
  count: number;
  tamilWord: string;
  caption: string;
  changedAt: number; // frame when count last changed (for the pop)
  opacity?: number;
  captionWidth?: number;
}> = ({ frame, count, tamilWord, caption, changedAt, opacity = 1, captionWidth = 900 }) => {
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - changedAt, fps, config: { damping: 9, stiffness: 140 } });
  const scale = 0.75 + 0.25 * pop;
  return (
    <div
      style={{
        position: "absolute",
        top: 70,
        left: 250,
        display: "flex",
        alignItems: "center",
        gap: 22,
        opacity,
      }}
    >
      <div
        style={{
          width: 128,
          height: 128,
          borderRadius: 64,
          transform: `scale(${scale})`,
          background: "radial-gradient(circle at 35% 30%, #FFF1C2 0%, #FFD166 38%, #B8801A 100%)",
          boxShadow: `0 0 ${30 + 30 * (1 - pop)}px rgba(255,209,102,0.75), inset 0 -6px 14px rgba(90,50,0,0.45)`,
          border: "3px solid rgba(255,244,214,0.9)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: 72,
          color: "#3A2200",
        }}
      >
        {count}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div
          style={{
            fontFamily: TAMIL,
            fontWeight: 800,
            fontSize: 54,
            color: GOLD,
            textShadow: "0 3px 14px rgba(0,0,0,0.65)",
          }}
        >
          {tamilWord}
        </div>
        <div
          style={{
            fontFamily: SANS,
            fontWeight: 600,
            fontSize: 24,
            color: GOLD_SOFT,
            maxWidth: captionWidth,
            textShadow: "0 2px 10px rgba(0,0,0,0.8)",
          }}
        >
          {caption}
        </div>
      </div>
    </div>
  );
};

export const fadeInOut = (frame: number, total: number, fin = 12, fout = 12) =>
  interpolate(frame, [0, fin, total - fout, total], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** Expanding golden ring used when a new brother joins */
export const JoinPulse: React.FC<{ x: number; y: number; frame: number; at: number }> = ({ x, y, frame, at }) => {
  const f = frame - at;
  if (f < 0 || f > 40) return null;
  const t = f / 40;
  return (
    <g>
      <circle cx={x} cy={y} r={40 + t * 220} fill="none" stroke={GOLD} strokeWidth={10 * (1 - t)} opacity={1 - t} />
      <circle cx={x} cy={y} r={20 + t * 140} fill={GOLD} opacity={0.25 * (1 - t)} filter="url(#bigGlow)" />
    </g>
  );
};
