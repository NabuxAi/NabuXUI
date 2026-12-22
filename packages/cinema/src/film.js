import { createRenderer } from './gl.js';
import { scenes } from './scenes/index.js';

/*
 * The director. A page is a column of ordinary sections; some of them name a camera key:
 *
 *   <section data-cx-key="2">        the camera reaches key 2 when this section is centred
 *   <section data-cx-key="1:4">      the camera travels from key 1 to key 4 while it is pinned
 *   <section data-cx-dim=".8">       the film steps back so the section can be read
 *
 * Between sections the camera is interpolated, so adding a paragraph never breaks the film.
 */

const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const ease = v => v * v * (3 - 2 * v);
const lerp = (a, b, k) => (Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k);

/** Keys are framed for words on the right; mirrored, the subject needs a little less room. */
export const shiftFor = (shift, rtl) => (rtl ? shift : -0.8 * shift);

/** Camera at a fractional key: 1.5 is half way from the second key to the third. */
export const cameraAt = (keys, k) => {
  const at = clamp(k, 0, keys.length - 1);
  const i = Math.min(Math.floor(at), keys.length - 2);
  return keys[i].map((v, j) => lerp(v, keys[i + 1][j], at - i));
};

/** The stops a page makes: scroll position, camera key, dimming and side for each section. */
export const planStops = (sections, viewport) => {
  const stops = [];
  let key = 0;
  for (const s of sections) {
    const middle = s.top + s.height / 2 - viewport / 2;
    const side = s.side ?? 1;
    const dim = s.dim ?? 0;
    if (s.to != null) {
      const end = Math.max(s.top + 1, s.top + s.height - viewport);
      stops.push({ y: s.top, key: s.key, dim, side, straight: true }, { y: end, key: s.to, dim, side });
      key = s.to;
    } else if (s.height > viewport * 1.7 && dim) {
      // A long read holds its dimming from its first screen to its last.
      key = s.key ?? key;
      stops.push({ y: s.top - viewport * 0.25, key, dim, side }, { y: s.top + s.height - viewport * 0.75, key, dim, side });
    } else {
      key = s.key ?? key;
      stops.push({ y: middle, key, dim, side });
    }
  }
  return stops;
};

export const stopAt = (stops, y) => {
  if (!stops.length) return { key: 0, dim: 0, side: 1 };
  if (y <= stops[0].y) return stops[0];
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (y > b.y) continue;
    const raw = clamp((y - a.y) / Math.max(1, b.y - a.y));
    const k = a.straight ? raw : ease(raw);
    return { key: lerp(a.key, b.key, k), dim: lerp(a.dim, b.dim, k), side: lerp(a.side, b.side, k) };
  }
  return stops[stops.length - 1];
};

const readSection = el => {
  const [key, to] = (el.dataset.cxKey ?? '').split(':').map(v => (v === '' ? undefined : Number(v)));
  return {
    key, to,
    dim: el.dataset.cxDim ? Number(el.dataset.cxDim) : 0,
    side: el.dataset.cxSide ? Number(el.dataset.cxSide) : undefined,
  };
};

const isSoftware = gl => {
  const info = gl?.getExtension('WEBGL_debug_renderer_info');
  return info ? /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : false;
};

/**
 * Starts the film inside `root` (an element made by renderFilm). Returns a function that stops it.
 * Without WebGL, with data saving on, or on a software renderer, the poster stays and the text still reads.
 */
