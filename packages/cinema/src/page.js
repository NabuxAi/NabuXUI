import { scenes } from './scenes/index.js';

/*
 * Turns a film script (plain data) into semantic HTML. It runs anywhere: a build script,
 * a Next.js server render, a CMS export. The page reads and works without any JavaScript;
 * mountFilm() then brings the picture to life.
 */

const RTL = new Set(['fa', 'ar', 'ckb', 'he', 'ur']);
/** Films whose words sit in the middle keep the subject there too. */
const CENTRED = new Set(['subtitle', 'archive']);
const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ENTITIES[c]);
/** Titles carry their emphasis inline: 'It works **while you sleep**'. */
const rich = v => esc(v).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const link = v => (/^(https?:|mailto:|tel:|[/#?.])/i.test(v ?? '') ? esc(v) : '#');
const when = (value, make) => (value ? make(value) : '');
const list = v => v ?? [];

const button = (a, kind = 'main') => when(a, () => `<a class="cx-btn cx-btn-${kind}" href="${link(a.href)}"${a.rel ? ` rel="${esc(a.rel)}"` : ''}>${esc(a.label)}</a>`);
const actions = (...all) => { const html = all.filter(Boolean).join(''); return html ? `<p class="cx-actions">${html}</p>` : ''; };

/** Camera key for the i-th of `total` moments, spread over everything the scene has. */
const keyFor = (film, i, total) => {
  const last = scenes[film.scene].keys.length - 1;
  return total < 2 ? 0 : Number(((i / (total - 1)) * last).toFixed(3));
};
const lastKey = film => scenes[film.scene].keys.length - 1;

const shot = ({ key, name, side, first, tall, cls = '' }, inner) => `
<section class="cx-shot ${cls}${tall ? ' cx-tall' : ''}" data-cx-key="${key}"${name ? ` data-cx-name="${esc(name)}"` : ''}${side ? ` data-cx-side="${side}"` : ''}>
<div class="cx-say${side === -1 ? ' cx-far' : ''}" data-cx-say${first ? ' data-cx-first' : ''}>${inner}</div>
</section>`;

// How wide a name sets, in ems and never less than it really is, so that it fills the column without leaving it.
export const nameWidth = name => [...name.replace(/\*/g, '')].reduce((sum, c) => sum + (/[mwMW]/.test(c) ? .9 : /[ijlrtfI.,:'’ ]/.test(c) ? .33 : /[A-Z0-9]/.test(c) ? .68 : .56), 0);

const opening = (film, extra = '') => shot({ key: 0, name: film.open.chapter ?? ' ', first: true, cls: 'cx-open' }, `
<h1>${when(film.open.name, v => `<span class="cx-name" style="--cx-em:${nameWidth(v).toFixed(2)}"${/^[\x20-\x7e]+$/.test(v) ? ' dir="ltr"' : ''}>${rich(v)}</span>`)}${when(film.open.line, v => ` <span class="cx-line">${rich(v)}</span>`)}</h1>
${when(film.open.text, v => `<p>${esc(v)}</p>`)}
${extra}${actions(button(film.open.action), button(film.open.second, 'quiet'))}`);

const words = s => `<h2>${rich(s.title)}</h2>${when(s.text, v => `<p>${esc(v)}</p>`)}`;

const rows = film => when(film.rows, r => `
<section class="cx-read" data-cx-dim=".9"${r.name ? ` data-cx-name="${esc(r.name)}"` : ''}>
<div class="cx-wide">${when(r.title, v => `<h2>${rich(v)}</h2>`)}
<ul class="cx-rows">${list(r.items).map(i => `<li><h3>${esc(i.t)}</h3><p>${esc(i.d)}</p></li>`).join('')}</ul></div>
</section>`);

const ticket = film => when(film.ticket, t => `
<section class="cx-read" data-cx-dim=".8" id="${esc(t.id ?? 'ticket')}"${t.chapter ? ` data-cx-name="${esc(t.chapter)}"` : ''}>
<div class="cx-ticket"><div class="cx-print cx-print-full" aria-hidden="true"></div>
<div><h2>${rich(t.name)}</h2>${when(t.text, v => `<p>${esc(v)}</p>`)}<ul>${list(t.points).map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
<div class="cx-price"><p><strong>${esc(t.price)}</strong> ${when(t.unit, v => `<span>${esc(v)}</span>`)}</p>${actions(button(t.action), button(t.second, 'quiet'))}${when(t.note, v => `<small>${esc(v)}</small>`)}</div></div>
</section>`);

const faq = film => when(film.faq, f => `
<section class="cx-read" data-cx-dim=".92"${f.chapter ? ` data-cx-name="${esc(f.chapter)}"` : ''}>
<div class="cx-narrow">${when(f.title, v => `<h2>${rich(v)}</h2>`)}
${list(f.items).map(i => `<details><summary>${esc(i.q)}</summary><p>${esc(i.a)}</p></details>`).join('')}</div>
</section>`);

const closing = film => when(film.close, c => shot({ key: lastKey(film), name: c.chapter, cls: 'cx-close' }, `${words(c)}${actions(button(c.action), button(c.second, 'quiet'))}`));

/** Six ways to tell it. Each one is a different film, not a different colour. */
const layouts = {
  /** One thing, turned in the light. */
  object(film) {
    const all = list(film.shots);
    return [opening(film), ...all.map((s, i) => shot({ key: keyFor(film, i + 1, all.length + 2), name: s.name }, words(s))),
      rows(film), steps(film), ticket(film), faq(film), closing(film)].join('');
  },

  /** A line runs down the page, station to station, and the light travels it. */
  journey(film) {
    const stations = [...list(film.shots), ...list(film.path?.steps).map(s => ({ title: s.t, text: s.d, name: s.t }))];
    const road = stations.map((s, i) => {
      const far = i % 2 === 1;
      return shot({ key: keyFor(film, i + 1, stations.length + 2), name: s.name, side: far ? -1 : 1, cls: 'cx-stop' },
        `<span class="cx-station" data-cx-station aria-hidden="true"></span>${words(s)}`);
    }).join('');
    return `<div class="cx-road"><svg class="cx-thread" data-cx-thread aria-hidden="true" preserveAspectRatio="none"><path class="cx-thread-rest"/><path class="cx-thread-live" data-cx-live/><g data-cx-bead><circle r="26"/><circle r="6"/></g></svg>
${opening(film, '<span class="cx-station cx-station-first" data-cx-station aria-hidden="true"></span>')}${road}</div>${rows(film)}${ticket(film)}${faq(film)}${closing(film)}`;
  },

  /** One night, dusk to morning, with the clock always in view. */
  night(film) {
    const all = list(film.shots);
    return [opening(film), ...all.map((s, i) => shot({ key: keyFor(film, i + 1, all.length + 2), name: s.name, tall: true }, words(s))),
      steps(film), rows(film), ticket(film), faq(film), closing(film)].join('');
  },

  /** A widescreen film with its words underneath, and the features as end credits. */
  subtitle(film) {
    const all = list(film.shots);
    const credits = when(film.rows, r => `
<section class="cx-read cx-credits" data-cx-dim=".86"${r.name ? ` data-cx-name="${esc(r.name)}"` : ''}>
<div>${when(r.title, v => `<h2>${rich(v)}</h2>`)}<dl>${list(r.items).map(i => `<div><dt>${esc(i.t)}</dt><dd>${esc(i.d)}</dd></div>`).join('')}</dl></div>
</section>`);
    return [opening(film), ...all.map((s, i) => shot({ key: keyFor(film, i + 1, all.length + 2), name: s.name, tall: true }, words(s))),
      steps(film), closing(film), credits, ticket(film), faq(film)].join('');
  },

  /** A walk down an endless hall, then its index. */
  archive(film) {
    const all = list(film.shots);
    const index = when(film.rows, r => `
<section class="cx-read cx-index" data-cx-dim=".84"${r.name ? ` data-cx-name="${esc(r.name)}"` : ''}>
<div class="cx-wide">${when(r.title, v => `<h2>${rich(v)}</h2>`)}<ul>${list(r.items).map(i => `<li><h3>${esc(i.t)}</h3><p>${esc(i.d)}</p></li>`).join('')}</ul></div>
</section>`);
    return [opening(film), ...all.map((s, i) => shot({ key: keyFor(film, i + 1, all.length + 2), name: s.name, tall: true }, words(s))),
      index, steps(film), ticket(film), faq(film), closing(film)].join('');
  },

  /** The mechanism holds still while its steps go by, and the visitor can turn it by hand. */
  machine(film) {
    const all = list(film.shots);
    const work = when(film.path, p => `
<section class="cx-pin" style="--cx-n:${p.steps.length}" data-cx-key="0:${lastKey(film)}" data-cx-steps${p.name ? ` data-cx-name="${esc(p.name)}"` : ''}>
<div class="cx-pinned"><div class="cx-side">${when(p.title, v => `<h2>${rich(v)}</h2>`)}
<ol>${p.steps.map((s, i) => `<li data-cx-step${i ? '' : ' aria-current="step"'}><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></li>`).join('')}</ol>
${when(film.labels?.dial, v => `<label class="cx-dial"><span>${esc(v)}</span><input type="range" min="0" max="${lastKey(film)}" step="0.01" value="0" data-cx-dial></label>`)}</div></div>
</section>`);
    return [opening(film), work, ...all.map((s, i) => shot({ key: keyFor(film, all.length + i, all.length * 2), name: s.name, side: i % 2 ? -1 : 1 }, words(s))),
      rows(film), ticket(film), faq(film), closing(film)].join('');
  },
};
export const TEMPLATES = Object.keys(layouts);

function steps(film) {
  return when(film.path, p => `
<section class="cx-read" data-cx-dim=".72"${p.name ? ` data-cx-name="${esc(p.name)}"` : ''}>
<div class="cx-wide">${when(p.title, v => `<h2>${rich(v)}</h2>`)}
<ol class="cx-steps">${p.steps.map(s => `<li><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></li>`).join('')}</ol></div>
</section>`);
}

const hud = film => (film.hud === false ? '' : `
<header class="cx-hud"><a class="cx-brand" dir="ltr" href="${link(film.brand?.href ?? '#')}">${rich(film.brand?.name)}</a>
<span class="cx-chapter" data-cx-chapter aria-hidden="true"></span>${when(film.menu, m => `<nav>${m.map(i => `<a href="${link(i.href)}"${i.lang ? ` lang="${esc(i.lang)}" hreflang="${esc(i.lang)}"` : ''}>${esc(i.label)}</a>`).join('')}</nav>`)}
<div class="cx-print" data-cx-progress aria-hidden="true"><i></i></div></header>`);

const bar = film => when(film.bar, b => `
<aside class="cx-bar" data-cx-bar data-cx-away>${film.hud === false ? '<div class="cx-print" data-cx-progress aria-hidden="true"><i></i></div>' : ''}<p><strong>${esc(b.title)}</strong> ${when(b.text, v => `<span>${esc(v)}</span>`)}</p>${button(b.action)}</aside>`);

/** The film as a fragment, for a page that already has its own shell. */
export function renderFilm(film) {
  if (!layouts[film.template]) throw new Error(`Unknown film template "${film.template}". Use one of: ${TEMPLATES.join(', ')}`);
  if (!scenes[film.scene]) throw new Error(`Unknown scene "${film.scene}". Use one of: ${Object.keys(scenes).join(', ')}`);
  const dir = RTL.has(film.lang) ? 'rtl' : 'ltr';
  const poster = film.posters ? `<picture><source media="(max-aspect-ratio: 86/100)" srcset="${esc(film.posters.tall)}"><img class="cx-poster" src="${esc(film.posters.wide)}" alt="" fetchpriority="high"></picture>` : '';
  return `<div class="cx cx-${film.template}" lang="${esc(film.lang)}" dir="${dir}" data-cx-scene="${film.scene}"${CENTRED.has(film.template) ? ' data-cx-centred' : ''}${film.palette ? ` data-cx-palette="${esc(JSON.stringify(film.palette))}"` : ''}${film.hours ? ` data-cx-hours="${film.hours.map(Number).join('-')}"` : ''}${film.accent ? ` style="--cx-accent:${esc(film.accent)}"` : ''}>
${when(hud(film), v => `<div class="cx-over">${v}</div>`)}
<div class="cx-stage" aria-hidden="true">${poster}<canvas data-cx-canvas></canvas><i class="cx-shade"></i>${when(film.hours, () => '<p class="cx-clock" data-cx-clock></p>')}</div>
<div class="cx-body">${layouts[film.template](film)}</div>
${bar(film)}</div>`;
}

/** The film as a whole page. `base` is where cinema.js, cinema.css and the posters live. */
export function renderDocument(film, { base = '.', head = '' } = {}) {
  const at = base.replace(/\/$/, '');
  const posters = film.posters ?? { wide: `${at}/posters/${film.scene}${CENTRED.has(film.template) ? '-mid' : RTL.has(film.lang) ? '' : '-ltr'}.webp`, tall: `${at}/posters/${film.scene}-tall.webp` };
  return `<!doctype html>
<html lang="${esc(film.lang)}" dir="${RTL.has(film.lang) ? 'rtl' : 'ltr'}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#04040b">
<title>${esc(film.title)}</title>${when(film.description, v => `<meta name="description" content="${esc(v)}">`)}
<link rel="preload" as="font" type="font/woff2" crossorigin href="${at}/fonts/${RTL.has(film.lang) ? 'vazirmatn-arabic' : 'bricolage-latin'}.woff2">
<link rel="stylesheet" href="${at}/cinema.css">${head}</head>
<body class="cx-page"><main>${renderFilm({ ...film, posters })}</main>
<script type="module" src="${at}/cinema.js"></script></body></html>
`;
}
