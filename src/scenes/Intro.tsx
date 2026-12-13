import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Clouds, Embers, ForestBand, Mountains, Sea, SharedDefs, Sky, Sun } from "../art/Landscape";
import { Archway, Campfire, Kuthuvilakku, Tent } from "../art/Ornaments";
import { CREAM, GOLD, GOLD_SOFT } from "../art/palette";
import { SANS, TAMIL } from "../fonts";
import { prog } from "../components/SceneKit";
import { SceneProps } from "./Brothers";

/**
 * Intro: an ornate temple archway overlooking the coastal forest camp at dawn,
 * Kuthuvilakku lamps lighting up, then the title card.
 */
export const IntroScene: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const end = duration;

  const lampL = prog(frame, 30, 20);
  const lampR = prog(frame, 48, 20);
  const dawn = prog(frame, 0, 240);
  const title = prog(frame, 70, 34);
  const sub = prog(frame, 100, 30);
  const author = prog(frame, 128, 26);
  const chip = prog(frame, 150, 24);
  // context panel in the middle of the intro, then the camera pushes through the arch
  const ctx = prog(frame, 330, 30) * (1 - prog(frame, end - 110, 24));
  const titleUp = prog(frame, 320, 40);
  const push = prog(frame, end - 70, 70);
  const zoom = 1 + push * 0.9;
  const titleOut = 1 - prog(frame, end - 80, 30);

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "50% 52%", opacity: prog(frame, 0, 24) }}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <SharedDefs />
          <Sky
            id="iSky"
            stops={[
              [0, "#051C1A"],
              [0.35, "#17463F"],
              [0.55, "#C98657"],
              [0.62, "#FFD7A1"],
            ]}
          />
          <Sun id="iSun" x={1260} y={interpolate(dawn, [0, 1], [700, 600])} r={40} glow={0.4 + dawn * 0.6} />
          <Clouds frame={frame} y={280} fill="#FFD9B0" opacity={0.22} seed="ic" />
          <Mountains seed="im" baseY={630} height={150} fill="#24453D" peaks={8} />
          <Sea id="iSea" y={630} x0={0} x1={1920} top="#E9AE78" bottom="#164B4C" frame={frame} />
          <ForestBand seed="if" y={720} minH={140} maxH={290} fill="#0E3027" count={14} frame={frame} palms={0.7} x0={-40} x1={860} />
          <path d="M -20 740 Q 500 700 900 720 Q 1300 742 1940 760 L 1940 1100 L -20 1100 Z" fill="#183326" />
          <Tent x={560} y={760} s={0.9} frame={frame} />
          <Tent x={760} y={770} s={0.7} frame={frame} fill="#D8B88C" flag="#F2B705" />
          <Tent x={1380} y={790} s={0.8} frame={frame} />
          <Campfire x={1060} y={800} frame={frame} />
          <Embers frame={frame} count={24} seed="ie" area={[900, 500, 300, 300]} color="#FFB347" />
          <Kuthuvilakku x={330} y={1050} scale={0.95} frame={frame} seed={1} lit={lampL} />
          <Kuthuvilakku x={1590} y={1050} scale={0.95} frame={frame} seed={2} lit={lampR} />
          <Archway frame={frame} />
          <Embers frame={frame} count={40} seed="ia" />
        </svg>
      </AbsoluteFill>

      {/* ── Title card ── */}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "flex-start",
          paddingTop: interpolate(titleUp, [0, 1], [300, 170]),
          opacity: titleOut,
        }}
      >
        <div
          style={{
            padding: "34px 70px 38px",
            borderRadius: 30,
            background: "rgba(8, 20, 16, 0.52)",
            border: "1.5px solid rgba(255,209,102,0.45)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 20px 80px rgba(0,0,0,0.45)",
            textAlign: "center",
            opacity: title,
            transform: `translateY(${(1 - title) * 30}px) scale(${1 - titleUp * 0.12})`,
          }}
        >
          <div
            style={{
              fontFamily: TAMIL,
              fontWeight: 800,
              fontSize: 104,
              lineHeight: 1.25,
              color: GOLD,
              textShadow: "0 0 30px rgba(255,209,102,0.55), 0 4px 18px rgba(0,0,0,0.6)",
            }}
          >
            கம்பராமாயணம்
          </div>
          <div style={{ fontFamily: TAMIL, fontWeight: 700, fontSize: 40, color: CREAM, opacity: sub, marginTop: 6 }}>
            (யுத்த காண்டம் - வீடணன் அடைக்கலப் படலம்)
          </div>
          <div style={{ fontFamily: TAMIL, fontWeight: 700, fontSize: 46, color: GOLD_SOFT, opacity: author, marginTop: 12 }}>
            — கம்பர்
          </div>
          <div
            style={{
              display: "inline-block",
              marginTop: 22,
              padding: "10px 26px",
              borderRadius: 999,
              background: "linear-gradient(90deg, #0E6B4F, #138A65)",
              border: "1px solid rgba(255,209,102,0.6)",
              fontFamily: SANS,
              fontWeight: 700,
              fontSize: 26,
              letterSpacing: 1.5,
              color: "#FFFFFF",
              opacity: chip,
              transform: `scale(${0.9 + chip * 0.1})`,
            }}
          >
            12th Std Tamil Memory Poem · Unit 3
          </div>
        </div>
      </AbsoluteFill>

      {/* ── Context panel ── */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 110 }}>
        <div
          style={{
            opacity: ctx,
            transform: `translateY(${(1 - ctx) * 24}px)`,
            width: 1240,
            padding: "26px 40px",
            borderRadius: 24,
            background: "rgba(6, 16, 13, 0.6)",
            border: "1px solid rgba(255,209,102,0.35)",
            backdropFilter: "blur(12px)",
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 20, letterSpacing: 5, color: GOLD }}>THE BOND OF SEVEN BROTHERS</div>
          <div style={{ fontFamily: TAMIL, fontWeight: 700, fontSize: 40, color: CREAM, marginTop: 10 }}>எழுவர் ஆனோம்</div>
          <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 26, color: "#EDE3CF", marginTop: 10, lineHeight: 1.45 }}>
            On the seashore, Rama welcomes Vibhishana, who has left Lanka seeking refuge — and declares him his
            seventh brother, after Guhan and Sugreeva.
          </div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#FFF3D0", opacity: prog(frame, end - 18, 18) * 0.5, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

