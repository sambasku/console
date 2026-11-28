import { createColumnHelper, useTable } from '@tanstack/react-table';
import { ReloadOutlined } from '@ant-design/icons';
import { Alert, Button, Flex, Result, Tag, Tooltip, Typography } from 'antd';
import { DataTable } from '@/shared/components/data-table';
import { PageHeader } from '@/shared/components/page-header';
import { tableFeatureSet } from '@/shared/components/table-features';
import { useAuth } from '@/shared/auth/use-auth';
import { formatDateTimeSeconds } from '@/shared/utils/format-datetime';
import { useDeletedChatMessages } from '../application/use-deleted-chat-messages';
import {
  KIND_LABELS,
  REASON_LABELS,
  describeMessageContent,
  type DeletedChatMessage,
} from '../domain/chat-moderation';

const columnHelper = createColumnHelper<typeof tableFeatureSet, DeletedChatMessage>();

function RevisionsCell({ revisions }: { revisions: DeletedChatMessage['revisions'] }) {
  if (revisions.length === 0) {
    return <Typography.Text type="secondary">-</Typography.Text>;
  }
  return (
    <Tooltip
      title={
        <div style={{ maxWidth: 360 }}>
          {revisions.map((r, i) => (
            <div key={`${r.created_at}-${i}`} style={{ marginBottom: 6, whiteSpace: 'pre-wrap' }}>
              <Typography.Text type="secondary" style={{ fontSize: 11 }}>
                {formatDateTimeSeconds(r.created_at)}
              </Typography.Text>
              <div>{r.body}</div>
            </div>
          ))}
        </div>
      }
    >
      <Tag>{revisions.length} versi</Tag>
    </Tooltip>
  );
}

const columns = columnHelper.columns([
  columnHelper.accessor('deleted_at', {
    header: 'Dihapus',
    size: 170,
    cell: (info) => formatDateTimeSeconds(info.getValue()),
  }),
  columnHelper.accessor('username', {
    header: 'Pengirim',
    size: 150,
    cell: (info) => info.getValue() ?? info.row.original.user_id,
  }),
  columnHelper.display({
    id: 'content',
    header: 'Isi pesan',
    size: 320,
    cell: (info) => {
      const row = info.row.original;
      return (
        <Flex vertical gap={4}>
          <Tag style={{ width: 'fit-content', margin: 0 }}>{KIND_LABELS[row.kind] ?? row.kind}</Tag>
          <Typography.Text style={{ whiteSpace: 'pre-wrap' }}>{describeMessageContent(row)}</Typography.Text>
        </Flex>
      );
    },
  }),
  columnHelper.accessor('deleted_by_username', {
    header: 'Dihapus oleh',
    size: 150,
    cell: (info) => (
      <Typography.Text code>{info.getValue() ?? info.row.original.deleted_by}</Typography.Text>
    ),
  }),
  columnHelper.accessor('deletion_reason', {
    header: 'Alasan',
    size: 120,
    cell: (info) => {
      const reason = info.getValue();
      return reason ? <Tag>{REASON_LABELS[reason] ?? reason}</Tag> : <Typography.Text type="secondary">-</Typography.Text>;
    },
  }),
  columnHelper.accessor('revisions', {
    header: 'Riwayat edit',
    size: 110,
    cell: (info) => <RevisionsCell revisions={info.getValue()} />,
  }),
  columnHelper.accessor('message_created_at', {
    header: 'Dikirim',
    size: 170,
    meta: { responsive: ['lg'] },
    cell: (info) => formatDateTimeSeconds(info.getValue()),
  }),
]);

function ChatDeletedList() {
  const { items, hasMore, loadMore, isLoading, isFetching, isFetchingNextPage, isError, error, refetch } =
    useDeletedChatMessages(true);

  const table = useTable({
    features: tableFeatureSet,
    data: items,
    columns,
    getRowId: (row) => row.message_id,
    manualPagination: true,
  });

  return (
    <>
      <Flex wrap gap={12} align="center" style={{ marginBottom: 16 }}>
        <Button icon={<ReloadOutlined />} onClick={() => refetch()}>
          Muat ulang
        </Button>
      </Flex>

      {isError ? (
        <Alert type="error" showIcon style={{ marginBottom: 16 }} message="Gagal memuat data" description={error?.message} />
      ) : null}

      <DataTable table={table} rowKey={(r) => r.message_id} loading={isLoading || (isFetching && !items.length)} />

      <Flex justify="center" align="center" gap={16} style={{ marginTop: 16 }}>
        <Typography.Text type="secondary">{items.length} pesan terhapus dimuat</Typography.Text>
        {hasMore ? (
          <Button onClick={() => loadMore()} loading={isFetchingNextPage}>
            Muat lagi
          </Button>
        ) : null}
      </Flex>
    </>
  );
}

/**
 * Halaman Chat terhapus (role: admin & root) - pantau pesan chat publik yang
 * dihapus beserta isi aslinya (salinan moderasi). Setiap halaman diaudit.
 */
export function ChatModerationPage() {
  const { user } = useAuth();
  const canView = user?.role === 'admin' || user?.role === 'root';

  if (!canView) {
    return <Result status="403" title="Akses ditolak" subTitle="Halaman chat terhapus hanya untuk role admin dan root." />;
  }

  return (
    <>
      <PageHeader
        title="Chat terhapus"
        subtitle="Pesan chat publik yang sudah dihapus, lengkap dengan isi asli dan riwayat edit. Khusus admin & root."
      />
      <ChatDeletedList />
    </>
  );
}
