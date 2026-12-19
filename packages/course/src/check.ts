/* Checks content against the format in schema.ts, in plain words, so a lesson typed on the console can never reach a
   learner broken. Every problem has a path (`steps[3].options[1]`) the editor uses to point at the field. Errors stop
   a save; warnings are shown but allowed. Unknown fields are errors too, so a typo in a field name can't pass silently.
   The same checks run in the browser (as you type), in the console's save action, and in the learner app on what it
   reads, so the three can never disagree. */
import {
  GLYPHS, GUIDE_ICONS, MOODS, PARTS, PHASES, PICS, SCENES, STOP_KINDS, PROLOGUE, exercises,
  type Lesson, type PropSpec, type SceneId, type Step, type UniverseInfo,
} from './schema.ts';

export type Problem = { path: string; message: string; level: 'error' | 'warn' };
export type Checked<T> = { value: T | null; problems: Problem[] };

/** Lesson ids: the address and the progress key. */
export const LESSON_ID_RE = /^[a-z0-9][a-z0-9-]{2,59}$/;
export const COLOUR_RE = /^#[0-9a-fA-F]{6}$/;
/** The gap in a fill-the-gap sentence. */
export const GAP = '___';

/** Text limits, so nothing typed can break a layout. */
export const LIMITS = {
  title: 80, note: 160, ring: 300, say: 500, hint: 80, ask: 200, option: 80, why: 400, blank: 200, label: 60, bin: 30, end: 30,
  part: 30, world: 40, hook: 100, guideTitle: 50, guideNote: 200, myth: 240,
  recapSay: 120, steps: 40, beats: 8, recap: [2, 4], options: [2, 4], orderItems: [2, 6], sortItems: [2, 10], guide: 6,
} as const;

type Rec = Record<string, unknown>;
const isRec = (v: unknown): v is Rec => !!v && typeof v === 'object' && !Array.isArray(v);
const has = <T extends string>(list: readonly T[], v: unknown): v is T => typeof v === 'string' && (list as readonly string[]).includes(v);

class Report {
  problems: Problem[] = [];
  err(path: string, message: string) { this.problems.push({ path, message, level: 'error' }); }
  warn(path: string, message: string) { this.problems.push({ path, message, level: 'warn' }); }
  get ok() { return !this.problems.some(p => p.level === 'error'); }

  /** only these keys */
  keys(o: Rec, path: string, allowed: readonly string[]) {
    for (const k of Object.keys(o)) if (!allowed.includes(k)) this.err(join(path, k), `“${k}” isn’t a field here (allowed: ${allowed.join(', ')}).`);
  }
  /** required text, trimmed, 1..max characters */
  text(o: Rec, key: string, path: string, max: number, what: string) {
    const v = o[key], p = join(path, key);
    if (typeof v !== 'string' || !v.trim()) { this.err(p, `Add ${what}.`); return; }
    if (v !== v.trim()) this.warn(p, `${cap(what)} starts or ends with spaces.`);
    if (v.length > max) this.err(p, `${cap(what)} is too long (${v.length} characters; at most ${max}).`);
  }
  /** optional text: absent, or as text() */
  optText(o: Rec, key: string, path: string, max: number, what: string) {
    if (o[key] === undefined) return;
    this.text(o, key, path, max, what);
  }
  optBool(o: Rec, key: string, path: string) {
    if (o[key] !== undefined && typeof o[key] !== 'boolean') this.err(join(path, key), `“${key}” must be true or false.`);
  }
  optOne<T extends string>(o: Rec, key: string, path: string, list: readonly T[], what: string) {
    if (o[key] !== undefined && !has(list, o[key])) this.err(join(path, key), `${cap(what)} must be one of: ${list.join(', ')}.`);
  }
}

const join = (path: string, key: string | number) => (typeof key === 'number' ? `${path}[${key}]` : path ? `${path}.${key}` : key);
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/* ---------------------------------------------------------------- scene props */

