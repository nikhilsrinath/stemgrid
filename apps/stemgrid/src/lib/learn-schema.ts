/* Front matter of a /guides lesson (content/learn/<slug>.mdx). The quality gate (scripts/validate-learn.ts) checks
   every lesson against this schema, and the lesson page reads the same fields, so the two never drift apart.
   Counting rules (title length, FAQ count, quiz answers and so on) live in the gate, not here, so a lesson that
   breaks several of them gets one clear message per problem instead of a wall of schema errors. */
import { z } from 'zod';

const text = z.string().trim().min(1);

export const lessonSchema = z
  .object({
    title: text,
    description: text,
    slug: text,
    primaryKeyword: text,
    secondaryKeywords: z.array(text).optional(),
    /** The unit this lesson belongs to, shown by <UnitPath />. */
    unit: text,
    /** Position inside the unit, from 1. */
    order: z.number().int().positive(),
    /** Last real change, YYYY-MM-DD. */
    updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'use YYYY-MM-DD'),
    image: z.object({ src: text, alt: text }).strict().optional(),
    quickAnswer: text,
    faq: z.array(z.object({ q: text, a: text }).strict()),
    quiz: z.array(
      z
        .object({
          question: text,
          options: z.array(z.object({ text, correct: z.boolean().optional() }).strict()).min(2),
          explain: text.optional(),
        })
        .strict(),
    ),
    sources: z.array(z.object({ title: text, url: z.url() }).strict()),
  })
  .strict();

export type Lesson = z.infer<typeof lessonSchema>;
