import React from "react";
import { random } from "remotion";
import { BRASS, BRASS_DARK, GOLD, GOLD_DEEP, GOLD_SOFT } from "./palette";

/* ───────────────────────────── KUTHUVILAKKU ─────────────────────────────
 * Traditional brass standing lamp with 5 wicks. Origin = centre of base.
 */
export const Flame: React.FC<{ x: number; y: number; s?: number; frame: number; seed: number }> = ({ x, y, s = 1, frame, seed }) => {
  const flick = 1 + 0.12 * Math.sin(frame / 3.1 + seed * 2) + 0.08 * Math.sin(frame / 1.7 + seed);
  const lean = Math.sin(frame / 7 + seed) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * flick})`}>
      <ellipse cx={0} cy={-10} rx={22} ry={30} fill={GOLD} opacity={0.25} filter="url(#glow)" />
      <path d={`M 0 0 Q -9 -10 ${lean * 0.5} -30 Q 9 -10 0 0 Z`} fill="#FF9F1C" />
      <path d={`M 0 -2 Q -5 -9 ${lean * 0.4} -22 Q 5 -9 0 -2 Z`} fill="#FFE08A" />
      <ellipse cx={0} cy={-4} rx={2.2} ry={4} fill="#FFFFFF" opacity={0.9} />
    </g>
  );
};

export const Kuthuvilakku: React.FC<{ x: number; y: number; scale?: number; frame: number; seed?: number; lit?: number }> = ({
  x,
  y,
  scale = 1,
  frame,
  seed = 0,
  lit = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <defs>
      <linearGradient id={`brass${seed}`} x1="0" x2="1">
        <stop offset="0" stopColor={BRASS_DARK} />
        <stop offset="0.45" stopColor={GOLD_SOFT} />
        <stop offset="0.6" stopColor={BRASS} />
        <stop offset="1" stopColor={BRASS_DARK} />
      </linearGradient>
    </defs>
    {/* warm pool of light */}
    <ellipse cx={0} cy={-250} rx={170} ry={170} fill={GOLD} opacity={0.18 * lit} filter="url(#bigGlow)" />
    {/* base */}
    <ellipse cx={0} cy={0} rx={70} ry={14} fill={BRASS_DARK} />
    <path d="M -70 0 Q -66 -26 -30 -34 L 30 -34 Q 66 -26 70 0 Z" fill={`url(#brass${seed})`} />
    <path d="M -26 -34 Q -12 -46 -10 -60 L 10 -60 Q 12 -46 26 -34 Z" fill={`url(#brass${seed})`} />
    {/* stem with knots */}
    <rect x={-7} y={-230} width={14} height={172} fill={`url(#brass${seed})`} />
    {[-80, -130, -180].map((ky) => (
      <ellipse key={ky} cx={0} cy={ky} rx={15} ry={7} fill={`url(#brass${seed})`} />
    ))}
    {/* oil bowl with 5 spouts */}
    <path d="M -78 -236 Q -60 -212 0 -210 Q 60 -212 78 -236 Z" fill={`url(#brass${seed})`} />
    <ellipse cx={0} cy={-236} rx={78} ry={10} fill={BRASS_DARK} />
    {[-70, -36, 0, 36, 70].map((sx, i) => (
      <path key={sx} d={`M ${sx - 6} -238 L ${sx * 1.08} -247 L ${sx + 6} -238 Z`} fill={GOLD_DEEP} />
    ))}
    {/* finial (annam / lamp crown) */}
    <rect x={-4} y={-300} width={8} height={62} fill={`url(#brass${seed})`} />
    <path d="M 0 -345 Q 16 -320 10 -300 L -10 -300 Q -16 -320 0 -345 Z" fill={`url(#brass${seed})`} />
    <circle cx={0} cy={-350} r={5} fill={GOLD} />
    {/* flames */}
    {lit > 0.01 && (
      <g opacity={lit}>
        {[-70, -36, 0, 36, 70].map((sx, i) => (
          <Flame key={sx} x={sx * 1.08} y={-246} s={0.85} frame={frame} seed={seed * 5 + i} />
        ))}
      </g>
    )}
  </g>
);

/* ────────────────────────────── ARCHWAY ────────────────────────────────
 * Ornate temple-style frame (thorana) with cusped arch, carved pillars,
 * gopuram tiers and kalasam finials. Drawn over the whole 1920×1080.
 */
const cuspedArch = (x0: number, x1: number, spring: number, crown: number, lobes: number) => {
  const cx = (x0 + x1) / 2;
  const rx = (x1 - x0) / 2;
  const ry = spring - crown;
  let d = `M ${x0} 1080 L ${x0} ${spring} `;
  for (let i = 0; i < lobes; i++) {
    const a0 = Math.PI - (Math.PI * i) / lobes;
    const a1 = Math.PI - (Math.PI * (i + 1)) / lobes;
    const am = (a0 + a1) / 2;
    const ex = cx + Math.cos(a1) * rx;
    const ey = spring - Math.sin(a1) * ry;
    const qx = cx + Math.cos(am) * rx * 0.9;
    const qy = spring - Math.sin(am) * ry * 0.9;
    d += `Q ${qx} ${qy} ${ex} ${ey} `;
  }
  d += `L ${x1} 1080 Z`;
  return d;
};

