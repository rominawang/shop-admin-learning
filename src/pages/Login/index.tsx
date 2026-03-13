import usePage from './hook';
import './index.less';
import AnimatedBackground from './components/AnimatedBackground';
import LoginTabs from './components/LoginTabs';
import PasswordLoginForm from './components/PasswordLoginForm';
import SmsLoginForm from './components/SmsLoginForm';

export default function LoginPage() {
  const page = usePage();

  return (
    <div className="login-page">
      <AnimatedBackground />
      <div className="login-card">
        <div className="login-title">网店运营后台</div>
        <div className="login-sub">React + Umi + Ant Design 学习项目</div>
        <LoginTabs
          tab={page.tab}
          onChange={page.setTab}
          pwdNode={<PasswordLoginForm loading={page.loading} onFinish={page.doPwd} />}
          smsNode={
            <SmsLoginForm
              loading={page.loading}
              seconds={page.seconds}
              onFinish={page.doSms}
              onCode={page.getCode}
            />
          }
        />
        <div className="tip-box">
          <div>管理员：admin / 123456</div>
          <div>手机号演示：13800000001</div>
          <div>验证码统一：123456</div>
        </div>
      </div>
    </div>
  );
}
