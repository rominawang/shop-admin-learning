import { Result, Button } from 'antd';
import { history } from '@umijs/max';
import './index.less';

export default function NoPermissionPage() {
  return (
    <div className="simple-page">
      <Result
        status="403"
        title="没有权限"
        subTitle="当前账号没有访问这个页面的权限。"
        extra={<Button type="primary" onClick={() => history.push('/dashboard')}>回到首页</Button>}
      />
    </div>
  );
}
