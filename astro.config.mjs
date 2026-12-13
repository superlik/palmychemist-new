import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  adapter: cloudflare(),
  output: 'static',
  site: 'https://new.palmychemist.nz',
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});