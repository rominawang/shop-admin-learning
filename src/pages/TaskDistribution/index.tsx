import { useNavigate } from 'react-router-dom';
import { Tabs } from 'antd';
import PageHeader from '@/utils/pageHeader';
import { canPage } from '@/utils/permission';
import usePage from './hook';
import './index.less';
import TaskToolbar from './components/TaskToolbar';
import TaskTable from './components/TaskTable';
import TaskFormModal from './components/TaskFormModal';
import TaskAllocateModal from './components/TaskAllocateModal';

export default function TaskPage() {
  const navigate = useNavigate();
  const page = usePage();

  if (!canPage(page.auth.perm, 'task')) {
    navigate('/no-permission', { replace: true });
    return null;
  }

  return (
    <div className="page-card">
      <PageHeader title="任务分发" />
      <TaskToolbar onAdd={() => page.setOpenAdd(true)} canAdd={page.canAdd} />
      <Tabs
        items={[
          {
            key: 'todo',
            label: '未开始',
            children: (
              <TaskTable
                list={page.todoList}
                loading={page.loading}
                userMap={page.userMap}
                onAllot={page.openDoAllot}
                onDelete={page.removeItem}
                canAllot={page.canAllot}
                canDelete={page.canDelete}
                showOperation
              />
            ),
          },
          {
            key: 'done',
            label: '已完成',
            children: (
              <TaskTable
                list={page.doneList}
                loading={page.loading}
                userMap={page.userMap}
                showCompletedAt
              />
            ),
          },
        ]}
      />
      <TaskFormModal open={page.openAdd} onCancel={() => page.setOpenAdd(false)} onOk={page.saveTask} />
      <TaskAllocateModal
        open={page.openAllot}
        item={page.item}
        users={page.users}
        onCancel={() => page.setOpenAllot(false)}
        onOk={page.saveAllot}
      />
    </div>
  );
}
