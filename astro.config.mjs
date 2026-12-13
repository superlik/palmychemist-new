import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://new.palmychemist.nz',
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});