function checkProps(r: Report, scene: SceneId, props: unknown, path: string) {
  if (props === undefined) return;
  if (!isRec(props)) { r.err(path, 'Scene settings must be an object { … }.'); return; }
  const spec = SCENES[scene].props as Readonly<Record<string, PropSpec>>;
  for (const [k, v] of Object.entries(props)) {
    const p = join(path, k), s = spec[k];
    if (!s) { r.err(p, Object.keys(spec).length ? `The ${SCENES[scene].label} scene has no “${k}” setting (it has: ${Object.keys(spec).join(', ')}).` : `The ${SCENES[scene].label} scene has no settings.`); continue; }
    if (s.type === 'bool' && typeof v !== 'boolean') r.err(p, `“${k}” must be true or false.`);
    if (s.type === 'int' && !(Number.isInteger(v) && (v as number) >= s.min && (v as number) <= s.max)) r.err(p, `“${k}” must be a whole number from ${s.min} to ${s.max}.`);
    if (s.type === 'enum' && !has(s.options, v)) r.err(p, `“${k}” must be one of: ${s.options.join(', ')}.`);
    if (s.type === 'pattern' && !(typeof v === 'string' && new RegExp(s.pattern).test(v))) r.err(p, `“${k}” doesn’t look right (like “${s.example}”).`);
  }
}

/** scene + props, when present: returns the scene id if it is a known one */
function checkScene(r: Report, o: Rec, path: string, required: boolean): SceneId | null {
  const v = o.scene;
  if (v === undefined) {
    if (required) r.err(join(path, 'scene'), 'Choose a scene.');
    if (o.props !== undefined) r.err(join(path, 'props'), 'Scene settings need a scene.');
    return null;
  }
  if (typeof v !== 'string' || !(v in SCENES)) { r.err(join(path, 'scene'), `Unknown scene “${String(v)}”.`); return null; }
  checkProps(r, v as SceneId, o.props, join(path, 'props'));
  return v as SceneId;
}

/* ---------------------------------------------------------------- steps */

const COMMON = ['kind', 'phase', 'mood'];
const FIELDS: Record<Step['kind'], readonly string[]> = {
  teach: [...COMMON, 'say', 'scene', 'props', 'beats', 'task', 'after', 'afterMood', 'hint'],
  do: [...COMMON, 'say', 'scene', 'props', 'after', 'hint'],
  check: [...COMMON, 'ask', 'options', 'answer', 'why', 'pics', 'scene', 'props', 'tapScene', 'blank', 'art'],
  order: [...COMMON, 'ask', 'items', 'show', 'low', 'high', 'why'],
  sort: [...COMMON, 'ask', 'bins', 'items', 'why'],
};

function checkStep(r: Report, s: unknown, path: string) {
  if (!isRec(s)) { r.err(path, 'A step must be an object { … }.'); return; }
  const kind = s.kind;
  if (!has(['teach', 'do', 'check', 'order', 'sort'] as const, kind)) { r.err(join(path, 'kind'), 'Step kind must be teach, do, check, order or sort.'); return; }
  r.keys(s, path, FIELDS[kind]);
  r.optOne(s, 'mood', path, MOODS, 'Max’s mood');
  const phase = join(path, 'phase');
  if (kind === 'teach') {
    if (!has(PHASES, s.phase)) r.err(phase, `Phase must be one of: ${PHASES.join(', ')}.`);
  } else if (s.phase !== (kind === 'do' ? 'do' : 'check')) r.err(phase, `A ${kind} step’s phase is “${kind === 'do' ? 'do' : 'check'}”.`);

  switch (kind) {
    case 'teach': {
      r.text(s, 'say', path, LIMITS.say, 'what Max says');
      r.optBool(s, 'task', path);
      const scene = checkScene(r, s, path, s.task === true || s.beats !== undefined);
      if (s.beats !== undefined) checkBeats(r, s.beats, join(path, 'beats'));
      if (s.task === true) {
        r.text(s, 'after', path, LIMITS.say, 'what Max says once the task is done');
        r.optText(s, 'hint', path, LIMITS.hint, 'the hint');
        if (scene && (SCENES[scene].props as Rec).still !== undefined && (s.props as Rec | undefined)?.still === true)
          r.err(join(path, 'task'), 'A still picture has no task to do: turn off “still” or the task.');
      } else {
        for (const k of ['after', 'afterMood', 'hint']) if (s[k] !== undefined) r.warn(join(path, k), `“${k}” is only used when the step has a task.`);
      }
      r.optOne(s, 'afterMood', path, MOODS, 'Max’s mood after the task');
      break;
    }
    case 'do':
      r.text(s, 'say', path, LIMITS.say, 'what Max says');
      checkScene(r, s, path, true);
      r.text(s, 'after', path, LIMITS.say, 'what Max says once the task is done');
      r.optText(s, 'hint', path, LIMITS.hint, 'the hint');
      break;
    case 'check': checkCheck(r, s, path); break;
    case 'order': checkOrder(r, s, path); break;
    case 'sort': checkSort(r, s, path); break;
  }
}

