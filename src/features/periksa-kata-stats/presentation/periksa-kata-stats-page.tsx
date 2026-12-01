import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { ReloadOutlined } from '@ant-design/icons';
import { Alert, Button, Flex, Result, Segmented, Table, Typography } from 'antd';
import { PageHeader } from '@/shared/components/page-header';
import { useAuth } from '@/shared/auth/use-auth';
import { FcmKpiGrid } from '@/features/fcm-analytics/presentation/components/fcm-kpi-grid';
import { FcmRequestErrorAlert } from '@/features/fcm-analytics/presentation/components/fcm-request-error-alert';
import { FcmTrendChart } from '@/features/fcm-analytics/presentation/components/fcm-trend-chart';
import { formatDateTime } from '@/shared/utils/format-datetime';
import type { PeriksaKataStatsDays } from '../domain/periksa-kata-stats';
import { usePeriksaKataStats } from '../application/use-periksa-kata-stats';

const DAY_OPTIONS: { label: string; value: PeriksaKataStatsDays }[] = [
  { label: '7 hari', value: 7 },
  { label: '28 hari', value: 28 },
  { label: '90 hari', value: 90 },
];

export function PeriksaKataStatsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [days, setDays] = useState<PeriksaKataStatsDays>(28);
  const q = usePeriksaKataStats(days);

  const canModerate =
    user?.role === 'root' || user?.role === 'admin' || user?.role === 'reviewer';

  if (!canModerate) {
    return (
      <Result
        status="403"
        title="Akses dibatasi"
        subTitle="Halaman ini cuma buat admin, root, dan reviewer."
      />
    );
  }

  const data = q.data;

  return (
    <div>
      <PageHeader
        title="Periksa Kata"
        subTitle="Ringkasan Voting Warga - unit utama adalah makna, bukan lemma."
        extra={
          <Flex gap={8} wrap align="center">
            <Segmented
              options={DAY_OPTIONS}
              value={days}
              onChange={(v) => setDays(v as PeriksaKataStatsDays)}
            />
            <Button
              icon={<ReloadOutlined />}
              onClick={() => void q.refetch()}
              loading={q.isFetching}
            >
              Muat ulang
            </Button>
          </Flex>
        }
      />

      <Typography.Paragraph type="secondary">
        Angka verifikasi warga diambil dari <code>verified_by</code> makna (aktor sistem Voting
        Warga).{' '}
        <Link to="/vote-moderation">Moderasi Vote</Link> untuk baris vote;{' '}
        <Link to="/audit-logs">Audit Log</Link> filter pelaku <strong>votingwarga</strong> untuk jejak tolak.
      </Typography.Paragraph>

      {q.isError && !data ? <FcmRequestErrorAlert error={q.error} onRetry={() => void q.refetch()} /> : null}

      {data ? (
        <>
          <Alert
            type="info"
            showIcon
            className="mb-4"
            message="Ambang otomatis"
            description={
              <>
                Auto verifikasi/tolak:{' '}
                {data.thresholds.auto_verify_by_vote_enabled ? 'aktif' : 'nonaktif (kill switch)'}
                . Net minimal +{data.thresholds.net_threshold} / tolak -{data.thresholds.net_threshold},
                pemilih unik minimal {data.thresholds.unique_voters_threshold}.
              </>
            }
          />

          <FcmKpiGrid
            items={[
              {
                key: 'mv',
                label: 'Makna terverifikasi warga',
                value: data.summary.meanings_verified_by_warga,
                previous: 0,
              },
              {
                key: 'dw',
                label: 'Lemma dengan makna warga',
                value: data.summary.distinct_words_with_warga_meaning,
                previous: 0,
              },
              {
                key: 'wf',
                label: 'Lemma hijau penuh (atribusi warga)',
                value: data.summary.words_fully_attributed_warga,
                previous: 0,
              },
              {
                key: 'pend',
                label: 'Antrean belum verified',
                value: data.summary.pending_unverified_meanings,
                previous: 0,
              },
              {
                key: 'pendv',
                label: 'Antrean sudah dapat vote',
                value: data.summary.pending_with_any_vote,
                previous: 0,
              },
              {
                key: 'rej',
                label: 'Ditolak warga (audit)',
                value: data.summary.meanings_rejected_by_warga,
                previous: 0,
              },
              {
                key: 'votes',
                label: 'Total baris vote makna',
                value: data.summary.total_meaning_vote_rows,
                previous: 0,
              },
              {
                key: 'uniq',
                label: 'Pemilih unik (makna)',
                value: data.summary.unique_voters_on_meanings,
                previous: 0,
              },
            ]}
          />

          <FcmTrendChart
            title={`Verifikasi warga per hari (WIB, ${days} hari)`}
            points={data.daily_verified.map((d) => ({
              date: d.date_wib,
              verified_count: d.count,
            }))}
            series={[{ key: 'verified_count', label: 'Makna diverifikasi' }]}
          />

          <Typography.Title level={5} className="mt-6">
            Terbaru diverifikasi warga
          </Typography.Title>
          <Table
            size="small"
            rowKey="meaning_id"
            pagination={false}
            loading={q.isFetching}
            dataSource={data.recent_verified}
            columns={[
              {
                title: 'Lemma',
                dataIndex: 'lemma',
                render: (lemma: string, row) => (
                  <Typography.Link
                    onClick={() =>
                      navigate({ to: '/words/$id', params: { id: row.word_id } })
                    }
                  >
                    {lemma}
                  </Typography.Link>
                ),
              },
              {
                title: 'Diverifikasi',
                dataIndex: 'verified_at',
                render: (v: string) => formatDateTime(v),
              },
            ]}
            locale={{ emptyText: 'Belum ada makna diverifikasi warga' }}
          />
        </>
      ) : null}
    </div>
  );
}