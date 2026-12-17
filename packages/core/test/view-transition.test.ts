// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { transition } from '../src/js/view-transition';

/**
 * A view transition is skipped when another one starts before it has run (a
 * second click inside a crossfade) or when the tab is hidden. The browser
 * then still runs the update and settles `finished`, but rejects `ready`.
 * Nothing waits on `ready`, so the rejection must be caught here: otherwise
 * every skipped transition is an "Uncaught (in promise) AbortError" in the
 * console of the page that used it.
 */
function skippedTransition() {
  return (update: unknown) => {
    const run = typeof update === 'function' ? update : (update as { update: () => unknown }).update;
    const updateCallbackDone = Promise.resolve().then(() => run()).then(() => undefined);
    return {
      ready: Promise.reject(new DOMException('Transition was skipped', 'AbortError')),
      updateCallbackDone,
      finished: updateCallbackDone,
    };
  };
}

async function unhandledRejectionsDuring(run: () => Promise<unknown>): Promise<unknown[]> {
  const seen: unknown[] = [];
  const listener = (reason: unknown) => seen.push(reason);
  process.on('unhandledRejection', listener);
  try {
    await run();
    // Node reports an unhandled rejection once the microtask queue has drained.
    await new Promise((resolve) => setTimeout(resolve, 10));
  } finally {
    process.off('unhandledRejection', listener);
  }
  return seen;
}

describe('transition', () => {
  afterEach(() => {
    delete (document as { startViewTransition?: unknown }).startViewTransition;
    vi.unstubAllGlobals();
  });

  it('runs the update and leaves no unhandled rejection when the browser skips the transition', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    (document as { startViewTransition?: unknown }).startViewTransition = skippedTransition();
    let updated = 0;

    const unhandled = await unhandledRejectionsDuring(() => transition(() => { updated++; }));

    expect(updated).toBe(1);
    expect(unhandled).toEqual([]);
  });

  it('runs the update without a transition for a reader who prefers reduced motion', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    const start = vi.fn(skippedTransition());
    (document as { startViewTransition?: unknown }).startViewTransition = start;
    let updated = 0;

    await transition(() => { updated++; });

    expect(updated).toBe(1);
    expect(start).not.toHaveBeenCalled();
  });
});
