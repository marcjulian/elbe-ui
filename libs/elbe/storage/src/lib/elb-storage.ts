export type StorageKind = 'local' | 'session' | 'cookie';

export interface StorageCodec<T> {
  serialize: (value: T) => string;
  deserialize: (raw: string) => T | null;
}

export interface StorageOptions<T = string> {
  /** Custom serializer/deserializer. Defaults to raw string storage. */
  codec?: StorageCodec<T>;
}

export interface CookieStorageOptions<T = string> extends StorageOptions<T> {
  /** Raw `Cookie` request header for SSR reads. */
  cookie?: string | null;
  /** Cookie `Path` attribute. Defaults to `'/'`. */
  path?: string;
  /** Cookie `Domain` attribute. */
  domain?: string;
  /** Cookie `Max-Age` in seconds. Defaults to 1 year (`31536000`). */
  maxAge?: number;
  /** Cookie `SameSite` attribute. Defaults to `'lax'`. */
  sameSite?: 'strict' | 'lax' | 'none';
  /** Cookie `Secure` attribute. Defaults to `true` on `https:`. */
  secure?: boolean;
}

export interface StorageAdapter<T = string> {
  readonly key: string;
  readonly kind: StorageKind;
  /** Whether the adapter can read a stored value on the server (e.g. cookies with a request header). */
  readonly readsOnServer: boolean;
  /** Whether this storage appears available in the current environment. */
  available(): boolean;
  /** Returns the current stored value, or `null` when absent, invalid, or unavailable. */
  get(): T | null;
  /** Persists a value and notifies listeners. Returns `false` if storage is unavailable or writing failed. */
  set(value: T): boolean;
  /** Removes the stored value and notifies listeners. Returns `false` if storage is unavailable or removing failed. */
  remove(): boolean;
  /** Listens for changes from the same tab, other tabs, or same-origin iframes. Returns an unsubscribe function. */
  subscribe(listener: (value: T | null) => void): () => void;
}

/** Codec for persisting JSON-serializable values (objects, arrays, numbers, booleans). */
export function jsonCodec<T>(): StorageCodec<T> {
  return {
    serialize: (value) => JSON.stringify(value),
    deserialize: (raw) => {
      try {
        return JSON.parse(raw) as T;
      } catch {
        return null;
      }
    },
  };
}

interface RawStorageBackend {
  readonly readsOnServer: boolean;
  available(): boolean;
  read(): string | null;
  write(value: string | null): boolean;
  watch(onChange: (raw: string | null) => void): () => void;
}

interface CookieChangeEventLike extends Event {
  readonly changed?: readonly { name?: string }[];
  readonly deleted?: readonly { name?: string }[];
}

interface CookieStoreLike {
  addEventListener(type: 'change', listener: (event: CookieChangeEventLike) => void): void;
  removeEventListener(type: 'change', listener: (event: CookieChangeEventLike) => void): void;
}

const isBrowser = () => typeof window !== 'undefined' && typeof document !== 'undefined';

const writableAreas = new WeakSet<Storage>();

function canWriteWebStorage(area: Storage): boolean {
  if (writableAreas.has(area)) {
    return true;
  }

  try {
    const probe = '__elbe-storage__';
    area.setItem(probe, probe);
    area.removeItem(probe);
    writableAreas.add(area);
    return true;
  } catch {
    return false;
  }
}

function cookiesEnabled(): boolean {
  try {
    return isBrowser() && navigator.cookieEnabled !== false && typeof document.cookie === 'string';
  } catch {
    return false;
  }
}

const listenersByKey = new Map<string, Set<(raw: string | null) => void>>();

function listenersFor(kind: StorageKind, key: string): Set<(raw: string | null) => void> {
  const id = `${kind}:${key}`;
  let set = listenersByKey.get(id);
  if (!set) {
    set = new Set();
    listenersByKey.set(id, set);
  }
  return set;
}

function assertKey(key: string): void {
  if (!key) {
    throw new Error('Storage key must be a non-empty string.');
  }
}

