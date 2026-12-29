import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://portfolio.eduardafa.workers.dev',
  trailingSlash: 'always',
  // The bar Astro shows at the bottom of the page in `pnpm dev`. Visitors never see it.
  devToolbar: { enabled: false },
  i18n: { locales: ['en', 'pt'], defaultLocale: 'en' },
});
