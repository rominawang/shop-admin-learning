import { Button } from 'antd';
import type { ButtonProps } from 'antd';

export default function ActionButton(props: ButtonProps) {
  return <Button style={{ borderRadius: 999 }} {...props} />;
}
