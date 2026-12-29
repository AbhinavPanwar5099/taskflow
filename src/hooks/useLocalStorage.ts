import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';

/**
 * Like useState, but the value is persisted to localStorage under `key`.
 *
 * - Reads once, lazily, on first render (no flash of the initial value).
 * - Writes whenever the value changes.
 * - Survives bad data: invalid JSON or a value that fails `validate`
 *   falls back to `initialValue` instead of crashing the app.
 * - Fails soft if storage is unavailable (private mode, quota exceeded).
 * - Syncs across browser tabs through the `storage` event.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  validate?: (value: unknown) => value is T,
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => read(key, initialValue, validate));

  // Persist on every change.
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn(`useLocalStorage: could not save "${key}"`, err);
    }
  }, [key, value]);

  // Keep multiple open tabs in sync.
  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (e.storageArea === window.localStorage && e.key === key) {
        setValue(read(key, initialValue, validate));
      }
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
    // initialValue/validate are intentionally excluded: callers usually pass
    // inline literals, which would re-subscribe on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return [value, setValue];
}

function read<T>(key: string, fallback: T, validate?: (value: unknown) => value is T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (validate && !validate(parsed)) return fallback;
    return parsed as T;
  } catch {
    return fallback;
  }
}
