import { defineConfig } from 'vite';
import { projectApi } from './web/projects.mjs';

export default defineConfig({
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
  plugins: [{
    name: 'explainer-projects',
    configureServer(server) { server.middlewares.use(projectApi); },
    configurePreviewServer(server) { server.middlewares.use(projectApi); },
  }],
});
