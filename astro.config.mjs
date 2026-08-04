// @ts-check
import { defineConfig } from 'astro/config';
import { passthroughImageService } from 'astro/config';
import icon from 'astro-icon';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.saulmercado.dev',
  output: 'server',
  adapter: vercel({
    imageService: true,
  }),
  image: {
    service: passthroughImageService(),
  },
  i18n: {
    defaultLocale: 'en-US',
    locales: ['en-US', 'es-CO'],
    routing: {
      prefixDefaultLocale: false
    }
  },
  integrations: [icon(), sitemap()]
});


