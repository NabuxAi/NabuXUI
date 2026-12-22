/** Opens the machine's headless Chrome with a real GPU and serves this package to it. */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync, readdirSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { homedir } from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('..', import.meta.url));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.json': 'application/json' };

const loadPlaywright = () => {
  const places = [process.env.PLAYWRIGHT_FROM, root, join(root, '../motionsites/')].filter(Boolean);
  for (const from of places) {
    try { return createRequire(join(from, 'package.json'))('playwright-core'); } catch { /* try the next place */ }
  }
  throw new Error('playwright-core was not found. Set PLAYWRIGHT_FROM to a folder whose node_modules has it.');
};

const chrome = () => {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const cache = join(homedir(), '.cache/puppeteer/chrome-headless-shell');
  for (const version of existsSync(cache) ? readdirSync(cache) : []) {
    for (const inner of readdirSync(join(cache, version))) {
      const file = join(cache, version, inner, 'chrome-headless-shell');
      if (existsSync(file)) return file;
    }
  }
  return undefined;
};

export async function serve(dir = root) {
  const server = createServer(async (req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (path === '/__blank') { res.writeHead(200, { 'content-type': TYPES['.html'] }); res.end('<!doctype html><meta charset=utf-8><body style="margin:0;background:#000">'); return; }
    try {
      const body = await readFile(join(dir, path));
      res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
      res.end(body);
    } catch { res.writeHead(404); res.end('not found'); }
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  return { url: `http://127.0.0.1:${server.address().port}`, close: () => server.close() };
}

export async function open(options = {}) {
  const { chromium } = loadPlaywright();
  const site = await serve();
  const browser = await chromium.launch({
    executablePath: chrome(),
    args: options.gpu === false ? ['--disable-gpu', '--disable-webgl', '--disable-3d-apis'] : ['--use-angle=metal', '--ignore-gpu-blocklist'],
  });
  return { browser, site, close: async () => { await browser.close(); site.close(); } };
}
