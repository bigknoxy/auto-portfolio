import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // GitHub Pages serves from /bigknoxy.github.io/auto-portfolio/
  // Setting `base` fixes all asset/CSS paths
  site: 'https://bigknoxy.github.io',
  base: '/auto-portfolio',
  vite: { plugins: [tailwindcss()] },
  output: 'static',
  build: {
    assets: 'assets',
  },
});
