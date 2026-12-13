export const GOLD = "#FFD166";
export const GOLD_DEEP = "#E0A526";
export const GOLD_SOFT = "#FFE9B0";
export const EMERALD = "#0E6B4F";
export const EMERALD_DEEP = "#073D2E";
export const EMERALD_NIGHT = "#04231B";
export const CREAM = "#FFF4DC";
export const MAROON = "#7A1E2C";
export const BRASS = "#C8922E";
export const BRASS_DARK = "#7C5412";
export const INK = "#0B0F0D";

/** Smoothstep clamp helper */
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const ease = (v: number) => {
  const t = clamp01(v);
  return t * t * (3 - 2 * t);
};
