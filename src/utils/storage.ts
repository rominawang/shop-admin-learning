export function setLocal<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getLocal<T>(key: string): T | null {
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function removeLocal(key: string) {
  localStorage.removeItem(key);
}

export function setSession<T>(key: string, value: T) {
  sessionStorage.setItem(key, JSON.stringify(value));
}

export function getSession<T>(key: string): T | null {
  const raw = sessionStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function removeSession(key: string) {
  sessionStorage.removeItem(key);
}
