import { useNavigate } from 'react-router-dom';
import PageHeader from '@/utils/pageHeader';
import { canPage } from '@/utils/permission';
import LoadingBlock from '@/utils/loadingBlock';
import usePage from './hook';
import './index.less';
import { Select, Tabs } from 'antd';
import { roleText } from '@/constants/roles';
import RolePermissionPanel from './components/RolePermissionPanel';
import UserPermissionPanel from './components/UserPermissionPanel';

export default function PermissionPage() {
  const navigate = useNavigate();
  const page = usePage();

  if (!canPage(page.auth.perm, 'permission')) {
    navigate('/no-permission', { replace: true });
    return null;
  }

  if (!page.roleMap) {
    return <LoadingBlock />;
  }

  return (
    <div className="page-card">
      <PageHeader title="权限管理" />
      <Tabs
        items={[
          {
            key: 'role',
            label: '按角色设置权限',
            children: (
              <>
                <div className="toolbar">
                  <Select
                    style={{ width: 180 }}
                    value={page.role}
                    onChange={page.setRole}
                    options={Object.entries(roleText).map(([value, label]) => ({ value, label }))}
                  />
                </div>
                <RolePermissionPanel
                  perm={page.pickRole}
                  onPage={page.toggleRolePage}
                  onAction={page.toggleRoleAction}
                  disabledPageKeys={page.role === 'admin' ? ['permission'] : []}
                />
              </>
            ),
          },
          {
            key: 'user',
            label: '按账号设置权限',
            children: (
              <>
                <div className="toolbar">
                  <Select
                    style={{ width: 220 }}
                    value={page.userId}
                    onChange={page.setUserId}
                    options={page.users.map((item) => ({ label: item.username, value: item.id }))}
                  />
                </div>
                <UserPermissionPanel perm={page.userPatch} onPage={page.toggleUserPage} onAction={page.toggleUserAction} />
              </>
            ),
          },
        ]}
      />
    </div>
  );
}
