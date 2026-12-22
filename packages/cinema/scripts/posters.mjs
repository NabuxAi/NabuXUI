/** The first frame of every scene, wide and tall: what shows before the film starts, or instead of it. */
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { open } from './browser.mjs';
import { scenes } from '../src/scenes/index.js';

export async function renderPosters(dir, names = Object.keys(scenes)) {
  await mkdir(dir, { recursive: true });
  const { browser, site, close } = await open();
  const page = await browser.newPage();
  await page.goto(`${site.url}/__blank`);
  for (const name of names) {
    const shots = await page.evaluate(async name => {
      const [{ createRenderer }, { scenes }] = await Promise.all([import('/src/gl.js'), import('/src/scenes/index.js')]);
      const scene = scenes[name];
      const canvas = document.createElement('canvas');
      let renderer;
      await new Promise((ok, no) => { renderer = createRenderer(canvas, scene, { preserve: true, onReady: () => setTimeout(ok), onError: no }); });
      const [camera, target, lens, state, light, focus, shift] = scene.keys[0];
      const made = {};
      for (const [tail, width, height, offset] of [['', 1440, 810, [shift, 0]], ['-ltr', 1440, 810, [-shift, 0]], ['-tall', 720, 1440, [0, -0.62]]]) {
        renderer.draw({ camera, target, lens, state, light, focus, time: 3, offset }, { width, height, scale: 1, ratio: 1 });
        made[tail] = canvas.toDataURL('image/webp', 0.72).split(',')[1];
      }
      renderer.destroy();
      return made;
    }, name);
    for (const [tail, data] of Object.entries(shots)) await writeFile(join(dir, `${name}${tail}.webp`), Buffer.from(data, 'base64'));
    console.log(`poster ${name}`);
  }
  await close();
}
