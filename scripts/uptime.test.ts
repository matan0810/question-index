import { describe, expect, it } from 'vitest';
import { coursesCheck, nextStep, pageCheck } from './uptime';

describe('the uptime check', () => {
  it('takes the site for up only when it is the site', () => {
    expect(pageCheck(200, '<body><div id="root"></div></body>')).toBeUndefined();
    expect(pageCheck(200, '<h1>Site not found</h1>')).toBeDefined();
    expect(pageCheck(404, '<div id="root">')).toBe('answered 404');
  });

  it('takes the server for up only when it lists courses', () => {
    expect(coursesCheck(200, '[{"id":"a"}]')).toBeUndefined();
    for (const body of ['[]', '{}', 'oops']) expect(coursesCheck(200, body)).toBeDefined();
    expect(coursesCheck(500, '[{"id":"a"}]')).toBe('answered 500');
  });

  it('opens one issue for an outage and closes it once over', () => {
    expect(nextStep(true, false)).toBe('open');
    expect(nextStep(true, true)).toBe('none');
    expect(nextStep(false, true)).toBe('close');
    expect(nextStep(false, false)).toBe('none');
  });
});