export const Archway: React.FC<{ frame: number; stone?: string; trim?: string; opacity?: number }> = ({
  frame,
  stone = "#2A1A0E",
  trim = GOLD_DEEP,
  opacity = 1,
}) => {
  const opening = cuspedArch(210, 1710, 330, 70, 9);
  const outer = "M -10 -10 L 1930 -10 L 1930 1090 L -10 1090 Z";
  const glint = 0.5 + 0.5 * Math.sin(frame / 30);
  return (
    <g opacity={opacity}>
      <defs>
        <linearGradient id="stoneGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3B2614" />
          <stop offset="1" stopColor={stone} />
        </linearGradient>
        <linearGradient id="trimGrad" x1="0" x2="1">
          <stop offset="0" stopColor={trim} />
          <stop offset={0.3 + glint * 0.4} stopColor={GOLD_SOFT} />
          <stop offset="1" stopColor={trim} />
        </linearGradient>
      </defs>
      <path d={`${outer} ${opening}`} fill="url(#stoneGrad)" fillRule="evenodd" />
      {/* gold edge of the opening */}
      <path d={opening} fill="none" stroke="url(#trimGrad)" strokeWidth={10} />
      <path d={cuspedArch(190, 1730, 320, 48, 9)} fill="none" stroke={GOLD_DEEP} strokeWidth={3} opacity={0.7} />
      {/* pillars: carved bands */}
      {[0, 1].map((side) => {
        const px = side === 0 ? 40 : 1730;
        return (
          <g key={side}>
            <rect x={px} y={330} width={150} height={760} fill="none" stroke={GOLD_DEEP} strokeWidth={3} opacity={0.8} />
            {[400, 560, 720, 880].map((by) => (
              <g key={by}>
                <rect x={px + 10} y={by} width={130} height={16} fill="url(#trimGrad)" opacity={0.85} />
                <path
                  d={`M ${px + 75} ${by + 30} L ${px + 105} ${by + 75} L ${px + 75} ${by + 120} L ${px + 45} ${by + 75} Z`}
                  fill="none"
                  stroke={GOLD_DEEP}
                  strokeWidth={3}
                  opacity={0.75}
                />
                <circle cx={px + 75} cy={by + 75} r={7} fill={GOLD} opacity={0.6 + glint * 0.4} />
              </g>
            ))}
            {/* capital */}
            <path d={`M ${px - 10} 330 L ${px + 160} 330 L ${px + 140} 300 L ${px + 10} 300 Z`} fill="url(#trimGrad)" />
          </g>
        );
      })}
      {/* gopuram tiers above the arch */}
      {[0, 1, 2].map((t) => {
        const w = 520 - t * 140;
        const y = 54 - t * 22;
        return <rect key={t} x={960 - w / 2} y={y} width={w} height={14} rx={4} fill="url(#trimGrad)" opacity={0.9} />;
      })}
      {/* kalasam finials */}
      {[760, 860, 960, 1060, 1160].map((kx, i) => (
        <g key={kx} transform={`translate(${kx} ${10 - (i === 2 ? 8 : 0)})`}>
          <ellipse cx={0} cy={0} rx={12} ry={8} fill={GOLD} />
          <path d="M -6 -6 Q 0 -26 6 -6 Z" fill={GOLD_SOFT} />
        </g>
      ))}
      {/* repeating lotus band along the top */}
      {Array.from({ length: 24 }).map((_, i) => (
        <path
          key={i}
          d={`M ${40 + i * 80} 120 q 20 -30 40 0 q -20 12 -40 0 Z`}
          fill={GOLD_DEEP}
          opacity={i > 8 && i < 15 ? 0 : 0.55 + 0.3 * random(`lb${i}`)}
        />
      ))}
    </g>
  );
};

/* ─────────────────────────────── TENT ───────────────────────────────── */
export const Tent: React.FC<{ x: number; y: number; s?: number; fill?: string; flag?: string; frame: number }> = ({
  x,
  y,
  s = 1,
  fill = "#E6C79C",
  flag = "#C1121F",
  frame,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 0 L 0 -110 L 90 0 Z" fill={fill} />
    <path d="M -18 0 L 0 -60 L 18 0 Z" fill="#3A2412" />
    <path d="M 0 -110 L 0 -160" stroke="#5B3A1A" strokeWidth={4} />
    <path d={`M 0 -160 Q 22 ${-152 + Math.sin(frame / 6) * 4} 40 -150 L 0 -140 Z`} fill={flag} />
  </g>
);

/* ──────────────────────────── CAMPFIRE ──────────────────────────────── */
export const Campfire: React.FC<{ x: number; y: number; frame: number }> = ({ x, y, frame }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={-30} rx={120} ry={80} fill="#FF9F1C" opacity={0.18} filter="url(#bigGlow)" />
    <path d="M -36 0 L 36 -10 M -36 -10 L 36 0" stroke="#4A2A12" strokeWidth={9} strokeLinecap="round" />
    <Flame x={-10} y={-6} s={1.6} frame={frame} seed={11} />
    <Flame x={12} y={-4} s={1.3} frame={frame} seed={12} />
  </g>
);
