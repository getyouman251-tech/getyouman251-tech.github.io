import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://getyouman251-tech.github.io',
  integrations: [mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
});
