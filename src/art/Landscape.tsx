import React from "react";
import { random } from "remotion";
import { GOLD, GOLD_SOFT } from "./palette";

/* ──────────────────────────────── SKY ──────────────────────────────── */

export const Sky: React.FC<{ id: string; stops: [number, string][] }> = ({ id, stops }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        {stops.map(([o, c]) => (
          <stop key={o} offset={o} stopColor={c} />
        ))}
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={1920} height={1080} fill={`url(#${id})`} />
  </>
);

/* ──────────────────────────────── SUN ──────────────────────────────── */

export const Sun: React.FC<{ id: string; x: number; y: number; r: number; color?: string; glow?: number }> = ({
  id,
  x,
  y,
  r,
  color = "#FFE7A3",
  glow = 1,
}) => (
  <g>
    <defs>
      <radialGradient id={id}>
        <stop offset="0" stopColor="#FFF8DE" stopOpacity={0.95 * glow} />
        <stop offset="0.25" stopColor={color} stopOpacity={0.6 * glow} />
        <stop offset="1" stopColor={color} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r * 6} fill={`url(#${id})`} />
    <circle cx={x} cy={y} r={r} fill="#FFF6D8" />
  </g>
);

/* ─────────────────────────────── RAYS ──────────────────────────────── */

export const Rays: React.FC<{
  x: number;
  y: number;
  count?: number;
  length?: number;
  spread?: number; // degrees total
  baseAngle?: number; // degrees, 90 = straight down
  frame: number;
  opacity?: number;
  color?: string;
  width?: number;
}> = ({ x, y, count = 14, length = 1400, spread = 360, baseAngle = 90, frame, opacity = 0.35, color = GOLD, width = 7 }) => {
  const rays = [];
  for (let i = 0; i < count; i++) {
    const a0 = baseAngle - spread / 2 + (spread * (i + 0.5)) / count + Math.sin(frame / 50 + i) * 1.5;
    const w = width * (0.6 + random(`ray${i}`) * 0.9);
    const a1 = ((a0 - w / 2) * Math.PI) / 180;
    const a2 = ((a0 + w / 2) * Math.PI) / 180;
    const flick = 0.55 + 0.45 * Math.sin(frame / 22 + i * 1.7);
    rays.push(
      <path
        key={i}
        d={`M ${x} ${y} L ${x + Math.cos(a1) * length} ${y + Math.sin(a1) * length} L ${x + Math.cos(a2) * length} ${
          y + Math.sin(a2) * length
        } Z`}
        fill={color}
        opacity={opacity * flick}
      />
    );
  }
  return (
    <g style={{ mixBlendMode: "screen" }} filter="url(#softBlur)">
      {rays}
    </g>
  );
};

/** Shared filter defs (blur, glow). Render once per SVG. */
export const SharedDefs: React.FC = () => (
  <defs>
    <filter id="softBlur" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="14" />
    </filter>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="6" result="b" />
      <feMerge>
        <feMergeNode in="b" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="bigGlow" x="-100%" y="-100%" width="300%" height="300%">
      <feGaussianBlur stdDeviation="22" />
    </filter>
  </defs>
);

/* ───────────────────────────── MOUNTAINS ───────────────────────────── */

export const Mountains: React.FC<{ seed: string; baseY: number; height: number; fill: string; peaks?: number; opacity?: number }> = ({
  seed,
  baseY,
  height,
  fill,
  peaks = 7,
  opacity = 1,
}) => {
  let d = `M -20 ${baseY} `;
  const step = 1960 / peaks;
  for (let i = 0; i <= peaks; i++) {
    const px = -20 + i * step + (random(`${seed}x${i}`) - 0.5) * step * 0.4;
    const py = baseY - height * (0.45 + random(`${seed}h${i}`) * 0.55);
    const vx = px + step / 2;
    const vy = baseY - height * (0.15 + random(`${seed}v${i}`) * 0.25);
    d += `L ${px} ${py} Q ${px + step * 0.2} ${py + 10} ${vx} ${vy} `;
  }
  d += `L 1960 ${baseY} L 1960 1100 L -20 1100 Z`;
  return <path d={d} fill={fill} opacity={opacity} />;
};

