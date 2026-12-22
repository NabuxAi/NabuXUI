/**
 * Walks through pages like a reader and saves what it sees as one strip per page.
 *   node scripts/look.mjs out-dir <page.html|url> ... [--size=1440x810] [--at=0,.2,.5,1] [--calm] [--no-gpu] [--no-js]
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { open } from './browser.mjs';

const args = process.argv.slice(2);
const flag = (name, fallback) => args.find(a => a.startsWith(`--${name}`))?.split('=')[1] ?? (args.includes(`--${name}`) ? true : fallback);
const [out, ...pages] = args.filter(a => !a.startsWith('--'));
const [width, height] = String(flag('size', '1040x585')).split('x').map(Number);
const marks = String(flag('at', '0,.2,.42,.64,.86,1')).split(',').map(Number);
await mkdir(out, { recursive: true });

const { browser, site, close } = await open({ gpu: !flag('no-gpu', false) });
let bad = 0;
for (const target of pages) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: flag('calm', false) ? 'reduce' : 'no-preference', javaScriptEnabled: !flag('no-js', false), hasTouch: width < 700 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  page.on('response', r => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  // Layout is what is being looked at, so the picture may be coarse: --scale=.54 shows it as shipped.
  await page.route(/\.html(\?|$)/, async route => { const r = await route.fetch(); await route.fulfill({ response: r, body: (await r.text()).replace('data-cx-scene', `data-cx-scale="${flag('scale', '.3')}" data-cx-scene`) }); });
  await page.goto(/^https?:/.test(target) ? target : `${site.url}/public/${target}`, { waitUntil: 'load' });
  if (!flag('no-js', false) && !flag('no-gpu', false)) await page.waitForSelector('[data-cx-playing]', { timeout: 15000 }).catch(() => errors.push('the film never started'));
  const frames = [];
  for (const at of marks) {
    if (!flag('no-js', false)) await page.evaluate(at => scrollTo({ top: (document.documentElement.scrollHeight - innerHeight) * at, behavior: 'instant' }), at);
    else await page.mouse.wheel(0, at ? height * 3 : 0);
    await page.waitForTimeout(800);
    frames.push((await page.screenshot({ type: 'jpeg', quality: 82 })).toString('base64'));
  }
  const facts = flag('no-js', false) ? {} : await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - innerWidth,
    tall: Math.round(document.documentElement.scrollHeight / innerHeight * 10) / 10,
    small: [...document.querySelectorAll('a,button,summary,input')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height < 43.5; }).map(e => e.textContent.trim().slice(0, 20) || e.type),
  }));
  const cols = width < height ? marks.length : 2;
  const w = width < height ? 300 : 720;
  const sheet = await context.newPage();
  if (flag('no-js', false)) { await writeFile(join(out, `${target.replace(/\W+/g, '_')}.jpg`), Buffer.from(frames[0], 'base64')); }
  else {
    await sheet.setViewportSize({ width: w * cols, height: 200 });
    await sheet.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${cols},${w}px);background:#555;gap:0">${frames.map(f => `<img style="width:100%;display:block;outline:1px solid #555" src="data:image/jpeg;base64,${f}">`).join('')}`);
    await sheet.screenshot({ path: join(out, `${target.replace(/\W+/g, '_')}_${width}${flag('calm', false) ? '_calm' : ''}.jpg`), type: 'jpeg', quality: 80, fullPage: true });
  }
  if (errors.length || facts.overflow > 0 || facts.small?.length) bad++;
  console.log(target, JSON.stringify(facts), errors.length ? errors : 'no errors');
  await context.close();
}
await close();
process.exitCode = bad ? 1 : 0;