/** a told scene's beats: 1 to LIMITS.beats lines, each { say, mood? } */
function checkBeats(r: Report, beats: unknown, path: string) {
  if (!Array.isArray(beats) || !beats.length) { r.err(path, 'Beats must be a list of one or more lines.'); return; }
  if (beats.length > LIMITS.beats) r.err(path, `A scene is told in at most ${LIMITS.beats} beats (this one has ${beats.length}).`);
  beats.forEach((b, i) => {
    const p = join(path, i);
    if (!isRec(b)) { r.err(p, 'Each beat is { "say": …, "mood"?: … }.'); return; }
    r.keys(b, p, ['say', 'mood']);
    r.text(b, 'say', p, LIMITS.say, `what Max says in beat ${i + 1}`);
    r.optOne(b, 'mood', p, MOODS, 'Max’s mood');
  });
}

function checkCheck(r: Report, s: Rec, path: string) {
  r.text(s, 'ask', path, LIMITS.ask, 'the question');
  r.text(s, 'why', path, LIMITS.why, 'why the answer is right');
  const opts = s.options;
  let n = 0;
  if (!Array.isArray(opts)) r.err(join(path, 'options'), 'Add the options.');
  else {
    n = opts.length;
    const [lo, hi] = LIMITS.options;
    if (n < lo || n > hi) r.err(join(path, 'options'), `Give ${lo} to ${hi} options (there are ${n}).`);
    const seen = new Set<string>();
    opts.forEach((o, i) => {
      const p = join(join(path, 'options'), i);
      if (typeof o !== 'string' || !o.trim()) r.err(p, `Option ${i + 1} is empty.`);
      else {
        if (o.length > LIMITS.option) r.err(p, `Option ${i + 1} is too long (at most ${LIMITS.option} characters).`);
        if (seen.has(o.trim().toLowerCase())) r.err(p, `Option ${i + 1} is the same as another option.`);
        seen.add(o.trim().toLowerCase());
      }
    });
  }
  if (!(Number.isInteger(s.answer) && (s.answer as number) >= 0 && (s.answer as number) < Math.max(n, 1)))
    r.err(join(path, 'answer'), 'Mark which option is right.');

  r.optBool(s, 'tapScene', path);
  const tap = s.tapScene === true;
  const scene = checkScene(r, s, path, tap);
  const ways = [tap && 'tap the scene', s.pics !== undefined && 'pictures', s.blank !== undefined && 'fill the gap'].filter(Boolean);
  if (ways.length > 1) r.err(path, `A question is answered one way: choose one of ${ways.join(', ')}.`);

  if (s.pics !== undefined) {
    if (!Array.isArray(s.pics) || s.pics.length !== n) r.err(join(path, 'pics'), 'Give one picture for each option.');
    else s.pics.forEach((p, i) => { if (!has(PICS, p)) r.err(join(join(path, 'pics'), i), `Choose a picture for option ${i + 1}.`); });
  }
  if (s.blank !== undefined) {
    r.text(s, 'blank', path, LIMITS.blank, 'the sentence');
    if (typeof s.blank === 'string' && s.blank.split(GAP).length !== 2) r.err(join(path, 'blank'), `The sentence needs exactly one gap, written ${GAP}.`);
  }
  if (s.art !== undefined) {
    if (!has(PICS, s.art)) r.err(join(path, 'art'), 'Choose a picture.');
    if (s.blank === undefined) r.warn(join(path, 'art'), 'The picture is only shown beside a fill-the-gap sentence.');
  }
  if (tap && scene) {
    const props = (isRec(s.props) ? s.props : {}) as Rec;
    if (!(SCENES[scene] as { answerable?: boolean }).answerable) r.err(join(path, 'scene'), `The ${SCENES[scene].label} scene can’t be tapped to answer.`);
    if (scene === 'stack') {
      if (props.mode !== 'quiz') r.err(join(join(path, 'props'), 'mode'), 'To answer by tapping the stack, set its mode to quiz.');
      if (typeof props.start === 'string' && props.start.length !== n) r.err(join(join(path, 'props'), 'start'), `Each cell is an option: give ${n} starting cells, one per option.`);
    }
    if (scene === 'cutaway') for (const k of ['plus', 'minus'])
      if (props[k] !== undefined && (props[k] as number) >= n) r.err(join(join(path, 'props'), k), `“${k}” points past the last option.`);
  }
}

