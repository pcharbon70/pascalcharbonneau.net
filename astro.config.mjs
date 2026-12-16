// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://pascalcharbonneau.me',
  integrations: [sitemap()],
  build: {
    // Keep CSS in external files so the Content-Security-Policy in
    // public/_headers can forbid inline styles.
    inlineStylesheets: 'never',
  },
});
