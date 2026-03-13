import { useNavigate } from 'react-router-dom';
import PageHeader from '@/utils/pageHeader';
import { canPage } from '@/utils/permission';
import usePage from './hook';
import './index.less';
import LogToolbar from './components/LogToolbar';
import LogTable from './components/LogTable';

export default function LogPage() {
  const navigate = useNavigate();
  const page = usePage();

  if (!canPage(page.auth.perm, 'log')) {
    navigate('/no-permission', { replace: true });
    return null;
  }

  return (
    <div className="page-card">
      <PageHeader title="操作日志" />
      <LogToolbar
        page={page.page}
        setPage={page.setPage}
        action={page.action}
        setAction={page.setAction}
        dateRange={page.dateRange}
        setDateRange={page.setDateRange}
        onLoad={page.loadList}
      />
      <LogTable list={page.list} loading={page.loading} sort={page.sort} setSort={page.setSort} canSort={page.canSort} />
    </div>
  );
}
