const listeners = new Set<() => void>();

/** Calls `listener` after every successful write. Returns a function that stops it. */
export function onDatabaseChange(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function notifyDatabaseChange() {
  for (const listener of [...listeners]) listener();
}
