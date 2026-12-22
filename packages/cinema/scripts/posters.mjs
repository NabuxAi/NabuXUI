/**
 * The first frame of a film: what shows before it starts, or instead of it.
 *   node scripts/posters.mjs out-dir jobs.json      jobs: [{ "file": "nabudesk", "scene": "tablets", "palette": {…}, "sides": ["-tall"] }]
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { open } from './browser.mjs';

/** Sides: '' for right-to-left words, '-ltr' for left-to-right, '-tall' for phones, '-mid' for centred words. */
export async function renderPosters(dir, jobs) {
  await mkdir(dir, { recursive: true });
  const { browser, site, close } = await open();
  const page = await browser.newPage();
  await page.goto(`${site.url}/__blank`);
  for (const job of jobs) {
    const shots = await page.evaluate(async ({ scene: name, palette, sides = ['', '-ltr', '-tall'] }) => {
      const [{ createRenderer }, { scenes }, { shiftFor }] = await Promise.all([import('/src/gl.js'), import('/src/scenes/index.js'), import('/src/film.js')]);
      const scene = scenes[name];
      const canvas = document.createElement('canvas');
      let renderer;
      await new Promise((ok, no) => { renderer = createRenderer(canvas, scene, { palette, preserve: true, onReady: () => setTimeout(ok), onError: no }); });
      const [camera, target, lens, state, light, focus, shift] = scene.keys[0];
      const views = { '': [1440, 810, [shiftFor(shift, true), 0]], '-ltr': [1440, 810, [shiftFor(shift, false), 0]], '-mid': [1440, 810, [0, 0]], '-tall': [720, 1440, [0, -0.62]] };
      const made = {};
      for (const side of sides) {
        const [width, height, offset] = views[side];
        renderer.draw({ camera, target, lens, state, light, focus, time: 3, offset }, { width, height, scale: 1, ratio: 1 });
        made[side] = canvas.toDataURL('image/webp', 0.72).split(',')[1];
      }
      renderer.destroy();
      return made;
    }, job);
    for (const [side, data] of Object.entries(shots)) await writeFile(join(dir, `${job.file}${side}.webp`), Buffer.from(data, 'base64'));
    console.log(`poster ${job.file}`);
  }
  await close();
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const [dir, jobs] = process.argv.slice(2);
  await renderPosters(dir, JSON.parse(await readFile(jobs, 'utf8')));
}
