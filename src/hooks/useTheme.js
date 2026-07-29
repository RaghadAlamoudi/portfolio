import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'theme';

function readStored() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/**
 * Theme lives on <html data-theme>. The initial value is resolved by the
 * inline script in index.html so the first paint is already correct, and
 * this hook just reads it back and keeps it in sync from there.
 *
 * Until the visitor picks a side, the site keeps following the OS setting.
 */
export function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') || 'light'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (readStored()) return;
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event) => setTheme(event.matches ? 'dark' : 'light');
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* Private browsing, non-fatal. The toggle still works this session. */
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
