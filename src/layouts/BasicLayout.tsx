import { useEffect, useState } from 'react';
import { Layout, Avatar, Dropdown, Space, Menu, message } from 'antd';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  DashboardOutlined,
  UserOutlined,
  AppstoreOutlined,
  SafetyCertificateOutlined,
  FileSearchOutlined,
  LogoutOutlined,
  LockOutlined,
} from '@ant-design/icons';
import { canPage } from '@/utils/permission';
import { clearAuth, getAuthPack, hasLogin, loadAuthPack } from '@/api/auth';
import { editAccount } from '@/api/account';
import PasswordFormModal from '@/pages/AccountManagement/components/PasswordFormModal';
import { roleText } from '@/constants/roles';
import './basic.less';

const { Header, Sider, Content } = Layout;

export default function BasicLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [auth, setAuth] = useState(getAuthPack());
  const [booted, setBooted] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);

  useEffect(() => {
    if (!hasLogin()) {
      window.location.replace('/login');
      return;
    }
    loadAuthPack()
      .then((pack) => setAuth(pack))
      .catch((e) => {
        const errorText = e instanceof Error ? e.message : '';
        clearAuth();
        if (errorText === '该账号已停用') {
          message.error(errorText);
        }
        window.location.replace('/login');
      })
      .finally(() => setBooted(true));
  }, []);

  if (!hasLogin()) {
    return null;
  }
  if (!booted) {
    return null;
  }

  const perm = auth.perm;
  const items = [
    canPage(perm, 'dashboard') && { key: '/dashboard', icon: <DashboardOutlined />, label: '首页' },
    canPage(perm, 'account') && { key: '/accounts', icon: <UserOutlined />, label: '账号管理' },
    canPage(perm, 'task') && { key: '/tasks', icon: <AppstoreOutlined />, label: '任务分发' },
    { key: '/task-list', icon: <AppstoreOutlined />, label: '任务列表' },
    canPage(perm, 'permission') && { key: '/permissions', icon: <SafetyCertificateOutlined />, label: '权限管理' },
    canPage(perm, 'log') && { key: '/logs', icon: <FileSearchOutlined />, label: '操作日志' },
  ].filter(Boolean);

  const menu = {
    items: [
      {
        key: 'password',
        icon: <LockOutlined />,
        label: '修改密码',
        onClick: () => setPasswordOpen(true),
      },
      {
        key: 'logout',
        icon: <LogoutOutlined />,
        label: '退出登录',
        onClick: () => {
          clearAuth();
          navigate('/login');
        },
      },
    ],
  };

  return (
    <Layout className="basic-layout">
      <Sider width={220} theme="light" className="basic-sider">
        <div className="logo-box">网店运营后台</div>
        <Menu
          mode="inline"
          selectedKeys={[pathname]}
          items={items as any}
          onClick={({ key }) => navigate(key)}
        />
      </Sider>
      <Layout>
        <Header className="basic-header">
          <div />
          <Dropdown menu={menu} trigger={['click']}>
            <Space className="user-box">
              <Avatar icon={<UserOutlined />} />
              <span>{auth.user?.username}</span>
              <span className="role-text">{roleText[auth.user?.role || 'staff']}</span>
            </Space>
          </Dropdown>
        </Header>
        <Content className="basic-content">
          <Outlet />
        </Content>
      </Layout>
      <PasswordFormModal
        open={passwordOpen}
        item={auth.user}
        onCancel={() => setPasswordOpen(false)}
        onOk={async (password) => {
          if (!auth.user) return;
          await editAccount(auth.user.id, { password });
          await loadAuthPack();
          setPasswordOpen(false);
          message.success('密码更新成功');
        }}
      />
    </Layout>
  );
}
