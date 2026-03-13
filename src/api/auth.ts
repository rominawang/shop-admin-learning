import request from './client';
import { setToken, clearToken, getToken } from '@/utils/token';
import { removeSession, setSession, getSession } from '@/utils/storage';
import type { LoginRes, AuthPack } from '@/types/auth';
import type { UserInfo } from '@/types/user';
import type { FullPerm } from '@/types/permission';

const AUTH_KEY = 'shop-admin-auth';

export async function loginByPwd(data: { username: string; password: string }) {
  const res = await request.post<any, LoginRes>('/api/login/password', data);
  setToken(res.token);
  return res;
}

export async function loginBySms(data: { phone: string; code: string }) {
  const res = await request.post<any, LoginRes>('/api/login/sms', data);
  setToken(res.token);
  return res;
}

export async function sendCode(data: { phone: string }) {
  return request.post('/api/sms/send', data) as Promise<{ code: string }>;
}

export async function getCurrentUser() {
  return request.get<any, UserInfo>('/api/current-user');
}

export async function getCurrentPerm() {
  return request.get<any, FullPerm>('/api/current-permissions');
}

export async function loadAuthPack() {
  const user = await getCurrentUser();
  if (user.status === 'disabled') {
    clearAuth();
    throw new Error('该账号已停用');
  }
  const perm = await getCurrentPerm();
  const pack = { user, perm };
  setSession(AUTH_KEY, pack);
  return pack;
}

export function getAuthPack(): AuthPack {
  return getSession<AuthPack>(AUTH_KEY) || { user: null, perm: null };
}

export function clearAuth() {
  clearToken();
  removeSession(AUTH_KEY);
}

export function hasLogin() {
  return Boolean(getToken());
}
