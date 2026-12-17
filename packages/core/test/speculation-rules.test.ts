import { describe, expect, it } from 'vitest';
import { crossfadeStyle, instantPagesHead, isEarlyLoad, matchesPath, refusesEarlyLoad, skipLinks, speculationRules } from '../src/js/speculation-rules';

describe('speculationRules', () => {
  it('prerenders this host’s links on hover, leaving the skipped ones alone', () => {
    expect(speculationRules()).toEqual({
      prerender: [
        {
          source: 'document',
          where: { and: [{ href_matches: '/*' }, { not: { selector_matches: [...skipLinks] } }] },
          eagerness: 'moderate',
        },
      ],
    });
  });

  it('keeps the never list, an only-selector and extra skips', () => {
    const rules = speculationRules({ never: ['/logout', '/oauth/*'], only: '[data-instant]', skip: ['[wire\\:navigate]'], action: 'prefetch', eagerness: 'conservative' });
    expect(Object.keys(rules)).toEqual(['prefetch']);
    const [rule] = rules.prefetch!;
    expect(rule.eagerness).toBe('conservative');
    expect(rule.where.and).toEqual([
      { href_matches: '/*' },
      { selector_matches: '[data-instant]' },
      { not: { href_matches: ['/logout', '/oauth/*'] } },
      { not: { selector_matches: [...skipLinks, '[wire\\:navigate]'] } },
    ]);
  });

  it('skips links that open elsewhere, download, are script-driven or opted out', () => {
    for (const selector of ['[download]', '[target]:not([target="_self"])', '[rel~="nofollow"]', '[href^="#"]', '[onclick]', '[data-no-prefetch]', '[data-no-prefetch] *']) {
      expect(skipLinks).toContain(selector);
    }
  });
});

describe('instantPagesHead', () => {
  it('is the crossfade and the rules, ready for <head>', () => {
    const head = instantPagesHead({ never: ['/api/*'] });
    const [style, script] = head.split('\n');
    expect(style).toBe(crossfadeStyle);
    expect(style).toContain('@media (prefers-reduced-motion: no-preference){@view-transition{navigation:auto}');
    expect(style).toContain('animation-duration:.18s');
    const json = /^<script type="speculationrules">(.*)<\/script>$/.exec(script)![1];
    expect(JSON.parse(json)).toEqual(speculationRules({ never: ['/api/*'] }));
  });

  it('cannot be closed early by a pattern', () => {
    const head = instantPagesHead({ never: ['/</script><script>alert(1)</script>'] });
    expect(head.match(/<\/script>/g)).toHaveLength(1);
    const json = /<script type="speculationrules">(.*)<\/script>/.exec(head)![1];
    expect(JSON.parse(json).prerender[0].where.and[1].not.href_matches[0]).toBe('/</script><script>alert(1)</script>');
  });
});

describe('matchesPath', () => {
  it('reads * as any run of characters, slashes included', () => {
    expect(matchesPath('/oauth/*', '/oauth/authorize')).toBe(true);
    expect(matchesPath('/b/*/pay/*', '/b/shop/pay/abc')).toBe(true);
    expect(matchesPath('/*.csv', '/reports/2026/sales.csv')).toBe(true);
    expect(matchesPath('/logout', '/logout')).toBe(true);
    expect(matchesPath('/logout', '/logout-page')).toBe(false);
    expect(matchesPath('/api/*', '/apis')).toBe(false);
  });
});

describe('refusesEarlyLoad', () => {
  const never = ['/logout', '/oauth/*', '/api/*'];
  const get = (path: string, headers: Record<string, string>) => refusesEarlyLoad({ method: 'GET', path, headers }, never);

  it('refuses the early load of a page on the never list', () => {
    expect(get('/oauth/authorize', { 'sec-purpose': 'prefetch;prerender', 'sec-fetch-dest': 'document' })).toBe(true);
    expect(get('/logout', { 'Sec-Purpose': 'prefetch', 'Sec-Fetch-Dest': 'document' })).toBe(true);
    expect(get('/logout', { purpose: 'prefetch' })).toBe(true);
    expect(get('/logout', { 'sec-purpose': 'prefetch', 'sec-fetch-dest': 'iframe' })).toBe(true);
    expect(refusesEarlyLoad({ method: 'GET', path: '/logout', headers: new Headers({ 'x-purpose': 'preview' }) }, never)).toBe(true);
  });

  it('never refuses what a prerendered page loads, even from a never address', () => {
    for (const dest of ['script', 'style', 'image', 'font', 'empty']) {
      expect(get('/api/items', { 'sec-purpose': 'prefetch;prerender', 'sec-fetch-dest': dest })).toBe(false);
    }
    expect(refusesEarlyLoad({ method: 'POST', path: '/api/items', headers: { 'sec-purpose': 'prefetch;prerender', 'sec-fetch-dest': 'empty' } }, never)).toBe(false);
  });

  it('refuses a navigation that is not a GET, and serves pages and clicks', () => {
    expect(refusesEarlyLoad({ method: 'POST', path: '/', headers: { 'sec-purpose': 'prefetch', 'sec-fetch-dest': 'document' } }, never)).toBe(true);
    expect(get('/reports', { 'sec-purpose': 'prefetch;prerender', 'sec-fetch-dest': 'document' })).toBe(false);
    expect(get('/logout', { 'sec-fetch-dest': 'document' })).toBe(false);
    expect(isEarlyLoad({ 'sec-purpose': 'prefetch' })).toBe(true);
    expect(isEarlyLoad({ purpose: 'navigate' })).toBe(false);
  });
});
