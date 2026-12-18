import { afterNextRender, DestroyRef, inject, REQUEST, signal, type Signal } from '@angular/core';
import { createCookieStorage, type CookieStorageOptions } from './elb-cookie-storage';
import { createLocalStorage } from './elb-local-storage';
import { createSessionStorage } from './elb-session-storage';
import type { StorageAdapter, StorageKind, StorageOptions } from './elb-storage';

export interface StorageSignal<T = string> extends Signal<T | null> {
  readonly key: string;
  readonly kind: StorageKind;
  /** Whether the backing storage is available in the current browser context. */
  readonly available: Signal<boolean>;
  /** Persists a new value and updates the signal. */
  set(value: T): boolean;
  /** Computes the next value from the current one; removes the key when returning `null`. */
  update(updater: (current: T | null) => T | null): boolean;
  /** Removes the key from storage and resets the signal to `null`. */
  remove(): boolean;
}

/**
 * Binds any `StorageAdapter` to an Angular signal.
 *
 * Syncs after the first render for browser-only storages (`localStorage`,
 * `sessionStorage`) so SSR hydration stays mismatch-free, and cleans up
 * listeners automatically via `DestroyRef`.
 */
export function injectStorage<T = string>(storage: StorageAdapter<T>): StorageSignal<T> {
  const destroyRef = inject(DestroyRef);
  const state = signal<T | null>(storage.readsOnServer ? storage.get() : null);
  const available = signal(true);

  let changed = false;
  let unsubscribe: (() => void) | undefined;

  const renderRef = afterNextRender({
    read: () => {
      available.set(storage.available());
      if (!changed) {
        state.set(storage.get());
      }
      unsubscribe = storage.subscribe((next) => state.set(next));
    },
  });

  destroyRef.onDestroy(() => {
    renderRef.destroy();
    unsubscribe?.();
  });

  const set = (value: T): boolean => {
    changed = true;
    const written = storage.set(value);
    state.set(value);
    return written;
  };

  const remove = (): boolean => {
    changed = true;
    const removed = storage.remove();
    state.set(null);
    return removed;
  };

  const update = (updater: (current: T | null) => T | null): boolean => {
    const next = updater(state());
    return next === null ? remove() : set(next);
  };

  const readonlySignal = state.asReadonly();

  return Object.assign(readonlySignal, {
    key: storage.key,
    kind: storage.kind,
    available: available.asReadonly(),
    set,
    update,
    remove,
  });
}

/**
 * Tracks a `localStorage` key as a reactive signal.
 *
 * ```ts
 * protected readonly note = injectLocalStorage('note');
 * this.note.set('Buy milk');
 * ```
 */
export function injectLocalStorage<T = string>(
  key: string,
  options?: StorageOptions<T>,
): StorageSignal<T> {
  return injectStorage(createLocalStorage(key, options));
}

/**
 * Tracks a `sessionStorage` key as a reactive signal.
 */
export function injectSessionStorage<T = string>(
  key: string,
  options?: StorageOptions<T>,
): StorageSignal<T> {
  return injectStorage(createSessionStorage(key, options));
}

/**
 * Tracks a cookie as a reactive signal. Automatically reads the incoming
 * `REQUEST` cookie header during SSR when available.
 */
export function injectCookieStorage<T = string>(
  key: string,
  options?: CookieStorageOptions<T>,
): StorageSignal<T> {
  const request = inject(REQUEST, { optional: true });
  const cookie = options?.cookie ?? request?.headers.get('cookie') ?? undefined;

  return injectStorage(createCookieStorage(key, { ...options, cookie }));
}
