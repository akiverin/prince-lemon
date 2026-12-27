import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react-swc';
import { defineConfig } from 'vite';

const layers = [
  'shared',
  'entities',
  'features',
  'contexts',
  'widgets',
  'pages',
  'assets',
];
const path = (dir: string) => fileURLToPath(new URL(dir, import.meta.url));

export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5174 },
  resolve: {
    alias: {
      ...Object.fromEntries(
        layers.map((name) => [name, path('./src/' + name)]),
      ),
      '@tabler/icons-react': path(
        './node_modules/@tabler/icons-react/dist/esm/tabler-icons-react.mjs',
      ),
    },
  },
  css: {
    modules: { localsConvention: 'dashes' },
    preprocessorOptions: {
      scss: {
        additionalData:
          '@use "shared/styles/tokens" as *; @use "shared/styles/mixins" as *;',
      },
    },
  },
  build: {
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.endsWith('.svg?raw')) return 'illustrations';
          if (id.includes('/node_modules/')) return 'vendor';
        },
      },
    },
  },
});
