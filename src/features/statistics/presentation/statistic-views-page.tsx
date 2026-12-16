import { useState } from 'react';
import { ReloadOutlined } from '@ant-design/icons';
import { Alert, Button, Result, Segmented, Skeleton, Space, Typography } from 'antd';
import { PageHeader } from '@/shared/components/page-header';
import { useAuth } from '@/shared/auth/use-auth';
import { TrendChart } from '@/features/web-analytics/presentation/components/trend-chart';
import { useStatisticViewsReport } from '../application/use-statistics';

const PERIODS = [
  { value: 7, label: '7 hari' },
  { value: 30, label: '30 hari' },
] as const;

const TOP_N = 10;

/** Isi hari kosong dengan 0 (hari WIB, UTC+7) supaya tren tidak bolong. */
function fillDays(
  trend: Array<{ day: string; views: number; unique: number }>,
  days: number,
) {
  const byDay = new Map(trend.map((p) => [p.day, p]));
  const start = Date.now() - (days - 1) * 24 * 60 * 60 * 1000;
  return Array.from({ length: days }, (_, i) => {
    const key = new Date(start + i * 24 * 60 * 60 * 1000 + 7 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);
    const p = byDay.get(key);
    return { date: key, views: p?.views ?? 0, unique: p?.unique ?? 0 };
  });
}

export function StatisticViewsPage() {
  const { user } = useAuth();
  const [days, setDays] = useState<number>(30);
  const report = useStatisticViewsReport(days);

  if (user?.role !== 'root' && user?.role !== 'admin' && user?.role !== 'reviewer') {
    return (
      <Result
        status="403"
        title="Khusus admin"
        subTitle="Halaman analitik statistik cuma bisa dibuka admin, root, atau reviewer."
      />
    );
  }

  const data = report.data;
  const items = data?.items ?? [];
  const totalViews = items.reduce((s, i) => s + i.views, 0);
  const totalUnique = data ? data.trend.reduce((s, p) => s + p.unique, 0) : 0;
  const top = items[0];

  const kpis = [
    {
      key: 'views',
      label: 'Total dilihat',
      value: totalViews.toLocaleString('id-ID'),
      meta: `${days} hari terakhir (WIB), termasuk buka ulang`,
    },
    {
      key: 'unique',
      label: 'View unik harian',
      value: totalUnique.toLocaleString('id-ID'),
      meta: '1 pembaca dihitung sekali per hari',
    },
    {
      key: 'top',
      label: 'Paling populer',
      value: top ? top.views.toLocaleString('id-ID') : '-',
      meta: top ? top.title : `Belum ada statistik yang dibuka di ${days} hari terakhir`,
    },
    {
      key: 'active',
      label: 'Statistik aktif',
      value: items.length.toLocaleString('id-ID'),
      meta: 'Statistik yang pernah dibuka',
    },
  ];

  return (
    <div className="dashboard">
      <PageHeader
        title="Analitik Statistik Wilayah"
        subtitle="Berapa kali statistik dibuka dan pembaca unik per hari, web + mobile digabung."
        extra={
          <Space>
            <Segmented
              value={days}
              onChange={(v) => setDays(v as number)}
              options={PERIODS as unknown as Array<{ value: number; label: string }>}
            />
            <Button
              icon={<ReloadOutlined />}
              onClick={() => report.refetch()}
              loading={report.isFetching && !report.isPending}
            >
              Muat ulang
            </Button>
          </Space>
        }
      />

      {report.isError ? (
        <Alert
          type="error"
          showIcon
          message="Analitik statistik gagal dimuat"
          description="Cek koneksi internet kamu, lalu coba lagi."
          action={
            <Button size="small" onClick={() => report.refetch()}>
              Coba lagi
            </Button>
          }
        />
      ) : null}

      {report.isPending && !data ? (
        <div className="dashboard__charts dashboard__charts--skeleton">
          <Skeleton active paragraph={{ rows: 8 }} title={{ width: 180 }} />
        </div>
      ) : null}

      {data ? (
        <>
          <div className="dashboard__kpi" role="list">
            {kpis.map((item) => (
              <div key={item.key} role="listitem" className="dashboard__kpi-cell">
                <div className="dashboard__kpi-card">
                  <span className="dashboard__kpi-label">{item.label}</span>
                  <span className="dashboard__kpi-value">{item.value}</span>
                  <span className="dashboard__kpi-meta">{item.meta}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="dashboard__charts">
            <TrendChart
              title="Dilihat vs pembaca unik per hari"
              subtitle={`${days} hari terakhir (WIB)`}
              points={fillDays(data.trend, days)}
              series={[
                { key: 'views', label: 'Dilihat' },
                { key: 'unique', label: 'Unik' },
              ]}
            />

            <section
              className="dashboard__chart dashboard__misses"
              aria-label="Top statistik terpopuler"
            >
              <div className="dashboard__chart-header">
                <div>
                  <Typography.Title level={5} className="dashboard__chart-title">
                    Top {TOP_N} statistik
                  </Typography.Title>
                  <Typography.Text type="secondary" className="dashboard__chart-subtitle">
                    Diurut dari yang paling sering dibuka (unik di kanan)
                  </Typography.Text>
                </div>
              </div>
              {items.length === 0 ? (
                <div className="dashboard__misses-empty" role="status">
                  <Typography.Text type="secondary">
                    Belum ada yang membuka statistik pada periode ini.
                  </Typography.Text>
                </div>
              ) : (
                <ol className="dashboard__misses-list">
                  {items.slice(0, TOP_N).map((item, index) => (
                    <li key={item.statisticId} className="dashboard__misses-row">
                      <span className="dashboard__misses-rank" aria-hidden>
                        {index + 1}
                      </span>
                      <div className="dashboard__misses-main">
                        <span className="dashboard__misses-term">{item.title}</span>
                      </div>
                      <span className="dashboard__misses-hits">
                        {item.views.toLocaleString('id-ID')}× /{' '}
                        {item.uniqueViewers.toLocaleString('id-ID')} unik
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          </div>
        </>
      ) : null}
    </div>
  );
}
