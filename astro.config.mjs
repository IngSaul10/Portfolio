// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: node({
    mode: 'standalone'
  }),
  i18n: {
    defaultLocale: 'en-US',
    locales: ['en-US', 'es-CO'],
    routing: {
      prefixDefaultLocale: false
    }
  },
  integrations: [icon()]
});



