import { getCollection } from 'astro:content';
import type { Lang } from './ui';

/** Projects in one language, in display order. Fails the build if a translation is missing. */
export async function getProjects(lang: Lang) {
  const all = (await getCollection('projects')).map((entry) => {
    const [entryLang, slug] = entry.id.split('/') as [Lang, string];
    return { entry, entryLang, slug };
  });
  for (const { slug } of all) {
    if (all.filter((p) => p.slug === slug).length !== 2) {
      throw new Error(`Project "${slug}" needs both an English and a Portuguese file.`);
    }
  }
  return all
    .filter((p) => p.entryLang === lang)
    .sort((a, b) => a.entry.data.order - b.entry.data.order);
}