/* ─────────────────────────────── SEA ───────────────────────────────── */

export const Sea: React.FC<{
  id: string;
  y: number;
  x0?: number;
  x1?: number;
  top: string;
  bottom: string;
  frame: number;
  shimmer?: string;
}> = ({ id, y, x0 = 0, x1 = 1920, top, bottom, frame, shimmer = GOLD_SOFT }) => {
  const lines = [];
  for (let i = 0; i < 18; i++) {
    const ly = y + 8 + i * i * 1.6 + i * 6;
    const len = 40 + random(`sl${i}`) * 160 + i * 8;
    const cx = x0 + ((random(`sx${i}`) * (x1 - x0) + frame * (0.4 + i * 0.05)) % (x1 - x0));
    lines.push(
      <rect
        key={i}
        x={cx - len / 2}
        y={ly}
        width={len}
        height={1.5 + i * 0.12}
        rx={1}
        fill={shimmer}
        opacity={0.15 + 0.35 * (0.5 + 0.5 * Math.sin(frame / 12 + i))}
      />
    );
  }
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect x={x0} y={y} width={x1 - x0} height={1080 - y} fill={`url(#${id})`} />
      {lines}
    </g>
  );
};

/* ────────────────────────────── TREES ──────────────────────────────── */

export const Palm: React.FC<{ x: number; y: number; h: number; fill: string; lean?: number; frame: number; seed: number }> = ({
  x,
  y,
  h,
  fill,
  lean = 0,
  frame,
  seed,
}) => {
  const topX = x + lean * h;
  const topY = y - h;
  const sway = Math.sin(frame / 40 + seed) * 4;
  const fronds = [];
  for (let i = 0; i < 7; i++) {
    const a = -170 + i * 27 + sway;
    const r = h * 0.38;
    const rad = (a * Math.PI) / 180;
    const ex = topX + Math.cos(rad) * r;
    const ey = topY + Math.sin(rad) * r * 0.55 + r * 0.25;
    const cx = topX + Math.cos(rad) * r * 0.5;
    const cy = topY + Math.sin(rad) * r * 0.5 - r * 0.15;
    fronds.push(
      <path
        key={i}
        d={`M ${topX} ${topY} Q ${cx} ${cy - 10} ${ex} ${ey} Q ${cx} ${cy + 6} ${topX} ${topY + 4}`}
        fill={fill}
      />
    );
  }
  return (
    <g>
      <path
        d={`M ${x - h * 0.025} ${y} Q ${x + lean * h * 0.4} ${y - h * 0.5} ${topX - 3} ${topY} L ${topX + 3} ${topY} Q ${
          x + lean * h * 0.4 + 8
        } ${y - h * 0.5} ${x + h * 0.025} ${y} Z`}
        fill={fill}
      />
      {fronds}
    </g>
  );
};

export const BroadTree: React.FC<{ x: number; y: number; h: number; fill: string; seed: number }> = ({ x, y, h, fill, seed }) => {
  const blobs = [];
  for (let i = 0; i < 7; i++) {
    const bx = x + (random(`bt${seed}x${i}`) - 0.5) * h * 0.7;
    const by = y - h * (0.55 + random(`bt${seed}y${i}`) * 0.4);
    const br = h * (0.16 + random(`bt${seed}r${i}`) * 0.14);
    blobs.push(<circle key={i} cx={bx} cy={by} r={br} fill={fill} />);
  }
  return (
    <g>
      <path d={`M ${x - h * 0.04} ${y} L ${x - h * 0.02} ${y - h * 0.6} L ${x + h * 0.02} ${y - h * 0.6} L ${x + h * 0.04} ${y} Z`} fill={fill} />
      {blobs}
    </g>
  );
};

