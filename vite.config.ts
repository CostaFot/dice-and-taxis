import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  // Some of them play hundreds of days, which takes a while when the machine's busy with something else.
  // Only there to stop a test that never ends. A few of them play hundreds of days, and that's slow when the machine's busy.
  test: { include: ['test/**/*.test.ts'], testTimeout: 240_000 },
});
