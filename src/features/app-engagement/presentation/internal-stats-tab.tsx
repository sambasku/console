import { Table, Typography } from 'antd';
import dayjs from 'dayjs';
import { FcmKpiGrid } from '@/features/fcm-analytics/presentation/components/fcm-kpi-grid';
import { FcmRequestErrorAlert } from '@/features/fcm-analytics/presentation/components/fcm-request-error-alert';
import { FcmTrendChart } from '@/features/fcm-analytics/presentation/components/fcm-trend-chart';
import { fmtInt } from '@/features/fcm-analytics/presentation/components/format';
import { fmtDuration } from '@/features/mobile-analytics/presentation/engagement-metrics';
import { useAppEngagementStats } from '../application/use-app-engagement-stats';

const pct = (n: number) => `${(n * 100).toFixed(1)}%`;

export function InternalStatsTab({ days }: { days: number }) {
  const q = useAppEngagementStats(days);
  if (q.isError && !q.data) return <FcmRequestErrorAlert error={q.error} onRetry={() => void q.refetch()} />;
  const data = q.data;

  const trend =
    data?.daily.map((d) => ({
      date: d.date_wib,
      active_users: d.dau,
      sessions: d.sessions,
      event_count: 0,
    })) ?? [];

  return (
    <div>
      <Typography.Paragraph type="secondary">
        Agregat dari <code>app_sessions</code>, zona WIB. Bukan GA4 atau <code>last_seen_at</code>.
      </Typography.Paragraph>
      {data ? (
        <>
          <FcmKpiGrid
            items={[
              {
                key: 'dau',
                label: 'Rata-rata DAU/hari',
                value: data.summary.avg_dau,
                previous: 0,
                format: fmtInt,
              },
              {
                key: 'sess',
                label: 'Total sesi',
                value: data.summary.total_sessions,
                previous: 0,
                format: fmtInt,
              },
              {
                key: 'dur',
                label: 'Durasi rata-rata/sesi',
                value: data.summary.avg_session_duration_sec,
                previous: 0,
                format: fmtDuration,
              },
              {
                key: 'login',
                label: 'Sesi login',
                value: data.summary.login_session_share,
                previous: 0,
                format: pct,
              },
              { key: 'r1', label: 'Retensi D1', value: data.retention.d1, previous: 0, format: pct },
              { key: 'r7', label: 'Retensi D7', value: data.retention.d7, previous: 0, format: pct },
              { key: 'r30', label: 'Retensi D30', value: data.retention.d30, previous: 0, format: pct },
            ]}
          />
          <FcmTrendChart
            title="Tren harian (WIB)"
            points={trend}
            series={[
              { key: 'active_users', label: 'DAU' },
              { key: 'sessions', label: 'Sesi' },
            ]}
          />
          <Typography.Title level={5} className="mt-6">
            Jam sibuk (WIB)
          </Typography.Title>
          <Table
            size="small"
            pagination={false}
            rowKey="hour_wib"
            dataSource={[...data.peaks].sort((a, b) => b.sessions - a.sessions).slice(0, 8)}
            columns={[
              { title: 'Jam', dataIndex: 'hour_wib', render: (h: number) => `${String(h).padStart(2, '0')}:00` },
              { title: 'Sesi', dataIndex: 'sessions', render: fmtInt, align: 'right' as const },
            ]}
          />
        </>
      ) : null}
    </div>
  );
}

/** Map preset trafik ke parameter `days` API (hanya 7 | 28 | 90). */
export function daysFromTrafficRange(range: string, start?: string, end?: string): 7 | 28 | 90 {
  if (range === '7d') return 7;
  if (range === '90d') return 90;
  if (range === 'custom' && start && end) {
    const d = dayjs(end).diff(dayjs(start), 'day') + 1;
    if (d <= 10) return 7;
    if (d >= 60) return 90;
    return 28;
  }
  return 28;
}