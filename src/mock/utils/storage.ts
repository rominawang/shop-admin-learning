const KEY = 'shop-admin-mock-db';

export function readDb<T>(fallback: T): T {
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    return fallback;
  }

  try {
    return JSON.parse(raw) as T;
  } catch (error) {
    console.error('read db error', error);
    return fallback;
  }
}

export function writeDb<T>(data: T) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function clearDb() {
  localStorage.removeItem(KEY);
}
