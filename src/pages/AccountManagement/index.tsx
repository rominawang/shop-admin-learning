import { useNavigate } from 'react-router-dom';
import { message } from 'antd';
import PageHeader from '@/utils/pageHeader';
import { canPage } from '@/utils/permission';
import { editAccount } from '@/api/account';
import { loadAuthPack } from '@/api/auth';
import usePage from './hook';
import './index.less';
import AccountToolbar from './components/AccountToolbar';
import AccountTable from './components/AccountTable';
import AccountFormModal from './components/AccountFormModal';
import PasswordFormModal from './components/PasswordFormModal';

export default function AccountPage() {
  const navigate = useNavigate();
  const page = usePage();

  if (!canPage(page.auth.perm, 'account')) {
    navigate('/no-permission', { replace: true });
    return null;
  }

  return (
    <div className="page-card">
      <PageHeader title="账号管理" />
      <AccountToolbar
        keyword={page.keyword}
        setKeyword={page.setKeyword}
        onLoad={() => page.loadList(1, page.pageSize, page.keyword)}
        onAdd={page.openAdd}
        canAdd={page.canAdd}
      />
      <AccountTable
        list={page.list}
        loading={page.loading}
        current={page.current}
        total={page.total}
        pageSize={page.pageSize}
        onPage={page.loadList}
        onEdit={page.openEdit}
        onDelete={page.removeItem}
        canEdit={page.canEdit}
        canDelete={page.canDelete}
        onPassword={page.openPasswordBox}
      />
      <AccountFormModal open={page.open} item={page.item} onCancel={page.closeBox} onOk={page.saveItem} />
      <PasswordFormModal
        open={page.openPassword}
        item={page.item}
        onCancel={page.closePasswordBox}
        onOk={async (password) => {
          if (!page.item) return;
          await editAccount(page.item.id, { password });
          await loadAuthPack();
          page.closePasswordBox();
          message.success('密码更新成功');
        }}
      />
    </div>
  );
}
