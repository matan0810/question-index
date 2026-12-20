import { useAddressedPanel } from './useAddressedPanel';

export const SETTINGS_PARAM = 'settings';

/** The settings' parts, in the order their list shows them. */
export const SETTINGS_SECTIONS = [
  'account',
  'look',
  'reserved',
  'progress',
  'data',
  'about',
] as const;
export type SettingsSection = (typeof SETTINGS_SECTIONS)[number];

/** The part an address names, if it is one of those offered here; otherwise none. */
export function settingsSection(
  value: string,
  offered: readonly SettingsSection[],
): SettingsSection | null {
  return offered.find((section) => section === value) ?? null;
}

/**
 * The settings, with an address of their own: `?settings=1` opens them, `?settings=data` opens
 * one part. Back closes them; moving between parts stays in the one entry.
 */
export function useSettingsAddress() {
  const { open, value, show, showValue, move, close } = useAddressedPanel(SETTINGS_PARAM);
  return {
    open,
    value,
    show,
    close,
    /** Opens the settings at one part (the plan's "לשנות" opens the reserved exams). */
    showSection: (section: SettingsSection) => showValue(section),
    /** Another part, or back to the list of parts (`1`) on a phone. */
    pick: (section: SettingsSection | null) => move(section ?? '1'),
  };
}
