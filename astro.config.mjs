import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://portfolio.eduardafa.workers.dev',
  trailingSlash: 'always',
  i18n: { locales: ['en', 'pt'], defaultLocale: 'en' },
});
