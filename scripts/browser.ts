import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Readable, Writable } from 'node:stream';

/** Just enough of a browser to look at the game with. Uses the Chromium that's installed, or `CHROME`. */
export interface Page {
  size(width: number, height: number): Promise<void>;
  /** Whether whoever's looking has asked for less movement. */
  calm(asked: boolean): Promise<void>;
  go(url: string): Promise<void>;
  /** Runs this in the page and brings back what it comes to. */
  ask<T>(expression: string): Promise<T>;
  /** Runs this ahead of the page's own code, every time it loads. */
  before(source: string): Promise<void>;
  /** A finger, down and up again, on whatever's there. */
  tap(x: number, y: number): Promise<void>;
  /** A finger, down at the first of these and up at the last. */
  swipe(...along: [x: number, y: number][]): Promise<void>;
  /** A mouse, moved to here. */
  point(x: number, y: number): Promise<void>;
  /** The key at the top left, which is as near as this gets to a phone's back button. */
  escape(): Promise<void>;
  shot(path: string): Promise<void>;
  /** Everything the page has complained about since it was last asked. */
  errors(): string[];
  close(): Promise<void>;
}

interface Message {
  id?: number;
  method?: string;
  params?: {
    type?: string;
    args?: { value?: unknown; description?: string }[];
    exceptionDetails?: { text: string; exception?: { description?: string } };
  };
  result?: unknown;
  error?: { message: string };
}

export const sleep = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

/**
 * Nothing's left behind, however a check ends. The browser is on the other end of a pipe, and shuts itself when
 * there's nobody on this one, which goes for a check that's been killed as well as one that's finished. The
 * shell that started it clears up its folder afterwards, and is on its own so that nobody stops it by accident.
 */
export async function browser(): Promise<Page> {
  const name = process.env.CHROME ?? 'chromium';
  const profile = mkdtempSync(join(tmpdir(), 'dice-and-taxis-'));
  const flags = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${profile}`, '--remote-debugging-pipe'];
  const child = spawn('sh', ['-c', '"$@"; code=$?; rm -rf "$0"; exit $code', profile, name, ...flags, 'about:blank'], {
    detached: true,
    stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'],
  });
  const [to, from] = child.stdio.slice(3) as [Writable, Readable];
  const waiting = new Map<number, { done: (result: unknown) => void; fail: (error: Error) => void }>();
  let over: Error | undefined;
  const gone = new Promise<void>((done) =>
    child.once('exit', (code) => {
      over = new Error(code === 127 ? `There's no ${name} to look with` : `${name} has gone (${code})`);
      for (const { fail } of waiting.values()) fail(over);
      done();
    }),
  );
  // It can't be written to once it's gone, which is said above.
  to.on('error', () => {});

  let complaints: string[] = [];
  let sent = 0;
  const hear = (text: string) => {
    const { id, method, params, result, error } = JSON.parse(text) as Message;
    if (id !== undefined) {
      const call = waiting.get(id);
      waiting.delete(id);
      if (error) call?.fail(new Error(error.message));
      else call?.done(result);
    } else if (method === 'Runtime.exceptionThrown') {
      complaints.push(params?.exceptionDetails?.exception?.description ?? params?.exceptionDetails?.text ?? 'an error');
    } else if (method === 'Runtime.consoleAPICalled' && (params?.type === 'error' || params?.type === 'warning')) {
      complaints.push((params.args ?? []).map((item) => item.value ?? item.description).join(' '));
    }
  };
  // Everything it says ends in a \0, and turns up in whatever pieces it likes.
  let half = '';
  from.setEncoding('utf8').on('data', (chunk: string) => {
    const [rest = '', ...more] = chunk.split('\0');
    half += rest;
    for (const next of more) {
      hear(half);
      half = next;
    }
  });
  const send = <T>(method: string, params: object = {}, sessionId?: string) =>
    new Promise<T>((done, fail) => {
      if (over) return fail(over);
      sent += 1;
      waiting.set(sent, { done: done as (result: unknown) => void, fail });
      to.write(`${JSON.stringify({ id: sent, method, params, sessionId })}\0`);
    });

  const { targetId } = await send<{ targetId: string }>('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send<{ sessionId: string }>('Target.attachToTarget', { targetId, flatten: true });
  const call = <T>(method: string, params?: object) => send<T>(method, params, sessionId);
  await call('Page.enable');
  await call('Runtime.enable');

  const page: Page = {
    async size(width, height) {
      await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: true });
      await call('Emulation.setTouchEmulationEnabled', { enabled: true });
    },
    async calm(asked) {
      await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: asked ? 'reduce' : '' }] });
    },
    async go(url) {
      await call('Page.navigate', { url });
      for (let tries = 0; tries < 400; tries++) {
        await sleep(25);
        if (await page.ask<boolean>(`document.readyState === 'complete' && document.querySelector('.sheet') !== null`).catch(() => false)) return;
      }
      throw new Error(`Nothing turned up at ${url}`);
    },
    async ask<T>(expression: string) {
      const { result, exceptionDetails } = await call<{
        result: { value: T };
        exceptionDetails?: { text: string; exception?: { description?: string } };
      }>('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
      return result.value;
    },
    async before(source) {
      await call('Page.addScriptToEvaluateOnNewDocument', { source });
    },
    async swipe(...along) {
      for (const [i, [x, y]] of along.entries()) await call('Input.dispatchTouchEvent', { type: i === 0 ? 'touchStart' : 'touchMove', touchPoints: [{ x, y }] });
      await call('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    },
    async tap(x, y) {
      await call('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
      await call('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    },
    async point(x, y) {
      await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
    },
    async escape() {
      for (const type of ['rawKeyDown', 'keyUp']) await call('Input.dispatchKeyEvent', { type, key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    },
    async shot(path) {
      const { data } = await call<{ data: string }>('Page.captureScreenshot', { format: 'png' });
      writeFileSync(path, Buffer.from(data, 'base64'));
    },
    errors() {
      const said = complaints;
      complaints = [];
      return said;
    },
    async close() {
      to.end();
      await gone;
    },
  };
  return page;
}
