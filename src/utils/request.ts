import axios from 'axios';
import { getToken, clearToken } from './token';
import { message } from 'antd';
import type { ApiRes } from '@/types/api';

const request = axios.create({
  baseURL: '/',
  timeout: 10000,
});

request.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

request.interceptors.response.use((res) => {
  const data = res.data as ApiRes<any>;
  const url = res.config?.url || '';
  const silentBizToast =
    url.includes('/api/login/password') || url.includes('/api/login/sms') || url.includes('/api/sms/send');
  if (data.code === 401) {
    clearToken();
    location.href = '/login';
    return Promise.reject(new Error(data.message || '登录已过期，请重新登录'));
  }
  if (data.code !== 0) {
    const bizMessage = data.message || '请求失败';
    if (!silentBizToast) message.error(bizMessage);
    return Promise.reject(new Error(bizMessage));
  }
  return data.data;
});

export default request;
