// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.diktafon.ch',

  // Pages are built as `imprint.html` etc., so Firebase Hosting (cleanUrls)
  // serves them at `/imprint` without a trailing slash, as the footer links expect.
  build: { format: 'file' },
  trailingSlash: 'never',

  // Fonts are bundled from the npm packages at build time and served from
  // our own domain: no request to Google Fonts. Bricolage Grotesque's default
  // optical size is 14, the same value the Figma design uses.
  fonts: [
    {
      provider: fontProviders.npm(),
      name: 'Bricolage Grotesque Variable',
      cssVariable: '--font-bricolage',
      weights: ['200 800'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['sans-serif'],
      options: { package: '@fontsource-variable/bricolage-grotesque', file: 'opsz.css' },
    },
    {
      provider: fontProviders.npm(),
      name: 'Inter Variable',
      cssVariable: '--font-inter',
      weights: ['100 900'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['sans-serif'],
      options: { package: '@fontsource-variable/inter', file: 'index.css' },
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [sitemap()],
});
