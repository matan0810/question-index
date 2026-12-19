import { describe, expect, it } from 'vitest';
import { afterSend, combine, mergeWithAccount } from '../merge';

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
      { progress_1: '["a"]', labels_2: '{"a":["hard"]}' },
      { progress_1: '["a"]' },
      {},
      true,
    );
    expect(write).toEqual({});
    expect(send).toEqual({ labels_2: '{"a":["hard"]}' });
  });

  it('on the first sign-in, joins the questions done and the labels, losing nothing', () => {
    const { write, send } = mergeWithAccount(
      {
        progress_1: '["a","c"]',
        labels_1: '{"a":["hard"],"c":["later"]}',
        plan_1: '{"from":"guest"}',
      },
      {
        progress_1: '["a","b"]',
        labels_1: '{"a":["later"],"b":["hard"]}',
        plan_1: '{"from":"account"}',
      },
      {},
      true,
    );
    const joined = {
      progress_1: '["a","b","c"]',
      labels_1: '{"a":["later","hard"],"b":["hard"],"c":["later"]}',
    };
    expect(send).toEqual(joined);
    expect(write).toEqual({ ...joined, plan_1: '{"from":"account"}' });
  });

  it('after the first sign-in, takes the account as it is', () => {
    const { write, send } = mergeWithAccount(
      { progress_1: '["a","c"]' },
      { progress_1: '["a","b"]' },
      {},
      false,
    );
    expect(write).toEqual({ progress_1: '["a","b"]' });
    expect(send).toEqual({});
  });
});

describe('a name saved on both sides', () => {
  it('leaves the account as it is when the guest adds nothing, or does not read', () => {
    expect(combine('progress_1', '["a"]', '["a","b"]')).toBe('["a","b"]');
    expect(combine('labels_1', 'not json', '{}')).toBe('{}');
    expect(combine('yearFrom:1', '2010', '2015')).toBe('2015');
    expect(combine('progress_1', '{"a":1}', '["b"]')).toBe('["b"]');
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
