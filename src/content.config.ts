import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project and language: projects/en/snapfit.md, projects/pt/snapfit.md
const projects = defineCollection({
  loader: glob({ pattern: '{en,pt}/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      /** One short line for the home page. */
      tagline: z.string(),
      order: z.number(),
      stack: z.array(z.string()),
      image: image(),
      imageAlt: z.string(),
      repo: z.url(),
      live: z.url().optional(),
    }),
});

export const collections = { projects };
