import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { BroadTree, Embers, Rays, SharedDefs, Sky } from "../art/Landscape";
import { Figure, LAKSHMANA, RAMA, SEVEN } from "../art/Figure";
import { Flame } from "../art/Ornaments";
import { GOLD, GOLD_DEEP, GOLD_SOFT } from "../art/palette";
import { SANS, TAMIL } from "../fonts";
import { CounterBadge, Stage, lerp, prog } from "../components/SceneKit";
import { SceneProps } from "./Brothers";

const FEET = 735;

/** Dasharatha's royal emblem: white parasol of kingship over a crown, in a sun-disc */
const RoyalEmblem: React.FC<{ x: number; y: number; frame: number; glow: number }> = ({ x, y, frame, glow }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={150 + 20 * glow} fill={GOLD} opacity={0.25 + 0.3 * glow} filter="url(#bigGlow)" />
    <circle r={118} fill="url(#legacyDisc)" stroke={GOLD_SOFT} strokeWidth={4} />
    <circle r={104} fill="none" stroke={GOLD_DEEP} strokeWidth={2} strokeDasharray="6 8" transform={`rotate(${frame * 0.3})`} />
    {/* parasol (வெண்கொற்றக் குடை) */}
    <path d="M -70 -20 Q 0 -90 70 -20 Z" fill="#FFF8E8" stroke={GOLD_DEEP} strokeWidth={3} />
    {[-52, -26, 0, 26, 52].map((px) => (
      <path key={px} d={`M ${px} -22 q 6 10 12 0`} fill="none" stroke={GOLD_DEEP} strokeWidth={2} />
    ))}
    <path d="M 0 -78 L 0 -96" stroke={GOLD_DEEP} strokeWidth={4} />
    <circle cx={0} cy={-98} r={5} fill={GOLD} />
    <path d="M 0 -20 L 0 6" stroke={GOLD_DEEP} strokeWidth={4} />
    {/* crown */}
    <path d="M -38 52 L -34 18 L -18 32 L 0 2 L 18 32 L 34 18 L 38 52 Z" fill={GOLD} stroke="#8A5A10" strokeWidth={2} />
    <rect x={-40} y={50} width={80} height={10} rx={3} fill={GOLD_DEEP} />
    <circle cx={0} cy={36} r={6} fill="#C1121F" />
    <text y={92} textAnchor="middle" fontFamily={TAMIL} fontWeight={800} fontSize={24} fill="#4A2A00">
      தயரதன்
    </text>
  </g>
);

/**
 * Lines 7–8: the dense forest Rama was sent to; golden rays fall on King
 * Dasharatha's legacy — exile has blessed him with seven noble sons.
 */
