import { satteri } from '@astrojs/markdown-satteri';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, passthroughImageService } from 'astro/config';

import { docsPlugin } from './src/lib/markdown';

export default defineConfig({
  site: 'https://inx.sh',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'en'],
    routing: { prefixDefaultLocale: false }
  },
  markdown: {
    shikiConfig: { theme: 'github-dark-default' },
    processor: satteri({ hastPlugins: [docsPlugin] })
  },
  image: { service: passthroughImageService() },
  vite: { plugins: [tailwindcss()] }
});
