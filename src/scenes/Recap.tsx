import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Embers, Rays, SharedDefs } from "../art/Landscape";
import { Kuthuvilakku } from "../art/Ornaments";
import { CREAM, GOLD, GOLD_SOFT } from "../art/palette";
import { SANS, TAMIL } from "../fonts";
import { LINES } from "../lyrics";
import { prog } from "../components/SceneKit";
import { SceneProps } from "./Brothers";

/** Revision recap: all eight lines with meanings, on one clean card. */
export const RecapScene: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const head = prog(frame, 6, 20);
  const row = (i: number) => prog(frame, 22 + i * 9, 14);
  // a soft gold highlight walks down the lines once all are visible
  const walkStart = 22 + 8 * 9 + 10;
  const hi = Math.floor((frame - walkStart) / 26);
  const out = 1 - prog(frame, duration - 24, 24);

  return (
    <AbsoluteFill style={{ opacity: out }}>
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 30%, #1A4D3C 0%, #0A2A21 45%, #03140F 100%)",
        }}
      />
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <SharedDefs />
          <Rays x={960} y={-60} frame={frame} count={14} spread={80} baseAngle={90} length={1300} opacity={0.12} />
          <Kuthuvilakku x={120} y={1060} scale={0.8} frame={frame} seed={7} />
          <Kuthuvilakku x={1800} y={1060} scale={0.8} frame={frame} seed={8} />
          <Embers frame={frame} count={40} seed="re" />
        </svg>
      </AbsoluteFill>

      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            width: 1600,
            padding: "34px 54px 30px",
            borderRadius: 32,
            background: "rgba(6, 18, 14, 0.62)",
            border: "1.5px solid rgba(255,209,102,0.5)",
            boxShadow: "0 30px 90px rgba(0,0,0,0.55), inset 0 0 60px rgba(255,209,102,0.06)",
            backdropFilter: "blur(14px)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              opacity: head,
              borderBottom: "1px solid rgba(255,209,102,0.3)",
              paddingBottom: 14,
              marginBottom: 12,
            }}
          >
            <div style={{ fontFamily: TAMIL, fontWeight: 800, fontSize: 44, color: GOLD }}>திருப்புதல் · மனப்பாடப் பகுதி</div>
            <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 22, letterSpacing: 4, color: GOLD_SOFT }}>REVISION RECAP</div>
          </div>
          {LINES.map((l, i) => {
            const on = hi === i;
            return (
              <div
                key={l.n}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 26,
                  padding: "7px 16px",
                  borderRadius: 14,
                  background: on ? "rgba(255,209,102,0.12)" : "transparent",
                  opacity: row(i),
                  transform: `translateX(${(1 - row(i)) * -30}px)`,
                }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    flex: "0 0 42px",
                    borderRadius: 21,
                    border: `2px solid ${GOLD}`,
                    background: on ? GOLD : "transparent",
                    color: on ? "#2A1A00" : GOLD,
                    fontFamily: SANS,
                    fontWeight: 800,
                    fontSize: 20,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {l.n}
                </div>
                <div
                  style={{
                    flex: "0 0 740px",
                    fontFamily: TAMIL,
                    fontWeight: 700,
                    fontSize: 35,
                    lineHeight: 1.42,
                    whiteSpace: "nowrap",
                    color: on ? GOLD : CREAM,
                  }}
                >
                  {l.tamil}
                </div>
                <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 21, color: "#D9CFBC", lineHeight: 1.35 }}>{l.english}</div>
              </div>
            );
          })}
          <div
            style={{
              marginTop: 14,
              paddingTop: 12,
              borderTop: "1px solid rgba(255,209,102,0.25)",
              display: "flex",
              justifyContent: "space-between",
              fontFamily: SANS,
              fontWeight: 600,
              fontSize: 20,
              color: GOLD_SOFT,
              opacity: prog(frame, 100, 20),
            }}
          >
            <span style={{ fontFamily: TAMIL }}>கம்பர் · கம்பராமாயணம் · யுத்த காண்டம் · வீடணன் அடைக்கலப் படலம்</span>
            <span>12th Std Tamil · Memory Poem</span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
