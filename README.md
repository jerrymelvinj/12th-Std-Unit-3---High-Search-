# கம்பராமாயணம் — எழுவர் ஆனோம் · Lyric Video

A 1920×1080, 30 fps educational Tamil lyric video built with Remotion (React + TypeScript), made for the
**12th Std Samacheer Kalvi Tamil memory poem (Unit 3)**:
*கம்பராமாயணம் — யுத்த காண்டம் (வீடணன் அடைக்கலப் படலம்) — கம்பர்*.

It's synced to `public/12th Std (Unit 3 - High Search).mp3`.

## Run

```bash
npm install
npm run dev      # Remotion Studio: preview, scrub and adjust timing
npm run render   # → out/kambaramayanam-ezhuvar-anom.mp4
```

## Adjusting the sync

Every timestamp lives in **`src/lyrics.ts`** (`CUES`, in seconds). Edit a `start`/`end` and the Studio hot-reloads.
The poem is sung twice and then line 8 repeats as a hook. `RECAP_START` sets when the revision card appears.
Each scene is picked from the line number, so changing the times re-times the animation too:

| Time | Scene |
| --- | --- |
| 0 – first line | Intro: a temple archway over the coastal camp at dawn, Kuthuvilakku lamps, the title card and a short context panel |
| Lines 1–3 | The four princes of Ayodhya → Guhan arrives by boat (5) → Sugreeva, son of the Sun, leaps from the hills (6) |
| Lines 4–6 | Vibhishana crosses from Lanka; Rama opens his arms and embraces him, and the family gathers (7) |
| Lines 7–8 | Rama and Lakshmana in the dense forest; golden rays fall on Dasharatha's emblem as the seven sons rise |
| Recap | All 8 lines with their meanings on one revision card |

## Structure

```
src/lyrics.ts              ← lines, meanings, timestamps (edit here)
src/timeline.ts            ← builds the scene segments from the cues
src/Video.tsx              ← audio, scene sequencing and cross-fades
src/components/LyricCard   ← glass karaoke card (gold active line, meaning, dim next line)
src/scenes/*               ← Intro, Brothers, Embrace, Legacy, Recap
src/art/*                  ← SVG landscape, lamps, archway, character figures
```

Fonts are Noto Serif Tamil and Plus Jakarta Sans, both from `@remotion/google-fonts`.
