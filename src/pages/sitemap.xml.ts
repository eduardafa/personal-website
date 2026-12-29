import type { APIRoute } from 'astro';
import { getProjects } from '../projects';

/** Every page, so search engines find them. */
export const GET: APIRoute = async ({ site }) => {
  const projects = (await getProjects()).map(({ id }) => `projects/${id}/`);
  const entries = ['', 'projects/', ...projects, 'about/'].map((page) => `<url><loc>${new URL(page, site).href}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
