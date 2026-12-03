/**
 * The page's policy turns on Trusted Types: nothing may write HTML or load a script from a
 * plain string. The site creates exactly two policies, each named in the CSP
 * (vite.config.ts): "katex" for formulas (src/math/latex.ts) and "sw" for the service worker
 * (src/security/scriptUrl.ts). TypeScript's DOM library does not describe the API yet.
 */
export interface TrustedTypePolicy {
  createHTML(input: string): unknown;
  createScriptURL(input: string): unknown;
}

interface PolicyRules {
  createHTML?: (input: string) => string;
  createScriptURL?: (input: string) => string;
}

declare global {
  interface Window {
    trustedTypes?: { createPolicy(name: string, rules: PolicyRules): TrustedTypePolicy };
  }
}

/** Creates a policy where the browser enforces Trusted Types; elsewhere there is nothing to do. */
export const createPolicy = (name: string, rules: PolicyRules): TrustedTypePolicy | undefined =>
  typeof window === 'undefined' ? undefined : window.trustedTypes?.createPolicy(name, rules);
