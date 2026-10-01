import { lazy } from "react";

/**
 * Wraps a dynamic import with a minimum delay (default 300ms)
 * to prevent loading flicker while downloading lazy chunks.
 *
 * @param {Function} importFn - Function returning dynamic import(), e.g. () => import('./Page')
 * @param {number} minDelay - Minimum delay in milliseconds (default 300ms)
 * @returns {React.LazyExoticComponent}
 */
export function lazyWithDelay(importFn, minDelay = 300) {
  return lazy(() =>
    Promise.all([
      importFn(),
      new Promise((resolve) => setTimeout(resolve, minDelay)),
    ]).then(([moduleExports]) => moduleExports)
  );
}
