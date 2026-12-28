import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://personal-website.eduardafa.workers.dev',
  trailingSlash: 'always',
  i18n: { locales: ['en', 'pt'], defaultLocale: 'en' },
});
