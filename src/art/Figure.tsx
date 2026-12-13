import React from "react";
import { GOLD, GOLD_DEEP, GOLD_SOFT } from "./palette";
import { SANS, TAMIL } from "../fonts";

export type Headwear = "kireedam" | "band" | "vanara" | "rakshasa";
export type Prop = "bow" | "oar" | "mace" | "none";

export type Character = {
  key: string;
  tamil: string;
  english: string;
  skin: string;
  garment: string;
  sash: string;
  hair: string;
  headwear: Headwear;
  prop: Prop;
  tail?: boolean;
  halo?: number;
  height?: number; // relative, 1 = default
};

/* The seven brothers — palette follows traditional South-Indian iconography */
export const RAMA: Character = {
  key: "rama", tamil: "இராமன்", english: "Rama",
  skin: "#3D6FB8", garment: "#F2B705", sash: "#B5122C", hair: "#141018",
  headwear: "kireedam", prop: "bow", halo: 1, height: 1.04,
};
export const LAKSHMANA: Character = {
  key: "lakshmana", tamil: "இலக்குவன்", english: "Lakshmana",
  skin: "#E6B487", garment: "#C1121F", sash: "#F2B705", hair: "#1A120C",
  headwear: "kireedam", prop: "bow", height: 1,
};
export const BHARATA: Character = {
  key: "bharata", tamil: "பரதன்", english: "Bharata",
  skin: "#5E86C4", garment: "#0E8A63", sash: "#F2B705", hair: "#141018",
  headwear: "kireedam", prop: "none", height: 1,
};
export const SHATRUGHNA: Character = {
  key: "shatrughna", tamil: "சத்துருக்கன்", english: "Shatrughna",
  skin: "#E2AF80", garment: "#6A3FA0", sash: "#F2B705", hair: "#1A120C",
  headwear: "kireedam", prop: "none", height: 0.97,
};
export const GUHAN: Character = {
  key: "guhan", tamil: "குகன்", english: "Guhan",
  skin: "#7B4A2C", garment: "#D9A441", sash: "#8B3A1A", hair: "#120C08",
  headwear: "band", prop: "oar", height: 1.02,
};
export const SUGREEVA: Character = {
  key: "sugreeva", tamil: "சுக்கிரீவன்", english: "Sugreeva",
  skin: "#B98A4B", garment: "#C1121F", sash: "#F2B705", hair: "#6B4420",
  headwear: "vanara", prop: "mace", tail: true, height: 0.98,
};
export const VIBHISHANA: Character = {
  key: "vibhishana", tamil: "வீடணன்", english: "Vibhishana",
  skin: "#6E5446", garment: "#0E6B4F", sash: "#E0A526", hair: "#0D0A0A",
  headwear: "rakshasa", prop: "none", height: 1.06,
};

export const SEVEN: Character[] = [GUHAN, LAKSHMANA, BHARATA, RAMA, SHATRUGHNA, SUGREEVA, VIBHISHANA];

type FigureProps = {
  c: Character;
  x: number;
  y: number; // feet
  scale?: number;
  armL?: number; // degrees; 0 = hanging, 90 = horizontal outward, 150 = raised
  armR?: number;
  flip?: boolean;
  opacity?: number;
  frame: number;
  walk?: number; // 0..1 walking intensity
  silhouette?: string; // paint the whole figure one colour
  label?: number; // 0..1 label opacity
  glow?: number;
  labelDx?: number; // shift the name label sideways (screen px / scale)
};

const Arm: React.FC<{ sx: number; sy: number; angle: number; skin: string; side: 1 | -1 }> = ({ sx, sy, angle, skin, side }) => (
  <g transform={`translate(${sx} ${sy}) rotate(${side * angle})`}>
    <path d="M -8 0 Q -9 46 -6 92 L 6 92 Q 9 46 8 0 Z" fill={skin} />
    <rect x={-8} y={30} width={16} height={6} rx={2} fill={GOLD} />
    <rect x={-7} y={78} width={14} height={5} rx={2} fill={GOLD} />
    <ellipse cx={0} cy={98} rx={9} ry={11} fill={skin} />
  </g>
);

