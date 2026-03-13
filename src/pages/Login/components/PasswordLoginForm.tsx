import { Button, Form, Input } from 'antd';
import type { PwdForm } from '../props';

interface Props {
  loading: boolean;
  onFinish: (values: PwdForm) => void;
}

export default function PasswordLoginForm({ loading, onFinish }: Props) {
  return (
    <Form layout="vertical" onFinish={onFinish} initialValues={{ username: 'admin', password: '123456' }}>
      <Form.Item label="账号" name="username" rules={[{ required: true, message: '请输入账号' }]}>
        <Input placeholder="请输入账号" size="large" />
      </Form.Item>
      <Form.Item label="密码" name="password" rules={[{ required: true, message: '请输入密码' }]}>
        <Input.Password placeholder="请输入密码" size="large" />
      </Form.Item>
      <Button type="primary" htmlType="submit" block size="large" loading={loading} style={{ borderRadius: 14 }}>
        登录
      </Button>
    </Form>
  );
}
