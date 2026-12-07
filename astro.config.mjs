// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Set this to your live domain before deploying (used for canonical URLs and the sitemap-ready meta tags).
  site: 'https://appliancerepairchennai.com',
  output: 'static',
  build: { format: 'directory', inlineStylesheets: 'always' }, // clean URLs: /services/, /contact/ …
  trailingSlash: 'ignore',
  vite: { plugins: [tailwindcss()] },
});