export const Figure: React.FC<FigureProps> = ({
  c,
  x,
  y,
  scale = 1,
  armL = 8,
  armR = 8,
  flip = false,
  opacity = 1,
  frame,
  walk = 0,
  silhouette,
  label = 0,
  glow = 0,
  labelDx = 0,
}) => {
  const s = scale * (c.height ?? 1);
  const breathe = Math.sin(frame / 18 + x) * 1.5;
  const step = Math.sin(frame / 4) * walk;
  const bob = Math.abs(step) * -6;
  const P = (col: string) => silhouette ?? col;
  const skin = P(c.skin);
  const gold = silhouette ? silhouette : GOLD;

  const prop = () => {
    switch (c.prop) {
      case "bow":
        return (
          <g>
            <path d="M 62 -330 Q 100 -175 62 -20" fill="none" stroke={P("#6B3E1E")} strokeWidth={7} strokeLinecap="round" />
            <path d="M 62 -330 L 62 -20" stroke={P(GOLD_SOFT)} strokeWidth={1.5} opacity={0.8} />
          </g>
        );
      case "oar":
        return (
          <g>
            <path d="M 60 -330 L 60 -40" stroke={P("#6B3E1E")} strokeWidth={8} strokeLinecap="round" />
            <path d="M 60 -40 Q 78 -10 60 20 Q 42 -10 60 -40 Z" fill={P("#8A5A2B")} />
          </g>
        );
      case "mace":
        return (
          <g>
            <path d="M 60 -150 L 60 -40" stroke={P(GOLD_DEEP)} strokeWidth={8} strokeLinecap="round" />
            <ellipse cx={60} cy={-170} rx={22} ry={28} fill={P(GOLD)} />
            <path d="M 60 -205 L 60 -196" stroke={P(GOLD)} strokeWidth={6} />
          </g>
        );
      default:
        return null;
    }
  };

  const headwear = () => {
    switch (c.headwear) {
      case "kireedam":
        return (
          <g>
            <path d="M -24 -268 L -20 -300 L -10 -330 L 0 -356 L 10 -330 L 20 -300 L 24 -268 Z" fill={P(GOLD)} />
            <path d="M -24 -272 L 24 -272" stroke={P(GOLD_DEEP)} strokeWidth={5} />
            <path d="M -16 -300 L 16 -300 M -9 -328 L 9 -328" stroke={P(GOLD_DEEP)} strokeWidth={3} />
            <circle cx={0} cy={-288} r={5} fill={P("#C1121F")} />
            <circle cx={0} cy={-358} r={4} fill={P(GOLD_SOFT)} />
          </g>
        );
      case "band":
        return (
          <g>
            <path d="M -23 -262 Q 0 -272 23 -262 L 23 -254 Q 0 -264 -23 -254 Z" fill={P("#C1121F")} />
            <path d="M 22 -260 Q 34 -258 38 -244 M 22 -258 Q 36 -262 42 -252" stroke={P("#C1121F")} strokeWidth={4} fill="none" />
            <path d="M -14 -284 Q 0 -298 14 -284" stroke={P(c.hair)} strokeWidth={10} fill="none" strokeLinecap="round" />
          </g>
        );
      case "vanara":
        return (
          <g>
            {/* fur ruff + ears + small crown */}
            <circle cx={-26} cy={-256} r={10} fill={P(c.hair)} />
            <circle cx={26} cy={-256} r={10} fill={P(c.hair)} />
            <path d="M -20 -272 L -14 -294 L -6 -280 L 0 -300 L 6 -280 L 14 -294 L 20 -272 Z" fill={P(GOLD)} />
            <ellipse cx={0} cy={-242} rx={14} ry={10} fill={P("#E8C48A")} />
          </g>
        );
      case "rakshasa":
        return (
          <g>
            <path
              d="M -26 -268 L -32 -312 L -18 -296 L -14 -340 L -4 -310 L 0 -372 L 4 -310 L 14 -340 L 18 -296 L 32 -312 L 26 -268 Z"
              fill={P("#1E4D3C")}
              stroke={P(GOLD_DEEP)}
              strokeWidth={3}
            />
            <circle cx={0} cy={-292} r={6} fill={P(GOLD)} />
            {/* moustache */}
            <path d="M -12 -238 Q -4 -234 0 -238 Q 4 -234 12 -238" stroke={P(c.hair)} strokeWidth={3} fill="none" />
          </g>
        );
    }
  };

  return (
    <g transform={`translate(${x} ${y + bob}) scale(${flip ? -s : s} ${s})`} opacity={opacity}>
      {glow > 0 && <ellipse cx={0} cy={-200} rx={150} ry={230} fill={GOLD} opacity={0.35 * glow} filter="url(#bigGlow)" />}
      {/* halo */}
      {(c.halo ?? 0) > 0 && !silhouette && (
        <g>
          <circle cx={0} cy={-262} r={62} fill={GOLD} opacity={0.18} />
          <circle cx={0} cy={-262} r={52} fill="none" stroke={GOLD_SOFT} strokeWidth={3} opacity={0.6 + 0.3 * Math.sin(frame / 15)} />
        </g>
      )}
      {/* tail */}
      {c.tail && (
        <path
          d={`M 20 -130 Q 90 -120 95 -200 Q ${98 + Math.sin(frame / 10) * 8} -260 70 -270`}
          fill="none"
          stroke={P(c.skin)}
          strokeWidth={9}
          strokeLinecap="round"
        />
      )}
      {/* long hair behind shoulders */}
      <path d="M -24 -262 Q -30 -220 -26 -196 L 26 -196 Q 30 -220 24 -262 Z" fill={P(c.hair)} />
      {prop()}
      {/* legs / dhoti */}
      <g transform={`translate(0 ${-breathe * 0.2})`}>
        <path d={`M -31 -138 L 31 -138 L ${40 + step * 8} -6 Q 0 6 ${-40 + step * 8} -6 Z`} fill={P(c.garment)} />
        <path d="M 0 -134 L 0 -4" stroke={P(c.sash)} strokeWidth={6} opacity={0.8} />
        <path d="M -38 -30 Q 0 -18 38 -30" stroke={gold} strokeWidth={3} fill="none" opacity={0.8} />
        <ellipse cx={-16 + step * 10} cy={-2} rx={13} ry={6} fill={skin} />
        <ellipse cx={16 - step * 10} cy={-2} rx={13} ry={6} fill={skin} />
      </g>
      {/* torso */}
      <g transform={`translate(0 ${breathe * 0.3})`}>
        <path d="M -38 -212 Q -44 -172 -31 -136 L 31 -136 Q 44 -172 38 -212 Q 0 -224 -38 -212 Z" fill={skin} />
        <path d="M -36 -210 L 28 -142" stroke={P(c.sash)} strokeWidth={11} strokeLinecap="round" />
        <rect x={-33} y={-146} width={66} height={11} rx={3} fill={gold} />
        <path d="M -20 -213 Q 0 -184 20 -213" stroke={gold} strokeWidth={4} fill="none" />
        <path d="M -26 -213 Q 0 -168 26 -213" stroke={gold} strokeWidth={2.5} fill="none" opacity={0.8} />
        <circle cx={0} cy={-180} r={4} fill={P("#C1121F")} />
        {/* arms */}
        <Arm sx={-38} sy={-206} angle={armL} skin={skin} side={1} />
        <Arm sx={38} sy={-206} angle={armR} skin={skin} side={-1} />
        {/* neck & head */}
        <rect x={-8} y={-232} width={16} height={22} fill={skin} />
        <ellipse cx={0} cy={-252} rx={21} ry={25} fill={skin} />
        {!silhouette && (
          <g>
            <path d="M -11 -255 Q -7 -251 -3 -255 M 3 -255 Q 7 -251 11 -255" stroke="#1A120C" strokeWidth={2} fill="none" />
            <path d="M -6 -239 Q 0 -235 6 -239" stroke="#5A1E14" strokeWidth={2} fill="none" />
            {c.key === "rama" || c.key === "lakshmana" || c.key === "bharata" || c.key === "shatrughna" ? (
              <path d="M -4 -272 L -3 -262 Q 0 -259 3 -262 L 4 -272" stroke="#FFFFFF" strokeWidth={1.6} fill="none" />
            ) : null}
            <path d="M 0 -270 L 0 -262" stroke="#D7263D" strokeWidth={2} />
            <circle cx={-21} cy={-248} r={3} fill={GOLD} />
            <circle cx={21} cy={-248} r={3} fill={GOLD} />
          </g>
        )}
        {headwear()}
      </g>
      {/* name label */}
      {label > 0.01 && (
        <g transform={`scale(${flip ? -1 : 1} 1) translate(${labelDx} 0)`} opacity={label}>
          <text
            x={0}
            y={-392}
            textAnchor="middle"
            fontFamily={TAMIL}
            fontWeight={700}
            fontSize={28}
            fill={GOLD_SOFT}
            stroke="rgba(0,0,0,0.55)"
            strokeWidth={5}
            paintOrder="stroke"
          >
            {c.tamil}
          </text>
          <text
            x={0}
            y={-366}
            textAnchor="middle"
            fontFamily={SANS}
            fontWeight={600}
            fontSize={17}
            letterSpacing={2}
            fill="#FFFFFF"
            opacity={0.8}
            stroke="rgba(0,0,0,0.5)"
            strokeWidth={4}
            paintOrder="stroke"
          >
            {c.english.toUpperCase()}
          </text>
        </g>
      )}
    </g>
  );
};
