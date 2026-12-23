import assert from 'node:assert/strict';
import { test } from 'node:test';
import { films } from '../films/index.js';
import { cameraAt, planStops, stopAt } from '../src/film.js';
import { renderDocument, renderFilm, TEMPLATES } from '../src/page.js';
import { scenes } from '../src/scenes/index.js';

const LANGS = ['en', 'fa', 'ar'];

test('every scene has usable camera keys', () => {
  for (const [name, scene] of Object.entries(scenes)) {
    assert.ok(scene.keys.length >= 4, `${name} needs at least four keys`);
    for (const key of scene.keys) {
      assert.equal(key.length, 7, `${name}: camera, target, lens, state, light, focus, shift`);
      assert.ok(key.flat().every(Number.isFinite), `${name}: a key holds something that is not a number`);
    }
    assert.match(scene.glsl, /vec2 map\(vec3 p\)/, `${name} has no map()`);
  }
});

test('the camera lands exactly on its keys and stays inside them', () => {
  const { keys } = scenes.seal;
  const near = (at, key) => cameraAt(keys, at).flat().forEach((v, i) => assert.ok(Math.abs(v - key.flat()[i]) < 1e-9, `at ${at}, value ${i}`));
  keys.forEach((key, i) => near(i, key));
  near(99, keys.at(-1));
  near(-3, keys[0]);
});

test('stops follow the page, in order', () => {
  const stops = planStops([
    { top: 0, height: 1000, key: 0 },
    { top: 1000, height: 4000, key: 1, to: 3 },
    { top: 5000, height: 3000, dim: 0.9 },
    { top: 8000, height: 1000, key: 4 },
  ], 1000);
  for (let i = 1; i < stops.length; i++) assert.ok(stops[i].y >= stops[i - 1].y, `stop ${i} goes backwards`);
  assert.equal(stopAt(stops, -500).key, 0);
  assert.equal(stopAt(stops, 1000).key, 1);
  assert.equal(stopAt(stops, 2500).key, 2, 'a pinned section moves evenly');
  assert.equal(stopAt(stops, 4000).key, 3);
  assert.equal(stopAt(stops, 6000).dim, 0.9, 'a long read stays dimmed');
  assert.equal(stopAt(stops, 6000).key, 3, 'and holds the camera');
  assert.equal(stopAt(stops, 1e6).key, 4);
});

test('all six templates render in all three languages, with one h1 and no raw emphasis marks', () => {
  assert.deepEqual(films.map(f => f.slug).sort(), [...TEMPLATES].sort());
  for (const film of films) for (const lang of LANGS) {
    const html = renderDocument(film.in(lang));
    assert.equal(html.match(/<h1/g)?.length, 1, `${film.slug}.${lang}`);
    assert.ok(!html.includes('**'), `${film.slug}.${lang} shows raw ** marks`);
    assert.ok(!/undefined|\[object|NaN/.test(html), `${film.slug}.${lang} prints an empty value`);
    assert.ok(html.includes(`dir="${lang === 'en' ? 'ltr' : 'rtl'}"`));
    const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1]));
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(id), `${film.slug}.${lang} links to #${id}, which is not there`);
  }
});

test('the three languages of a film say the same things', () => {
  const shape = v => (Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, shape(v[k])])) : typeof v);
  for (const film of films) {
    const [en, ...rest] = LANGS.map(l => shape({ ...film.in(l), menu: 0 }));
    for (const other of rest) assert.deepEqual(other, en, film.slug);
  }
});

test('words from a script cannot become markup', () => {
  const html = renderFilm({ template: 'object', scene: 'seal', lang: 'en', brand: { name: 'x', href: 'javascript:alert(1)' },
    open: { line: '<img src=x onerror=alert(1)>', action: { label: '"><script>', href: 'javascript:alert(1)' } }, accent: 'red"><script>' });
  assert.ok(!html.includes('<script>') && !html.includes('<img src=x') && !html.includes('javascript:'));
});

test('an unknown template or scene is named in the error', () => {
  assert.throws(() => renderFilm({ template: 'opera', scene: 'seal' }), /opera/);
  assert.throws(() => renderFilm({ template: 'object', scene: 'teapot' }), /teapot/);
});

test('a name is never set wider than its column', async () => {
  const { nameWidth } = await import('../src/page.js');
  // Real widths in ems at the weights the film uses, measured in a browser.
  const real = { 'Nabu**OS**': 3.53, 'Nabu**CRM**': 4.43, 'Nabu**Form**': 4.67, 'Nabu**Writer**': 5.12, 'Zoey**HQ**': 3.43, 'Mr **ChatGPT**': 5.36, 'Nabu **Commander**': 8.2, 'Creative **Studio**': 6.62 };
  for (const [name, width] of Object.entries(real)) {
    assert.ok(nameWidth(name) >= width, `${name} would leave its column`);
    assert.ok(nameWidth(name) < width * 1.12, `${name} would be set too small`);
  }
});
