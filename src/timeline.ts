import { CUES, Cue, FPS, RECAP_START } from "./lyrics";

export type SceneKind = "intro" | "brothers" | "embrace" | "legacy" | "recap";

/** Lines 1–3 → brothers, 4–6 → embrace, 7–8 → legacy */
export const sceneForLine = (line: number): SceneKind =>
  line <= 3 ? "brothers" : line <= 6 ? "embrace" : "legacy";

export type Segment = {
  kind: SceneKind;
  /** seconds */
  start: number;
  end: number;
  /** line number → start second, for the lines sung inside this segment */
  marks: Record<number, number>;
  /** 0 for the first time a scene appears, 1 for the second… */
  pass: number;
};

export const buildSegments = (): Segment[] => {
  const segs: Segment[] = [];
  const first = CUES[0]?.start ?? 0;
  segs.push({ kind: "intro", start: 0, end: first, marks: {}, pass: 0 });
  CUES.forEach((c: Cue) => {
    const kind = sceneForLine(c.line);
    const last = segs[segs.length - 1];
    if (last.kind === kind) {
      if (last.marks[c.line] === undefined) last.marks[c.line] = c.start;
      return;
    }
    last.end = c.start;
    const pass = segs.filter((s) => s.kind === kind).length;
    segs.push({ kind, start: c.start, end: c.end, marks: { [c.line]: c.start }, pass });
  });
  segs[segs.length - 1].end = RECAP_START;
  segs.push({ kind: "recap", start: RECAP_START, end: Infinity, marks: {}, pass: 0 });
  return segs;
};

export const sec = (s: number) => Math.round(s * FPS);

/** Index of the last cue that has started at time t (seconds), or -1. */
export const cueIndexAt = (t: number) => {
  let idx = -1;
  CUES.forEach((c, i) => {
    if (c.start <= t) idx = i;
  });
  return idx;
};
