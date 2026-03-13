import { Spin } from 'antd';
import PageHeader from '@/utils/pageHeader';
import usePage from './hook';
import './index.less';
import WelcomeCard from './components/WelcomeCard';
import QuickEntry from './components/QuickEntry';

export default function DashboardPage() {
  const page = usePage();

  return (
    <div>
      <PageHeader title="首页" />
      <div className="dash-row">
        <div className="dash-col dash-left">
          <WelcomeCard auth={page.auth} className="dash-panel dash-panel-300 dash-welcome" />
        </div>
        <div className="dash-col dash-mid">
          <div className="dash-panel dash-panel-300">
            {page.loading ? (
              <div className="dash-stat-loading">
                <Spin />
              </div>
            ) : (
            <div className="dash-stat-grid">
              {[0, 1, 2].map((i) => (
                <div className="dash-stat-cell dash-stat-cell-label" key={`label-${i}`}>
                  {page.stats[i]?.label ?? ''}
                </div>
              ))}
              {[0, 1, 2].map((i) => (
                <div className="dash-stat-cell dash-stat-cell-value" key={`value-${i}`}>
                  {page.stats[i]?.value ?? ''}
                </div>
              ))}
            </div>
            )}
          </div>
        </div>
        <div className="dash-col dash-right">
          <QuickEntry className="dash-panel dash-panel-300" />
        </div>
      </div>
    </div>
  );
}
