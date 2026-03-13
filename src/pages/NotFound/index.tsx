import { Result, Button } from 'antd';
import { history } from '@umijs/max';
import './index.less';

export default function NotFoundPage() {
  return (
    <div className="simple-page">
      <Result status="404" title="404" subTitle="页面不存在" extra={<Button type="primary" onClick={() => history.push('/dashboard')}>回首页</Button>} />
    </div>
  );
}
