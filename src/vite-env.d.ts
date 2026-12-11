/// <reference types="vite/client" />

/** The version in package.json, injected at build time. */
declare const __APP_VERSION__: string;

interface ImportMetaEnv {
  /** The Worker's address (SERVER.md); absent in a build without a server. */
  readonly VITE_API_URL?: string;
}
