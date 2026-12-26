import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { contentChunks } from './scripts/contentChunks.mjs';
import deploymentConfig from './vercel.json' with { type: 'json' };

const visibilityRewrite = deploymentConfig.rewrites.find(({ source }) => source === '/api/geo-visibility')!;
const visibilityApi = new URL(visibilityRewrite.destination);
const proxy = {
  [visibilityRewrite.source]: {
    target: visibilityApi.origin,
    changeOrigin: true,
    rewrite: () => visibilityApi.pathname,
  },
};

export default defineConfig(({ isSsrBuild }) => ({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  plugins: [
    react(),
    tailwindcss(),
    contentChunks(),
  ],
  // prerender.js ikisini de okuyup siler: tarayıcı derlemesinin dosya listesi ve dist-ssr klasörü
  build: isSsrBuild ? { copyPublicDir: false } : { manifest: 'chunks.json' },
  server: {
    port: 3000,
    open: false,
    proxy,
  },
  preview: { proxy },
}));
