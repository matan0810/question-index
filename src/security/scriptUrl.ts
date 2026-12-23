import { API_ORIGIN } from '../api/server';
import { createPolicy } from './trustedTypes';

/**
 * The service worker's address: it is told the server's origin, whose courses it saves for
 * offline use (public/sw.js).
 */
export const serviceWorkerAddress = (base: string, api: string): string =>
  `${base}sw.js?api=${encodeURIComponent(api)}`;

/** The one script the page loads by hand is its service worker; no other address passes. */
export function allowedScriptUrl(input: string, base: string, api: string = API_ORIGIN): string {
  if (input !== serviceWorkerAddress(base, api))
    throw new TypeError(`Script address not allowed: ${input}`);
  return input;
}

/** The service worker's address, trusted where the browser enforces Trusted Types. */
function serviceWorkerUrl(base: string): string {
  const url = serviceWorkerAddress(base, API_ORIGIN);
  const policy = createPolicy('sw', { createScriptURL: (input) => allowedScriptUrl(input, base) });
  // A TrustedScriptURL is accepted wherever the address string is.
  return (policy?.createScriptURL(url) ?? url) as string;
}

/** Saves the site on the device for offline use; only in the build, where the worker exists. */
export function registerServiceWorker(): void {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  const register = () =>
    void navigator.serviceWorker.register(serviceWorkerUrl(import.meta.env.BASE_URL)).catch(() => {
      // No offline copy this time; the site works as before.
    });
  // This code may come after the page has loaded (src/start.ts), when no event will follow.
  if (document.readyState === 'complete') register();
  else window.addEventListener('load', register);
}
