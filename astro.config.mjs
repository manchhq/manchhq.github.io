import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://manchhq.github.io',
  base: '/website',
  output: 'static',
  trailingSlash: 'always',
});
