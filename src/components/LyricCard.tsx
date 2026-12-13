import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CUES, LINES, RECAP_START, lineOf } from "../lyrics";
import { cueIndexAt } from "../timeline";
import { SANS, TAMIL } from "../fonts";
import { GOLD } from "../art/palette";

const ACTIVE_GOLD = "#FFD166";

/**
 * Glass karaoke card in the lower-centre safe zone.
 *  • active line in bright gold, with a left-to-right sung-progress sweep
 *  • 1-line English meaning under it
 *  • next line shown dimly below
 */
export const LyricCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const firstStart = CUES[0].start;
  const visible = interpolate(t, [firstStart - 0.8, firstStart - 0.2, RECAP_START - 0.4, RECAP_START], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (visible <= 0) return null;

  const idx = Math.max(0, cueIndexAt(t));
  const cue = CUES[idx];
  const started = t >= cue.start;
  const line = lineOf(cue.line);
  const next = CUES[idx + 1] ? lineOf(CUES[idx + 1].line) : null;

  // sung-progress: sweep over ~92 % of the cue, then hold full gold
  const sweep = started ? Math.min(1, (t - cue.start) / Math.max(0.3, (cue.end - cue.start) * 0.92)) : 0;
  const pct = sweep * 100;
  const sinceStart = Math.max(0, (t - cue.start) * fps);
  const enter = started ? interpolate(sinceStart, [0, 9], [0, 1], { extrapolateRight: "clamp" }) : 1;

  const sectionLabel = cue.section === "Verse" ? "Verse" : cue.section === "Repeat" ? "Repeat" : "Hook";
  const songProgress = Math.min(1, t / RECAP_START);

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        bottom: 38,
        width: 1480,
        transform: `translateX(-50%) translateY(${(1 - visible) * 40}px)`,
        opacity: visible,
        padding: "20px 44px 22px",
        borderRadius: 30,
        background: "linear-gradient(180deg, rgba(10,18,15,0.66), rgba(6,12,10,0.74))",
        border: "1.5px solid rgba(255,209,102,0.38)",
        boxShadow: "0 24px 70px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)",
        backdropFilter: "blur(16px)",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      {/* meta row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: 3,
          color: "rgba(255,233,176,0.75)",
          marginBottom: 2,
        }}
      >
        <span>
          <span style={{ fontFamily: TAMIL, letterSpacing: 0 }}>வரி</span> {line.n} / {LINES.length} · LINE {line.n}
        </span>
        <span
          style={{
            padding: "4px 14px",
            borderRadius: 999,
            border: "1px solid rgba(255,209,102,0.5)",
            color: GOLD,
          }}
        >
          {sectionLabel.toUpperCase()}
        </span>
      </div>

      {/* active line with karaoke sweep */}
      <div
        key={`a${idx}`}
        style={{
          fontFamily: TAMIL,
          fontWeight: 800,
          fontSize: 68,
          lineHeight: 1.4,
          whiteSpace: "nowrap",
          opacity: enter,
          transform: `translateY(${(1 - enter) * 18}px)`,
          backgroundImage: `linear-gradient(90deg, ${ACTIVE_GOLD} 0%, ${ACTIVE_GOLD} ${pct}%, #BDB3A0 ${Math.min(100, pct + 4)}%, #BDB3A0 100%)`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          filter: `drop-shadow(0 0 ${10 + 14 * sweep}px rgba(255,209,102,${0.25 + 0.3 * sweep}))`,
        }}
      >
        {line.tamil}
      </div>

      {/* English meaning */}
      <div
        style={{
          fontFamily: SANS,
          fontWeight: 500,
          fontSize: 28,
          color: "#F3EAD8",
          opacity: 0.92 * enter,
          marginTop: -2,
          whiteSpace: "nowrap",
        }}
      >
        {line.english}
      </div>

      {/* next line, dim */}
      <div
        style={{
          marginTop: 12,
          paddingTop: 10,
          borderTop: "1px solid rgba(255,209,102,0.18)",
          display: "flex",
          justifyContent: "center",
          alignItems: "baseline",
          gap: 18,
          minHeight: 56,
        }}
      >
        {next ? (
          <>
            <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 16, letterSpacing: 3, color: "rgba(255,255,255,0.35)" }}>NEXT</span>
            <span style={{ fontFamily: TAMIL, fontWeight: 700, fontSize: 36, color: "rgba(255,244,220,0.42)" }}>{next.tamil}</span>
          </>
        ) : (
          <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 18, letterSpacing: 3, color: "rgba(255,255,255,0.35)" }}>
            REVISION RECAP NEXT
          </span>
        )}
      </div>

      {/* song progress */}
      <div style={{ position: "absolute", left: 0, bottom: 0, height: 4, width: `${songProgress * 100}%`, background: GOLD, opacity: 0.7 }} />
    </div>
  );
};
