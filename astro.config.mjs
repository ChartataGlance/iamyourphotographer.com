// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://iamyourphotographer.com',
  trailingSlash: 'ignore',
  integrations: [sitemap({ lastmod: new Date() })],
  server: { host: '127.0.0.1', port: 8102 },
});