function checkOrder(r: Report, s: Rec, path: string) {
  r.text(s, 'ask', path, LIMITS.ask, 'the question');
  r.text(s, 'why', path, LIMITS.why, 'why that order is right');
  r.text(s, 'low', path, LIMITS.end, 'a name for the first end (like “Weakest”)');
  r.text(s, 'high', path, LIMITS.end, 'a name for the last end (like “Strongest”)');
  const items = s.items;
  let n = 0;
  if (!Array.isArray(items)) r.err(join(path, 'items'), 'Add the things to put in order.');
  else {
    n = items.length;
    const [lo, hi] = LIMITS.orderItems;
    if (n < lo || n > hi) r.err(join(path, 'items'), `Give ${lo} to ${hi} things to order (there are ${n}).`);
    items.forEach((it, i) => {
      const p = join(join(path, 'items'), i);
      if (!isRec(it)) { r.err(p, 'Each thing is { "label": …, "pic"?: … }.'); return; }
      r.keys(it, p, ['label', 'pic']);
      r.text(it, 'label', p, LIMITS.label, `a label for thing ${i + 1}`);
      if (it.pic !== undefined && !has(PICS, it.pic)) r.err(join(p, 'pic'), 'Choose a picture.');
    });
  }
  const show = s.show;
  const perm = Array.isArray(show) && show.length === n && [...show].sort((a, b) => a - b).every((v, i) => v === i);
  if (!perm) r.err(join(path, 'show'), 'The shuffled order must list every thing exactly once.');
  else if ((show as number[]).every((v, i) => v === i)) r.err(join(path, 'show'), 'The things start already in the right order: shuffle them.');
}

function checkSort(r: Report, s: Rec, path: string) {
  r.text(s, 'ask', path, LIMITS.ask, 'the question');
  r.text(s, 'why', path, LIMITS.why, 'why they sort that way');
  const bins = s.bins;
  if (!Array.isArray(bins) || bins.length !== 2) r.err(join(path, 'bins'), 'Name the two bins.');
  else bins.forEach((b, i) => {
    if (typeof b !== 'string' || !b.trim()) r.err(join(join(path, 'bins'), i), `Name bin ${i + 1}.`);
    else if (b.length > LIMITS.bin) r.err(join(join(path, 'bins'), i), `Bin ${i + 1}’s name is too long (at most ${LIMITS.bin} characters).`);
  });
  const items = s.items;
  if (!Array.isArray(items)) { r.err(join(path, 'items'), 'Add the cards to sort.'); return; }
  const [lo, hi] = LIMITS.sortItems;
  if (items.length < lo || items.length > hi) r.err(join(path, 'items'), `Give ${lo} to ${hi} cards (there are ${items.length}).`);
  items.forEach((it, i) => {
    const p = join(join(path, 'items'), i);
    if (!isRec(it)) { r.err(p, 'Each card is { "label": …, "bin": 0 or 1 }.'); return; }
    r.keys(it, p, ['label', 'bin']);
    r.text(it, 'label', p, LIMITS.label, `a label for card ${i + 1}`);
    if (it.bin !== 0 && it.bin !== 1) r.err(join(p, 'bin'), `Choose which bin card ${i + 1} goes in.`);
  });
  const used = new Set(items.map(it => (isRec(it) ? it.bin : null)));
  if (items.length >= lo && !(used.has(0) && used.has(1))) r.warn(join(path, 'items'), 'Every card goes in the same bin.');
}

/* ---------------------------------------------------------------- lessons */

const LESSON_FIELDS = ['id', 'universe', 'kind', 'title', 'note', 'glyph', 'parts', 'ring', 'steps', 'recap'] as const;

/** Sentences in a line of text (a decimal point like 1.5 doesn't end one). */
export const sentences = (s: string) => s.replace(/(\d)\.(\d)/g, '$1$2').trim().split(/(?<=[.!?…])\s+/).filter(Boolean).length;

