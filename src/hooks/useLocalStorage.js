import { useState, useEffect } from 'react';

/**
 * Custom hook to manage state persisted in localStorage
 * @param {string} key - The localStorage key
 * @param {any} initialValue - The fallback value if key does not exist
 * @returns {[any, Function]} - The state and setter function
 */
export function useLocalStorage(key, initialValue) {
  // Get initial value from localStorage or fallback
  const [state, setState] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Sync state with localStorage whenever key or state changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, state]);

  return [state, setState];
}
