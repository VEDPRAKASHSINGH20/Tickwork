import { useCallback, useState } from 'react';

/** useState that remembers small values (a chosen algorithm, a speed) in localStorage. */
export function useStoredState(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved !== null && isValid(saved)) return saved;
    } catch {
      // Blocked or corrupt storage: fall back to the default.
    }
    return initial;
  });

  const save = useCallback(
    (next) => {
      setValue(next);
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Still works for this visit.
      }
    },
    [key],
  );

  return [value, save];
}
