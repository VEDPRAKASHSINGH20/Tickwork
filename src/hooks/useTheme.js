import { useEffect, useState } from 'react';

const STORAGE_KEY = 'tickwork:theme';

export function useTheme() {
  // index.html has already chosen the theme, so we start from what is on the page.
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Only an explicit choice is saved. Until then the app uses the green finish.
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage can be blocked (private mode). The theme still works for this visit.
    }
  }

  return { theme, toggleTheme };
}
