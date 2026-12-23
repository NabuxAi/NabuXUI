# @nabuxui/cinema

Scroll-driven 3D film pages. One engine, eighteen scenes, six templates, three languages. No video files and no
runtime dependencies: a page loads about 18 KB of script and one poster.

Live: `/cinema` in the playground.

## Make a page

A page is a script (plain data) plus a scene.

```js
import { renderFilm } from './public/render.js';   // server, build step, CMS export

const html = renderFilm({
  template: 'object',            // object · journey · night · subtitle · archive · machine
  scene: 'seal',                 // any key of src/scenes
  lang: 'fa',                    // sets direction, digits and the side the words stand on
  brand: { name: 'Im**print**', href: '/' },
  open: { name: 'Im**print**', line: 'Your name, **cut in stone**', text: '…', action: { label: 'Order', href: '#ticket' } },
  shots: [{ name: 'The print', title: 'It rolls once and **says who you are**', text: '…' }],
  rows: { title: '…', items: [{ t: '…', d: '…' }] },
  ticket: { name: '…', price: '$640', points: ['…'], action: { label: '…', href: '…' } },
  faq: { title: '…', items: [{ q: '…', a: '…' }] },
  close: { title: '…', action: { label: '…', href: '…' } },
});
```

```js
import { mountFilm } from './public/film.js';      // browser
const stop = mountFilm(document.querySelector('[data-cx-scene]'));
```

`**two stars**` make words heavy. Leave a part out and its section disappears. `hud: false` drops the header when the
site has its own. `renderDocument(film)` writes the whole page instead of a fragment.

## The templates

| Template | What it does | Good for |
| --- | --- | --- |
| `object` | One thing turned in the light | a product with a single idea |
| `journey` | A line runs down the page and a light travels it | courses, processes, sales |
| `night` | A clock runs from `hours[0]` to `hours[1]` (minutes) | things that work while you sleep |
| `subtitle` | Widescreen, words as subtitles, features as end credits | writing, media |
| `archive` | A walk down an endless hall, then its index | search, libraries |
| `machine` | Steps go by while the mechanism turns; visitors can turn it by hand | workflows, tools |

## How the camera follows the page

Sections name camera keys, not scroll percentages, so adding a paragraph never breaks the film:

- `data-cx-key="2"`: the camera reaches key 2 when the section is centred.
- `data-cx-key="1:4"`: it travels from key 1 to key 4 while the section is pinned.
- `data-cx-dim=".8"`: the film steps back so the section can be read.

## Add a scene

A scene is `{ keys, glsl, palette? }`. `glsl` defines `vec2 map(vec3 p)` returning distance and material; `sx` is the
scene's own state (how far the seal has rolled, how many windows are lit). The optional hooks and the seven materials are
listed at the top of `src/shader.js`. A key is `[camera, target, lens, state, light, focus, shift]`. A positive shift
puts the subject on the left for right-to-left text; it is mirrored for left-to-right.

## What happens when it cannot run

No JavaScript, no WebGL, data saving, or a software renderer: the poster stays and the page reads as normal text.
Reduced motion: the camera cuts between keys and nothing drifts. Slow GPU: resolution drops first, then the idle
movement stops.

## Commands

```bash
npm install
npm run build                      # public/ is committed: the playground image has no build step for it
node scripts/build.mjs --posters   # needs Chrome with a GPU
npm test
node scripts/sheet.mjs out seal    # contact sheet of a scene's keys
node scripts/look.mjs out object.fa.html --size=390x844 [--calm] [--no-gpu]
```

Fonts: Vazirmatn and Bricolage Grotesque, both under the SIL Open Font License.
