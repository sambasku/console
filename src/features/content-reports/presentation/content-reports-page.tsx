import { useState } from 'react';
import { createColumnHelper, useTable } from '@tanstack/react-table';
import { tableFeatureSet } from '../../../shared/components/table-features';
import { ReloadOutlined } from '@ant-design/icons';
import {
  Alert,
  App as AntdApp,
  Button,
  Card,
  Drawer,
  Flex,
  Image,
  Input,
  Modal,
  Radio,
  Segmented,
  Space,
  Tag,
  Typography,
} from 'antd';
import { Link } from '@tanstack/react-router';
import { useAuth } from '@/shared/auth/use-auth';
import {
  useSetCanContribute,
  useSetUserActive,
} from '@/features/users/application/use-update-user-role';
import { DataTable } from '@/shared/components/data-table';
import { PageHeader } from '@/shared/components/page-header';
import { normalizeError } from '@/shared/api/error';
import { formatDateTime } from '@/shared/utils/format-datetime';
import {
  CONTENT_REPORT_REASON_LABEL,
  CONTENT_REPORT_TARGET_LABEL,
  type ContentReport,
  type ContentReportResolution,
  type ContentReportStatus,
} from '../infrastructure/content-report-api';
import {
  useContentReports,
  useResolveContentReport,
} from '../application/use-content-reports';

const columnHelper = createColumnHelper<typeof tableFeatureSet, ContentReport>();

const STATUS_LABEL: Record<ContentReportStatus, string> = {
  open: 'Terbuka',
  resolved: 'Selesai',
  dismissed: 'Diabaikan',
};

const STATUS_COLOR: Record<ContentReportStatus, string> = {
  open: 'gold',
  resolved: 'green',
  dismissed: 'default',
};

function previewTarget(row: ContentReport): string {
  const body = row.targetSnapshot?.body?.trim();
  if (body) return body;
  const images = row.targetSnapshot?.imageUrls?.length ?? 0;
  if (images > 0) return `${images} foto`;
  if (row.targetType === 'user' || row.targetType === 'voice_participant') {
    return (
      row.targetSnapshot?.displayName ??
      row.targetSnapshot?.username ??
      'Profil pengguna'
    );
  }
  return '-';
}

