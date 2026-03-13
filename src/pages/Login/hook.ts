import { useState } from 'react';
import { history } from '@umijs/max';
import { loginByPwd, loginBySms, loadAuthPack, sendCode } from '@/api/auth';
import { isPhone } from '@/utils/validators';
import { message } from 'antd';
import type { LoginTab, PwdForm, SmsForm } from './props';

export default function usePage() {
  const [tab, setTab] = useState<LoginTab>('pwd');
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const toErrorText = (e: unknown, fallback: string) => {
    if (e instanceof Error && e.message) return e.message;
    if (typeof e === 'string' && e) return e;
    return fallback;
  };

  const goHome = async () => {
    await loadAuthPack();
    history.push('/dashboard');
  };

  const doPwd = async (values: PwdForm) => {
    setLoading(true);
    try {
      await loginByPwd(values);
      await goHome();
    } catch (e) {
      message.error(toErrorText(e, '账号或密码不正确'));
    } finally {
      setLoading(false);
    }
  };

  const doSms = async (values: SmsForm) => {
    setLoading(true);
    try {
      await loginBySms(values);
      await goHome();
    } catch (e) {
      message.error(toErrorText(e, '手机号或验证码不正确'));
    } finally {
      setLoading(false);
    }
  };

  const getCode = async (phone: string) => {
    if (!isPhone(phone)) {
      message.warning('请输入正确手机号');
      return;
    }
    try {
      const res = await sendCode({ phone });
      message.success(`验证码已发送，演示码：${res.code}`);
    } catch (e) {
      message.error(toErrorText(e, '验证码发送失败'));
      return;
    }
    let n = 60;
    setSeconds(n);
    const timer = window.setInterval(() => {
      n -= 1;
      setSeconds(n);
      if (n <= 0) {
        window.clearInterval(timer);
      }
    }, 1000);
  };

  return { tab, setTab, loading, seconds, doPwd, doSms, getCode };
}
