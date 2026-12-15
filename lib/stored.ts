import { useSyncExternalStore } from "react";

// A value that stays in this browser after you close the page (localStorage).
// Every component that uses it updates when it changes, also from another tab
export function createStored<T>(key: string, empty: T) {
  const listeners = new Set<() => void>();
  let text: string | null = null;
  let value = empty;

  // React needs the same object back as long as nothing changed, so only read the text again when it is different
  function get() {
    const now = localStorage.getItem(key);
    if (now !== text) {
      text = now;
      value = now ? JSON.parse(now) : empty;
    }
    return value;
  }

  function set(next: T) {
    localStorage.setItem(key, JSON.stringify(next));
    listeners.forEach((listener) => listener());
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    window.addEventListener("storage", listener);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", listener);
    };
  }

  // The ready-made page does not know your browser, so it starts with the empty value
  const useValue = () => useSyncExternalStore(subscribe, get, () => empty);

  return { get, set, useValue };
}
