import type { StorageAdapter, StorageOptions } from './elb-storage';
import { createAreaStorage } from './elb-web-storage';

/**
 * Creates a `localStorage` adapter that stays in sync across tabs, same-origin
 * iframes, and other adapters sharing the same key in the current tab.
 */
export function createLocalStorage<T = string>(
  key: string,
  options?: StorageOptions<T>,
): StorageAdapter<T> {
  return createAreaStorage('local', key, options);
}
