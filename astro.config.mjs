// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/** Registers `client:visible-idle` (client:visible + after load/idle) for the 3D islands. */
/** @type {import('astro').AstroIntegration} */
const visibleIdle = {
  name: 'client-visible-idle',
  hooks: {
    'astro:config:setup': ({ addClientDirective }) => {
      addClientDirective({ name: 'visible-idle', entrypoint: './src/directives/visible-idle.ts' });
    },
  },
};

// Change this to your real domain once it is connected in Cloudflare Pages.
const SITE = process.env.SITE_URL ?? 'https://gorkha-kalika-workshop.pages.dev';

export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Inline all CSS (~9 KB gz): no render-blocking request on 4G → faster FCP/LCP.
    inlineStylesheets: 'always',
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  image: {
    // AVIF/WebP generation is done per <Picture>, sharp is the default service.
    responsiveStyles: false,
  },
  integrations: [
    visibleIdle,
    react(),
    sitemap({
      // Exclude the 404 page and the bare "/" redirect page.
      filter: (page) => !page.includes('/404') && new URL(page).pathname !== '/',
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', ne: 'ne-NP' },
      },
      changefreq: 'weekly',
      lastmod: new Date(),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      // three.js chunk is large but lazy — silence the warning.
      chunkSizeWarningLimit: 1100,
    },
  },
});
