/**
 * கம்பராமாயணம் — யுத்த காண்டம் (வீடணன் அடைக்கலப் படலம்) — கம்பர்
 * 12th Std Tamil · Unit 3 · Memory poem
 *
 * ─────────────────────────────────────────────────────────────────────────────
 *  HOW TO ADJUST THE SYNC
 *  1. `npm run dev` → open the KambaLyricVideo composition in Remotion Studio.
 *  2. Scrub to where a line is actually sung and read the time (seconds) in the
 *     timeline. Change that cue's `start` / `end` below and save — the Studio
 *     hot-reloads instantly.
 *  Every time is in SECONDS from the start of the audio file.
 *  The scenes (Brothers → Embrace → Legacy) are chosen automatically from the
 *  line numbers, so only the numbers below ever need editing.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const AUDIO_FILE = "12th Std (Unit 3 - High Search).mp3";
export const FPS = 30;
/** Length of the mp3 (82.03 s). */
export const AUDIO_DURATION_SEC = 82.04;

export type Line = {
  /** 1-based line number of the poem */
  n: number;
  tamil: string;
  english: string;
};

/** The 8 lines of the poem, exactly as printed in the textbook. */
export const LINES: Line[] = [
  { n: 1, tamil: "குகனோடும் ஐவர் ஆனேம்", english: "Together with Guhan, we became five brothers" },
  { n: 2, tamil: "முன்பு; பின் குன்று சூழ்வான்", english: "earlier; then with Sugreeva, son of the Sun who circles the mountains," },
  { n: 3, tamil: "மகனொடும் அறுவர் ஆனோம்;", english: "we became six brothers;" },
  { n: 4, tamil: "எம்முழை அன்பின் வந்த", english: "O noble one who has come to us with deep, pure love!" },
  { n: 5, tamil: "அகன் அமர் காதல் ஐய!", english: "With heartfelt affection," },
  { n: 6, tamil: "நின்னொடும் எழுவர் ஆனோம்;", english: "together with you, we have now become seven brothers;" },
  { n: 7, tamil: "புகல் அருங் கானம் தந்து", english: "by sending me to this dense, unreachable forest," },
  { n: 8, tamil: "புதல்வரால் பொலிந்தான் நுந்தை.", english: "your father (Dasharatha) has truly flourished with even more noble sons!" },
];

export type Section = "Verse" | "Repeat" | "Hook";

export type Cue = {
  /** which poem line (1–8) is sung */
  line: number;
  /** seconds */
  start: number;
  /** seconds */
  end: number;
  section: Section;
};

/**
 * The song sings the poem twice, then repeats the last line as a hook.
 * Times below were measured from the vocal track (word-level alignment).
 */
export const CUES: Cue[] = [
  // ── First singing ──────────────────────────────────────────────
  { line: 1, start: 21.38, end: 24.18, section: "Verse" },
  { line: 2, start: 24.18, end: 27.14, section: "Verse" },
  { line: 3, start: 27.14, end: 29.16, section: "Verse" },
  { line: 4, start: 29.16, end: 31.24, section: "Verse" },
  { line: 5, start: 31.24, end: 33.58, section: "Verse" },
  { line: 6, start: 33.58, end: 37.26, section: "Verse" },
  { line: 7, start: 37.26, end: 39.44, section: "Verse" },
  { line: 8, start: 39.44, end: 44.6, section: "Verse" },
  // ── Second singing ─────────────────────────────────────────────
  { line: 1, start: 45.44, end: 48.94, section: "Repeat" },
  { line: 2, start: 48.94, end: 51.78, section: "Repeat" },
  { line: 3, start: 51.78, end: 53.16, section: "Repeat" },
  { line: 4, start: 53.16, end: 55.88, section: "Repeat" },
  { line: 5, start: 55.88, end: 58.26, section: "Repeat" },
  { line: 6, start: 58.26, end: 61.6, section: "Repeat" },
  { line: 7, start: 62.34, end: 64.1, section: "Repeat" },
  { line: 8, start: 64.1, end: 66.8, section: "Repeat" },
  // ── Hook (last line once more) ─────────────────────────────────
  { line: 8, start: 67.96, end: 70.8, section: "Hook" },
];

/** When the revision recap card (all 8 lines) takes over, in seconds. */
export const RECAP_START = 71.2;

export const lineOf = (n: number): Line => LINES[n - 1];
