import { Form, Input, Modal, Select } from 'antd';
import { taskOptions } from '@/constants/taskOptions';
import type { TaskFormData } from '../props';

interface Props {
  open: boolean;
  onCancel: () => void;
  onOk: (values: TaskFormData) => void;
}

export default function TaskFormModal({ open, onCancel, onOk }: Props) {
  const [form] = Form.useForm<TaskFormData>();

  return (
    <Modal open={open} title="新增任务" destroyOnClose onCancel={onCancel} onOk={() => form.submit()}>
      <Form form={form} layout="vertical" onFinish={onOk} initialValues={{ content: '客服接待' }}>
        <Form.Item label="任务名" name="name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="任务内容" name="content" rules={[{ required: true }]}>
          <Select options={taskOptions.map((item) => ({ label: item, value: item }))} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