export const LegacyScene: React.FC<SceneProps> = ({ marks, duration, pass }) => {
  const frame = useCurrentFrame();
  const m7 = marks[7] ?? 0;
  const m8 = marks[8] ?? m7 + 66;

  const raysUp = prog(frame, m8 - 10, 40);
  const walkIn = prog(frame, m7 - 10, 70);
  const pairFade = 1 - prog(frame, m8 - 4, 18);
  const son = (i: number) => prog(frame, m8 + 4 + i * 7, 16);
  const count = son(6) > 0.9 ? 7 : 4;

  const rowX = (i: number) => 960 + (i - 3) * 175;

  // forest trunks framing both sides
  const trunks = [];
  for (let i = 0; i < 9; i++) {
    const left = i % 2 === 0;
    const x = left ? 60 + random(`lt${i}`) * 420 : 1440 + random(`lt${i}`) * 420;
    const w = 26 + random(`lw${i}`) * 40;
    trunks.push(
      <path
        key={i}
        d={`M ${x - w / 2} 1100 Q ${x - w * 0.2} 500 ${x - w * 0.3} -20 L ${x + w * 0.3} -20 Q ${x + w * 0.2} 500 ${x + w / 2} 1100 Z`}
        fill={i % 3 === 0 ? "#082119" : "#0B2B21"}
      />
    );
  }

  return (
    <AbsoluteFill>
      <Stage frame={frame} duration={duration} zoomFrom={pass ? 1.06 : 1.0} zoomTo={pass ? 1.0 : 1.06} originY={30}>
        <SharedDefs />
        <defs>
          <radialGradient id="legacyDisc">
            <stop offset="0" stopColor="#FFF4CC" />
            <stop offset="0.7" stopColor="#FFD166" />
            <stop offset="1" stopColor="#D9961E" />
          </radialGradient>
        </defs>
        <Sky
          id="lSky"
          stops={[
            [0, "#2B2208"],
            [0.25, "#4C3A0C"],
            [0.55, "#0F3A2C"],
            [1, "#04231B"],
          ]}
        />
        {/* the golden rays pouring through the canopy */}
        <Rays x={1010} y={190} frame={frame} count={16} spread={110} baseAngle={90} length={1300} opacity={0.12 + 0.35 * raysUp} width={6} />
        <g transform="translate(1010 200) scale(0.86) translate(-1010 -200)">
          <RoyalEmblem x={1010} y={200} frame={frame} glow={raysUp} />
        </g>
        {/* back forest layers */}
        {Array.from({ length: 12 }).map((_, i) => (
          <BroadTree key={i} x={i * 170 + 40} y={700} h={260 + random(`lb${i}`) * 160} fill="#0D3427" seed={i + 40} />
        ))}
        {trunks}
        {/* canopy */}
        {Array.from({ length: 16 }).map((_, i) => {
          const cx = i * 128 + 30;
          const gap = Math.abs(cx - 960) < 330;
          return (
            <ellipse key={i} cx={cx} cy={gap ? -60 : 10 + random(`cp${i}`) * 60} rx={150} ry={110} fill="#08261C" />
          );
        })}
        {/* forest floor */}
        <path d="M -20 720 Q 960 690 1940 720 L 1940 1100 L -20 1100 Z" fill="#06201A" />
        <path d="M 760 1100 Q 900 830 960 714 Q 1020 830 1160 1100 Z" fill={GOLD} opacity={0.08 + 0.12 * raysUp} />

        {/* line 7: Rama and Lakshmana walking into the forest */}
        <g opacity={pairFade}>
          <Figure c={LAKSHMANA} x={lerp(560, 860, walkIn)} y={FEET} scale={0.8} frame={frame} walk={walkIn < 1 ? 0.9 : 0} label={walkIn} />
          <Figure c={RAMA} x={lerp(720, 1040, walkIn)} y={FEET} scale={0.84} frame={frame} walk={walkIn < 1 ? 0.9 : 0} label={walkIn} />
        </g>

        {/* line 8: the seven sons rise in gold */}
        {SEVEN.map((c, i) => (
          <g key={c.key}>
            <Figure
              c={c}
              x={rowX(i)}
              y={FEET + (1 - son(i)) * 30}
              scale={0.74}
              frame={frame}
              opacity={son(i)}
              glow={son(i) * 0.7}
              label={son(i)}
            />
            {son(i) > 0.3 && <Flame x={rowX(i)} y={FEET + 30} s={0.9} frame={frame} seed={i + 30} />}
          </g>
        ))}
        <Embers frame={frame} count={50} seed="le" color={GOLD_SOFT} />
      </Stage>
      <CounterBadge
        frame={frame}
        count={count}
        tamilWord={count === 7 ? "புதல்வர்" : "கானம்"}
        captionWidth={480}
        caption={
          count === 7
            ? "Exile became a blessing — King Dasharatha now shines with seven sons"
            : "Sent to the dense, unreachable forest…"
        }
        changedAt={count === 7 ? m8 + 52 : -100}
        opacity={prog(frame, 4, 14)}
      />
      {count === 7 && (
        <div
          style={{
            position: "absolute",
            top: 336,
            width: "100%",
            textAlign: "center",
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: 6,
            color: GOLD_SOFT,
            opacity: prog(frame, m8 + 56, 16) * 0.9,
            textShadow: "0 2px 10px rgba(0,0,0,0.8)",
          }}
        >
          KING DASHARATHA&apos;S LEGACY
        </div>
      )}
    </AbsoluteFill>
  );
};
