import type { APIRoute } from 'astro';
import { getProjects } from '../i18n/projects';
import { path, showAbout } from '../i18n/ui';

/** Every page in both languages, so search engines find them and pair the translations. */
export const GET: APIRoute = async ({ site }) => {
  const projects = (await getProjects('en')).map(({ slug }) => `projects/${slug}/`);
  const pages = ['', 'projects/', ...projects, ...(showAbout ? ['about/'] : [])];
  const url = (lang: 'en' | 'pt', page: string) => new URL(path(lang, page), site).href;
  const entries = pages.flatMap((page) => {
    const pair = `<xhtml:link rel="alternate" hreflang="en" href="${url('en', page)}"/><xhtml:link rel="alternate" hreflang="pt-BR" href="${url('pt', page)}"/>`;
    return (['en', 'pt'] as const).map((lang) => `<url><loc>${url(lang, page)}</loc>${pair}</url>`);
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