export function ContentReportsPage() {
  const { message } = AntdApp.useApp();
  const { user } = useAuth();
  const canModerateAccount = user?.role === 'admin' || user?.role === 'root';
  const setActive = useSetUserActive();
  const setCanContribute = useSetCanContribute();
  const [status, setStatus] = useState<ContentReportStatus>('open');
  const [selected, setSelected] = useState<ContentReport | null>(null);
  const [resolveOpen, setResolveOpen] = useState(false);
  const [resolution, setResolution] =
    useState<ContentReportResolution>('dismissed');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  const reports = useContentReports({ status });
  const resolve = useResolveContentReport();

  const submitResolve = async () => {
    if (!selected) return;
    const trimmed = note.trim();
    if (trimmed.length < 3) {
      message.warning('Tulis tindakan yang diambil (min 3 karakter).');
      return;
    }
    setBusy(true);
    try {
      await resolve.mutateAsync({ id: selected.id, resolution, note: trimmed });
      message.success(
        resolution === 'taken_down'
          ? 'Laporan ditutup (konten ditandai taken_down - tarik manual di modul terkait bila perlu)'
          : 'Laporan diabaikan',
      );
      setResolveOpen(false);
      setSelected(null);
      setNote('');
      void reports.refetch();
    } catch (err) {
      message.error(normalizeError(err).message);
    } finally {
      setBusy(false);
    }
  };

  const columns = columnHelper.columns([
    columnHelper.display({
      id: 'target',
      header: 'Isi',
      size: 420,
      cell: (info) => {
        const row = info.row.original;
        return (
          <Space direction="vertical" size={2}>
            <Space size={4} wrap>
              <Tag>{CONTENT_REPORT_TARGET_LABEL[row.targetType]}</Tag>
              {row.targetMissing ? <Tag color="red">Konten hilang</Tag> : null}
            </Space>
            <Typography.Paragraph
              ellipsis={{ rows: 4, expandable: true }}
              style={{ margin: 0, whiteSpace: 'pre-line' }}
            >
              {previewTarget(row)}
            </Typography.Paragraph>
          </Space>
        );
      },
    }),
    columnHelper.display({
      id: 'author',
      header: 'Pemilik konten',
      size: 160,
      cell: (info) => {
        const snap = info.row.original.targetSnapshot;
        return (
          <Space direction="vertical" size={0}>
            <Typography.Text strong>
              {snap?.displayName ?? snap?.username ?? '-'}
            </Typography.Text>
            <Typography.Text type="secondary">
              @{snap?.username ?? '-'}
            </Typography.Text>
          </Space>
        );
      },
    }),
    columnHelper.accessor('reasonCode', {
      header: 'Alasan',
      size: 180,
      cell: (info) => (
        <Tag>
          {CONTENT_REPORT_REASON_LABEL[info.getValue()] ?? info.getValue()}
        </Tag>
      ),
    }),
    columnHelper.accessor('note', {
      header: 'Catatan pelapor',
      size: 240,
      cell: (info) => (
        <Typography.Paragraph ellipsis={{ rows: 2 }} style={{ margin: 0 }}>
          {info.getValue() ?? '-'}
        </Typography.Paragraph>
      ),
    }),
    columnHelper.accessor('status', {
      header: 'Status',
      size: 110,
      cell: (info) => (
        <Tag color={STATUS_COLOR[info.getValue()]}>
          {STATUS_LABEL[info.getValue()]}
        </Tag>
      ),
    }),
    columnHelper.accessor('createdAt', {
      header: 'Dilaporkan',
      size: 160,
      cell: (info) => formatDateTime(info.getValue()),
    }),
    columnHelper.display({
      id: 'actions',
      header: '',
      size: 110,
      meta: { fixed: 'right' },
      cell: (info) => (
        <Button
          type="link"
          onClick={() => {
            const row = info.row.original;
            setSelected(row);
            setNote(row.resolutionNote ?? '');
            setResolution(row.resolution ?? 'dismissed');
          }}
        >
          Tinjau
        </Button>
      ),
    }),
  ]);

  const table = useTable({
    features: tableFeatureSet,
    data: reports.data ?? [],
    columns,
    getRowId: (row) => row.id,
  });

  return (
    <>
      <PageHeader
        title="Laporan UGC"
        subtitle="Laporan komentar, chat, diskusi, profil, dan voice. Snapshot disimpan saat laporan dikirim."
        extra={
          <Button
            icon={<ReloadOutlined />}
            onClick={() => void reports.refetch()}
          >
            Muat ulang
          </Button>
        }
      />
      <Space style={{ marginBottom: 16 }}>
        <Segmented
          value={status}
          onChange={(v) => setStatus(v as ContentReportStatus)}
          options={(Object.keys(STATUS_LABEL) as ContentReportStatus[]).map(
            (s) => ({
              value: s,
              label: STATUS_LABEL[s],
            }),
          )}
        />
      </Space>
      {reports.isError ? (
        <Alert
          type="error"
          showIcon
          style={{ marginBottom: 16 }}
          message="Gagal memuat laporan"
          description={normalizeError(reports.error).message}
        />
      ) : null}
      <DataTable
        table={table}
        rowKey={(record) => record.id}
        loading={reports.isLoading}
      />
      <Flex justify="center" style={{ marginTop: 16 }}>
        <Typography.Text type="secondary">
          {(reports.data ?? []).length} laporan
        </Typography.Text>
      </Flex>

      <Drawer
        title="Tinjau laporan"
        open={selected != null && !resolveOpen}
        onClose={() => setSelected(null)}
        width={520}
        destroyOnHidden
        extra={
          selected?.status === 'open' ? (
            <Button type="primary" onClick={() => setResolveOpen(true)}>
              Tulis tindakan
            </Button>
          ) : null
        }
      >
        {selected ? (
          <Space direction="vertical" size={16} style={{ width: '100%' }}>
            <Space wrap>
              <Tag>{CONTENT_REPORT_TARGET_LABEL[selected.targetType]}</Tag>
              <Tag>
                {CONTENT_REPORT_REASON_LABEL[selected.reasonCode] ??
                  selected.reasonCode}
              </Tag>
              <Tag color={STATUS_COLOR[selected.status]}>
                {STATUS_LABEL[selected.status]}
              </Tag>
              {selected.targetSnapshot?.status ? (
                <Tag>{selected.targetSnapshot.status}</Tag>
              ) : null}
            </Space>
            {selected.targetMissing ? (
              <Alert
                type="warning"
                showIcon
                message="Konten sudah dihapus"
                description="Target live tidak ditemukan. Snapshot di bawah tetap jadi bukti saat laporan dikirim."
              />
            ) : null}
            <Typography.Paragraph
              style={{ whiteSpace: 'pre-line', margin: 0, fontSize: 16 }}
            >
              {previewTarget(selected)}
            </Typography.Paragraph>
            {selected.targetSnapshot?.imageUrls?.length ? (
              <Typography.Text type="secondary">
                {selected.targetSnapshot.imageUrls.length} foto di snapshot
              </Typography.Text>
            ) : null}
            <Typography.Text type="secondary">
              Pemilik:{' '}
              {selected.targetSnapshot?.displayName ??
                selected.targetSnapshot?.username ??
                '-'}
            </Typography.Text>
            <div>
              <Typography.Text type="secondary">Catatan pelapor</Typography.Text>
              <Typography.Paragraph
                style={{ whiteSpace: 'pre-wrap', margin: 0 }}
              >
                {selected.note ?? '-'}
              </Typography.Paragraph>
              <Typography.Text type="secondary">
                Dilaporkan {selected.displayName ?? selected.username ?? 'pengguna'}{' '}
                pada {formatDateTime(selected.createdAt)}
              </Typography.Text>
            </div>
            {selected.reporterEvidence.length > 0 ? (
              <div>
                <Typography.Text type="secondary">Bukti pelapor</Typography.Text>
                <Image.PreviewGroup>
                  <Flex gap={8} wrap="wrap" style={{ marginTop: 8 }}>
                    {selected.reporterEvidence.map((img) => (
                      <Image
                        key={img.providerFileId}
                        src={img.url}
                        alt="Bukti laporan"
                        width={96}
                        height={96}
                        style={{ objectFit: 'cover', borderRadius: 8 }}
                      />
                    ))}
                  </Flex>
                </Image.PreviewGroup>
              </div>
            ) : null}
            {selected.targetType === 'user' &&
            selected.status === 'open' &&
            canModerateAccount ? (
              <Card size="small" title="Moderasi akun dilaporkan">
                <Space direction="vertical" style={{ width: '100%' }}>
                  <Typography.Text type="secondary">
                    User ID: {selected.targetId}
                    {selected.targetSnapshot?.username
                      ? ` (@${selected.targetSnapshot.username})`
                      : null}
                  </Typography.Text>
                  <Flex gap={8} wrap="wrap">
                    <Button
                      danger
                      loading={setActive.isPending}
                      onClick={() => {
                        const username =
                          selected.targetSnapshot?.username ?? selected.targetId;
                        Modal.confirm({
                          title: 'Nonaktifkan akun?',
                          content: `Akun ${username} tidak bisa masuk sampai diaktifkan lagi.`,
                          okText: 'Nonaktifkan',
                          cancelText: 'Batal',
                          onOk: async () => {
                            await setActive.mutateAsync({
                              id: selected.targetId,
                              isActive: false,
                              username,
                            });
                          },
                        });
                      }}
                    >
                      Nonaktifkan akun
                    </Button>
                    <Button
                      loading={setCanContribute.isPending}
                      onClick={() => {
                        const username =
                          selected.targetSnapshot?.username ?? selected.targetId;
                        void setCanContribute.mutateAsync({
                          id: selected.targetId,
                          canContribute: false,
                          username,
                        });
                      }}
                    >
                      Hentikan kontribusi
                    </Button>
                    <Link to="/users">Buka Pengguna</Link>
                  </Flex>
                </Space>
              </Card>
            ) : null}
            {selected.resolution ? (
              <Alert
                type="success"
                showIcon
                message={
                  selected.resolution === 'taken_down'
                    ? 'Ditandai taken_down'
                    : 'Laporan diabaikan'
                }
                description={selected.resolutionNote ?? undefined}
              />
            ) : null}
          </Space>
        ) : null}
      </Drawer>

      <Modal
        title="Tindak lanjut laporan"
        open={resolveOpen}
        onCancel={() => setResolveOpen(false)}
        onOk={submitResolve}
        okText="Simpan"
        cancelText="Batal"
        confirmLoading={busy}
        destroyOnHidden
      >
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Radio.Group
            value={resolution}
            onChange={(e) =>
              setResolution(e.target.value as ContentReportResolution)
            }
          >
            <Space direction="vertical">
              <Radio value="taken_down">
                Taken down - laporan berdasar (tarik konten di modul terkait)
              </Radio>
              <Radio value="dismissed">Abaikan - laporan tidak berdasar</Radio>
            </Space>
          </Radio.Group>
          <Input.TextArea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Tindakan yang diambil (wajib, min 3 karakter)"
            maxLength={500}
            showCount
            rows={3}
          />
        </Space>
      </Modal>
    </>
  );
}
