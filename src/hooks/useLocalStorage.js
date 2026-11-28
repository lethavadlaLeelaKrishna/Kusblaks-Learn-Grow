import { useState, useEffect } from 'react';

// Custom hook: keeps a piece of state in sync with localStorage
export const useLocalStorage = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage may be unavailable (private mode / quota) — fail silently
    }
  }, [key, value]);

  return [value, setValue];
};

export default useLocalStorage;