/** Checks a whole lesson. `value` is the lesson when there are no errors. */
export function checkLesson(raw: unknown): Checked<Lesson> {
  const r = new Report();
  if (!isRec(raw)) { r.err('', 'A lesson must be an object { … }.'); return { value: null, problems: r.problems }; }
  r.keys(raw, '', LESSON_FIELDS);
  if (typeof raw.id !== 'string' || !LESSON_ID_RE.test(raw.id)) r.err('id', 'The address must be 3–60 lowercase letters, numbers or dashes, like volts-push.');
  else if (raw.id === PROLOGUE.id) r.err('id', `“${PROLOGUE.id}” is the onboarding’s lesson.`);
  if (!(Number.isInteger(raw.universe) && (raw.universe as number) >= 0)) r.err('universe', 'Choose the universe.');
  if (!has(STOP_KINDS, raw.kind)) r.err('kind', 'Choose lesson or project.');
  r.text(raw, 'title', '', LIMITS.title, 'a title');
  r.text(raw, 'note', '', LIMITS.note, 'a one-line note for the map');
  r.text(raw, 'ring', '', LIMITS.ring, raw.kind === 'project' ? 'what Max says when the universe is complete' : 'what Max says when the ring lights');
  if (!has(GLYPHS, raw.glyph)) r.err('glyph', 'Choose the stop’s picture.');
  if (!Array.isArray(raw.parts)) r.err('parts', 'Parts must be a list (it can be empty).');
  else {
    raw.parts.forEach((p, i) => { if (!has(PARTS, p)) r.err(join('parts', i), `Parts can be: ${PARTS.join(', ')}.`); });
    if (new Set(raw.parts).size !== raw.parts.length) r.err('parts', 'A part is listed twice.');
  }

  const steps = raw.steps;
  if (!Array.isArray(steps) || !steps.length) r.err('steps', 'Add at least one step.');
  else {
    if (steps.length > LIMITS.steps) r.err('steps', `A lesson has at most ${LIMITS.steps} steps (this one has ${steps.length}).`);
    steps.forEach((s, i) => checkStep(r, s, join('steps', i)));
    if (r.ok) {
      const list = steps as Step[];
      if (!exercises(list)) r.err('steps', 'Add at least one exercise (a do, check, order or sort step): XP and accuracy come from them.');
      // Meet, Play, Do, Check, in that order: Max teaches before he asks
      let at = 0;
      list.forEach((s, i) => {
        const k = PHASES.indexOf(s.phase);
        if (k < at) r.warn(join(join('steps', i), 'phase'), `This ${s.phase} step comes after a ${PHASES[at]} step: lessons go Meet, Play, Do, Check, then Next.`);
        at = Math.max(at, k);
      });
      if (list[0].kind !== 'teach') r.warn(join('steps', 0), 'Lessons start with Max teaching, before anything is asked.');
    }
  }
  if (raw.recap !== undefined) checkRecap(r, raw.recap);
  return { value: r.ok ? (raw as unknown as Lesson) : null, problems: r.problems };
}

/** The recap: two to four points, each a short sentence (one is best, never more than two) and a picture. */
function checkRecap(r: Report, recap: unknown) {
  if (!Array.isArray(recap)) { r.err('recap', 'The recap must be a list of points.'); return; }
  if (!recap.length) return;
  const [lo, hi] = LIMITS.recap;
  if (recap.length < lo || recap.length > hi) r.err('recap', `A recap has ${lo} to ${hi} points (this one has ${recap.length}).`);
  recap.forEach((pt, i) => {
    const path = join('recap', i);
    if (!isRec(pt)) { r.err(path, 'A recap point must be an object { say, pic }.'); return; }
    r.keys(pt, path, ['say', 'pic']);
    r.text(pt, 'say', path, LIMITS.recapSay, 'the point');
    if (typeof pt.say === 'string' && sentences(pt.say) > 2) r.err(join(path, 'say'), 'Keep a recap point to one sentence (two at most).');
    if (!has(PICS, pt.pic)) r.err(join(path, 'pic'), 'Choose the point’s picture.');
  });
}

/* ---------------------------------------------------------------- universes */