/** A band of mixed trees across the screen */
export const ForestBand: React.FC<{
  seed: string;
  y: number;
  minH: number;
  maxH: number;
  fill: string;
  count: number;
  frame: number;
  palms?: number; // 0..1 ratio of palms
  x0?: number;
  x1?: number;
}> = ({ seed, y, minH, maxH, fill, count, frame, palms = 0.4, x0 = -60, x1 = 1980 }) => {
  const items = [];
  for (let i = 0; i < count; i++) {
    const x = x0 + ((x1 - x0) * (i + random(`${seed}fx${i}`) * 0.8)) / count;
    const h = minH + random(`${seed}fh${i}`) * (maxH - minH);
    if (random(`${seed}ft${i}`) < palms) {
      items.push(<Palm key={i} x={x} y={y} h={h} fill={fill} lean={(random(`${seed}fl${i}`) - 0.5) * 0.3} frame={frame} seed={i} />);
    } else {
      items.push(<BroadTree key={i} x={x} y={y} h={h} fill={fill} seed={i + seed.length * 13} />);
    }
  }
  return (
    <g>
      {items}
      <rect x={-20} y={y - 2} width={1960} height={1100 - y} fill={fill} />
    </g>
  );
};

/* ──────────────────────────── PARTICLES ────────────────────────────── */

export const Embers: React.FC<{ frame: number; count?: number; color?: string; seed?: string; area?: [number, number, number, number] }> = ({
  frame,
  count = 40,
  color = GOLD,
  seed = "e",
  area = [0, 0, 1920, 1080],
}) => {
  const [ax, ay, aw, ah] = area;
  const dots = [];
  for (let i = 0; i < count; i++) {
    const speed = 0.4 + random(`${seed}s${i}`) * 1.2;
    const x = ax + random(`${seed}x${i}`) * aw + Math.sin(frame / 30 + i) * 20;
    const y = ay + ah - ((random(`${seed}y${i}`) * ah + frame * speed) % ah);
    const r = 1.2 + random(`${seed}r${i}`) * 3;
    const tw = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(frame / 9 + i * 2.3));
    dots.push(<circle key={i} cx={x} cy={y} r={r} fill={color} opacity={tw * 0.85} />);
  }
  return <g filter="url(#glow)">{dots}</g>;
};

/** Falling lotus / jasmine petals */
export const Petals: React.FC<{ frame: number; count?: number; seed?: string; start?: number; colors?: string[] }> = ({
  frame,
  count = 26,
  seed = "p",
  start = 0,
  colors = ["#FFB3C1", "#FFD6DE", "#FFF1C9", GOLD],
}) => {
  const f = frame - start;
  if (f < 0) return null;
  const items = [];
  for (let i = 0; i < count; i++) {
    const delay = random(`${seed}d${i}`) * 60;
    const lf = f - delay;
    if (lf < 0) continue;
    const x = random(`${seed}x${i}`) * 1920 + Math.sin(lf / 25 + i) * 40;
    const y = -40 + lf * (1.6 + random(`${seed}v${i}`) * 1.8);
    if (y > 1120) continue;
    const rot = lf * (2 + random(`${seed}r${i}`) * 3) + i * 40;
    items.push(
      <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
        <path d="M 0 -11 Q 8 -2 0 11 Q -8 -2 0 -11 Z" fill={colors[i % colors.length]} opacity={0.9} />
      </g>
    );
  }
  return <g>{items}</g>;
};

export const Clouds: React.FC<{ frame: number; y: number; fill: string; opacity?: number; seed?: string; scale?: number }> = ({
  frame,
  y,
  fill,
  opacity = 0.5,
  seed = "c",
  scale = 1,
}) => {
  const items = [];
  for (let i = 0; i < 5; i++) {
    const w = (220 + random(`${seed}w${i}`) * 260) * scale;
    const x = ((random(`${seed}x${i}`) * 2400 + frame * (0.25 + i * 0.06)) % 2400) - 240;
    const cy = y + (random(`${seed}y${i}`) - 0.5) * 120;
    items.push(
      <g key={i} opacity={opacity}>
        <ellipse cx={x} cy={cy} rx={w / 2} ry={w * 0.09} fill={fill} />
        <ellipse cx={x - w * 0.15} cy={cy - w * 0.06} rx={w * 0.22} ry={w * 0.1} fill={fill} />
        <ellipse cx={x + w * 0.12} cy={cy - w * 0.08} rx={w * 0.18} ry={w * 0.11} fill={fill} />
      </g>
    );
  }
  return <g>{items}</g>;
};
