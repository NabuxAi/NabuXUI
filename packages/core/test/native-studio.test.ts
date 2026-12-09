import { describe, expect, it } from 'vitest';
import { normalizeStudioDuration, studioNext, studioAccent, studioModes } from '../src/js/blocks/native-studio';
describe('Native Studio V2', () => {
  it('provides five modes', () => expect(studioModes).toHaveLength(5));
  it('normalizes motion duration', () => {
    expect(normalizeStudioDuration(0)).toBe(200);
    expect(normalizeStudioDuration(900.6)).toBe(901);
    expect(normalizeStudioDuration(3000)).toBe(2400);
    expect(normalizeStudioDuration(NaN)).toBe(900);
  });
  it('wraps slide indices', () => {
    expect(studioNext(0,3,-1)).toBe(2);
    expect(studioNext(2,3)).toBe(0);
    expect(studioNext(0,0)).toBe(0);
  });
  it('validates the accent', () => {
    expect(studioAccent('#112233')).toBe('#112233');
    expect(studioAccent('invalid')).toBe('#b99a60');
  });
});