const UNIVERSE_FIELDS = ['n', 'part', 'world', 'hook', 'theme', 'guide', 'myth', 'published'] as const;

/** Checks a universe. A published one needs its hook, field guide and myth; a planned one only its name and colour. */
export function checkUniverse(raw: unknown): Checked<UniverseInfo> {
  const r = new Report();
  if (!isRec(raw)) { r.err('', 'A universe must be an object { … }.'); return { value: null, problems: r.problems }; }
  r.keys(raw, '', UNIVERSE_FIELDS);
  const pub = raw.published === true;
  if (typeof raw.published !== 'boolean') r.err('published', '“published” must be true or false.');
  if (!(Number.isInteger(raw.n) && (raw.n as number) >= 0 && (raw.n as number) <= 99)) r.err('n', 'The universe number must be from 0 to 99.');
  r.text(raw, 'part', '', LIMITS.part, 'the part it is about');
  r.text(raw, 'world', '', LIMITS.world, 'the world’s name');
  if (typeof raw.hook !== 'string') r.err('hook', 'The hook must be text.');
  else if (raw.hook.length > LIMITS.hook) r.err('hook', `The hook is too long (at most ${LIMITS.hook} characters).`);
  else if (pub && !raw.hook.trim()) r.err('hook', 'Add a hook: one line on what this world is about.');

  const t = raw.theme;
  if (!isRec(t)) r.err('theme', 'Choose the colours.');
  else {
    r.keys(t, 'theme', ['c', 'dk', 'c2', 'ink', 'day']);
    for (const [k, what] of [['c', 'main colour'], ['dk', 'dark edge'], ['c2', 'second colour'], ['ink', 'text colour']] as const)
      if (typeof t[k] !== 'string' || !COLOUR_RE.test(t[k] as string)) r.err(`theme.${k}`, `The ${what} must be a colour like #f7c948.`);
    r.optBool(t, 'day', 'theme');
    if (typeof t.c === 'string' && typeof t.ink === 'string' && COLOUR_RE.test(t.c) && COLOUR_RE.test(t.ink) && contrast(t.c, t.ink) < 4.5)
      r.warn('theme.ink', `Text in this colour is hard to read on the main colour (contrast ${contrast(t.c, t.ink).toFixed(1)}:1; aim for 4.5:1).`);
  }

  const g = raw.guide;
  if (!Array.isArray(g)) r.err('guide', 'The field guide must be a list.');
  else {
    if (g.length > LIMITS.guide) r.err('guide', `The field guide has at most ${LIMITS.guide} ideas.`);
    if (pub && !g.length) r.err('guide', 'Add the field guide’s ideas (four is best).');
    g.forEach((it, i) => {
      const p = join('guide', i);
      if (!isRec(it)) { r.err(p, 'Each idea is { "icon", "title", "note" }.'); return; }
      r.keys(it, p, ['icon', 'title', 'note']);
      if (!has(GUIDE_ICONS, it.icon)) r.err(join(p, 'icon'), 'Choose an icon.');
      r.text(it, 'title', p, LIMITS.guideTitle, `idea ${i + 1}’s title`);
      r.text(it, 'note', p, LIMITS.guideNote, `idea ${i + 1}’s note`);
    });
  }

  const m = raw.myth;
  if (!isRec(m)) r.err('myth', 'The myth must be { "wrong", "right" }.');
  else {
    r.keys(m, 'myth', ['wrong', 'right']);
    for (const k of ['wrong', 'right'] as const) {
      if (typeof m[k] !== 'string') r.err(`myth.${k}`, 'Must be text.');
      else if ((m[k] as string).length > LIMITS.myth) r.err(`myth.${k}`, `Too long (at most ${LIMITS.myth} characters).`);
      else if (pub && !(m[k] as string).trim()) r.err(`myth.${k}`, k === 'wrong' ? 'Add the wrong idea this world fixes.' : 'Add the truth.');
    }
  }
  return { value: r.ok ? (raw as unknown as UniverseInfo) : null, problems: r.problems };
}

/* ---------------------------------------------------------------- colour */

const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** WCAG contrast ratio of two #rrggbb colours. */
export const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

/** Turns a problem list into one line for an error message. */
export const describe = (problems: Problem[]) =>
  problems.filter(p => p.level === 'error').map(p => (p.path ? `${p.path}: ${p.message}` : p.message)).join(' · ');
