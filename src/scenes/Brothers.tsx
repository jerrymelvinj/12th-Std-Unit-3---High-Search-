import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Clouds, Embers, ForestBand, Mountains, Rays, Sea, SharedDefs, Sky, Sun } from "../art/Landscape";
import { BHARATA, Character, Figure, GUHAN, LAKSHMANA, RAMA, SHATRUGHNA, SUGREEVA } from "../art/Figure";
import { EMERALD_DEEP } from "../art/palette";
import { CounterBadge, JoinPulse, Stage, lerp, prog } from "../components/SceneKit";

export type SceneProps = { marks: Record<number, number>; duration: number; pass: number };

const FEET = 735;
const SCALE = 0.88;
const GAP = 200;

/** x of slot i when `n` people stand in a centred row */
const slot = (i: number, n: number) => 960 + (i - (n - 1) / 2) * GAP;

/**
 * Lines 1–3: the four princes of Ayodhya welcome Guhan (→5)
 * and Sugreeva, son of the Sun (→6).
 */
export const BrothersScene: React.FC<SceneProps> = ({ marks, duration, pass }) => {
  const frame = useCurrentFrame();
  const m1 = marks[1] ?? 0;
  const m2 = marks[2] ?? m1 + 84;
  const m3 = marks[3] ?? m2 + 84;

  // Guhan: boat glides in on line 1, then he steps up onto the bank
  const gBoat = prog(frame, m1 - 6, 42);
  const gStep = prog(frame, m1 + 34, 22);
  // Sugreeva: sun rises on line 2, he leaps down from the hills
  const sunUp = prog(frame, m2 - 10, 60);
  const sLeap = prog(frame, m2 + 26, 30);

  const joinedG = gStep; // 0..1 how far the row has re-spaced for 5
  const joinedS = sLeap;

  const four: Character[] = [BHARATA, LAKSHMANA, RAMA, SHATRUGHNA];
  const xFor = (i: number) => {
    const a = slot(i, 4);
    const b = slot(i, 5);
    const c = slot(i, 6);
    return lerp(lerp(a, b, joinedG), c, joinedS);
  };

  // Guhan's slot (index 4 of 5, then 4 of 6)
  const guhanSlot = lerp(slot(4, 5), slot(4, 6), joinedS);
  const boatX = lerp(2150, 1560, gBoat);
  const guhanX = lerp(boatX, guhanSlot, gStep);
  const guhanY = lerp(652, FEET, gStep) - Math.sin(gStep * Math.PI) * 60;
  const guhanS = lerp(0.62, SCALE, gStep);

  // Sugreeva: from the hilltop (right) in an arc to slot 5 of 6
  const sX = lerp(1700, slot(5, 6), sLeap);
  const sY = lerp(470, FEET, sLeap) - Math.sin(sLeap * Math.PI) * 180;
  const sS = lerp(0.45, SCALE, sLeap);

  const count = sLeap > 0.95 ? 6 : gStep > 0.95 ? 5 : 4;
  const changedAt = count === 6 ? m2 + 56 : count === 5 ? m1 + 56 : -100;
  const word = count === 6 ? "அறுவர் ஆனோம்" : count === 5 ? "ஐவர் ஆனோம்" : "நால்வர்";
  const caption =
    count === 6
      ? "+ Sugreeva, son of Surya (the Sun) — six brothers"
      : count === 5
        ? "+ Guhan, the boatman-chief of the Ganga — five brothers"
        : "Rama, Lakshmana, Bharata, Shatrughna — the four princes of Ayodhya";

  const ramaArm = 10 + 45 * (Math.sin(Math.PI * prog(frame, m1 + 30, 40)) + Math.sin(Math.PI * prog(frame, m2 + 30, 40)));

  return (
    <AbsoluteFill>
      <Stage frame={frame} duration={duration} zoomFrom={pass ? 1.04 : 1} zoomTo={pass ? 1.0 : 1.05} originY={55}>
        <SharedDefs />
        <Sky
          id="bSky"
          stops={[
            [0, "#0B2E3A"],
            [0.35, "#1F5E5B"],
            [0.52, "#D9925A"],
            [0.6, "#FFD9A0"],
          ]}
        />
        <Sun id="bSun" x={1640} y={lerp(640, 330, sunUp)} r={46} glow={0.6 + sunUp * 0.6} />
        <Rays x={1640} y={lerp(640, 330, sunUp)} frame={frame} count={18} opacity={0.12 + 0.18 * sunUp} length={1500} />
        <Clouds frame={frame} y={230} fill="#FFE1B8" opacity={0.25} seed="bc" />
        {/* the hills Sugreeva circles (Rishyamukha) */}
        <Mountains seed="bm1" baseY={600} height={260} fill="#2E5B4F" peaks={6} />
        <path d="M 1380 600 L 1560 400 L 1640 440 L 1760 360 L 1960 600 Z" fill="#244A40" />
        <Mountains seed="bm2" baseY={620} height={140} fill="#1C4237" peaks={9} />
        <ForestBand seed="bf" y={640} minH={90} maxH={200} fill="#12352B" count={22} frame={frame} palms={0.35} />
        {/* the Ganga */}
        <Sea id="bRiver" y={630} top="#E7B676" bottom="#2F6E73" frame={frame} />
        {/* near bank */}
        <path d="M -20 700 Q 480 668 960 690 Q 1440 712 1940 680 L 1940 1100 L -20 1100 Z" fill={EMERALD_DEEP} />
        <path d="M -20 700 Q 480 668 960 690 Q 1440 712 1940 680" stroke="#4FA27E" strokeWidth={4} fill="none" opacity={0.6} />

        {/* Guhan's boat */}
        <g transform={`translate(${boatX} 660)`} opacity={1 - gStep * 0.6}>
          <path d="M -120 -10 Q 0 30 120 -10 L 100 10 Q 0 34 -100 10 Z" fill="#5B3A1A" />
          <path d="M -120 -10 Q 0 30 120 -10" stroke="#C8922E" strokeWidth={3} fill="none" />
        </g>

        {/* the four princes */}
        {four.map((c, i) => (
          <Figure
            key={c.key}
            c={c}
            x={xFor(i)}
            y={FEET}
            scale={SCALE}
            frame={frame}
            armR={c.key === "rama" ? ramaArm : 8}
            label={prog(frame, 6 + i * 5, 16)}
          />
        ))}
        {/* Guhan */}
        {gBoat > 0 && (
          <Figure c={GUHAN} x={guhanX} y={guhanY} scale={guhanS} frame={frame} label={prog(frame, m1 + 50, 14)} armL={10 + 50 * gStep * (1 - gStep) * 4} />
        )}
        <JoinPulse x={slot(4, 5)} y={FEET - 180} frame={frame} at={m1 + 54} />
        {/* Sugreeva */}
        {sunUp > 0.2 && (
          <Figure
            c={SUGREEVA}
            x={sX}
            y={sY}
            scale={sS}
            frame={frame}
            opacity={prog(frame, m2, 16)}
            armL={lerp(20, 8, sLeap) + 80 * Math.sin(Math.PI * sLeap)}
            armR={lerp(20, 8, sLeap) + 80 * Math.sin(Math.PI * sLeap)}
            label={prog(frame, m2 + 58, 14)}
          />
        )}
        <JoinPulse x={slot(5, 6)} y={FEET - 180} frame={frame} at={m2 + 56} />
        <Embers frame={frame} count={30} seed="be" area={[0, 200, 1920, 700]} />
        {/* line 3: all six glow together */}
        <rect x={0} y={0} width={1920} height={1080} fill="#FFD166" opacity={0.08 * prog(frame, m3, 20) * (1 - prog(frame, m3 + 40, 40))} />
      </Stage>
      <CounterBadge frame={frame} count={count} tamilWord={word} caption={caption} changedAt={changedAt} />
    </AbsoluteFill>
  );
};
