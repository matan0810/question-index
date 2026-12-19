import { describe, expect, it } from 'vitest';
import { SETTINGS_SECTIONS, settingsSection } from './useSettingsAddress';

describe('settingsSection', () => {
  it('reads a part the settings offer', () => {
    expect(settingsSection('data', SETTINGS_SECTIONS)).toBe('data');
  });

  it('reads none for the settings as a whole, a part not offered, or a stray value', () => {
    expect(settingsSection('1', SETTINGS_SECTIONS)).toBeNull();
    expect(settingsSection('reserved', ['look', 'data', 'about'])).toBeNull();
    expect(settingsSection('<b>', SETTINGS_SECTIONS)).toBeNull();
  });
});
