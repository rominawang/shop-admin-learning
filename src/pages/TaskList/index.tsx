import { Tabs } from 'antd';
import PageHeader from '@/utils/pageHeader';
import usePage from './hook';
import TaskListTable from './components/TaskListTable';

export default function TaskListPage() {
  const page = usePage();

  return (
    <div className="page-card">
      <PageHeader title="任务列表" />
      <Tabs
        items={[
          {
            key: 'todo',
            label: '未开始',
            children: (
              <TaskListTable
                list={page.todoList}
                loading={page.loading}
                withComplete
                equalWidth
                onComplete={page.onComplete}
              />
            ),
          },
          {
            key: 'done',
            label: '已完成',
            children: (
              <TaskListTable list={page.doneList} loading={page.loading} showCompletedAt />
            ),
          },
        ]}
      />
    </div>
  );
}
