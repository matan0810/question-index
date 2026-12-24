import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const DIR = new URL('../src/styles/', import.meta.url);
/** A colour written out, rather than named by a token. */
const LITERAL = /#[0-9a-f]{3,8}\b|\b(rgba?|hsla?|oklab|oklch)\(|[\s,]\b(white|black)\b(?!-)/i;

describe('the style sheets', () => {
  // Tokens are declared in global.css, each with its value in both themes (CLAUDE.md, 5).
  const sheets = readdirSync(DIR).filter((f) => f.endsWith('.css') && f !== 'global.css');

  it.each(sheets)('%s names every colour by a token', (sheet) => {
    const css = readFileSync(new URL(sheet, DIR), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    expect(css.split('\n').filter((line) => LITERAL.test(line))).toEqual([]);
  });
});
