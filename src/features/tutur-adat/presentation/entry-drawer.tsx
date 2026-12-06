import { useEffect, useState } from 'react';
import {
  App as AntdApp,
  Drawer,
  Form,
  Input,
  Select,
  Space,
  Button,
} from 'antd';
import { normalizeError } from '@/shared/api/error';
import {
  createAdminEntryRequest,
  getEntryBySlugRequest,
  updateAdminEntryRequest,
} from '../infrastructure/tutur-adat-api';
import type { AdminEntryListItem } from '../domain/tutur-adat';

interface EntryDrawerProps {
  open: boolean;
  entry: AdminEntryListItem | null;
  categoryOptions: Array<{ value: string; label: string }>;
  onClose: () => void;
  onSaved: () => void;
}

type FormValues = {
  title: string;
  category_id: string;
  tags: string;
  body_md: string;
  status: 'draft' | 'published' | 'archived';
};

export function EntryDrawer({ open, entry, categoryOptions, onClose, onSaved }: EntryDrawerProps) {
  const { message } = AntdApp.useApp();
  const [form] = Form.useForm<FormValues>();
  const [busy, setBusy] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const isEdit = Boolean(entry);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;

    const load = async () => {
      if (!entry) {
        form.setFieldsValue({
          title: '',
          category_id: categoryOptions[0]?.value,
          tags: '',
          body_md: '',
          status: 'published',
        });
        return;
      }
      setLoadingDetail(true);
      try {
        const detail = await getEntryBySlugRequest(entry.slug);
        if (cancelled) return;
        form.setFieldsValue({
          title: detail.title,
          category_id: detail.category_id,
          tags: (detail.tags ?? []).join(', '),
          body_md: detail.body_md,
          status: detail.status,
        });
      } catch (err) {
        if (!cancelled) message.error(normalizeError(err).message);
      } finally {
        if (!cancelled) setLoadingDetail(false);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [open, entry, categoryOptions, form, message]);

  const onSubmit = async () => {
    const values = await form.validateFields();
    const tags = values.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    setBusy(true);
    try {
      if (entry) {
        await updateAdminEntryRequest(entry.id, {
          title: values.title.trim(),
          body_md: values.body_md,
          category_id: values.category_id,
          tags,
          status: values.status,
        });
        message.success('Entri diperbarui');
      } else {
        await createAdminEntryRequest({
          title: values.title.trim(),
          body_md: values.body_md,
          category_id: values.category_id,
          tags,
          status: values.status === 'archived' ? 'draft' : values.status,
        });
        message.success('Entri dibuat');
      }
      onSaved();
    } catch (err) {
      message.error(normalizeError(err).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Drawer
      title={isEdit ? 'Edit entri Tutur Adat' : 'Entri Tutur Adat baru'}
      open={open}
      onClose={onClose}
      width={720}
      destroyOnClose
      extra={
        <Space>
          <Button onClick={onClose}>Batal</Button>
          <Button type="primary" loading={busy || loadingDetail} onClick={() => void onSubmit()}>
            Simpan
          </Button>
        </Space>
      }
    >
      <Form form={form} layout="vertical" disabled={loadingDetail}>
        <Form.Item
          name="title"
          label="Judul"
          rules={[{ required: true, message: 'Judul wajib diisi' }]}
        >
          <Input maxLength={200} showCount placeholder="Judul ungkapan / adat" />
        </Form.Item>
        <Form.Item
          name="category_id"
          label="Kategori"
          rules={[{ required: true, message: 'Kategori wajib dipilih' }]}
        >
          <Select options={categoryOptions} placeholder="Pilih kategori" />
        </Form.Item>
        <Form.Item name="tags" label="Tag" tooltip="Pisahkan dengan koma">
          <Input placeholder="contoh: serapah, adat" />
        </Form.Item>
        <Form.Item
          name="body_md"
          label="Isi (Markdown)"
          rules={[{ required: true, message: 'Isi wajib diisi' }]}
        >
          <Input.TextArea rows={14} placeholder="Isi ungkapan / penjelasan singkat..." />
        </Form.Item>
        <Form.Item name="status" label="Status" rules={[{ required: true }]}>
          <Select
            options={
              isEdit
                ? [
                    { value: 'draft', label: 'Draft' },
                    { value: 'published', label: 'Tayang' },
                    { value: 'archived', label: 'Diarsipkan' },
                  ]
                : [
                    { value: 'draft', label: 'Draft' },
                    { value: 'published', label: 'Tayang' },
                  ]
            }
          />
        </Form.Item>
      </Form>
    </Drawer>
  );
}
