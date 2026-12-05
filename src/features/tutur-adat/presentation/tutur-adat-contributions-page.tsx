import { useState } from 'react';
import {
  App as AntdApp,
  Button,
  Drawer,
  Flex,
  Input,
  Modal,
  Radio,
  Select,
  Space,
  Table,
  Tag,
  Typography,
} from 'antd';
import { formatDateTime } from '@/shared/utils/format-datetime';
import { normalizeError } from '@/shared/api/error';
import { useAuth } from '@/shared/auth/use-auth';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  listAdminContributionsRequest,
  reviewContributionRequest,
} from '../infrastructure/tutur-adat-api';
import {
  CONTRIBUTION_STATUS_COLOR,
  CONTRIBUTION_STATUS_LABEL,
  type ContributionStatus,
  type TuturAdatContribution,
} from '../domain/tutur-adat';

/** Panel usulan - tab Usulan di halaman Tutur Adat. */
export function TuturAdatContributionsPanel() {
  const { user } = useAuth();
  const { message } = AntdApp.useApp();
  const queryClient = useQueryClient();
  const canManage = user?.role === 'admin' || user?.role === 'root' || user?.role === 'reviewer';

  const [statusFilter, setStatusFilter] = useState<ContributionStatus | undefined>('pending');
  const [selected, setSelected] = useState<TuturAdatContribution | null>(null);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [decision, setDecision] = useState<'approve' | 'needs_revision' | 'reject'>('approve');
  const [revisionNote, setRevisionNote] = useState('');
  const [rejectReason, setRejectReason] = useState('');
  const [busy, setBusy] = useState(false);

  const query = useQuery({
    queryKey: ['tutur-adat', 'contributions', statusFilter],
    queryFn: ({ signal }) => listAdminContributionsRequest({ status: statusFilter, limit: 50 }, signal),
  });

  const items = query.data?.items ?? [];

  const handleReview = async () => {
    if (!selected) return;
    setBusy(true);
    try {
      await reviewContributionRequest(selected.id, {
        decision,
        revision_note: decision === 'needs_revision' ? revisionNote.trim() : null,
        reject_reason_text: decision === 'reject' ? rejectReason.trim() : null,
      });
      message.success('Keputusan usulan disimpan');
      setReviewOpen(false);
      setSelected(null);
      void queryClient.invalidateQueries({ queryKey: ['tutur-adat', 'contributions'] });
      void queryClient.invalidateQueries({ queryKey: ['tutur-adat', 'entries'] });
    } catch (err) {
      message.error(normalizeError(err).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <Select
          value={statusFilter}
          style={{ width: 180 }}
          allowClear
          placeholder="Semua status"
          onChange={setStatusFilter}
          options={[
            { value: 'pending', label: 'Menunggu' },
            { value: 'needs_revision', label: 'Perlu revisi' },
            { value: 'approved', label: 'Disetujui' },
            { value: 'rejected', label: 'Ditolak' },
          ]}
        />
      </Space>

      <Table<TuturAdatContribution>
        rowKey="id"
        loading={query.isLoading}
        dataSource={items}
        pagination={{ pageSize: 20, showSizeChanger: false }}
        columns={[
          {
            title: 'Jenis',
            key: 'kind',
            width: 90,
            render: (_, row) => (
              <Tag color={row.kind === 'new' ? 'blue' : 'purple'}>
                {row.kind === 'new' ? 'Baru' : 'Edit'}
              </Tag>
            ),
          },
          {
            title: 'Judul yang diusulkan',
            key: 'title',
            render: (_, row) => (
              <Space direction="vertical" size={2}>
                <Typography.Text strong>{row.payload?.title ?? '-'}</Typography.Text>
                {row.entry_title || row.entry_slug ? (
                  <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                    Entri terkait: {row.entry_title ?? row.entry_slug}
                  </Typography.Text>
                ) : null}
                {row.user?.display_name || row.user?.username ? (
                  <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                    Pengusul: {row.user.display_name ?? row.user.username}
                  </Typography.Text>
                ) : null}
              </Space>
            ),
          },
          {
            title: 'Kategori',
            key: 'category',
            width: 140,
            render: (_, row) => <Tag>{row.payload?.category_id ?? '-'}</Tag>,
          },
          {
            title: 'Status',
            key: 'status',
            width: 120,
            render: (_, row) => (
              <Tag color={CONTRIBUTION_STATUS_COLOR[row.status]}>
                {CONTRIBUTION_STATUS_LABEL[row.status]}
              </Tag>
            ),
          },
          {
            title: 'Tanggal usulan',
            key: 'created_at',
            width: 160,
            render: (_, row) => formatDateTime(row.created_at),
          },
          {
            title: '',
            key: 'actions',
            width: 100,
            render: (_, row) => (
              <Button
                type="link"
                size="small"
                onClick={() => {
                  setSelected(row);
                  setDecision('approve');
                  setRevisionNote('');
                  setRejectReason('');
                }}
              >
                Tinjau
              </Button>
            ),
          },
        ]}
      />

      <Drawer
        title="Detail usulan Tutur Adat"
        open={selected != null && !reviewOpen}
        onClose={() => setSelected(null)}
        width={680}
        destroyOnClose
        extra={
          canManage && selected?.status === 'pending' ? (
            <Button type="primary" onClick={() => setReviewOpen(true)}>
              Ambil keputusan
            </Button>
          ) : null
        }
      >
        {selected ? (
          <Space direction="vertical" size={16} style={{ width: '100%' }}>
            <Flex orientation="vertical" gap={4}>
              <Typography.Title level={4} style={{ margin: 0 }}>
                {selected.payload?.title}
              </Typography.Title>
              <Space wrap>
                <Tag color={selected.kind === 'new' ? 'blue' : 'purple'}>
                  {selected.kind === 'new' ? 'Entri baru' : 'Usulan perubahan'}
                </Tag>
                <Tag>{selected.payload?.category_id}</Tag>
                <Tag color={CONTRIBUTION_STATUS_COLOR[selected.status]}>
                  {CONTRIBUTION_STATUS_LABEL[selected.status]}
                </Tag>
              </Space>
            </Flex>

            {selected.revision_note ? (
              <div style={{ background: '#fffbe6', padding: 12, borderRadius: 6, border: '1px solid #ffe58f' }}>
                <Typography.Text strong style={{ color: '#d46b08' }}>
                  Catatan revisi sebelumnya:
                </Typography.Text>
                <div>{selected.revision_note}</div>
              </div>
            ) : null}

            {selected.reject_reason_text ? (
              <div style={{ background: '#fff1f0', padding: 12, borderRadius: 6, border: '1px solid #ffa39e' }}>
                <Typography.Text strong style={{ color: '#cf1322' }}>
                  Alasan penolakan:
                </Typography.Text>
                <div>{selected.reject_reason_text}</div>
              </div>
            ) : null}

            <div>
              <Typography.Text strong>Tag:</Typography.Text>
              <div style={{ marginTop: 4 }}>
                {(selected.payload?.tags ?? []).map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
                {!selected.payload?.tags?.length ? (
                  <Typography.Text type="secondary">-</Typography.Text>
                ) : null}
              </div>
            </div>

            <div>
              <Typography.Text strong>Isi usulan (Markdown):</Typography.Text>
              <div
                style={{
                  marginTop: 8,
                  padding: 12,
                  background: '#fafafa',
                  border: '1px solid #d9d9d9',
                  borderRadius: 6,
                  maxHeight: 360,
                  overflowY: 'auto',
                  fontFamily: 'monospace',
                  fontSize: 12,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {selected.payload?.body_md}
              </div>
            </div>
          </Space>
        ) : null}
      </Drawer>

      <Modal
        title="Keputusan review usulan"
        open={reviewOpen}
        onCancel={() => setReviewOpen(false)}
        onOk={handleReview}
        okText="Kirim keputusan"
        cancelText="Batal"
        confirmLoading={busy}
        destroyOnClose
      >
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Radio.Group value={decision} onChange={(e) => setDecision(e.target.value)}>
            <Space direction="vertical">
              <Radio value="approve">Setujui & publikasikan entri</Radio>
              <Radio value="needs_revision">Minta kontributor revisi</Radio>
              <Radio value="reject">Tolak usulan</Radio>
            </Space>
          </Radio.Group>

          {decision === 'needs_revision' ? (
            <Input.TextArea
              value={revisionNote}
              onChange={(e) => setRevisionNote(e.target.value)}
              placeholder="Jelaskan apa yang perlu diperbaiki..."
              maxLength={500}
              showCount
              rows={3}
            />
          ) : null}

          {decision === 'reject' ? (
            <Input.TextArea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Alasan penolakan usulan..."
              maxLength={500}
              showCount
              rows={3}
            />
          ) : null}
        </Space>
      </Modal>
    </>
  );
}
