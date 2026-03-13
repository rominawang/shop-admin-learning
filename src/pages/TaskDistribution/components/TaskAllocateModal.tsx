import { Form, Modal, Select } from 'antd';
import type { TaskItem } from '@/types/task';
import type { UserItem } from '@/types/user';
import type { AllotData } from '../props';

interface Props {
  open: boolean;
  item: TaskItem | null;
  users: UserItem[];
  onCancel: () => void;
  onOk: (values: AllotData) => void;
}

export default function TaskAllocateModal({ open, item, users, onCancel, onOk }: Props) {
  const [form] = Form.useForm<AllotData>();

  return (
    <Modal open={open} title="分配任务" destroyOnClose onCancel={onCancel} onOk={() => form.submit()}>
      <Form form={form} layout="vertical" initialValues={{ userIds: item?.userIds || [] }} onFinish={onOk}>
        <Form.Item label="执行账号" name="userIds" rules={[{ required: true }]}>
          <Select
            mode="multiple"
            options={users
              .filter((item2) => item2.status === 'enabled')
              .map((item2) => ({ label: item2.username, value: item2.id }))}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}
