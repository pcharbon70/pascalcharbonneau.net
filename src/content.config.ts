import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Case studies. The body follows the template in docs/site-structure-plan.md.
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    // State the result, not the project name: "Payments API: 40% fewer failed charges".
    title: z.string(),
    summary: z.string(),
    // Shown as a label on the card and the page. A reader weighs the two kinds
    // differently: open source is checkable code, professional is business delivery.
    kind: z.enum(['open-source', 'professional']),
    role: z.string(),
    period: z.string(),
    stack: z.array(z.string()).default([]),
    // Featured entries appear on the home page; the rest only in the /work archive.
    featured: z.boolean().default(false),
    order: z.number().default(100),
    // True when the client is anonymised because of an NDA.
    confidential: z.boolean().default(false),
    // Links to things hosted elsewhere: store listing, live product, merged pull request.
    proof: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
  }),
});

export const collections = { work, writing };
