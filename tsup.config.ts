import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'webhook/index': 'src/webhook/index.ts',
    'webhook/express': 'src/webhook/express.ts',
    'webhook/hono': 'src/webhook/hono.ts',
  },
  format: ['esm'],
  dts: true,
  clean: true,
  sourcemap: true,
  splitting: false,
  treeshake: true,
  external: ['express', 'hono'],
});
