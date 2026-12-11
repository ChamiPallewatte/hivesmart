import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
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
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin')
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
