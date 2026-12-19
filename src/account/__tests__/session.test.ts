import { describe, expect, it } from 'vitest';
import { initial, parseAccount } from '../session';

const token = 'a'.repeat(43);

describe('the saved account', () => {
  it('reads a token and a clean name', () => {
    expect(parseAccount({ token, name: '  דנה\u0000 ' })).toEqual({ token, name: 'דנה' });
  });

  it('keeps a well-formed account code and a true admin flag, and drops anything else', () => {
    expect(parseAccount({ token, name: 'x', code: '0123-4567-89ab', admin: true })).toEqual({
      token,
      name: 'x',
      code: '0123-4567-89ab',
      admin: true,
    });
    expect(parseAccount({ token, name: 'x', code: '<b>', admin: 'yes' })).toEqual({
      token,
      name: 'x',
    });
  });

  it('refuses a missing or malformed token', () => {
    expect(parseAccount(null)).toBeUndefined();
    expect(parseAccount({ name: 'x' })).toBeUndefined();
    expect(parseAccount({ token: 'short', name: 'x' })).toBeUndefined();
    expect(parseAccount({ token: `${token} x`, name: 'x' })).toBeUndefined();
  });

  it('shows the first letter of the name, or a mark without one', () => {
    expect(initial('דנה')).toBe('ד');
    expect(initial(' matan')).toBe('M');
    expect(initial('')).toBe('•');
  });
});
