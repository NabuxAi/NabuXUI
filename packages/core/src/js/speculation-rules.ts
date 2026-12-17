/**
 * Instant pages: the browser loads the next document while the pointer rests
 * on its link (Speculation Rules) and crossfades into it (cross-document View
 * Transitions). Both are hints; a browser that knows neither navigates as before.
 *
 * This is for links between separate documents: server-rendered pages, Livewire
 * without wire:navigate, separate front ends. A route change inside one
 * document (Inertia, React Router, wire:navigate) goes through `transition()`.
 *
 * The `never` list is the browser's half. The server should turn the same
 * addresses away when they are loaded early; `refusesEarlyLoad()` is that rule.
 */
import { isBrowser } from './env';

export type SpeculationAction = 'prefetch' | 'prerender';
export type SpeculationEagerness = 'immediate' | 'eager' | 'moderate' | 'conservative';

export interface SpeculationOptions {
  /**
   * Paths never loaded early: GETs that do something (sign out, OAuth, a
   * language switch, a payment return, an unsubscribe or invitation link, a
   * counted view, an export) and what is not a page (`/api/*`). `*` is any run
   * of characters, slashes included; the query string is ignored.
   */
  never?: string[];
  /** Selectors for more links to leave alone, added to `skipLinks`. */
  skip?: string[];
  /** Consider only links matching this selector, e.g. `[data-instant]`. */
  only?: string;
  /**
   * `prerender` (default) runs the next page in the background: for public
   * pages that only read. `prefetch` fetches its HTML only: for pages that act
   * the moment they open (a signed-in panel, an app that opens a socket).
   */
  action?: SpeculationAction;
  /** `moderate` (default): after ~200 ms of hover, or on pointer down. */
  eagerness?: SpeculationEagerness;
}

/**
 * Links no rule should load early whatever their address: one that opens
 * elsewhere or downloads, one a script takes over, and anything inside
 * `data-no-prefetch`.
 */
export const skipLinks: readonly string[] = [
  '[data-no-prefetch]',
  '[data-no-prefetch] *',
  '[download]',
  '[target]:not([target="_self"])',
  '[rel~="nofollow"]',
  '[href^="#"]',
  '[onclick]',
];

type Condition = Record<string, unknown>;

export interface SpeculationRule {
  source: 'document';
  where: { and: Condition[] };
  eagerness: SpeculationEagerness;
}

export type SpeculationRules = Partial<Record<SpeculationAction, SpeculationRule[]>>;

/** The rules object for `<script type="speculationrules">`. */
export function speculationRules({ never = [], skip = [], only, action = 'prerender', eagerness = 'moderate' }: SpeculationOptions = {}): SpeculationRules {
  // A relative pattern is this host only.
  const and: Condition[] = [{ href_matches: '/*' }];
  if (only) and.push({ selector_matches: only });
  if (never.length) and.push({ not: { href_matches: [...never] } });
  and.push({ not: { selector_matches: [...skipLinks, ...skip] } });
  return { [action]: [{ source: 'document', where: { and }, eagerness }] };
}

/**
 * The 180 ms crossfade between documents. Both pages must carry it, and it
 * stays off for readers who prefer reduced motion.
 */
export const crossfadeStyle =
  '<style data-instant-pages>@media (prefers-reduced-motion: no-preference){@view-transition{navigation:auto}::view-transition-old(root),::view-transition-new(root){animation-duration:.18s;animation-timing-function:cubic-bezier(.16,1,.3,1)}}</style>';

/**
 * Both lines for a document's `<head>`: the crossfade and the rules. `<` in a
 * pattern is escaped so nothing can close the script element early.
 */
export function instantPagesHead(options: SpeculationOptions = {}): string {
  const json = JSON.stringify(speculationRules(options)).replace(/</g, '\\u003c');
  return `${crossfadeStyle}\n<script type="speculationrules">${json}</script>`;
}

export function supportsSpeculationRules(): boolean {
  return isBrowser && typeof HTMLScriptElement.supports === 'function' && HTMLScriptElement.supports('speculationrules');
}

export interface EarlyLoadRequest {
  method: string;
  /** The path without its query string. */
  path: string;
  headers: Headers | Record<string, string | string[] | undefined>;
}

function header(headers: EarlyLoadRequest['headers'], name: string): string | undefined {
  if (typeof (headers as Headers).get === 'function') return (headers as Headers).get(name) ?? undefined;
  const record = headers as Record<string, string | string[] | undefined>;
  const value = record[name] ?? record[Object.keys(record).find((key) => key.toLowerCase() === name) ?? ''];
  return Array.isArray(value) ? value[0] : value;
}

/** Whether nobody has clicked yet: Sec-Purpose (Chrome), Purpose or X-Moz (older browsers), X-Purpose (Safari previews). */
export function isEarlyLoad(headers: EarlyLoadRequest['headers']): boolean {
  return ['sec-purpose', 'purpose', 'x-moz', 'x-purpose'].some((name) => /^\s*(prefetch|prerender|preview)/i.test(header(headers, name) ?? ''));
}

/** `*` is any run of characters, as in the browser's URL patterns. */
export function matchesPath(pattern: string, path: string): boolean {
  const star = pattern.indexOf('*');
  if (star < 0) return pattern === path;
  if (!path.startsWith(pattern.slice(0, star))) return false;
  const rest = pattern.slice(star + 1);
  for (let end = star; end <= path.length; end += 1) if (matchesPath(rest, path.slice(end))) return true;
  return false;
}

/**
 * The server's half of `never`: whether to answer this request with 503,
 * `Cache-Control: no-store` and `Vary: Sec-Purpose`, before the session or any
 * route runs. The browser drops the 503 and makes the real request on the click.
 *
 * Only the load of a page itself is refused: `Sec-Fetch-Dest` is `document`
 * (`iframe` or `frame` in a frame), or missing in an older browser. A
 * prerendered page sends `Sec-Purpose: prefetch;prerender` with everything it
 * loads while hidden (scripts, styles, images, fonts, its fetches and POSTs),
 * and refusing those breaks the page the click then shows.
 */
export function refusesEarlyLoad({ method, path, headers }: EarlyLoadRequest, never: readonly string[]): boolean {
  if (!isEarlyLoad(headers)) return false;
  const dest = header(headers, 'sec-fetch-dest')?.trim().toLowerCase();
  if (dest !== undefined && dest !== 'document' && dest !== 'iframe' && dest !== 'frame') return false;
  // A browser never navigates early with a POST, but whatever claims to is not a page.
  if (method !== 'GET' && method !== 'HEAD') return true;
  return never.some((pattern) => matchesPath(pattern, path));
}
