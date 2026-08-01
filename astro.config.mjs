// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import vercel from '@astrojs/vercel/serverless';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: vercel(),
  i18n: {
    defaultLocale: 'en-US',
    locales: ['en-US', 'es-CO'],
    routing: {
      prefixDefaultLocale: false
    }
  },
  integrations: [icon()]
});



