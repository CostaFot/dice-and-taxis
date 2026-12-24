import { renameSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { build } from 'vite';

/** `npm run listen -- folder` makes a copy of the listening page that works by itself, to send somebody. */
const folder = resolve(process.argv[2] ?? 'dist-listen');
await build({ base: './', publicDir: false, logLevel: 'error', build: { outDir: folder, emptyOutDir: true, rollupOptions: { input: 'listen.html' } } });
renameSync(join(folder, 'listen.html'), join(folder, 'index.html'));
console.log(`It's in ${folder}`);
