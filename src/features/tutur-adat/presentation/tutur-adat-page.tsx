import { useMemo, useState } from 'react';
import {
  DeleteOutlined,
  EditOutlined,
  HistoryOutlined,
  PlusOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import {
  App as AntdApp,
  Button,
  Flex,
  Input,
  Popconfirm,
  Select,
  Space,
  Table,
  Tabs,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { PageHeader } from '@/shared/components/page-header';
import { normalizeError } from '@/shared/api/error';
import { useAuth } from '@/shared/auth/use-auth';
import { useDebouncedValue } from '@/shared/hooks/use-debounced-value';
import {
  deleteAdminEntryRequest,
  listAdminEntriesRequest,
  listCategoriesRequest,
} from '../infrastructure/tutur-adat-api';
import {
  ENTRY_STATUS_COLOR,
  ENTRY_STATUS_LABEL,
  type AdminEntryListItem,
  type EntryStatus,
} from '../domain/tutur-adat';
import { EntryDrawer } from './entry-drawer';
import { EntryRevisionsDrawer } from './entry-revisions-drawer';
import { TuturAdatContributionsPanel } from './tutur-adat-contributions-page';

export function TuturAdatPage() {
  const { user } = useAuth();
  const { message } = AntdApp.useApp();
  const queryClient = useQueryClient();
  const canManage =
    user?.role === 'admin' ||
    user?.role === 'root' ||
    user?.role === 'editor' ||
    user?.role === 'reviewer';

  const [pageTab, setPageTab] = useState<'list' | 'proposals'>('list');
  const [searchInput, setSearchInput] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string | undefined>();
  const [statusFilter, setStatusFilter] = useState<EntryStatus | undefined>();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<AdminEntryListItem | null>(null);
  const [revisionsEntryId, setRevisionsEntryId] = useState<string | null>(null);

  const q = useDebouncedValue(searchInput, 300);

  const listQuery = useQuery({
    queryKey: ['tutur-adat', 'entries', { q, categoryFilter, statusFilter }],
    queryFn: ({ signal }) =>
      listAdminEntriesRequest(
        {
          q: q || undefined,
          category_id: categoryFilter,
          status: statusFilter,
          limit: 50,
        },
        signal,
      ),
    placeholderData: keepPreviousData,
    staleTime: 60 * 1000,
  });

  const categoriesQuery = useQuery({
    queryKey: ['tutur-adat', 'categories'],
    queryFn: ({ signal }) => listCategoriesRequest(signal),
    staleTime: 5 * 60 * 1000,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteAdminEntryRequest(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['tutur-adat', 'entries'] });
    },
  });

  const items = listQuery.data?.items ?? [];
  const categoryOptions = useMemo(() => {
    const categories = Array.isArray(categoriesQuery.data) ? categoriesQuery.data : [];
    return categories.map((c) => ({ value: c.id, label: c.name }));
  }, [categoriesQuery.data]);

  const onDelete = async (item: AdminEntryListItem) => {
    try {
      await deleteMutation.mutateAsync(item.id);
      message.success(`Entri "${item.title}" diarsipkan`);
    } catch (err) {
      message.error(normalizeError(err).message);
    }
  };

  const onReload = () => {
    if (pageTab === 'proposals') {
      void queryClient.invalidateQueries({ queryKey: ['tutur-adat', 'contributions'] });
    } else {
      void listQuery.refetch();
    }
  };

  return (
    <>
      <PageHeader
        title="Tutur Adat"
        subtitle="Kelola ungkapan adat Melayu Sambas: serapah, pantan, punji, dan lainnya."
        extra={
          <Space>
            <Button
              icon={<ReloadOutlined />}
              onClick={onReload}
              loading={pageTab === 'list' && listQuery.isFetching}
            >
              Muat ulang
            </Button>
            {pageTab === 'list' ? (
              <Button
                icon={<PlusOutlined />}
                type="primary"
                disabled={!canManage}
                onClick={() => {
                  setEditingEntry(null);
                  setDrawerOpen(true);
                }}
              >
                Entri baru
              </Button>
            ) : null}
          </Space>
        }
      />

      <Tabs
        activeKey={pageTab}
        onChange={(key) => setPageTab(key as 'list' | 'proposals')}
        items={[
          { key: 'list', label: 'Daftar' },
          { key: 'proposals', label: 'Usulan' },
        ]}
      />

      {pageTab === 'proposals' ? (
        <TuturAdatContributionsPanel />
      ) : (
        <>
          <Flex wrap gap={12} style={{ marginBottom: 16 }}>
            <Input.Search
              allowClear
              placeholder="Cari entri..."
              style={{ width: 280 }}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <Select
              allowClear
              placeholder="Kategori"
              style={{ width: 180 }}
              value={categoryFilter}
              onChange={setCategoryFilter}
              options={categoryOptions}
            />
            <Select
              allowClear
              placeholder="Status"
              style={{ width: 140 }}
              value={statusFilter}
              onChange={setStatusFilter}
              options={[
                { value: 'published', label: 'Tayang' },
                { value: 'draft', label: 'Draft' },
                { value: 'archived', label: 'Diarsipkan' },
              ]}
            />
          </Flex>

          <Table<AdminEntryListItem>
            rowKey="id"
            loading={listQuery.isLoading}
            dataSource={items}
            pagination={{ pageSize: 20, showSizeChanger: false }}
            columns={[
              {
                title: 'Judul',
                key: 'title',
                render: (_, row) => (
                  <Space direction="vertical" size={2}>
                    <Typography.Text strong>{row.title}</Typography.Text>
                    <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                      slug: {row.slug}
                    </Typography.Text>
                  </Space>
                ),
              },
              {
                title: 'Kategori',
                key: 'category',
                width: 150,
                render: (_, row) => (
                  <Tag>{row.category?.name ?? row.category_id ?? '-'}</Tag>
                ),
              },
              {
                title: 'Tag',
                key: 'tags',
                width: 200,
                render: (_, row) =>
                  row.tags?.length ? (
                    <Space wrap size={[0, 4]}>
                      {row.tags.map((t) => (
                        <Tag key={t} bordered={false}>
                          {t}
                        </Tag>
                      ))}
                    </Space>
                  ) : (
                    <Typography.Text type="secondary">-</Typography.Text>
                  ),
              },
              {
                title: 'Status',
                key: 'status',
                width: 110,
                render: (_, row) => (
                  <Tag color={ENTRY_STATUS_COLOR[row.status]}>{ENTRY_STATUS_LABEL[row.status]}</Tag>
                ),
              },
              {
                title: 'Penulis',
                key: 'author',
                width: 140,
                render: (_, row) => row.author?.display_name ?? row.author?.username ?? '-',
              },
              {
                title: '',
                key: 'actions',
                width: 130,
                render: (_, row) => (
                  <Space size={4}>
                    <Tooltip title="Edit entri">
                      <Button
                        size="small"
                        type="text"
                        icon={<EditOutlined />}
                        disabled={!canManage}
                        onClick={() => {
                          setEditingEntry(row);
                          setDrawerOpen(true);
                        }}
                      />
                    </Tooltip>
                    <Tooltip title="Riwayat perubahan">
                      <Button
                        size="small"
                        type="text"
                        icon={<HistoryOutlined />}
                        disabled={!canManage}
                        onClick={() => setRevisionsEntryId(row.id)}
                      />
                    </Tooltip>
                    <Popconfirm
                      title={`Arsipkan entri "${row.title}"?`}
                      description="Entri ditarik dari tayang dan diarsipkan."
                      okText="Arsipkan"
                      okButtonProps={{ danger: true }}
                      cancelText="Batal"
                      onConfirm={() => onDelete(row)}
                      disabled={!canManage || row.status === 'archived'}
                    >
                      <Tooltip title="Arsipkan entri">
                        <Button
                          size="small"
                          type="text"
                          danger
                          icon={<DeleteOutlined />}
                          disabled={!canManage || row.status === 'archived'}
                        />
                      </Tooltip>
                    </Popconfirm>
                  </Space>
                ),
              },
            ]}
          />

          <EntryDrawer
            open={drawerOpen}
            entry={editingEntry}
            categoryOptions={categoryOptions}
            onClose={() => setDrawerOpen(false)}
            onSaved={() => {
              setDrawerOpen(false);
              void listQuery.refetch();
            }}
          />
          {revisionsEntryId ? (
            <EntryRevisionsDrawer
              entryId={revisionsEntryId}
              open={Boolean(revisionsEntryId)}
              onClose={() => setRevisionsEntryId(null)}
              onRestored={() => {
                void listQuery.refetch();
              }}
            />
          ) : null}
        </>
      )}
    </>
  );
}
