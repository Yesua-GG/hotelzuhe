import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.hotelzuhe.com',
  compressHTML: true,
  integrations: [sitemap()],
  devToolbar: {
    enabled: false,
  },
});
