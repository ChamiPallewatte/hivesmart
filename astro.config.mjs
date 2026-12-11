import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://hivesmartpro.com',
  adapter: cloudflare({
    imageService: 'passthrough'
  }),
  build: {
    inlineStylesheets: 'always'
  },
  session: false,
  vite: {
    plugins: [tailwindcss()]
  }
});
