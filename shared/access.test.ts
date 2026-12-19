import { describe, expect, it } from 'vitest';
import {
  ACCESS,
  accountCode,
  courseAccess,
  fullWording,
  readAccountCode,
  type Caller,
} from './access';

const guest: Caller = { signedIn: false, granted: false, admin: false };
const student: Caller = { ...guest, signedIn: true };
const granted: Caller = { ...student, granted: true };
const admin: Caller = { ...student, admin: true };

describe('course access', () => {
  it('opens each course to whom its setting says, and everything to the admin', () => {
    const got = ACCESS.map((a) => [guest, student, granted, admin].map((c) => courseAccess(a, c)));
    expect(got).toEqual([
      ['open', 'open', 'open', 'open'],
      ['sign-in', 'open', 'open', 'open'],
      ['sign-in', 'grant', 'open', 'open'],
      ['hidden', 'hidden', 'hidden', 'open'],
    ]);
  });

  it('gives the wording by its own setting', () => {
    expect([guest, student].map((c) => fullWording('full', c))).toEqual([true, true]);
    expect([guest, student, admin].map((c) => fullWording('summary', c))).toEqual([
      false,
      false,
      true,
    ]);
    expect([guest, student].map((c) => fullWording('signed-in', c))).toEqual([false, true]);
  });
});

describe('the account code', () => {
  it('is the first twelve hex digits of the stored id, in three groups', () => {
    expect(accountCode('0123456789abcdef0123')).toBe('0123-4567-89ab');
  });

  it('is read however the owner pastes it, and nothing else is', () => {
    expect(readAccountCode(' 0123 4567 89AB ')).toBe('0123-4567-89ab');
    expect(readAccountCode('012345678 9ab')).toBe('0123-4567-89ab');
    for (const bad of ['0123-4567-89a', '0123-4567-89ag', 12, null, 'x'.repeat(50)])
      expect(readAccountCode(bad)).toBeUndefined();
  });
});
