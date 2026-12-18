import {
  createStorageAdapter,
  isBrowser,
  type StorageAdapter,
  type StorageOptions,
} from './elb-storage';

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

export function createAreaStorage<T>(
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
