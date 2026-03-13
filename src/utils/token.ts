const TOKEN_KEY = 'shop-admin-token';

export function setToken(token: string) {
  sessionStorage.setItem(TOKEN_KEY, token);
}

export function getToken() {
  return sessionStorage.getItem(TOKEN_KEY) || '';
}

export function clearToken() {
  sessionStorage.removeItem(TOKEN_KEY);
}
