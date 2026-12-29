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
      /** What the home page shows of the project: each stop is a line of text and a part of the picture. */
      tour: z
        .array(
          z.object({
            /** Shown on the stop's button, for projects with named parts such as tabs. */
            name: z.string().optional(),
            text: z.string(),
            /** In percent: left, top, width, height. */
            area: z.tuple([z.number(), z.number(), z.number(), z.number()]),
            /** Another picture for this stop. */
            image: image().optional(),
            imageAlt: z.string().optional(),
          }),
        )
        .min(1),
      repo: z.url(),
      /** The app itself. The home page can also open it in a frame, so the app has to allow this site. */
      live: z.url().optional(),
    }),
});

export const collections = { projects };
