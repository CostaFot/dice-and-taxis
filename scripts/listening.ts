import { renameSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { build } from 'vite';

/**
 * `npm run listen -- folder` makes a copy of the listening page that works by itself, to send somebody. The build
 * makes one as well, for the site. That's a build of its own, so the game's files come out the same as without it,
 * and it's told its address, or it'd look for its files in the wrong place when somebody leaves the last slash off.
 */
const [where = 'dist-listen', base = './'] = process.argv.slice(2);
const folder = resolve(where);
await build({ base, publicDir: false, logLevel: 'error', build: { outDir: folder, emptyOutDir: true, rollupOptions: { input: 'listen.html' } } });
renameSync(join(folder, 'listen.html'), join(folder, 'index.html'));
console.log(`It's in ${folder}`);
