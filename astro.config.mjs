import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://stanislaw.latwo.eu',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'auto' },
});
