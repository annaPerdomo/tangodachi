const LEGACY_PREFIX = 'kannanao';
const CURRENT_PREFIX = 'tangodachi';

function migrateStore(store: Storage): void {
  const legacyKeys: string[] = [];
  for (let i = 0; i < store.length; i++) {
    const key = store.key(i);
    if (key?.startsWith(LEGACY_PREFIX)) legacyKeys.push(key);
  }
  for (const oldKey of legacyKeys) {
    const newKey = CURRENT_PREFIX + oldKey.slice(LEGACY_PREFIX.length);
    const value = store.getItem(oldKey);
    if (value !== null && store.getItem(newKey) === null) store.setItem(newKey, value);
    store.removeItem(oldKey);
  }
}

/** Moves pre-rebrand `kannanao*` keys to `tangodachi*`, so saved settings survive the rename. Safe to repeat. */
export function migrateLegacyStorage(): void {
  if (typeof window === 'undefined') return;
  for (const getStore of [() => window.localStorage, () => window.sessionStorage]) {
    try {
      migrateStore(getStore());
    } catch {
      // Storage can throw in private mode or when blocked; nothing to migrate then.
    }
  }
}
