/* Reading a /guides lesson (content/learn/<slug>.mdx) without running MDX: front matter, the body with code and
   markup hidden, headings, components, links and plain prose words. Shared by validate-learn, check-ssr and the
   tests. Masking keeps every character's position, so a problem found in the masked text can name its line. */
import fs from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';

export const APP_DIR = path.resolve(import.meta.dirname, '..', '..');
export const CONTENT_DIR = path.join(APP_DIR, 'content', 'learn');
export const COMPONENTS_README = path.join(APP_DIR, 'components', 'learn', 'README.md');
export const PUBLIC_GUIDES_DIR = path.join(APP_DIR, 'public', 'guides');
export const SITE = 'https://www.stemgrid.in';

export type Heading = { depth: number; text: string; line: number };
export type Tag = { name: string; attrs: string; index: number };

export type ParsedLesson = {
  file: string;
  raw: string;
  /** Parsed front matter, or {} when it is missing or not valid YAML. */
  data: Record<string, unknown>;
  frontMatterError?: string;
  /** Index in raw where the body starts. */
  bodyStart: number;
  /** raw with front matter, code, comments and inline code blanked out. */
  body: string;
  /** body with tags, expressions, imports, image syntax and link targets blanked out too: only reader text is left. */
  prose: string;
  headings: Heading[];
  /** Capitalised (MDX component) tags in the body, opening tags only. */
  components: Tag[];
  /** Every opening tag in the body, any case. */
  tags: Tag[];
};

const blank = (s: string) => s.replace(/[^\n]/g, ' ');
const maskAll = (text: string, re: RegExp) => text.replace(re, blank);

export function lineAt(raw: string, index: number): number {
  let line = 1;
  for (let i = 0; i < index && i < raw.length; i++) if (raw[i] === '\n') line++;
  return line;
}

/** Lowercase, curly quotes straightened, punctuation to spaces, single spaces. For keyword matching. */
export function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[^\p{L}\p{N}' ]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function containsPhrase(text: string, phrase: string): boolean {
  const p = norm(phrase);
  return p.length > 0 && ` ${norm(text)} `.includes(` ${p} `);
}

export function words(text: string): string[] {
  return text.match(/[\p{L}\p{N}][\p{L}\p{N}'’.]*/gu)?.map((w) => w.replace(/\.+$/, '')) ?? [];
}

const STOPWORDS = new Set(
  'a an the is are was were be what how why when where which who whom does do did to of for in on at by and or with your you can i it its vs my me our we this that from into about'.split(
    ' ',
  ),
);

export const stem = (w: string) => (w.length > 4 ? w.replace(/(es|s)$/, '') : w);

/** The words of a keyword that carry meaning: "what is a resistor" gives ["resistor"]. */
export function mainWords(keyword: string): string[] {
  return norm(keyword)
    .split(' ')
    .filter((w) => w && !STOPWORDS.has(w));
}

/** Strip markdown inline syntax from a heading or a short text, leaving what a reader sees. */
export function plainText(md: string): string {
  return md
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[`*_~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseLesson(file: string, raw: string): ParsedLesson {
  let data: Record<string, unknown> = {};
  let frontMatterError: string | undefined;
  let bodyStart = 0;

  const fm = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(raw);
  if (!fm) frontMatterError = 'no front matter: the file must start with a --- block';
  else {
    bodyStart = fm[0].length;
    try {
      const parsed: unknown = parseYaml(fm[1]);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) data = parsed as Record<string, unknown>;
      else frontMatterError = 'front matter is not a YAML mapping';
    } catch (e) {
      frontMatterError = `front matter is not valid YAML: ${(e as Error).message.split('\n')[0]}`;
    }
  }

  // Body: blank the front matter, fenced code, comments and inline code. Fences are found line by line.
  let body = blank(raw.slice(0, bodyStart)) + raw.slice(bodyStart);
  const lines = body.split('\n');
  let fence: string | null = null;
  for (let i = 0; i < lines.length; i++) {
    const open = /^\s*(`{3,}|~{3,})/.exec(lines[i]);
    if (fence) {
      if (open && open[1][0] === fence[0] && open[1].length >= fence.length) fence = null;
      lines[i] = blank(lines[i]);
    } else if (open) {
      fence = open[1];
      lines[i] = blank(lines[i]);
    }
  }
  body = lines.join('\n');
  body = maskAll(body, /\{\/\*[\s\S]*?\*\/\}/g);
  body = maskAll(body, /<!--[\s\S]*?-->/g);
  body = maskAll(body, /`[^`\n]+`/g);

  const tags: Tag[] = [];
  for (const m of body.matchAll(/<([A-Za-z][\w.]*)((?:\s+[^<>]*?)?)\s*\/?>/g)) {
    tags.push({ name: m[1], attrs: m[2] ?? '', index: m.index });
  }
  const components = tags.filter((t) => /^[A-Z]/.test(t.name));

  const headings: Heading[] = [];
  body.split('\n').forEach((line, i) => {
    const h = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (h) headings.push({ depth: h[1].length, text: plainText(h[2]), line: i + 1 });
  });

  let prose = body;
  prose = prose.replace(/^(?:import|export)\s.*$/gm, blank);
  prose = maskAll(prose, /!\[[^\]]*\]\([^)]*\)/g);
  prose = prose.replace(/(\[[^\]]*\])(\([^)]*\))/g, (_m, t: string, u: string) => t + blank(u));
  prose = maskAll(prose, /<\/?[A-Za-z][^<>]*>/g);
  prose = maskAll(prose, /\{[^{}]*\}/g);

  return { file, raw, data, frontMatterError, bodyStart, body, prose, headings, components, tags };
}

export function readLesson(file: string): ParsedLesson {
  return parseLesson(file, fs.readFileSync(file, 'utf8'));
}

export function lessonFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.mdx?$/.test(f))
    .sort()
    .map((f) => path.join(dir, f));
}

export const slugOf = (file: string) => path.basename(file).replace(/\.mdx?$/, '');

/** Words of the prose with heading lines left out, in reading order. */
export function bodyWords(lesson: ParsedLesson, opts: { headings: boolean }): string[] {
  const headingLines = new Set(lesson.headings.map((h) => h.line));
  return lesson.prose
    .split('\n')
    .filter((_l, i) => opts.headings || !headingLines.has(i + 1))
    .flatMap((l) => words(l.replace(/^\s*#{1,6}\s/, '')));
}

/** Read an attribute value written as a="x", a='x' or a={"x"}. */
export function attr(attrs: string, name: string): string | undefined {
  const m = new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|\\{\\s*["'\`]([^"'\`]*)["'\`]\\s*\\})`).exec(attrs);
  return m ? (m[1] ?? m[2] ?? m[3]) : undefined;
}

/** Changed lesson files between a base ref and the working tree (committed, staged, unstaged and new). */
export async function changedLessonFiles(base: string): Promise<string[]> {
  const { execFileSync } = await import('node:child_process');
  const git = (...args: string[]) => execFileSync('git', ['-C', APP_DIR, ...args], { encoding: 'utf8' });
  const rel = path.relative(APP_DIR, CONTENT_DIR);
  const mergeBase = git('merge-base', base, 'HEAD').trim();
  const out = new Set<string>();
  const add = (list: string) =>
    list
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => /\.mdx?$/.test(s))
      .forEach((s) => out.add(path.join(APP_DIR, s)));
  add(git('diff', '--name-only', '--relative', '--diff-filter=ACMR', mergeBase, '--', rel));
  add(git('ls-files', '--others', '--exclude-standard', '--', rel));
  return [...out].filter((f) => fs.existsSync(f)).sort();
}
