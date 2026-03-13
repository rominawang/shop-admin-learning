export function ok<T>(data: T, message = 'success') {
  return [200, { code: 0, message, data }];
}

export function fail(message = 'error', code = 1) {
  return [200, { code, message, data: null }];
}
