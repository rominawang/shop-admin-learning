import { defineConfig } from '@umijs/max';

export default defineConfig({
  antd: {},
  access: {},
  model: {},
  request: {},
  npmClient: 'npm',
  hash: false,
  title: '网店运营后台学习项目',
  routes: [
    { path: '/login', component: '@/pages/Login' },
    {
      path: '/',
      component: '@/layouts/BasicLayout',
      routes: [
        { path: '/', redirect: '/dashboard' },
        { path: '/dashboard', component: '@/pages/Dashboard' },
        { path: '/accounts', component: '@/pages/AccountManagement' },
        { path: '/tasks', component: '@/pages/TaskDistribution' },
        { path: '/task-list', component: '@/pages/TaskList' },
        { path: '/permissions', component: '@/pages/PermissionManagement' },
        { path: '/logs', component: '@/pages/OperationLogs' },
        { path: '/no-permission', component: '@/pages/NoPermission' },
      ],
    },
    { path: '*', component: '@/pages/NotFound' },
  ],
  jsMinifier: 'esbuild',
});
