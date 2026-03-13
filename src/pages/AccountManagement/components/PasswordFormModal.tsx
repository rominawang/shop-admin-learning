import { Form, Input, Modal } from 'antd';
import type { UserItem } from '@/types/user';

interface Props {
  open: boolean;
  item: Pick<UserItem, 'id' | 'username'> | null;
  onCancel: () => void;
  onOk: (password: string) => void;
}

interface PasswordFormValues {
  password: string;
  confirm: string;
}

export default function PasswordFormModal({ open, item, onCancel, onOk }: Props) {
  const [form] = Form.useForm<PasswordFormValues>();

  const handleFinish = (values: PasswordFormValues) => {
    onOk(values.password);
    form.resetFields();
  };

  const handleClose = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal open={open} title="Update password" destroyOnClose maskClosable={false} onCancel={handleClose} onOk={() => form.submit()}>
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Form.Item
          label="新密码"
          name="password"
          rules={[
            { required: true, message: '请输入密码' },
            { pattern: /^[A-Za-z0-9]{6,12}$/, message: '密码需6-12位，仅限字母和数字' },
          ]}
        >
          <Input.Password maxLength={12} />
        </Form.Item>
        <Form.Item
          label="确认新密码"
          name="confirm"
          dependencies={['password']}
          rules={[
            { required: true, message: '请再次输入密码' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('password') === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('两次输入的密码不一致'));
              },
            }),
          ]}
        >
          <Input.Password maxLength={12} />
        </Form.Item>
      </Form>
      {item && <div style={{ marginTop: 8, opacity: 0.6 }}>当前账号：{item.username}</div>}
    </Modal>
  );
}

