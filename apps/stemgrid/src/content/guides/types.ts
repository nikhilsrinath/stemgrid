/**
 * The /guides lesson model. A lesson is a list of sections, and each section is a list of blocks. One file per lesson in
 * this folder (src/content/guides/<slug>.ts), registered in index.ts. How to write one: docs/guides/WRITING.md.
 *
 * Text fields support two inline marks and nothing else:
 *   **bold**            -> <strong>
 *   [label](/path)      -> a link (an internal path such as /guides/what-is-a-resistor, or an https:// URL)
 *
 * This file is read by Next.js and by plain Node (scripts/validate-guides.ts), so imports carry their .ts extension.
 */
import type { SceneId, SceneProps } from '@stemgrid/course';

/** A unit of the course (src/content/guides/units.ts), by its id. */
export type UnitId =
  | 'electricity-basics' | 'circuits' | 'resistors' | 'leds' | 'switches-and-buttons' | 'batteries-and-power'
  | 'capacitors' | 'diodes' | 'transistors' | 'sensors' | 'motors-and-servos' | 'buzzers-and-sound'
  | 'microcontrollers' | 'coding-for-electronics' | 'projects-class-6-to-8' | 'projects-class-9-and-10'
  | 'projects-class-11-and-12' | 'science-fair-and-atl' | 'safety';

export type GuideBlock =
  /** A paragraph. */
  | { type: 'p'; text: string }
  /** A small sub-heading inside a section. `id` makes it a jump target in the side nav (kebab-case, unique in the lesson). */
  | { type: 'h3'; text: string; id?: string }
  /** A bulleted (or numbered) list. */
  | { type: 'list'; items: string[]; ordered?: boolean }
  /** A reference table. Every row has as many cells as `head`. */
  | { type: 'table'; caption?: string; head: string[]; rows: string[][] }
  /** A plain aside in a box. */
  | { type: 'note'; text: string }
  /** Max's tip: a friendly aside with Max's head. `title` defaults to "Max's tip". */
  | { type: 'maxTip'; text: string; title?: string }
  /** A safety warning, in red. */
  | { type: 'warning'; text: string; title?: string }
  /** A formula in big type, with what each letter means underneath. */
  | { type: 'formula'; formula: string; legend: string }
  /**
   * A live activity: one of the app's own lesson scenes (SCENES in packages/course/src/schema.ts), with its settings.
   * A scene "told in beats" needs `beats`, one line per beat (Max says each as the reader presses Next). A task scene
   * (one the reader plays) has no beats. `text` is what the activity shows, in words: crawlers and readers without
   * JavaScript get it instead, so it must teach the same thing.
   */
  | { type: 'tryCircuit'; preset: SceneId; config?: SceneProps; title: string; kind: 'Watch' | 'Lab' | 'Play'; beats?: string[]; text: string }
  /** The resistor colour code: `build` is the stripe factory (make three values), `read` reads one resistor band by band. */
  | { type: 'colourCode'; mode: 'build' | 'read'; example?: 'r220' | 'r1k'; title: string; beats?: string[]; text: string }
  /** Where the lesson's 3-question quiz (Guide.quiz) shows. Exactly one per lesson. */
  | { type: 'quiz' }
  /** A phone showing this idea inside the StemGrid app, with a button to open it. */
  | { type: 'appPreview'; title: string; text: string; screen: { label: string; lesson: string } }
  /** One line saying where this idea comes back in the app. */
  | { type: 'inApp'; text: string }
  /** The unit's path: every lesson in the unit, this one marked, and the next one to play. */
  | { type: 'unitPath'; blurb: string; steps: { title: string; note: string }[]; project: { title: string; note: string } };

export type GuideSection = {
  /** URL fragment, kebab-case, unique within the lesson. */
  id: string;
  title: string;
  /** "Stop 1 · Watch": a numbered stop of the lesson. Sections without one are reading sections. */
  stop?: string;
  /** Short name for the side nav (defaults to `title`). */
  navLabel?: string;
  /** One or two sentences under the heading (optional). */
  intro?: string;
  /** One big idea in a banner under the heading (optional). */
  bigIdea?: string;
  blocks: GuideBlock[];
};

export type GuideQuestion = {
  question: string;
  /** 3 or 4 options, exactly one with `correct: true`. */
  options: { text: string; correct?: boolean }[];
  /** Shown after answering: why the right answer is right. */
  explain: string;
};

export type Person = { name: string; role: string; linkedin: string };

export type Guide = {
  /** URL: /guides/<slug>. kebab-case, keyword-led, no dates. Must match the file name. */
  slug: string;
  /** Short name for breadcrumbs, lists and llms.txt (2 to 5 words). */
  navLabel: string;
  /** One sentence for lesson lists, under 120 characters. */
  blurb: string;
  /** <title>, 60 characters or fewer before " | StemGrid" (added only when it still fits). */
  title: string;
  /** Meta description, 140 to 160 characters. */
  description: string;
  /** 4 to 8; the first is the primary keyword. */
  keywords: string[];
  h1: string;
  /** The direct answer under the H1, 2 to 4 sentences, 60 words or fewer; the first sentence defines the topic. */
  answer: string;
  /** Small label above the H1, e.g. "Lesson · Resistors". */
  label: string;
  /** YYYY-MM-DD. The lesson goes live at 00:00 India time (IST) on this date, never before. */
  datePublished: string;
  dateModified: string;
  readMinutes: number;
  unit: UnitId;
  /** Position in the unit, from 1. */
  lessonNumber: number;
  /** How many lessons the unit has in all (from units.ts). */
  unitTotal: number;
  /** Who it suits, e.g. "Classes 6 to 10 and beginners". */
  gradeBand: string;
  /** e.g. "NCERT Class 10 Science, Ch. 11 Electricity". Only when the syllabus really covers the topic. */
  ncertRef?: string;
  /** The four quick-fact chips under the answer. */
  facts: [Fact, Fact, Fact, Fact];
  /** Max's opening line (the puzzle the lesson solves) and the four things the reader comes away with. */
  hook: { puzzle: string; wins: [string, string, string, string] };
  quiz: [GuideQuestion, GuideQuestion, GuideQuestion];
  sections: GuideSection[];
  /** 4 to 6. */
  faqs: { q: string; a: string }[];
  /** Other lesson slugs, linked under "More guides" first. Every one must exist (the build fails otherwise). */
  relatedGuides?: string[];
  /** At least 2, https only. */
  sources: { name: string; url: string }[];
  author: Person;
  reviewer?: Person;
  /** The lesson's picture (1200 x 630 at least): share card and structured data. Never a photo of a project. */
  image: { src: string; width: number; height: number; alt: string };
};

export type Fact = { label: string; value: string };
