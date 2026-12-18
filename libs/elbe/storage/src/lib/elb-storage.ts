export type StorageKind = 'local' | 'session' | 'cookie';

export interface StorageCodec<T> {
  serialize: (value: T) => string;
  deserialize: (raw: string) => T | null;
}

export interface StorageOptions<T = string> {
  /** Custom serializer/deserializer. Defaults to raw string storage. */
  codec?: StorageCodec<T>;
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

export interface RawStorageBackend {
  readonly readsOnServer: boolean;
  available(): boolean;
  read(): string | null;
  write(value: string | null): boolean;
  watch(onChange: (raw: string | null) => void): () => void;
}

export const isBrowser = () => typeof window !== 'undefined' && typeof document !== 'undefined';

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

export function assertStorageKey(key: string): void {
  if (!key) {
    throw new Error('Storage key must be a non-empty string.');
  }
}

export function createStorageAdapter<T>(
  kind: StorageKind,
  key: string,
  backend: RawStorageBackend,
  codec?: StorageCodec<T>,
): StorageAdapter<T> {
  assertStorageKey(key);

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