export function mountFilm(root, options = {}) {
  const scene = scenes[options.scene ?? root.dataset.cxScene];
  const canvas = root.querySelector('[data-cx-canvas]');
  if (!scene || !canvas) return () => {};

  const palette = options.palette ?? (root.dataset.cxPalette ? JSON.parse(root.dataset.cxPalette) : undefined);
  const centred = root.hasAttribute('data-cx-centred');
  const rtl = getComputedStyle(root).direction === 'rtl';
  const digits = new Intl.NumberFormat(root.lang || document.documentElement.lang || 'en', { minimumIntegerDigits: 2, useGrouping: false });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const all = sel => [...root.querySelectorAll(sel)];
  const parts = {
    sections: all('[data-cx-key],[data-cx-dim]'), says: all('[data-cx-say]'), progress: all('[data-cx-progress]'),
    chapter: all('[data-cx-chapter]'), clock: all('[data-cx-clock]'), steps: all('[data-cx-steps]'),
    thread: root.querySelector('[data-cx-thread]'), dial: root.querySelector('[data-cx-dial]'), bar: root.querySelector('[data-cx-bar]'),
  };
  const [clockFrom, clockTo] = (root.dataset.cxHours ?? '').split('-').map(Number);

  let stops = [];
  let marks = [];
  let area = { top: 0, height: 1, view: 1, width: 1 };
  let y = scrollY;
  let raf = 0;
  let last = 0;
  let time = 0;
  let born = 0;
  let visible = true;
  let scale = Number(options.scale ?? root.dataset.cxScale) || ((navigator.deviceMemory ?? 8) <= 4 || innerWidth < 700 ? 0.44 : 0.54);
  let slow = 0;
  let fast = 0;
  let patience = 90;
  let still = false;
  let tick = 0;
  let hand = null;
  let shown = false;
  let drawn = '';
  let stopped = false;
  let chapter = null;

  const probe = navigator.connection?.saveData ? null : document.createElement('canvas').getContext('webgl');
  const capable = Boolean(probe) && (options.force || !isSoftware(probe));
  probe?.getExtension('WEBGL_lose_context')?.loseContext();
  const renderer = capable
    ? createRenderer(canvas, scene, { palette, onReady: () => { born = 0; drawn = ''; wake(); }, onError: e => { console.error(e); root.dataset.cxStill = ''; } })
    : null;
  if (!renderer) root.dataset.cxStill = '';
  root.dataset.cxOn = '';

  const measure = () => {
    const box = root.getBoundingClientRect();
    area = { top: box.top + scrollY, height: box.height, view: innerHeight, width: root.clientWidth };
    const place = el => { const r = el.getBoundingClientRect(); return { top: r.top + scrollY, height: r.height }; };
    const sections = parts.sections.map(el => ({ ...readSection(el), ...place(el), name: el.dataset.cxName }));
    stops = planStops(sections, area.view);
    marks = sections.filter(s => s.name);
    parts.says.forEach(el => { el.cx = place(el.closest('section') ?? el); });
    parts.steps.forEach(el => { el.cx = { ...place(el), items: [...el.querySelectorAll('[data-cx-step]')] }; });
    drawThread();
    wake();
  };

  /** The journey's path: one line through every station, drawn as far as the reader has come. */
  const drawThread = () => {
    const svg = parts.thread;
    if (!svg) return;
    const box = svg.parentElement.getBoundingClientRect();
    const points = all('[data-cx-station]').map(el => {
      const r = el.getBoundingClientRect();
      return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top];
    });
    if (points.length < 2) return;
    const first = [points[0][0], Math.max(0, points[0][1] - area.view * 0.5)];
    const line = [first, ...points].map(([px, py], i, list) => {
      if (!i) return `M${px} ${py}`;
      const [qx, qy] = list[i - 1];
      const bend = (py - qy) * 0.5;
      return `C${qx} ${qy + bend} ${px} ${py - bend} ${px} ${py}`;
    }).join('');
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    svg.querySelectorAll('path').forEach(p => p.setAttribute('d', line));
    const live = svg.querySelector('[data-cx-live]');
    svg.cx = { live, length: live.getTotalLength(), top: box.top + scrollY, bead: svg.querySelector('[data-cx-bead]'), from: first[1], to: points.at(-1)[1] };
    live.style.strokeDasharray = svg.cx.length;
  };

  const followThread = at => {
    const t = parts.thread?.cx;
    if (!t) return;
    // Find the point of the path level with the middle of the screen.
    const want = clamp(at + area.view * 0.56 - t.top, t.from, t.to);
    let lo = 0;
    let hi = t.length;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2;
      if (t.live.getPointAtLength(mid).y < want) lo = mid; else hi = mid;
    }
    const p = t.live.getPointAtLength(lo);
    t.live.style.strokeDashoffset = t.length - lo;
    t.bead.setAttribute('transform', `translate(${p.x} ${p.y})`);
  };

  const dress = (at, progress, { key, dim }) => {
    root.toggleAttribute('data-cx-reading', dim > 0.4);
    if (parts.dial && hand == null) parts.dial.value = key;
    parts.progress.forEach(el => el.style.setProperty('--cx-p', progress.toFixed(4)));
    const name = [...marks].reverse().find(m => at + area.view * 0.5 >= m.top)?.name ?? marks[0]?.name;
    if (name && name !== chapter) { chapter = name; parts.chapter.forEach(el => { el.textContent = name; }); }
    if (parts.clock.length && Number.isFinite(clockTo)) {
      const minutes = (Math.round(lerp(clockFrom, clockTo, progress) / 5) * 5) % 1440;
      const text = `${digits.format(Math.floor(minutes / 60))}:${digits.format(minutes % 60)}`;
      parts.clock.forEach(el => { if (el.textContent !== text) el.textContent = text; el.style.opacity = (1 - dim).toFixed(2); });
    }
    for (const el of parts.steps) {
      const p = clamp((at - el.cx.top) / Math.max(1, el.cx.height - area.view));
      const active = Math.min(el.cx.items.length - 1, Math.floor(p * el.cx.items.length));
      el.cx.items.forEach((item, i) => {
        if (i === active) item.setAttribute('aria-current', 'step'); else item.removeAttribute('aria-current');
      });
    }
    if (parts.bar) parts.bar.toggleAttribute('data-cx-away', at < area.top + area.view * 0.6 || at > area.top + area.height - area.view * 0.4);
    if (reduced.matches) { parts.says.forEach(el => { el.style.opacity = ''; el.style.transform = ''; }); return; }
    for (const el of parts.says) {
      const { top, height } = el.cx;
      const from = el.hasAttribute('data-cx-first') ? 1 : clamp((at - top + area.view * 0.5) / (area.view * 0.36));
      const until = clamp((top + height - area.view * 0.52 - at) / (area.view * 0.34));
      const o = ease(Math.min(from, until));
      el.style.opacity = o.toFixed(3);
      el.style.transform = `translate3d(0,${((from < until ? 1 : -1) * (1 - o) * 34).toFixed(1)}px,0)`;
    }
  };

  const adapt = (dt, moving) => {
    if (time < 1.2 || dt > 400) return;
    if (dt > 42) {
      fast = 0;
      if (++slow < 10) return;
      slow = 0;
      if (scale > 0.26) { scale = Math.max(0.25, scale * 0.82); patience *= 1.6; } else if (!moving) still = true;
      return;
    }
    slow = Math.max(0, slow - 1);
    if (dt < 21 && scale < 0.62 && ++fast > patience) { scale = Math.min(0.62, scale * 1.15); fast = 0; }
  };

  const frame = now => {
    raf = 0;
    if (stopped) return;
    const dt = Math.min(500, now - last || 16);
    last = now;
    const calm = reduced.matches;
    const goal = scrollY;
    y = calm ? goal : y + (goal - y) * (1 - Math.exp(-Math.min(dt, 100) / 130));
    if (Math.abs(goal - y) < 0.4) y = goal;
    const moving = y !== goal;
    const progress = clamp((y - area.top) / Math.max(1, area.height - area.view));
    const at = stopAt(stops, y);
    dress(y, progress, at);
    followThread(y);

    if (renderer?.ready && visible) {
      if (!born) born = now;
      if (!calm && !still) time += Math.min(dt, 100) / 1000;
      const key = hand ?? at.key;
      const covered = at.dim > 0.97;
      const [camera, target, lens, state, light, focus, shift] = cameraAt(scene.keys, calm ? Math.round(key) : key);
      const tall = area.width < area.view * 0.86;
      const rise = calm ? 1 : ease(clamp((now - born) / 1800));
      const signature = `${key.toFixed(4)}|${at.dim.toFixed(3)}|${area.width}|${area.view}`;
      // While nobody scrolls the film only breathes, and half the frames are enough for that.
      const due = moving || signature !== drawn || rise < 1 || (!calm && !still && !covered && tick++ % 2 === 0);
      if (due && !(covered && signature === drawn)) {
        const sway = calm ? 0 : 1;
        renderer.draw({
          camera: [camera[0] + Math.sin(time * 0.35) * 0.018 * sway, camera[1] + Math.sin(time * 0.27) * 0.012 * sway, camera[2]],
          target, lens, state, focus, time,
          light: light * (0.45 + 0.55 * rise),
          dim: at.dim,
          offset: centred ? [0, 0] : tall ? [0, -0.62 * (1 - at.dim * 0.5)] : [shiftFor(shift, rtl) * at.side, 0],
        }, { width: canvas.clientWidth, height: canvas.clientHeight, scale: moving ? scale : Math.min(0.62, scale * (calm || still ? 1.5 : 1)), ratio: Math.min(2, devicePixelRatio) });
        drawn = signature;
        if (!shown) { shown = true; root.dataset.cxPlaying = ''; }
      }
      if (!calm) adapt(dt, moving);
      if (!document.hidden && (moving || rise < 1 || (!calm && !still && !covered))) wake();
      return;
    }
    if (moving) wake();
  };

  function wake() { if (!raf && !stopped) raf = requestAnimationFrame(frame); }
  const onScroll = () => { if (hand != null && parts.dial && document.activeElement !== parts.dial) hand = null; wake(); };
  const onDial = () => { hand = Number(parts.dial.value); wake(); };
  const onShow = () => { last = performance.now(); wake(); };

  const sizes = new ResizeObserver(measure);
  sizes.observe(root);
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) onShow(); }, { rootMargin: '10%' });
  seen.observe(root);
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', measure);
  document.addEventListener('visibilitychange', onShow);
  reduced.addEventListener('change', measure);
  parts.dial?.addEventListener('input', onDial);
  document.fonts?.ready.then(() => { if (!stopped) measure(); });
  measure();

  return () => {
    stopped = true;
    cancelAnimationFrame(raf);
    sizes.disconnect();
    seen.disconnect();
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', measure);
    document.removeEventListener('visibilitychange', onShow);
    reduced.removeEventListener('change', measure);
    parts.dial?.removeEventListener('input', onDial);
    renderer?.destroy();
    delete root.dataset.cxOn;
    delete root.dataset.cxPlaying;
  };
}
