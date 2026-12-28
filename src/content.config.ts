import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guide = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/guide' }),
  schema: z.object({
    number: z.number(),
    title: z.string(),
    slug: z.string(),
    icon: z.string().default('•'),
    description: z.string().default(''),
  }),
});

export const collections = { guide };
