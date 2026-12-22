/**
 * Builds what a site needs, into public/ (committed, because the playground image has no Node step for it):
 *   cinema.js cinema.css fonts/ posters/ and the six demonstration films in three languages.
 *   node scripts/build.mjs [--posters[=seal,hall]]     posters need a Chrome with a GPU, so they are opt-in
 */
import { cp, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { films } from '../films/index.js';
import { galleryFile, renderGallery } from '../src/gallery.js';
import { renderDocument } from '../src/page.js';
import { scenes } from '../src/scenes/index.js';
import { root } from './browser.mjs';

const out = join(root, 'public');
const loadEsbuild = () => {
  for (const from of [root, process.env.ESBUILD_FROM].filter(Boolean)) {
    try { return createRequire(join(from, 'package.json'))('esbuild'); } catch { /* try the next place */ }
  }
  throw new Error('esbuild was not found. Run npm install here, or set ESBUILD_FROM to a folder whose node_modules has it.');
};

/** Shader source survives minifying as text, so squeeze its spaces and comments here. */
const squeeze = {
  name: 'glsl',
  setup(build) {
    build.onLoad({ filter: /(shader|scenes\/\w+)\.js$/ }, async ({ path }) => {
      const source = await readFile(path, 'utf8');
      const contents = source.replace(/`([^`]*)`/g, (_, glsl) => `\`${glsl
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .split('\n').map(l => l.trim()).filter(Boolean)
        .reduce((text, l) => text + (l.startsWith('#') ? `\n${l}\n` : `${l} `), '')
        .replace(/\n\s*\n/g, '\n')}\``);
      return { contents, loader: 'js' };
    });
  },
};

const { build } = loadEsbuild();
await mkdir(out, { recursive: true });
await build({ entryPoints: [join(root, 'src/auto.js')], outfile: join(out, 'cinema.js'), bundle: true, minify: true, format: 'esm', target: 'es2020', plugins: [squeeze], charset: 'utf8' });
await build({ entryPoints: [join(root, 'src/cinema.css')], outfile: join(out, 'cinema.css'), bundle: true, minify: true, external: ['fonts/*'], target: ['chrome108', 'safari15.4', 'firefox110'] });
await rm(join(out, 'fonts'), { recursive: true, force: true });
await cp(join(root, 'fonts'), join(out, 'fonts'), { recursive: true });
for (const film of films) for (const lang of ['en', 'fa', 'ar']) await writeFile(join(out, `${film.slug}.${lang}.html`), renderDocument(film.in(lang)));
for (const lang of ['en', 'fa', 'ar']) await writeFile(join(out, galleryFile(lang)), renderGallery(films, scenes, lang));

const posters = process.argv.find(a => a.startsWith('--posters'));
if (posters) {
  const { renderPosters } = await import('./posters.mjs');
  await renderPosters(join(out, 'posters'), posters.split('=')[1]?.split(','));
}
const missing = [];
for (const name of Object.keys(scenes)) for (const tail of ['', '-ltr', '-tall']) await stat(join(out, `posters/${name}${tail}.webp`)).catch(() => missing.push(name + tail));
if (missing.length) console.warn(`Posters missing (run with --posters): ${missing.join(', ')}`);
for (const file of ['cinema.js', 'cinema.css']) {
  const body = await readFile(join(out, file));
  console.log(`${file}: ${(body.length / 1024).toFixed(1)} KB, ${(gzipSync(body).length / 1024).toFixed(1)} KB gzipped`);
}
