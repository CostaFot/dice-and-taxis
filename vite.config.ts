import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  // Some of them play hundreds of days, which takes a while when the machine's busy with something else.
  test: { include: ['test/**/*.test.ts'], testTimeout: 60_000 },
});
