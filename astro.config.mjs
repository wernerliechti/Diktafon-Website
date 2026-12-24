// @ts-check
import { defineConfig, fontProviders, sharpImageService } from 'astro/config';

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

  // sharp's defaults (AVIF 50, WebP 80) leave visible blocks in the photos
  // inside the app screenshots. 4:4:4 keeps small red text on dark crisp.
  image: {
    service: sharpImageService({
      avif: { quality: 72, chromaSubsampling: '4:4:4' },
      webp: { quality: 88 },
    }),
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [sitemap()],
});
