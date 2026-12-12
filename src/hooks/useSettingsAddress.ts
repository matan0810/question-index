import { useAddressedPanel } from './useAddressedPanel';

export const SETTINGS_PARAM = 'settings';

/** The settings, with an address of their own (`?settings=1`): Back closes them. */
export const useSettingsAddress = () => useAddressedPanel(SETTINGS_PARAM);
