import { Select, Table, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useState } from 'react';

import { fmtInt } from '@/features/fcm-analytics/presentation/components/format';
import { useAppEngagementTopUsers } from '../application/use-app-engagement-top-users';
import type { TopUserRow, TopUserSort } from '../domain/app-engagement';
import { fmtDuration } from '@/features/mobile-analytics/presentation/engagement-metrics';

export function TopUsersTab({ days }: { days: number }) {
  const [sort, setSort] = useState<TopUserSort>('sessions');
  const q = useAppEngagementTopUsers(days, sort, 25);

  const columns: ColumnsType<TopUserRow> = [
    { title: '#', width: 48, render: (_, __, i) => i + 1 },
    { title: 'Username', dataIndex: 'username' },
    { title: 'Nama', dataIndex: 'display_name', render: (v) => v ?? '-' },
    { title: 'Sesi', dataIndex: 'session_count', render: fmtInt, align: 'right' },
    { title: 'Hari aktif', dataIndex: 'active_days', render: fmtInt, align: 'right' },
    {
      title: 'Total durasi',
      dataIndex: 'total_duration_sec',
      render: (v: number) => fmtDuration(v),
      align: 'right',
    },
    {
      title: 'Rata-rata/sesi',
      dataIndex: 'avg_session_duration_sec',
      render: (v: number) => fmtDuration(v),
      align: 'right',
    },
  ];

  return (
    <div>
      <Typography.Paragraph type="secondary">
        Data internal WIB (app_sessions). Hanya user login; bukan presence API atau GA4.
      </Typography.Paragraph>
      <div className="mb-4 flex flex-wrap gap-3">
        <Select
          value={sort}
          onChange={setSort}
          options={[
            { value: 'sessions', label: 'Urut: jumlah sesi' },
            { value: 'active_days', label: 'Urut: hari aktif' },
            { value: 'total_duration_sec', label: 'Urut: total durasi' },
          ]}
        />
      </div>
      <Table<TopUserRow>
        rowKey="user_id"
        loading={q.isPending}
        dataSource={q.data?.users ?? []}
        columns={columns}
        pagination={false}
      />
    </div>
  );
}