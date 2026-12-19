import { describe, expect, it } from 'vitest';
import { afterSend, mergeWithAccount } from '../merge';

describe('merging the device with the account', () => {
  it('takes what the account holds, and drops what it no longer does', () => {
    const { write, send } = mergeWithAccount(
      { progress_1: 'old', labels_1: 'gone', plan_1: 'same' },
      { progress_1: 'new', plan_1: 'same', sim_1: 'other device' },
      {},
      false,
    );
    expect(write).toEqual({ progress_1: 'new', labels_1: null, sim_1: 'other device' });
    expect(send).toEqual({});
  });

  it('keeps and sends what this device changed and has not sent', () => {
    const { write, send } = mergeWithAccount(
      { progress_1: 'mine', labels_1: 'new here' },
      { progress_1: 'theirs' },
      { progress_1: 'mine', labels_1: 'new here', plan_1: null },
      false,
    );
    expect(write).toEqual({});
    expect(send).toEqual({ progress_1: 'mine', labels_1: 'new here', plan_1: null });
  });

  it('on the first sign-in, moves guest progress the account lacks into it', () => {
    const { write, send } = mergeWithAccount(
      { progress_1: 'guest', labels_1: 'guest labels' },
      { progress_1: 'account' },
      {},
      true,
    );
    expect(write).toEqual({ progress_1: 'account' });
    expect(send).toEqual({ labels_1: 'guest labels' });
  });
});

describe('after a send', () => {
  it('keeps only what changed again meanwhile', () => {
    expect(afterSend({ a: '1', b: '2', c: null }, { a: '1', b: 'old' })).toEqual({
      b: '2',
      c: null,
    });
  });
});
