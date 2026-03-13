import { roleText } from '@/constants/roles';
import type { AuthPack } from '@/types/auth';

interface Props {
  auth: AuthPack;
  className?: string;
}

export default function WelcomeCard({ auth, className }: Props) {
  return (
    <div className={['welcome-box', className].filter(Boolean).join(' ')}>
      <div className="welcome-content">
        <h2 style={{ marginTop: 0 }}>欢迎回来，{auth.user?.username}</h2>
        <div>当前角色：{roleText[auth.user?.role || 'staff']}</div>
        <div style={{ opacity: 0.95 }}>这个首页用于练习卡片布局、接口请求与信息汇总。</div>
      </div>
    </div>
  );
}
