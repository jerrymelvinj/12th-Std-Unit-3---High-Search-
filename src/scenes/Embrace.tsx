import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Embers, ForestBand, Palm, Petals, Rays, Sea, SharedDefs, Sky, Sun } from "../art/Landscape";
import { BHARATA, Figure, GUHAN, LAKSHMANA, RAMA, SHATRUGHNA, SUGREEVA, VIBHISHANA } from "../art/Figure";
import { GOLD } from "../art/palette";
import { CounterBadge, JoinPulse, Stage, lerp, prog } from "../components/SceneKit";
import { SceneProps } from "./Brothers";

const FEET = 740;

/**
 * Lines 4–6: Vibhishana crosses from Lanka; Rama steps forward with open arms
 * and embraces him — "with you, we are seven".
 */
export const EmbraceScene: React.FC<SceneProps> = ({ marks, duration, pass }) => {
  const frame = useCurrentFrame();
  const m4 = marks[4] ?? 0;
  const m5 = marks[5] ?? m4 + 66;
  const m6 = marks[6] ?? m5 + 70;

  // Vibhishana walks in from the shore (line 4)
  const vIn = prog(frame, m4 - 10, 60);
  // Rama steps forward, arms opening (line 5)
  const rStep = prog(frame, m5 - 6, 50);
  // Embrace (line 6)
  const hug = prog(frame, m6 - 8, 26);
  const others = (i: number) => prog(frame, m6 + 22 + i * 6, 20);

  const vX = lerp(lerp(1700, 1180, vIn), 1000, hug);
  const vS = lerp(0.6, 0.95, vIn);
  const vY = lerp(705, FEET, vIn);
  const ramaX = lerp(lerp(700, 830, rStep), 932, hug);
  // open arms on line 5, then the inner arm wraps around Vibhishana on line 6
  const ramaOuter = lerp(lerp(10, 105, rStep), -18, hug);
  const ramaInner = lerp(lerp(10, 118, rStep), 82, hug);
  const vOuter = lerp(lerp(8, 24, rStep), -14, hug);
  const vInner = lerp(lerp(8, 30, rStep), 78, hug);

  const count = hug > 0.9 ? 7 : 6;
  const word = count === 7 ? "எழுவர் ஆனோம்" : "அறுவர்";
  const caption =
    frame < m5
      ? "Vibhishana crosses the sea from Lanka, seeking refuge (அடைக்கலம்)"
      : count === 7
        ? "+ Vibhishana — now we are seven brothers"
        : "Rama steps forward with open arms";

  const burst = prog(frame, m6, 30) * (1 - 0.6 * prog(frame, m6 + 40, 60));

  const family = [
    { c: SHATRUGHNA, x: 290 },
    { c: BHARATA, x: 450 },
    { c: LAKSHMANA, x: 615 },
    { c: GUHAN, x: 1310 },
    { c: SUGREEVA, x: 1480 },
  ];

  return (
    <AbsoluteFill>
      <Stage frame={frame} duration={duration} zoomFrom={pass ? 1.08 : 1.02} zoomTo={pass ? 1.02 : 1.1} originX={50} originY={50}>
        <SharedDefs />
        <Sky
          id="eSky"
          stops={[
            [0, "#06261F"],
            [0.3, "#0E5B4A"],
            [0.48, "#C97B5A"],
            [0.56, "#FFD59A"],
          ]}
        />
        <Sun id="eSun" x={960} y={560} r={60} glow={0.7 + burst * 0.8} />
        <Rays x={960} y={560} frame={frame} count={22} opacity={0.1 + 0.3 * burst} length={1600} />
        {/* Lanka on the horizon */}
        <g opacity={0.85}>
          <path d="M 1380 600 Q 1480 560 1560 572 L 1600 540 L 1612 570 L 1640 520 L 1660 566 Q 1760 556 1880 600 Z" fill="#3B2A3A" />
          <path d="M 1600 540 L 1606 510 L 1612 540 M 1640 520 L 1646 486 L 1652 520" stroke="#3B2A3A" strokeWidth={4} />
        </g>
        {/* the sea */}
        <Sea id="eSea" y={596} top="#E3A574" bottom="#0E4C4A" frame={frame} />
        {/* camp palms on the left */}
        <ForestBand seed="ef" y={690} minH={150} maxH={300} fill="#0B3229" count={6} frame={frame} palms={1} x0={-80} x1={520} />
        <Palm x={1840} y={720} h={380} fill="#0A2B23" lean={-0.12} frame={frame} seed={3} />
        {/* beach */}
        <path d="M -20 712 Q 600 690 1100 708 Q 1500 722 1940 700 L 1940 1100 L -20 1100 Z" fill="#2B3A2C" />
        <path d="M -20 712 Q 600 690 1100 708 Q 1500 722 1940 700" stroke="#FFE1A8" strokeWidth={3} fill="none" opacity={0.5} />

        {/* the rest of the family gathers */}
        {family.map(({ c, x }, i) => (
          <Figure key={c.key} c={c} x={x} y={FEET - 22} scale={0.74} frame={frame} opacity={others(i)} label={others(i)} />
        ))}

        {/* the embrace */}
        <ellipse cx={968} cy={470} rx={240} ry={300} fill={GOLD} opacity={0.4 * burst} filter="url(#bigGlow)" />
        <Figure
          c={VIBHISHANA}
          x={vX}
          y={vY}
          scale={vS}
          frame={frame}
          flip
          walk={vIn > 0 && vIn < 1 ? 1 : 0}
          armL={vOuter}
          armR={vInner}
          label={prog(frame, m4 + 40, 16)}
          labelDx={85 * hug}
        />
        <Figure c={RAMA} x={ramaX} y={FEET} scale={0.97} frame={frame} armL={ramaOuter} armR={ramaInner} walk={rStep > 0 && rStep < 1 ? 0.8 : 0} label={1} labelDx={-85 * hug} />
        <JoinPulse x={968} y={520} frame={frame} at={m6 + 4} />
        <Embers frame={frame} count={36} seed="ee" />
        <Petals frame={frame} start={m6} count={34} seed="ep" />
      </Stage>
      <CounterBadge frame={frame} count={count} tamilWord={word} caption={caption} changedAt={count === 7 ? m6 + 18 : -100} />
    </AbsoluteFill>
  );
};
