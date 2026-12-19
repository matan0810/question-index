import { describe, expect, it } from 'vitest';
import { MAX_NAMES } from '../../../shared/account';
import { accountName, courseSavedKeys, SAVED } from '../savedKeys';
import { COURSE_LIST } from '../../test/courses';

describe('the names an account keeps', () => {
  it('keeps every name a course saves under, for every course', () => {
    for (const course of COURSE_LIST)
      for (const key of courseSavedKeys(course.COURSE.number))
        expect(accountName(key), key).toBe(key.slice('pastpaper:'.length));
  });

  it('fits every course within the cap on names', () => {
    expect(COURSE_LIST.length * courseSavedKeys('1').length).toBeLessThanOrEqual(MAX_NAMES);
  });

  it('leaves the device settings and the account itself on the device', () => {
    for (const key of [SAVED.theme, SAVED.wording, SAVED.lastCourse, SAVED.guideSeen])
      expect(accountName(key)).toBeUndefined();
    expect(accountName(SAVED.account)).toBeUndefined();
    expect(accountName(SAVED.pending)).toBeUndefined();
    expect(accountName('progress_1')).toBeUndefined();
    expect(accountName('pastpaper:progress_../x')).toBeUndefined();
  });
});
