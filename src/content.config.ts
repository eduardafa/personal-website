import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      tagline: z.string(),
      order: z.number(),
      stack: z.array(z.string()),
      image: image(),
      imageAlt: z.string(),
      tour: z
        .array(
          z.object({
            name: z.string().optional(),
            text: z.string(),
            area: z.tuple([z.number(), z.number(), z.number(), z.number()]),
            image: image().optional(),
            imageAlt: z.string().optional(),
          }),
        )
        .min(1),
      repo: z.url(),
      live: z.url().optional(),
    }),
});

export const collections = { projects };