function getWebStorage(kind: 'local' | 'session'): Storage | null {
  if (!isBrowser()) {
    return null;
  }

  try {
    return kind === 'local' ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
}

function createStorageAdapter<T>(
  kind: StorageKind,
  key: string,
  backend: RawStorageBackend,
  codec?: StorageCodec<T>,
): StorageAdapter<T> {
  assertKey(key);

  const listeners = listenersFor(kind, key);

  const decode = (raw: string | null): T | null => {
    if (raw === null) {
      return null;
    }
    if (!codec) {
      return raw as T;
    }
    try {
      return codec.deserialize(raw);
    } catch {
      return null;
    }
  };

  const notify = (raw: string | null) => {
    for (const listener of [...listeners]) {
      listener(raw);
    }
  };

  return {
    key,
    kind,
    readsOnServer: backend.readsOnServer,
    available: backend.available,
    get: () => decode(backend.read()),
    set: (value: T) => {
      let raw: string;
      try {
        raw = codec ? codec.serialize(value) : String(value);
      } catch {
        return false;
      }

      if (!backend.write(raw)) {
        return false;
      }

      notify(raw);
      return true;
    },
    remove: () => {
      if (!backend.write(null)) {
        return false;
      }

      notify(null);
      return true;
    },
    subscribe: (listener) => {
      const onRaw = (raw: string | null) => listener(decode(raw));
      listeners.add(onRaw);
      const unwatch = backend.watch(onRaw);

      return () => {
        listeners.delete(onRaw);
        unwatch();
      };
    },
  };
}

function createAreaStorage<T>(
  kind: 'local' | 'session',
  key: string,
  options?: StorageOptions<T>,
): StorageAdapter<T> {
  const read = (): string | null => {
    const area = getWebStorage(kind);
    if (!area) {
      return null;
    }
    try {
      return area.getItem(key);
    } catch {
      return null;
    }
  };

  return createStorageAdapter<T>(
    kind,
    key,
    {
      readsOnServer: false,
      available: () => {
        const area = getWebStorage(kind);
        return Boolean(area && canWriteWebStorage(area));
      },
      read,
      write: (value) => {
        const area = getWebStorage(kind);
        if (!area) {
          return false;
        }
        try {
          if (value === null) {
            area.removeItem(key);
          } else {
            area.setItem(key, value);
          }
          return true;
        } catch {
          return false;
        }
      },
      watch: (onChange) => {
        if (!isBrowser()) {
          return () => {};
        }

        const onStorage = (event: StorageEvent) => {
          if (event.key !== key && event.key !== null) {
            return;
          }

          const area = getWebStorage(kind);
          if (!area || event.storageArea !== area) {
            return;
          }

          onChange(read());
        };

        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
      },
    },
    options?.codec,
  );
}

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

function readCookieValue(header: string | null | undefined, encodedName: string): string | null {
  if (!header) {
    return null;
  }

  for (const part of header.split(';')) {
    const separator = part.indexOf('=');
    if (separator < 0 || part.slice(0, separator).trim() !== encodedName) {
      continue;
    }

    try {
      return decodeURIComponent(part.slice(separator + 1).trim());
    } catch {
      return null;
    }
  }

  return null;
}

/**
 * Creates a cookie storage adapter. Reads `options.cookie` during SSR when
 * provided, and uses `document.cookie` (plus `window.cookieStore` for
 * cross-tab change notifications when supported) in the browser.
 */
export function createCookieStorage<T = string>(
  key: string,
  options: CookieStorageOptions<T> = {},
): StorageAdapter<T> {
  assertKey(key);
  const encodedName = encodeURIComponent(key);

  const read = (): string | null => {
    if (!isBrowser()) {
      return readCookieValue(options.cookie, encodedName);
    }

    try {
      return readCookieValue(document.cookie, encodedName);
    } catch {
      return null;
    }
  };

  return createStorageAdapter<T>(
    'cookie',
    key,
    {
      readsOnServer: options.cookie !== undefined,
      available: () => (isBrowser() ? cookiesEnabled() : options.cookie != null),
      read,
      write: (value) => {
        if (!isBrowser()) {
          return false;
        }

        const secure = options.secure ?? window.location.protocol === 'https:';
        const attributes = [
          `${encodedName}=${value === null ? '' : encodeURIComponent(value)}`,
          `path=${options.path ?? '/'}`,
          `max-age=${value === null ? 0 : (options.maxAge ?? 31_536_000)}`,
          `samesite=${options.sameSite ?? 'lax'}`,
        ];

        if (options.domain) {
          attributes.push(`domain=${options.domain}`);
        }

        if (secure) {
          attributes.push('secure');
        }

        try {
          document.cookie = attributes.join('; ');
          return true;
        } catch {
          return false;
        }
      },
      watch: (onChange) => {
        if (!isBrowser()) {
          return () => {};
        }

        const cookieStore = (window as Window & { cookieStore?: CookieStoreLike }).cookieStore;
        if (!cookieStore) {
          return () => {};
        }

        const onCookieChange = (event: CookieChangeEventLike) => {
          const changed = event.changed ?? [];
          const deleted = event.deleted ?? [];
          if ([...changed, ...deleted].some((cookie) => cookie.name === encodedName)) {
            onChange(read());
          }
        };

        cookieStore.addEventListener('change', onCookieChange);
        return () => cookieStore.removeEventListener('change', onCookieChange);
      },
    },
    options.codec,
  );
}
