import { useSyncExternalStore } from 'react';
import { useSearchParams } from 'react-router-dom';

const noop = () => () => {};

/**
 * false during server rendering and the first hydration pass, true from the next render on (and from the start when there is no hydration).
 * For parts of the interface that depend on what the server cannot know, so that the prerendered HTML and the hydration pass agree.
 */
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);

const EMPTY = new URLSearchParams();

/**
 * Like useSearchParams, but empty until hydration is done. A prerendered page has no ?query
 * (one HTML file per path), so URL filters are applied only after hydration and never make the HTML differ.
 */
export function useUrlParams(): ReturnType<typeof useSearchParams> {
  const [params, setParams] = useSearchParams();
  return [useHydrated() ? params : EMPTY, setParams];
}
