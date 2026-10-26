import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defaultAuthor } from './data/blog-utils.mjs';
import { serviceCatalog } from './data/serviceCatalog';

// A post belongs to one service area so it can link to its commercial page later.
const pillars = serviceCatalog.map((service) => service.id) as [string, ...string[]];

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(20).max(60),
    description: z.string().min(80).max(160),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    pillar: z.enum(pillars),
    author: z.string().default(defaultAuthor),
    reviewedBy: z.string().optional(),
    sources: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    draft: z.boolean().default(false),
  }).refine((post) => !post.updatedDate || post.updatedDate >= post.pubDate, {
    message: 'updatedDate cannot be earlier than pubDate',
    path: ['updatedDate'],
  }),
});

export const collections = { blog };
