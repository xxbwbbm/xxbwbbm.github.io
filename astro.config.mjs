import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://xxbwbbm.github.io',
  integrations: [sitemap()],
  // English lives at /, Vietnamese at /vi/
  i18n: { defaultLocale: 'en', locales: ['en', 'vi'] },
});
