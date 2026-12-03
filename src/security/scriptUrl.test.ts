import { describe, expect, it } from 'vitest';
import { allowedScriptUrl } from './scriptUrl';

describe('the one script address the page may load by hand', () => {
  it('lets the service worker through', () => {
    expect(allowedScriptUrl('/question-index/sw.js', '/question-index/')).toBe(
      '/question-index/sw.js',
    );
  });

  it.each([
    'https://evil.example/sw.js',
    '/question-index/other.js',
    '/question-index/sw.js?x=1',
    'data:text/javascript,alert(1)',
  ])('refuses %s', (url) => {
    expect(() => allowedScriptUrl(url, '/question-index/')).toThrow(TypeError);
  });
});
