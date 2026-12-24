import { execFileSync, spawnSync } from 'node:child_process';

/**
 * npm run ship    brings in main, checks everything, tags the build and puts it live
 *
 * Anything that changes the game needs a version of its own at the top of src/content/changes.ts first. If there's
 * already a build with that number, or somebody else's work gets in the way, it stops and says what to do.
 * Nothing's tagged or pushed until all of it has passed, and the tag and the commit go together or not at all.
 */
const git = (...args: string[]): string => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const works = (...args: string[]): boolean => spawnSync('git', args, { stdio: 'ignore' }).status === 0;

/** What ends up on a phone. Everything else can go to main without a number. */
const GAME = ['src', 'public', 'index.html', 'package.json', 'package-lock.json', 'vite.config.ts'];

function stop(why: string): never {
  console.error(`\n${why}`);
  process.exit(1);
}

function run(command: string, ...args: string[]): void {
  console.log(`${command} ${args.join(' ')}`);
  const { status, stdout, stderr } = spawnSync(command, args, { encoding: 'utf8' });
  if (status !== 0) stop(`${stdout}\n${stderr}\nNothing's been pushed.`);
}

const nextAfter = (version: string): string => version.replace(/\d+$/, (last) => `${Number(last) + 1}`);

/** The version at the top of the list, as it is on disk right now. */
const versionNow = (): string => execFileSync('node', ['-p', `import('./src/content/changes.ts').then(({ VERSION }) => console.log(VERSION)), ''`], { encoding: 'utf8' }).trim();

if (git('status', '--porcelain')) stop('Commit everything first.');

for (let tries = 0; tries < 4; tries++) {
  git('fetch', '--quiet', '--tags', 'origin', 'main');
  if (git('rev-list', '--count', 'HEAD..origin/main') !== '0') {
    console.log('Bringing in main');
    if (!works('merge', '--no-edit', 'origin/main')) {
      stop(`Somebody else has changed the same lines:\n${git('diff', '--name-only', '--diff-filter=U')}\n
Keep both. If it's src/content/changes.ts, theirs has gone out already, so yours goes above it with the next number.
Then commit the merge, and run this again.`);
    }
  }
  const ahead = git('rev-list', '--count', 'origin/main..HEAD');
  if (ahead === '0') stop('There’s nothing here that isn’t on main.');

  const game = git('diff', '--name-only', 'origin/main', 'HEAD', '--', ...GAME) !== '';
  const version = versionNow();
  const tag = `v${version}`;
  if (game && works('rev-parse', '--verify', '--quiet', `refs/tags/${tag}`)) {
    stop(`${tag} has gone out already. Put what you've changed at the top of src/content/changes.ts, as ${nextAfter(version)} or the next one up.`);
  }

  run('npm', 'ci', '--silent');
  run('npm', 'run', 'build');
  run('npm', 'test');

  // That took a minute, and there's more than one of us.
  git('fetch', '--quiet', '--tags', 'origin', 'main');
  if (git('rev-list', '--count', 'HEAD..origin/main') !== '0') continue;

  if (game) git('tag', '--annotate', tag, '--message', `Version ${version}`);
  const branch = git('branch', '--show-current');
  const to = ['HEAD:refs/heads/main', ...(branch && branch !== 'main' ? [`HEAD:refs/heads/${branch}`] : []), ...(game ? [`refs/tags/${tag}`] : [])];
  const pushed = spawnSync('git', ['push', '--atomic', 'origin', ...to], { encoding: 'utf8' });
  if (pushed.status === 0) {
    console.log(`\n${game ? `${tag} is on its way` : 'Pushed, and the game’s the same'}. ${git('log', '-1', '--format=%h %s')}`);
    process.exit(0);
  }
  // Nobody's seen the tag, so the number's still free, unless whoever got there first has it.
  if (game) git('tag', '--delete', tag);
  console.log(pushed.stderr);
}
stop('Main keeps moving. Try again in a minute.');
