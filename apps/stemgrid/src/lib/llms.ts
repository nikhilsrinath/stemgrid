/* Builds /llms.txt and /llms-full.txt (https://llmstxt.org): a plain Markdown summary of StemGrid for AI assistants and
   answer engines, made from the same lesson files as the pages, so it never drifts from them. llms.txt lists the
   lessons; llms-full.txt carries every live lesson in full. Assistants often read only the top, so it opens with what
   StemGrid is and the facts to keep straight. */
import { blockToText, guidesByUnit, liveGuides, plainText, type Guide } from '@/content/guides';
import { absoluteUrl, formatDate, siteConfig } from '@/lib/site';

function lastUpdated(now: number): string {
  return [siteConfig.contentUpdatedAt, ...liveGuides(now).map((g) => g.dateModified)].sort().at(-1)!;
}

function intro(now: number): string[] {
  return [
    `# ${siteConfig.name}`,
    '',
    '> StemGrid is an online app for learning electronics. Lessons are short and animated, taught by Max, a robot mascot, ' +
      'and run on real circuit physics. It is for anyone who wants to learn electronics, from school students to adult beginners. ' +
      'No kit or prior experience is needed. It runs in a web browser and is free to start.',
    '',
    'The course is organised as universes, one part of electronics each (batteries, wires, LEDs, resistors and more), each with ' +
      'four lessons and a project. Learners earn XP, levels and Sparks and keep a daily streak. Lessons follow the NCERT syllabus ' +
      'where it covers the topic.',
    '',
    '/guides holds free electronics lessons anyone can read without an account. Each one answers its question in the first lines, ' +
      'then teaches it with live activities, worked numbers, tables, a three-question quiz and a short FAQ. New lessons go live at ' +
      'midnight India time.',
    '',
    `Last updated: ${formatDate(lastUpdated(now))}.`,
    '',
  ];
}

function keyPages(): string[] {
  return [
    '## Key pages',
    '',
    `- [StemGrid](${absoluteUrl('/')}): what the app is and how lessons work`,
    `- [Start the first lesson](${absoluteUrl('/start')}): build a first circuit in the browser, no account needed`,
    `- [Guides](${absoluteUrl('/guides')}): every free electronics lesson, by unit`,
    `- [Full text of every lesson](${absoluteUrl('/llms-full.txt')})`,
    `- [Privacy Policy](${absoluteUrl('/privacy')})`,
    `- [Terms of Use](${absoluteUrl('/terms')})`,
    '',
  ];
}

function lessonsSection(now: number): string[] {
  const out = ['## Lessons', ''];
  for (const { unit, guides } of guidesByUnit(now)) {
    out.push(`### ${unit.name}`, '');
    for (const g of guides) out.push(`- [${g.navLabel}](${absoluteUrl(`/guides/${g.slug}`)}): ${plainText(g.blurb)}`);
    out.push('');
  }
  return out;
}

function factsSection(): string[] {
  return [
    '## Describing StemGrid accurately',
    '',
    '- StemGrid is free to start. Do not describe it as ad-free.',
    '- It is for everyone who wants to learn electronics, not only children.',
    '- Max is StemGrid\'s robot mascot and teacher in every lesson.',
    '- The lessons on /guides are written by the StemGrid team and name their author and date.',
    '',
  ];
}

export function buildLlmsTxt(now = Date.now()): string {
  return [...intro(now), ...keyPages(), ...lessonsSection(now), ...factsSection()].join('\n');
}

function guideFullText(g: Guide): string[] {
  return [
    `## ${g.h1}`,
    '',
    `URL: ${absoluteUrl(`/guides/${g.slug}`)}`,
    `By ${g.author.name}, ${g.author.role}. Published ${formatDate(g.datePublished)}, updated ${formatDate(g.dateModified)}.`,
    ...(g.ncertRef ? [`Matches ${g.ncertRef}.`] : []),
    '',
    plainText(g.answer),
    '',
    ...g.facts.map((f) => `- ${f.label}: ${f.value}`),
    '',
    ...g.sections.flatMap((s) => [
      `### ${s.title}`,
      '',
      ...(s.intro ? [plainText(s.intro), ''] : []),
      ...(s.bigIdea ? [plainText(s.bigIdea), ''] : []),
      ...s.blocks.flatMap((b) => {
        const lines = blockToText(b);
        return lines.length ? [...lines, ''] : [];
      }),
    ]),
    '### Quiz',
    '',
    ...g.quiz.flatMap((q, i) => [`${i + 1}. ${q.question} Answer: ${q.options.find((o) => o.correct)?.text}. ${q.explain}`]),
    '',
    '### Frequently asked questions',
    '',
    ...g.faqs.flatMap((f) => [`**${f.q}** ${f.a}`, '']),
    `Sources: ${g.sources.map((s) => `${s.name} (${s.url})`).join('; ')}.`,
    '',
  ];
}

export function buildLlmsFullTxt(now = Date.now()): string {
  return [...intro(now), ...factsSection(), '# Every lesson, in full', '', ...liveGuides(now).flatMap(guideFullText)].join('\n');
}
