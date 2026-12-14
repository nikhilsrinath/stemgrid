# Writing and publishing StemGrid lessons (stemgrid.in/guides)

How a `/guides/<slug>` lesson is written, checked and published, including the **daily run** that publishes two a day
(section 4). Every lesson goes out under StemGrid's name and Nikhil Srinath S's, so getting it right matters more than
getting it out: if you are not sure something is true, leave it out.

---

## 1. Truth rules (never break these)

1. **Facts about StemGrid** come only from this repository: `apps/stemgrid/CLAUDE.md`, `apps/stemgrid/src/lib/llms.ts`
   ("Describing StemGrid accurately"), `apps/stemgrid/src/lib/site.ts`, the units in
   `apps/stemgrid/src/content/guides/units.ts` and the app's lessons in `packages/course/content/`. Never invent:
   - numbers of learners, lessons played, schools, teachers or cities
   - prices, plans, discounts or what the subscription will cost (it is not built)
   - partnerships, schools or organisations StemGrid works with, awards, rankings, press or certificates
   - reviews, quotes or testimonials
   - app features that are not built. Name an app universe or lesson only if it is in `packages/course/content/`.
2. **Never call StemGrid "ad-free" and never write "no ads".** Ad slots are planned. "Free to start" is true.
3. **Never aim anything at children's data.** No forms, sign-up asks or "tell us about you" in a lesson. StemGrid is
   for everyone: say "you", not "kids" or "children".
4. **Technical facts** must be standard textbook electronics. Give part values as typical ones ("a red LED needs about
   2 V") and say the part's datasheet wins. A syllabus claim (`ncertRef`, "class 10 boards ask...") needs the NCERT
   textbook in `sources`, and only if that chapter really covers the topic.
5. **Safety first.** Lessons stay at battery and USB voltages. Never give steps that touch mains electricity; any topic
   near it gets a `warning` block. Lithium cells, short circuits and soldering get a `warning` too.
6. **Original writing.** Never copy or closely reword another site, a textbook or a ranking page. No quote longer than
   one short sentence. Never mention or link a competitor's product, other than neutral facts the topic needs.
7. **People.** The author is always Nikhil Srinath S, CEO, StemGrid
   (`https://in.linkedin.com/in/nikhil-srinath`). Add a `reviewer` only when the owner names one; the gate only
   accepts people listed in `KNOWN_PEOPLE` (`apps/stemgrid/scripts/guides/rules.ts`).
8. If you can't check something, **leave it out**. A short correct lesson beats a long wrong one.

## 2. Style

- **Who reads it:** students in classes 6 to 12 in India, and beginners of any age: parents, teachers (including Atal
  Tinkering Labs), college students, hobbyists. Write so a class 6 student follows it and an adult doesn't feel talked
  down to.
- **Max's voice:** friendly, curious, a little playful. Short sentences, active voice, "you". One idea at a time, each
  built on the last. Explain why, not only what. Picture first (an analogy, an activity), then the word for it.
- British spelling (colour, metre, practise as a verb). Units with a space: 9 V, 220 Ω, 20 mA.
- **No en or em dashes**, anywhere in the file (the gate fails on them). Use a comma, colon, full stop or "to"
  ("5 to 10"). No " - " as a dash either.
- No filler or hype: "delve", "in today's world", "unlock the power", "game-changer", "cutting-edge", "seamless",
  "revolutionary", "in conclusion", "it is important to note". No emojis.
- A table for any comparison of three or more things. A `formula` block for any formula.

## 3. Structure (TypeScript, one file per lesson)

Create `apps/stemgrid/src/content/guides/<slug>.ts` exporting `default` a `Guide` (types:
`src/content/guides/types.ts`; the model lesson: `src/content/guides/what-is-a-resistor.ts`), then add it to the
`all` array in `src/content/guides/index.ts`.

| Field | Rule |
|---|---|
| `slug` | the queue entry's `slug`: kebab-case, keyword-led, no dates; the file name |
| `navLabel` | 2 to 5 words |
| `blurb` | one sentence, under 120 characters |
| `title` | 60 characters or fewer, holding the primary keyword's words; the page adds " \| StemGrid" only if it still fits |
| `description` | 140 to 160 characters, holds the primary keyword, says what the reader gets |
| `keywords` | 4 to 8, from the queue entry, primary first; no other lesson may share the primary |
| `h1` | the main question, naturally phrased, holding the primary keyword |
| `answer` | 2 to 4 sentences, 60 words or fewer. The first sentence defines the topic ("An LED is ..."). AI answers quote it |
| `label` | `Lesson · <unit name>` |
| `datePublished` | the day it goes live (00:00 IST), `YYYY-MM-DD` |
| `dateModified` | same as `datePublished` for a new lesson; never earlier |
| `readMinutes` | words ÷ 200, rounded up (2 to 15) |
| `unit`, `lessonNumber`, `unitTotal` | the queue entry's `cluster` and `lesson`; `unitTotal` is the unit's `lessons` in `units.ts` |
| `gradeBand` | who it suits, e.g. "Classes 6 to 8 and beginners" |
| `ncertRef` | optional, only when true (rule 1.4) |
| `facts` | exactly 4 short chips (`label`, `value`) |
| `hook` | `puzzle`: Max's opening line, the question the lesson answers; `wins`: exactly 4 things the reader will be able to do |
| `quiz` | exactly 3 questions, 3 or 4 options each, exactly one `correct: true`, an `explain` each |
| `sections` | 3 to 10, each with a unique kebab-case `id`; numbered `stop`s ("Stop 1 · Watch", "Stop 2 · Play"...) for the activities, plain reading sections between, a last stop `"Finish"` holding the quiz |
| `faqs` | 4 to 6 real questions (start from the queue's questions), answers of 80 words or fewer; no question another lesson already asks |
| `relatedGuides` | 0 to 3 slugs of lessons that **already exist** (the build fails on an unknown one) |
| `sources` | at least 2, https, primary sources: the NCERT textbook chapter, a manufacturer's datasheet, a standards body, an encyclopaedia entry |
| `author` | Nikhil Srinath S, `CEO, StemGrid`, `https://in.linkedin.com/in/nikhil-srinath` |
| `image` | `{ src: '/guides/<slug>/opengraph-image/card', width: 1200, height: 630, alt: '<what the card shows>' }`: the lesson's own share card, drawn by the site. Never a photo of a project |

**Blocks** (any section): `p`, `h3` (optional `id`), `list` (`ordered` optional), `table` (`head` + `rows`, every row
as many cells as the head), `note`, `maxTip`, `warning`, `formula` (`formula` + `legend`), `tryCircuit`,
`colourCode`, `quiz` (exactly one, in the Finish stop), `appPreview`, `inApp`, `unitPath`.

- **`tryCircuit`** is a live activity: one of the app's own lesson scenes, from `SCENES` in
  `packages/course/src/schema.ts`. The queue's `activity` gives the scene and its settings: `loop{tracer=true}` is
  `{ type: 'tryCircuit', preset: 'loop', config: { tracer: true }, ... }`. A scene whose description says "Told" needs
  `beats`, one line per beat in Max's voice; a task scene has none. `kind` is `Watch` (told), `Lab` (dials and
  readings) or `Play` (a task). `text` says in words what the activity shows (15 words or more): readers without
  JavaScript and crawlers get only this.
- **`colourCode`** is the resistor colour code: `build` (make three values) or `read` (one resistor band by band, with
  `beats`).
- **No activity yet?** When the queue's `activity` starts with `needs:` or is `none`, publish the lesson **text-only**:
  teach with `formula`, `table`, `maxTip`, `list` and the unit's `appPreview` instead. Every other lesson must use its
  activity (the gate checks).
- `appPreview`, `inApp` and `unitPath` only for a unit with an app universe (`app` in `units.ts`), naming its real
  lessons from `packages/course/content/`.
- **Inline marks** in any text: `**bold**` and `[label](/path)`. Put **at least 2 links** to other lessons in the body
  (`/guides/<slug>`, or `/guides/<slug>#<section-id>`), once two others exist. Only link pages that exist.

Length: about 900 to 1,800 words. Depth and clarity beat length.

**The gate** (`pnpm validate:guides`, also run by `pnpm build` and on every pull request) checks everything above it
can: lengths, counts, unique ids, table cells, links and related slugs, scene names and settings, quiz shape, dates,
banned words, dashes and claims. `node scripts/validate-guides.ts --rules` lists every rule.

## 4. Daily run (automated, 2 lessons a day, live at 00:00 IST)

Runs every evening at **20:00 IST** for 50 days (100 lessons). The two lessons it writes are dated the **next day**,
and go live by themselves at 00:00 IST on that date: until then their addresses are a 404 and they are listed nowhere.
At 00:05 IST `.github/workflows/guides-release.yml` tells IndexNow about them. Do these steps in order. Stop and
report if one fails; never publish a lesson that failed a check.

1. **Pick the lessons.** In `docs/guides/queue.json` take the first **2** entries with `"status": "todo"` (lowest
   `day` first, `null` last, then file order). Read their `slug`, `title`, `keywords`, `cluster`, `lesson`, `activity`
   and `notes`. If none are left, report that the queue is finished and stop.
2. **Set the date:** `datePublished` = `dateModified` = tomorrow in India: `TZ=Asia/Kolkata date -d tomorrow +%F`.
3. **Check for overlap.** Read the lessons already in `apps/stemgrid/src/content/guides/`. Don't repeat them; link to
   them, and add the new lessons to an older lesson's `relatedGuides` where it helps (then bump that lesson's
   `dateModified` to today in India).
