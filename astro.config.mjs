import { defineConfig } from 'astro/config';

// Static landing pages para clientes BluePaper.
// Cada cliente vive en /src/pages/{slug}/index.astro o como ruta dinamica.
export default defineConfig({
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
  site: 'https://bluepaper-landings.pages.dev',
  compressHTML: true,
});
