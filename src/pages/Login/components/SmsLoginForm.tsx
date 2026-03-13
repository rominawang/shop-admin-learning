import { Button, Form, Input, Space } from 'antd';
import type { SmsForm } from '../props';

interface Props {
  loading: boolean;
  seconds: number;
  onFinish: (values: SmsForm) => void;
  onCode: (phone: string) => void;
}

export default function SmsLoginForm({ loading, seconds, onFinish, onCode }: Props) {
  const [form] = Form.useForm<SmsForm>();

  return (
    <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{ phone: '13800000001', code: '123456' }}>
      <Form.Item label="手机号" name="phone" rules={[{ required: true, message: '请输入手机号' }]}>
        <Input placeholder="请输入手机号" size="large" />
      </Form.Item>
      <Form.Item label="验证码" required>
        <Space.Compact style={{ width: '100%' }}>
          <Form.Item name="code" noStyle rules={[{ required: true, message: '请输入验证码' }]}>
            <Input placeholder="请输入验证码" size="large" />
          </Form.Item>
          <Button size="large" disabled={seconds > 0} onClick={() => onCode(form.getFieldValue('phone'))}>
            {seconds > 0 ? `${seconds}s` : '获取验证码'}
          </Button>
        </Space.Compact>
      </Form.Item>
      <Button type="primary" htmlType="submit" block size="large" loading={loading} style={{ borderRadius: 14 }}>
        登录
      </Button>
    </Form>
  );
}
