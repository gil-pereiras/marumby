import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';

export default defineConfig({
  site: 'https://marumby.tur.br',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Os textos do blog saem como foram escritos: aspas, reticências e endereços não são trocados.
  // Com gfm desligado também não há tabelas em Markdown.
  markdown: { processor: satteri({ features: { gfm: false, smartPunctuation: false } }) },
  image: { layout: 'constrained', responsiveStyles: true },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
