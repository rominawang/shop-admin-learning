import { Form, Input, Modal, Select } from 'antd';
import { useEffect, useRef } from 'react';
import type { FormInstance } from 'antd';
import type { UserItem } from '@/types/user';
import type { FormData } from '../props';
import RoleSelect from './RoleSelect';

interface Props {
  open: boolean;
  item: UserItem | null;
  onCancel: () => void;
  onOk: (values: FormData) => void;
}

function AccountFormInner({
  open,
  item,
  onOk,
  formRef,
}: {
  open: boolean;
  item: UserItem | null;
  onOk: (v: FormData) => void;
  formRef: React.MutableRefObject<FormInstance<FormData> | null>;
}) {
  const [form] = Form.useForm<FormData>();
  const isEdit = Boolean(item);

  useEffect(() => {
    formRef.current = form;
  }, [form, formRef]);

  useEffect(() => {
    if (!open) {
      form.resetFields();
      return;
    }
    form.resetFields();
    if (item) {
      form.setFieldsValue({ username: item.username, phone: item.phone, role: item.role, status: item.status });
    } else {
      form.setFieldsValue({ status: 'enabled' });
    }
  }, [open, item, form]);

  return (
    <Form form={form} layout="vertical" initialValues={{ status: 'enabled' }} onFinish={onOk} autoComplete="off">
        <Form.Item label="账号名" name="username" rules={[{ required: true }]}>
          <Input disabled={isEdit} style={{ backgroundColor: '#fff' }} autoComplete="off" />
        </Form.Item>
        {!isEdit && (
          <Form.Item
            label="密码"
            name="password"
            rules={[
              { required: true},
              { pattern: /^[A-Za-z0-9]{6,12}$/, message: '密码需6-12位，仅限字母和数字' },
            ]}
          >
            <Input.Password maxLength={12} style={{ backgroundColor: '#fff' }} autoComplete="new-password" />
          </Form.Item>
        )}
        <Form.Item
          label="手机号"
          name="phone"
          rules={[
            { required: true},
            { pattern: /^1\d{10}$/, message: '请输入11位中国手机号' },
          ]}
        >
          <Input maxLength={11} />
        </Form.Item>
        <Form.Item label="角色" name="role" rules={[{ required: true }]}>
          <RoleSelect />
        </Form.Item>
        <Form.Item label="状态" name="status" rules={[{ required: true }]}>
          <Select
            options={[
              { label: '启用', value: 'enabled' },
              { label: '停用', value: 'disabled' },
            ]}
          />
        </Form.Item>
      </Form>
  );
}

export default function AccountFormModal({ open, item, onCancel, onOk }: Props) {
  const formRef = useRef<FormInstance<FormData> | null>(null);
  const formKey = open ? (item ? `edit-${item.id}` : 'add') : 'closed';

  return (
    <Modal
      open={open}
      title={item ? '编辑账号' : '新增账号'}
      destroyOnClose
      maskClosable={false}
      onCancel={onCancel}
      onOk={() => formRef.current?.submit()}
    >
      <AccountFormInner key={formKey} open={open} item={item} onOk={onOk} formRef={formRef} />
    </Modal>
  );
}
