import react from '@vitejs/plugin-react';
import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite';
import takeUForward from './api/takeuforward.ts';

function registerProfile(server: ViteDevServer | PreviewServer) {
  server.middlewares.use('/api/takeuforward', takeUForward);
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'takeuforward-profile',
      configureServer: registerProfile,
      configurePreviewServer: registerProfile,
    },
  ],
});
