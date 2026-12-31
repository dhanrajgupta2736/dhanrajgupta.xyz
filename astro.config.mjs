// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://dhanrajgupta.xyz',
  // Cloudflare Pages serves `about.html` at `/about`, matching the legacy apps.
  trailingSlash: 'never',
  build: {
    format: 'file',
    // Keep all CSS and JS in external files so the strict CSP in public/_headers
    // works without 'unsafe-inline'.
    inlineStylesheets: 'never',
  },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  vite: {
    build: { assetsInlineLimit: 0 },
  },
});
