import { useEffect, useState } from 'react';
import {
  App as AntdApp,
  Button,
  Image,
  Input,
  Modal,
  Result,
  Space,
  Table,
  Tag,
  Typography,
  Upload,
} from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/page-header';
import { useAuth } from '@/shared/auth/use-auth';
import { normalizeError } from '@/shared/api/error';
import { uploadImageToCdn } from '@/shared/api/image-upload';
import { useAdminBaleho, useBalehoMutations } from '../application/use-baleho';
import {
  fetchPaymentProofBlob,
  type BalehoPlacementStatus,
  type BalehoPlacementWire,
} from '../infrastructure/baleho-api';

const STATUS_COLOR: Record<BalehoPlacementStatus, string> = {
  pending_review: 'gold',
  awaiting_payment: 'blue',
  live: 'green',
  paused: 'orange',
  rejected: 'red',
  cancelled: 'default',
  expired: 'default',
};

function canProcessBaleho(roles: string[] | undefined): boolean {
  return (roles ?? []).some((r) => r === 'root' || r === 'admin');
}

function isEndsAtActive(endsAt: string | null | undefined): boolean {
  if (!endsAt) return false;
  const t = Date.parse(endsAt);
  return Number.isFinite(t) && t > Date.now();
}

function formatWibDay(isoDay: string | null | undefined): string {
  if (!isoDay?.trim()) return '-';
  const [y, m, d] = isoDay.split('-');
  if (!y || !m || !d) return isoDay;
  return `${d}/${m}/${y}`;
}

function formatIsoDateTime(iso: string | null | undefined): string {
  if (!iso?.trim()) return '-';
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return '-';
  return new Date(t).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });
}

function balehoStartLabel(row: BalehoPlacementWire): string {
  if (row.starts_at) return formatIsoDateTime(row.starts_at);
  return formatWibDay(row.scheduled_starts_on);
}

function balehoEndLabel(row: BalehoPlacementWire): string {
  if (row.ends_at) return formatIsoDateTime(row.ends_at);
  return formatWibDay(row.scheduled_ends_on);
}

type PaymentProof = {
  /** URL ImageKit (disimpan ke API saat mark-paid; mungkin privat). */
  url: string;
  fileId: string;
  /** Preview lokal dari File - jangan andalkan URL CDN privat. */
  previewUrl: string;
};

function canViewPaymentProof(roles: string[]): boolean {
  return roles.some((r) => r === 'root' || r === 'admin');
}

