import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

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

export async function browser(): Promise<Page> {
  const profile = mkdtempSync(join(tmpdir(), 'dice-and-taxis-'));
  const flags = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${profile}`, '--remote-debugging-port=0'];
  const child = spawn(process.env.CHROME ?? 'chromium', [...flags, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const address = await new Promise<string>((done, fail) => {
    let text = '';
    child.on('error', fail);
    child.stderr.on('data', (chunk: Buffer) => {
      text += chunk.toString();
      const found = text.match(/ws:\/\/\S+/);
      if (found) done(found[0]);
    });
  });

  const socket = new WebSocket(address);
  await new Promise((done) => socket.addEventListener('open', done, { once: true }));
  const waiting = new Map<number, { done: (result: unknown) => void; fail: (error: Error) => void }>();
  let complaints: string[] = [];
  let sent = 0;
  socket.addEventListener('message', ({ data }) => {
    const { id, method, params, result, error } = JSON.parse(String(data)) as Message;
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
  });
  const send = <T>(method: string, params: object = {}, sessionId?: string) =>
    new Promise<T>((done, fail) => {
      sent += 1;
      waiting.set(sent, { done: done as (result: unknown) => void, fail });
      socket.send(JSON.stringify({ id: sent, method, params, sessionId }));
    });

  const { targetId } = await send<{ targetId: string }>('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send<{ sessionId: string }>('Target.attachToTarget', { targetId, flatten: true });
  const call = <T>(method: string, params?: object) => send<T>(method, params, sessionId);
  await call('Page.enable');
  await call('Runtime.enable');

  const page: Page = {
    async size(width, height) {
      await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: true });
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
      const gone = new Promise((done) => child.once('exit', done));
      child.kill();
      await gone;
      rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    },
  };
  return page;
}
