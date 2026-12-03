import { createPolicy } from './trustedTypes';

/** The one script the page loads by hand is its service worker; no other address passes. */
export function allowedScriptUrl(input: string, base: string): string {
  if (input !== `${base}sw.js`) throw new TypeError(`Script address not allowed: ${input}`);
  return input;
}

/** The service worker's address, trusted where the browser enforces Trusted Types. */
export function serviceWorkerUrl(base: string): string {
  const url = `${base}sw.js`;
  const policy = createPolicy('sw', { createScriptURL: (input) => allowedScriptUrl(input, base) });
  // A TrustedScriptURL is accepted wherever the address string is.
  return (policy?.createScriptURL(url) ?? url) as string;
}

/** Saves the site on the device for offline use; only in the build, where the worker exists. */
export function registerServiceWorker(): void {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(serviceWorkerUrl(import.meta.env.BASE_URL)).catch(() => {
      // No offline copy this time; the site works as before.
    });
  });
}
