import type { StorageAdapter, StorageOptions } from './elb-storage';
import { createAreaStorage } from './elb-web-storage';

/**
 * Creates a `sessionStorage` adapter that stays in sync across same-origin
 * iframes and other adapters sharing the same key in the current tab.
 */
export function createSessionStorage<T = string>(
  key: string,
  options?: StorageOptions<T>,
): StorageAdapter<T> {
  return createAreaStorage('session', key, options);
}
