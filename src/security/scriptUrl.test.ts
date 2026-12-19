import { describe, expect, it } from 'vitest';
import { allowedScriptUrl } from './scriptUrl';

const API = 'https://api.example';
const SW = '/question-index/sw.js?api=https%3A%2F%2Fapi.example';

describe('the one script address the page may load by hand', () => {
  it('lets the service worker through, told the server it saves courses from', () => {
    expect(allowedScriptUrl(SW, '/question-index/', API)).toBe(SW);
  });

  it.each([
    'https://evil.example/sw.js',
    '/question-index/other.js',
    '/question-index/sw.js',
    '/question-index/sw.js?api=https%3A%2F%2Fevil.example',
    `${SW}&x=1`,
    'data:text/javascript,alert(1)',
  ])('refuses %s', (url) => {
    expect(() => allowedScriptUrl(url, '/question-index/', API)).toThrow(TypeError);
  });
});
