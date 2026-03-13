import { message } from 'antd';

export const tips = {
  ok: (text: string) => message.success(text),
  warn: (text: string) => message.warning(text),
};
