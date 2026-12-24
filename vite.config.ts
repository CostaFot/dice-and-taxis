import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  // There can be a few of these running at once, and some of them play hundreds of days.
  test: { include: ['test/**/*.test.ts'], testTimeout: 30_000 },
});