4. **Research** only what you need to be accurate (section 1). Check the queue's questions against what people really
   ask. If you can't reach the web, write only standard textbook knowledge and leave out anything you can't check.
5. **Write** each lesson (section 3) and register it in `src/content/guides/index.ts`.
6. **Check**, in `apps/stemgrid`:
   ```bash
   pnpm install --frozen-lockfile   # if node_modules is missing (from the repo root)
   pnpm validate:guides
   pnpm typecheck
   pnpm lint
   pnpm build
   ```
   Then re-read both files against section 1 and fix anything you can't stand behind.
7. **Update the queue:** set each entry to `"status": "published"` and add `"published": "<the date from step 2>"`.
8. **Open a pull request** (never push to `main`):
   ```bash
   git switch -c guides/<date>
   git add -A apps/stemgrid/src/content/guides docs/guides/queue.json
   git commit -m "Lessons for <date>: <title 1>; <title 2>"   # end with the co-author line the environment gives
   git push -u origin guides/<date>
   gh pr create --base main --title "Lessons for <date>" --body "<the two titles, their /guides URLs, anything flagged>"
   gh pr merge --auto --squash
   ```
   The pull request merges itself once the "learn gate" check passes (it runs the gate, the build and a server check
   of each lesson). Never force-push and never merge by hand.
9. **Report:** the two titles and their `https://stemgrid.in/guides/<slug>` addresses, the pull request link, the
   live date, and anything left out or flagged for a human (for example "LED datasheet value not checked"). If the
   pull request has not merged by 23:30 IST, say so clearly: the lessons will not go live until it does.
