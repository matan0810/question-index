import { createElement, lazy, useState, type ComponentType } from 'react';
import LoadState from '../components/layout/LoadState';

// Its file did not come (no connection, or a release took its place): the rest of the course
// stays, and trying again opens the page anew.
const NotHere = () =>
  createElement(LoadState, {
    loaded: { state: 'failed', retry: () => window.location.reload() },
  });

/** A component in a file of its own, and the way to fetch that file ahead of its drawing. */
export interface Loadable<P extends object> {
  Component: ComponentType<P>;
  bring: () => Promise<void>;
}

/**
 * React's `lazy`, but drawn at once when its file is already here. `lazy` alone shows the
 * loading line even then, and React keeps that line for 300 ms once it shows.
 */
export function loadable<P extends object>(
  load: () => Promise<{ default: ComponentType<P> }>,
): Loadable<P> {
  let here: ComponentType<P> | undefined;
  const bring = async () => {
    here = (await load()).default;
  };
  const Later: ComponentType<P> = lazy(() => load().catch(() => ({ default: NotHere })));
  // Chosen once for as long as it is drawn: a change of component would lose its state.
  function Component(props: P) {
    const [Page] = useState(() => here ?? Later);
    return createElement(Page, props);
  }
  return { Component, bring };
}
