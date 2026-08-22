const PREFIX = "pastpapertracker:";

export function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveState<T>(key: string, value: T) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // ignore quota / privacy-mode errors
  }
}

export function makeId() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}
