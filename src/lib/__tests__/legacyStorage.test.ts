import { beforeEach, describe, expect, it } from 'vitest';

import { migrateLegacyStorage } from '../legacyStorage';

describe('migrateLegacyStorage', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('moves every legacy key style to the tangodachi prefix and removes the old key', () => {
    localStorage.setItem('kannanao-color-scheme', 'forest');
    localStorage.setItem('kannanao:buddy-position', '{"left":1}');
    localStorage.setItem('kannanao_embed_theme', 'dark');
    sessionStorage.setItem('kannanao:practice-chain', '{}');

    migrateLegacyStorage();

    expect(localStorage.getItem('tangodachi-color-scheme')).toBe('forest');
    expect(localStorage.getItem('tangodachi:buddy-position')).toBe('{"left":1}');
    expect(localStorage.getItem('tangodachi_embed_theme')).toBe('dark');
    expect(sessionStorage.getItem('tangodachi:practice-chain')).toBe('{}');
    expect(localStorage.getItem('kannanao-color-scheme')).toBeNull();
    expect(sessionStorage.getItem('kannanao:practice-chain')).toBeNull();
  });

  it('keeps a value already saved under the new key', () => {
    localStorage.setItem('kannanao-color-scheme', 'forest');
    localStorage.setItem('tangodachi-color-scheme', 'midnight');

    migrateLegacyStorage();

    expect(localStorage.getItem('tangodachi-color-scheme')).toBe('midnight');
    expect(localStorage.getItem('kannanao-color-scheme')).toBeNull();
  });

  it('leaves unrelated keys alone', () => {
    localStorage.setItem('sb-auth-token', 'abc');

    migrateLegacyStorage();

    expect(localStorage.getItem('sb-auth-token')).toBe('abc');
  });
});