export function BalehoPage() {
  const { message, modal } = AntdApp.useApp();
  const { user } = useAuth();
  const canProcess = canProcessBaleho(user?.roles);
  const list = useAdminBaleho();
  const actions = useBalehoMutations();
  const [markPaidRow, setMarkPaidRow] = useState<BalehoPlacementWire | null>(
    null,
  );
  const [proof, setProof] = useState<PaymentProof | null>(null);
  const [uploading, setUploading] = useState(false);
  const [proofPreview, setProofPreview] = useState<{
    placementId: string;
    blobUrl: string;
  } | null>(null);
  const [proofLoadingId, setProofLoadingId] = useState<string | null>(null);

  const allowProofView = canViewPaymentProof(user?.roles ?? []);

  useEffect(() => {
    return () => {
      if (proof?.previewUrl) URL.revokeObjectURL(proof.previewUrl);
      if (proofPreview?.blobUrl) URL.revokeObjectURL(proofPreview.blobUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- cleanup unmount saja
  }, []);

  const run = async (label: string, fn: () => Promise<unknown>) => {
    try {
      await fn();
      message.success(label);
    } catch (err) {
      message.error(normalizeError(err).message);
    }
  };

  const closeMarkPaid = () => {
    if (proof?.previewUrl) URL.revokeObjectURL(proof.previewUrl);
    setMarkPaidRow(null);
    setProof(null);
    setUploading(false);
  };

  const closeProofPreview = () => {
    if (proofPreview?.blobUrl) URL.revokeObjectURL(proofPreview.blobUrl);
    setProofPreview(null);
  };

  const onPickProof = async (file: File) => {
    setUploading(true);
    const localPreview = URL.createObjectURL(file);
    try {
      const uploaded = await uploadImageToCdn(file, '/baleho/payment-proofs', {
        isPrivateFile: true,
      });
      if (proof?.previewUrl) URL.revokeObjectURL(proof.previewUrl);
      setProof({
        url: uploaded.url,
        fileId: uploaded.fileId,
        previewUrl: localPreview,
      });
      message.success('Bukti pembayaran terunggah');
    } catch (err) {
      URL.revokeObjectURL(localPreview);
      message.error(normalizeError(err).message);
    } finally {
      setUploading(false);
    }
  };

  const openStoredProof = async (row: BalehoPlacementWire) => {
    if (!allowProofView) {
      message.error('Bukti pembayaran hanya bisa dilihat admin.');
      return;
    }
    setProofLoadingId(row.id);
    try {
      const blobUrl = await fetchPaymentProofBlob(row.id);
      if (proofPreview?.blobUrl) URL.revokeObjectURL(proofPreview.blobUrl);
      setProofPreview({ placementId: row.id, blobUrl });
    } catch (err) {
      message.error(normalizeError(err).message);
    } finally {
      setProofLoadingId(null);
    }
  };

  if (!canProcess) {
    return (
      <>
        <PageHeader title="Baleho" />
        <Result
          status="403"
          title="Akses terbatas"
          subTitle="Kelola Baleho hanya untuk role admin dan root."
        />
      </>
    );
  }

  const columns = [
    {
      title: 'Status',
      dataIndex: 'status',
      width: 140,
      render: (s: BalehoPlacementStatus) => (
        <Tag color={STATUS_COLOR[s] ?? 'default'}>{s}</Tag>
      ),
    },
    {
      title: 'Pengiklan',
      dataIndex: 'advertiser_username',
      render: (v: string | null, row: BalehoPlacementWire) =>
        v ?? row.advertiser_user_id.slice(0, 8),
    },
    {
      title: 'Area',
      render: (_: unknown, row: BalehoPlacementWire) =>
        `${row.w}x${row.h} @ ${row.col + 1},${row.row + 1}`,
    },
    {
      title: 'Durasi',
      width: 90,
      render: (_: unknown, row: BalehoPlacementWire) =>
        row.days == null ? '-' : `${row.days} hari`,
    },
    {
      title: 'WA konfirmasi',
      dataIndex: 'confirmation_phone',
      width: 130,
      render: (v: string | null) => v ?? '-',
    },
    {
      title: 'Mulai',
      key: 'schedule_start',
      width: 150,
      render: (_: unknown, row: BalehoPlacementWire) => balehoStartLabel(row),
    },
    {
      title: 'Berakhir',
      key: 'schedule_end',
      width: 150,
      render: (_: unknown, row: BalehoPlacementWire) => balehoEndLabel(row),
    },
    {
      title: 'Referral',
      dataIndex: 'referral_username',
      render: (v: string | null) => v ?? '-',
    },
    {
      title: 'Tarif',
      width: 120,
      render: (_: unknown, row: BalehoPlacementWire) => {
        if (row.quoted_amount == null) return '-';
        return `Rp ${row.quoted_amount.toLocaleString('id-ID')}`;
      },
    },
    {
      title: 'Bukti bayar',
      dataIndex: 'has_payment_proof',
      width: 110,
      render: (has: boolean, row: BalehoPlacementWire) =>
        has ? (
          <Button
            type="link"
            size="small"
            style={{ padding: 0 }}
            loading={proofLoadingId === row.id}
            disabled={!allowProofView}
            onClick={() => void openStoredProof(row)}
          >
            Lihat
          </Button>
        ) : (
          '-'
        ),
    },
    {
      title: 'Impresi',
      dataIndex: 'impressions',
      width: 90,
      render: (v: number | undefined) => v ?? 0,
    },
    {
      title: 'Tap detail',
      dataIndex: 'taps',
      width: 90,
      render: (v: number | undefined) => v ?? 0,
    },
    {
      title: 'Klik CTA',
      dataIndex: 'actions',
      width: 90,
      render: (v: number | undefined) => v ?? 0,
    },
    {
      title: 'CTR',
      dataIndex: 'ctr_percent',
      width: 80,
      render: (v: number | undefined) => `${v ?? 0}%`,
    },
    {
      title: 'Action-rate',
      dataIndex: 'action_rate_percent',
      width: 100,
      render: (v: number | undefined) => `${v ?? 0}%`,
    },
    {
      title: 'Sukses CTA',
      dataIndex: 'success_rate_percent',
      width: 100,
      render: (v: number | undefined) => `${v ?? 0}%`,
    },
    {
      title: 'Gagal CTA',
      dataIndex: 'action_fail',
      width: 90,
      render: (v: number | undefined) => v ?? 0,
    },
    {
      title: 'CPM',
      dataIndex: 'cpm_idr',
      width: 110,
      render: (v: number | null | undefined) =>
        v == null ? '-' : `Rp ${v.toLocaleString('id-ID')}`,
    },
    {
      title: 'CPC',
      dataIndex: 'cpc_idr',
      width: 110,
      render: (v: number | null | undefined) =>
        v == null ? '-' : `Rp ${v.toLocaleString('id-ID')}`,
    },
    {
      title: '7h tayang',
      key: 'daily7_impressions',
      width: 90,
      render: (_: unknown, row: BalehoPlacementWire) =>
        (row.daily ?? []).reduce((s, d) => s + d.impressions, 0),
    },
    {
      title: 'Dibuat',
      dataIndex: 'created_at',
      width: 180,
      render: (v: string) => new Date(v).toLocaleString('id-ID'),
    },
    {
      title: 'Aksi',
      width: 360,
      fixed: 'right' as const,
      render: (_: unknown, row: BalehoPlacementWire) => (
        <Space wrap size="small">
          {row.status === 'pending_review' && (
            <>
              <Button
                size="small"
                type="primary"
                loading={actions.approve.isPending}
                onClick={() =>
                  run('Disetujui - notifikasi bayar dikirim', () =>
                    actions.approve.mutateAsync(row.id),
                  )
                }
              >
                Setujui
              </Button>
              <Button
                size="small"
                danger
                loading={actions.reject.isPending}
                onClick={() => {
                  let reason = '';
                  modal.confirm({
                    title: 'Tolak pesanan ini?',
                    content: (
                      <Input.TextArea
                        rows={3}
                        placeholder="Alasan untuk pengiklan (opsional)"
                        onChange={(e) => {
                          reason = e.target.value;
                        }}
                      />
                    ),
                    okText: 'Tolak',
                    okButtonProps: { danger: true },
                    onOk: () =>
                      run('Ditolak', () =>
                        actions.reject.mutateAsync({
                          id: row.id,
                          reason: reason.trim() || undefined,
                        }),
                      ),
                  });
                }}
              >
                Tolak
              </Button>
            </>
          )}
          {row.status === 'awaiting_payment' && (
            <>
              <Button
                size="small"
                type="primary"
                onClick={() => {
                  if (proof?.previewUrl) URL.revokeObjectURL(proof.previewUrl);
                  setProof(null);
                  setMarkPaidRow(row);
                }}
              >
                Tandai lunas
              </Button>
              <Button
                size="small"
                loading={actions.pause.isPending}
                onClick={() =>
                  run('Dibatalkan', () =>
                    actions.pause.mutateAsync({ id: row.id, reason: 'admin' }),
                  )
                }
              >
                Batalkan
              </Button>
            </>
          )}
          {row.status === 'live' && (
            <Button
              size="small"
              loading={actions.pause.isPending}
              onClick={() => {
                modal.confirm({
                  title: 'Pause iklan?',
                  content:
                    'Konten disembunyikan dari papan, slot tetap dikunci sampai masa berlaku. Bisa ditayangkan ulang selama belum berakhir.',
                  okText: 'Pause',
                  okButtonProps: { danger: true },
                  onOk: () =>
                    run('Di-pause', () =>
                      actions.pause.mutateAsync({
                        id: row.id,
                        reason: 'paused',
                      }),
                    ),
                });
              }}
            >
              Pause
            </Button>
          )}
          {row.status === 'paused' &&
            isEndsAtActive(row.ends_at) && (
              <Button
                size="small"
                type="primary"
                loading={actions.resume.isPending}
                onClick={() =>
                  run('Ditayangkan ulang', () =>
                    actions.resume.mutateAsync(row.id),
                  )
                }
              >
                Tayangkan ulang
              </Button>
            )}
          {row.status === 'paused' &&
            !isEndsAtActive(row.ends_at) && (
              <Typography.Text type="secondary">
                Pause kedaluwarsa
              </Typography.Text>
            )}
          {(row.status === 'live' || row.status === 'paused') && (
            <Button
              size="small"
              danger
              loading={actions.forceStop.isPending}
              onClick={() => {
                modal.confirm({
                  title: 'Berhentikan paksa?',
                  content:
                    'Konten dihentikan, slot dilepas, dan tidak bisa ditayangkan ulang. Pause saja kalau mau sembunyikan sementara tanpa melepas slot.',
                  okText: 'Berhentikan paksa',
                  okButtonProps: { danger: true },
                  onOk: () =>
                    run('Dihentikan paksa', () =>
                      actions.forceStop.mutateAsync({
                        id: row.id,
                        reason: 'admin_force_stop',
                      }),
                    ),
                });
              }}
            >
              Berhentikan paksa
            </Button>
          )}
        </Space>
      ),
    },
  ];

  return (
    <>
      <PageHeader title="Baleho" />
      <Typography.Paragraph type="secondary">
        Moderasi pesanan slide 1 (admin/root). Setujui → email + WA instruksi
        bayar. Pause menyembunyikan konten tanpa melepas slot (bisa ditayangkan
        ulang). Berhentikan paksa mengakhiri tayang + melepas slot. Preview
        bukti bayar hanya admin/root.
      </Typography.Paragraph>
      <Table
        rowKey="id"
        size="small"
        loading={list.isLoading}
        dataSource={list.data ?? []}
        columns={columns}
        pagination={{ pageSize: 50 }}
        scroll={{ x: 'max-content' }}
      />
      <Modal
        title="Tandai lunas"
        open={markPaidRow != null}
        onCancel={closeMarkPaid}
        okText="Tandai lunas"
        confirmLoading={actions.markPaid.isPending || uploading}
        okButtonProps={{ disabled: !proof }}
        onOk={async () => {
          if (!markPaidRow || !proof) {
            message.warning('Unggah bukti pembayaran dulu');
            return Promise.reject();
          }
          try {
            await actions.markPaid.mutateAsync({
              id: markPaidRow.id,
              paymentProofUrl: proof.url,
              paymentProofFileId: proof.fileId,
            });
            message.success('Ditandai lunas - live');
            closeMarkPaid();
          } catch (err) {
            message.error(normalizeError(err).message);
            return Promise.reject(err);
          }
        }}
      >
        <Typography.Paragraph type="secondary">
          Unggah foto/screenshot bukti transfer. File privat di ImageKit folder{' '}
          <code>/baleho/payment-proofs</code> (maks 2 MB).
        </Typography.Paragraph>
        <Upload
          accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
          showUploadList={false}
          beforeUpload={(file) => {
            void onPickProof(file);
            return false;
          }}
          disabled={uploading}
        >
          <Button icon={<UploadOutlined />} loading={uploading}>
            {proof ? 'Ganti bukti' : 'Unggah bukti pembayaran'}
          </Button>
        </Upload>
        {proof ? (
          <div style={{ marginTop: 12 }}>
            <Image
              src={proof.previewUrl}
              alt="Bukti pembayaran"
              width={240}
              style={{ objectFit: 'contain' }}
            />
          </div>
        ) : null}
      </Modal>
      <Modal
        title="Bukti pembayaran"
        open={proofPreview != null}
        onCancel={closeProofPreview}
        footer={
          <Button type="primary" onClick={closeProofPreview}>
            Tutup
          </Button>
        }
        width={560}
        destroyOnHidden
      >
        {proofPreview ? (
          <Image
            src={proofPreview.blobUrl}
            alt="Bukti pembayaran"
            style={{ width: '100%', objectFit: 'contain' }}
          />
        ) : null}
      </Modal>
    </>
  );
}
