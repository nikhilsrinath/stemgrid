# Guest onboarding with Max: design

Date: 4 Dec 2026. Source: `Duolingo_Onboarding_Teardown.pdf` (structure and psychology, not Duolingo's look).

## Intent

A new visitor builds a real circuit that works before we ask for an email. "Get started" opens `/start`: Max says
hi, asks a few tap-only questions, teaches four parts, and then the learner builds the most basic circuit there is
(a 9 V battery, a resistor and an LED on a breadboard) and the LED lights up, run by the real solver. Then come
rewards (XP, Maker level, a 1-day streak, a streak goal) and, last, "Save your progress".

## Decisions

- **White theme.** White page, zinc text, StemGrid red for the main button, green/red only for right/wrong.
  Plus Jakarta Sans, as on the landing page.
- **One decision per screen**, the button always bottom-right, grey until something is chosen. Number keys pick
  options, Enter continues. No typing at all.
- **Max is the voice.** Every line is a speech bubble from Max, typed out while his mouth moves. One canvas for Max
  stays mounted through the whole flow and glides between places (big in the middle, small beside the question,
  popping up from the bottom mid-lesson), so he never reloads or jumps.
- **3D**: a new bundle `public/mascot/onboard.js` from `packages/mascot/source/onboard.js`, with its own three.js
  (like `stage.js`). It holds two scenes that share one WebGL renderer (`shared.js`):
  - `guide(canvas)`: Max on his own, for the whole flow (emotions, talking, hops, celebrations).
  - `bench(canvas)`: the first build. The breadboard and real parts from `@stemgrid/parts`, run every frame by
    `@stemgrid/circuit`, with Max beside the board reacting. One three.js for Max and the parts.
- **The task**: the battery, the red wire and the 470 Ω resistor are already on the board. The learner (1) drags
  the LED into its glowing spot, long leg to +, and (2) taps two glowing holes to add the black wire that closes
  the loop. The LED lights (about 15 mA). Then, optional: "What if there's no resistor?" swaps it for a wire and
  the LED pops, so the resistor's job is felt, not told. "Fix it" puts it back.
- **Lesson before the build**: four parts (battery, LED, resistor, wire), five exercises in three formats
  (pick the picture, match the pairs, pick the meaning). The pictures are real renders of the parts, made once in
  the browser by the bench's renderer.
- **Left out on purpose**: browser notifications (many users are children; no push service yet), gems and quests
  (gimmicks we don't need yet), hearts (no punishment for a beginner), a "find my level" test (we don't have an
  adaptive test; we ask how much they know and say what we'll do, honestly). No pricing anywhere.
- **Children**: the guest flow collects no personal data (an age band only, no name). Streak copy encourages, never
  guilts.

## Where the data lives

| What | Guest (no account) | Signed in |
|---|---|---|
| Answers (goal, role, age band, how they heard, experience) | `localStorage['sg:learner']` | `learner_progress.answers` (jsonb) |
| XP, Maker level | same object | `learner_progress.xp`, `.level` |
| Streak (count, best, last active day, goal, recent days) | same object | `learner_progress.streak_*`, `.active_days` |
| Lessons done (accuracy, XP, when), parts learned | same object | `learner_progress.lessons` (jsonb), `.parts` |

- `src/lib/learner.ts` is the one module that reads and writes the guest object (versioned, `v: 1`) and holds the
  rules (XP per lesson, levels, streak days in the learner's local date).
- `learner_progress` (migration `20261204100000_learner_progress.sql`): one row per user, RLS owner-only, like
  every other table.
- Saving: "Create a free account" goes to `/signup?next=/start/saved`. After sign-up (and `/onboarding`, which now
  pre-picks the role from the guest answers), `/start/saved` sends the guest object to a server action that merges
  it into the user's row (the larger XP, the longer streak, lessons joined), then clears the guest copy and goes to
  the learner's home.
- A guest who finishes and comes back to `/start` sees their progress, not the questions again.

## Flow

1. Hello: "Hi! I'm Max." / "Let's build your first circuit together!" (two Continue taps)
2. What do you want to build? → Who's learning? (→ age band for students) → How did you hear about StemGrid? →
   What you'll be able to do → How much do you know? → "Since you're new…" (personalised)
3. Lesson: which one is the battery / LED / resistor (pictures with names), match the pairs, Max pops up
   ("You're a natural!"), what does this part do?, then the real build.
4. Rewards: Build complete (+XP, accuracy), Maker level 1, 1-day streak, pick a streak goal ("I can do it!").
5. Save: "Create a free account to keep your circuit, XP and streak" / Later → the learner's progress page.
