import { useMemo, useState } from 'react';
import {
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  ReloadOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import {
  App as AntdApp,
  Button,
  Form,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Space,
  Switch,
  Table,
  Tabs,
  Typography,
  Upload,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PageHeader } from '@/shared/components/page-header';
import { normalizeError } from '@/shared/api/error';
import { useAuth } from '@/shared/auth/use-auth';
import type { Sticker } from '../domain/sticker';
import {
  useCreateSticker,
  useDeleteSticker,
  useStickerList,
  useUpdateSticker,
} from '../application/use-stickers';
import { uploadStickerImage } from '../infrastructure/sticker-api';

interface FormValues {
  id: string;
  image_url: string;
  play_once: boolean;
  sort_order: number;
  is_active: boolean;
  category_slug?: string;
}

type StickerTab = 'official' | 'user';

function previewColumn(): ColumnsType<Sticker>[number] {
  return {
    title: 'Preview',
    dataIndex: 'image_url',
    width: 88,
    render: (url: string) => (
      <img
        src={url}
        alt=""
        width={48}
        height={48}
        style={{ objectFit: 'contain' }}
      />
    ),
  };
}

export function StickersPage() {
  const { user } = useAuth();
  const canManage = user?.role === 'admin' || user?.role === 'root';
  const { message } = AntdApp.useApp();
  const list = useStickerList(canManage);
  const createMutation = useCreateSticker();
  const updateMutation = useUpdateSticker();
  const deleteMutation = useDeleteSticker();
  const [activeTab, setActiveTab] = useState<StickerTab>('official');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Sticker | null>(null);
  const [form] = Form.useForm<FormValues>();
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const items = useMemo(() => list.data ?? [], [list.data]);
  const officialItems = useMemo(
    () => items.filter((s) => s.owner_user_id == null),
    [items],
  );
  const userItems = useMemo(
    () => items.filter((s) => s.owner_user_id != null),
    [items],
  );

  const actionColumn = (
    onEdit: (row: Sticker) => void,
  ): ColumnsType<Sticker>[number] => ({
    title: 'Aksi',
    width: 120,
    render: (_, row) => (
      <Space>
        <Button size="small" icon={<EditOutlined />} onClick={() => onEdit(row)} />
        <Popconfirm
          title="Hapus stiker ini?"
          onConfirm={async () => {
            try {
              await deleteMutation.mutateAsync(row.id);
              message.success('Stiker dihapus');
            } catch (err) {
              message.error(normalizeError(err).message);
            }
          }}
        >
          <Button size="small" danger icon={<DeleteOutlined />} />
        </Popconfirm>
      </Space>
    ),
  });

  const officialColumns: ColumnsType<Sticker> = [
    previewColumn(),
    { title: 'Id', dataIndex: 'id' },
    {
      title: 'Kategori',
      dataIndex: 'category_slug',
      render: (v: string | null) => v || '-',
    },
    {
      title: 'Play once',
      dataIndex: 'play_once',
      render: (v: boolean) => (v ? 'Ya' : 'Tidak'),
    },
    { title: 'Urutan', dataIndex: 'sort_order', width: 88 },
    {
      title: 'Aktif',
      dataIndex: 'is_active',
      render: (v: boolean) => (v ? 'Ya' : 'Tidak'),
    },
    actionColumn(openEdit),
  ];

  const userColumns: ColumnsType<Sticker> = [
    previewColumn(),
    { title: 'Id', dataIndex: 'id', ellipsis: true },
    {
      title: 'Nama',
      dataIndex: 'display_name',
      render: (v: string | null) => v?.trim() || '-',
    },
    {
      title: 'Pemilik',
      dataIndex: 'owner_user_id',
      ellipsis: true,
    },
    {
      title: 'Visibilitas',
      dataIndex: 'visibility',
      width: 100,
      render: (v: Sticker['visibility']) => (v === 'private' ? 'Privat' : 'Publik'),
    },
    {
      title: 'Salinan dari',
      dataIndex: 'source_sticker_id',
      ellipsis: true,
      render: (v: string | null) => v || '-',
    },
    {
      title: 'Play once',
      dataIndex: 'play_once',
      width: 96,
      render: (v: boolean) => (v ? 'Ya' : 'Tidak'),
    },
    {
      title: 'Aktif',
      dataIndex: 'is_active',
      width: 72,
      render: (v: boolean) => (v ? 'Ya' : 'Tidak'),
    },
    actionColumn(openEdit),
  ];

  if (!canManage) {
    return (
      <Typography.Text type="secondary">
        Hanya admin/root yang bisa mengelola stiker.
      </Typography.Text>
    );
  }

  function openCreate() {
    setEditing(null);
    form.resetFields();
    form.setFieldsValue({
      play_once: false,
      sort_order: (officialItems.at(-1)?.sort_order ?? 0) + 10,
      is_active: true,
    });
    setModalOpen(true);
  }

  function openEdit(row: Sticker) {
    setEditing(row);
    form.setFieldsValue({
      id: row.id,
      image_url: row.image_url,
      play_once: row.play_once,
      sort_order: row.sort_order,
      is_active: row.is_active,
      category_slug: row.category_slug ?? '',
    });
    setModalOpen(true);
  }

  const handleUpload = async (file: File) => {
    setUploading(true);
    try {
      const { url } = await uploadStickerImage(file);
      form.setFieldValue('image_url', url);
      message.success('Gambar stiker terunggah');
    } catch (err) {
      message.error(normalizeError(err).message);
    } finally {
      setUploading(false);
    }
    return false;
  };

  const handleFinish = async (values: FormValues) => {
    setSaving(true);
    const categorySlug = values.category_slug?.trim().toLowerCase() || null;
    try {
      if (editing) {
        await updateMutation.mutateAsync({
          id: editing.id,
          image_url: values.image_url.trim(),
          play_once: values.play_once,
          sort_order: values.sort_order,
          is_active: values.is_active,
          category_slug: categorySlug,
        });
        message.success('Stiker diperbarui');
      } else {
        await createMutation.mutateAsync({
          id: values.id.trim().toLowerCase(),
          image_url: values.image_url.trim(),
          category_slug: categorySlug,
          play_once: values.play_once,
          sort_order: values.sort_order,
          is_active: values.is_active,
        });
        message.success('Stiker ditambahkan');
      }
      setModalOpen(false);
    } catch (err) {
      message.error(normalizeError(err).message);
    } finally {
      setSaving(false);
    }
  };

  const editingIsUser = editing?.owner_user_id != null;

  return (
    <>
      <PageHeader
        title="Stiker"
        extra={
          <Space>
            <Button icon={<ReloadOutlined />} onClick={() => list.refetch()}>
              Muat ulang
            </Button>
            {activeTab === 'official' ? (
              <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
                Tambah
              </Button>
            ) : null}
          </Space>
        }
      />
      <Tabs
        activeKey={activeTab}
        onChange={(key) => setActiveTab(key as StickerTab)}
        items={[
          {
            key: 'official',
            label: `Resmi (${officialItems.length})`,
            children: (
              <Table
                rowKey="id"
                loading={list.isLoading}
                dataSource={officialItems}
                pagination={false}
                columns={officialColumns}
              />
            ),
          },
          {
            key: 'user',
            label: `Unggahan pengguna (${userItems.length})`,
            children: (
              <Table
                rowKey="id"
                loading={list.isLoading}
                dataSource={userItems}
                pagination={{ pageSize: 50, showSizeChanger: true }}
                columns={userColumns}
              />
            ),
          },
        ]}
      />

      <Modal
        title={
          editing
            ? editingIsUser
              ? 'Edit stiker pengguna'
              : 'Edit stiker resmi'
            : 'Tambah stiker resmi'
        }
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={() => form.submit()}
        confirmLoading={saving}
        destroyOnHidden
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item
            name="id"
            label="Id (slug)"
            rules={[{ required: true, message: 'Id wajib diisi' }]}
          >
            <Input disabled={Boolean(editing)} placeholder="cheer" />
          </Form.Item>
          <Form.Item
            name="image_url"
            label="URL gambar"
            rules={[{ required: true, message: 'URL gambar wajib' }]}
          >
            <Input placeholder="https://cdn.jsdelivr.net/..." />
          </Form.Item>
          <Upload
            accept="image/png,image/jpeg,image/webp,image/gif"
            showUploadList={false}
            beforeUpload={handleUpload}
          >
            <Button icon={<UploadOutlined />} loading={uploading}>
              Unggah ke repo images
            </Button>
          </Upload>
          {!editingIsUser ? (
            <Form.Item
              name="category_slug"
              label="Kategori (slug)"
              style={{ marginTop: 16 }}
              extra="Opsional. Kosong = tanpa kategori (hanya di tab Semua)."
            >
              <Input placeholder="reaksi" />
            </Form.Item>
          ) : null}
          <Form.Item
            name="sort_order"
            label="Urutan"
            rules={[{ required: true }]}
          >
            <InputNumber min={0} max={9999} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="play_once"
            label="Putar sekali (GIF)"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>
          <Form.Item name="is_active" label="Aktif" valuePropName="checked">
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}