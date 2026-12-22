/**
 * Contact sheets for scenes: every camera key of a scene side by side.
 *   node scripts/sheet.mjs out-dir [scene ...] [--tall] [--ltr]
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { open } from './browser.mjs';
import { scenes } from '../src/scenes/index.js';

const args = process.argv.slice(2);
const flags = new Set(args.filter(a => a.startsWith('--')));
const [out, ...picked] = args.filter(a => !a.startsWith('--'));
if (!out) throw new Error('Say where the sheets go: node scripts/sheet.mjs out-dir');
const names = picked.length ? picked : Object.keys(scenes);
const [w, h] = flags.has('--tall') ? [360, 640] : [800, 450];

await mkdir(out, { recursive: true });
const { browser, site, close } = await open();
const page = await browser.newPage();
page.on('pageerror', e => console.log('page error:', e.message));
await page.goto(`${site.url}/__blank`);
let failed = 0;
for (const name of names) {
  const result = await page.evaluate(async ({ name, w, h, ltr }) => {
    const [{ createRenderer }, { scenes }] = await Promise.all([import('/src/gl.js'), import('/src/scenes/index.js')]);
    const scene = scenes[name];
    const canvas = document.createElement('canvas');
    const cols = scene.keys.length > 4 ? 3 : 2;
    const sheet = Object.assign(document.createElement('canvas'), { width: w * cols, height: h * Math.ceil(scene.keys.length / cols) });
    const ink = sheet.getContext('2d');
    const started = performance.now();
    let renderer;
    try {
      await new Promise((ok, no) => { renderer = createRenderer(canvas, scene, { preserve: true, onReady: () => setTimeout(ok), onError: no }); });
    } catch (e) { return { error: e.message }; }
    const compiled = performance.now() - started;
    const gl = canvas.getContext('webgl');
    let drawn = 0;
    scene.keys.forEach(([camera, target, lens, state, light, focus, shift], i) => {
      const from = performance.now();
      renderer.draw({ camera, target, lens, state, light, focus, time: 3 + i, offset: h > w ? [0, -.62] : [ltr ? -shift : shift, 0] }, { width: w, height: h, scale: 1, ratio: 1 });
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
      drawn += performance.now() - from;
      ink.drawImage(canvas, (i % cols) * w, Math.floor(i / cols) * h);
    });
    renderer.destroy();
    return { compiled: Math.round(compiled), frame: Math.round(drawn / scene.keys.length), image: sheet.toDataURL('image/jpeg', .9).split(',')[1] };
  }, { name, w, h, ltr: flags.has('--ltr') });
  if (result.error) { failed++; console.log(`${name}: DOES NOT COMPILE\n${result.error}`); continue; }
  await writeFile(join(out, `${name}.jpg`), Buffer.from(result.image, 'base64'));
  console.log(`${name}: compiled ${result.compiled} ms, ${result.frame} ms a frame at ${w}x${h}`);
}
await close();
process.exitCode = failed ? 1 : 0;
