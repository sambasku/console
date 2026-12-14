import { useEffect, useState } from 'react';
import {
  App as AntdApp,
  Button,
  Col,
  Drawer,
  Form,
  Image,
  Input,
  Row,
  Select,
  Space,
  Tag,
  Typography,
  Upload,
} from 'antd';
import type { FormProps, UploadProps } from 'antd';
import { DeleteOutlined, UploadOutlined } from '@ant-design/icons';
import { normalizeError } from '@/shared/api/error';
import { useAllRegions } from '@/features/regions/application/use-regions';
import { useEventCategories } from '../application/use-events';
import type { Event, EventSourceType, EventStatus } from '../domain/event';
import type { EventInput } from '../infrastructure/event-api';
import { listEventGoingsRequest } from '../infrastructure/event-api';
import { EVENT_SOURCE_TYPE_OPTIONS } from '../infrastructure/event-contribution-api';
import { uploadEventPoster } from '../infrastructure/event-image-api';
import type { EventGoingUser } from '../domain/event';
import {
  type ContentLinkRef,
  RelatedLinksField,
  fetchPublicContentRelated,
  sanitizeRelatedForApi,
} from '@/shared/components/related-links-field';

interface FormValues {
  name: string;
  slug: string;
  description: string;
  category_id: string;
  status: EventStatus;
  starts_at: string;
  ends_at: string;
  location_text: string;
  region_id?: string;
  village_id?: string | null;
  lat?: number | null;
  lng?: number | null;
  maps_url?: string;
  poster_urls?: string[];
  organizer?: string;
  source_url?: string;
  source_type?: EventSourceType | null;
  source_attribution?: string;
  place_ids?: string[];
  related?: ContentLinkRef[];
}

/** `datetime-local` butuh "YYYY-MM-DDTHH:mm" (tanpa detik + offset). */
function toLocalInput(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Dari "YYYY-MM-DDTHH:mm" (lokal) ke ISO UTC. */
function toIso(value: string): string {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? '' : d.toISOString();
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}

/** Poster multi-gambar: unggah file (kompres otomatis, bisa banyak sekaligus) atau tempel URL https satu per satu. */
function PosterUrlsField({
  value,
  onChange,
}: {
  value?: string[];
  onChange?: (urls: string[]) => void;
}) {
  const { message } = AntdApp.useApp();
  const [uploading, setUploading] = useState(0);
  const [urlDraft, setUrlDraft] = useState('');
  const urls = value ?? [];

  const push = (url: string) => onChange?.([...urls, url]);
  const remove = (url: string) => onChange?.(urls.filter((u) => u !== url));

  const beforeUpload: UploadProps['beforeUpload'] = (file) => {
    if (urls.length + uploading >= 10) {
      message.warning('Maksimal 10 poster');
      return Upload.LIST_IGNORE;
    }
    setUploading((n) => n + 1);
    uploadEventPoster(file as File)
      .then(push)
      .catch((err) => message.error(normalizeError(err).message || 'Gagal mengunggah poster'))
      .finally(() => setUploading((n) => n - 1));
    return false;
  };

  const addUrl = () => {
    const url = urlDraft.trim();
    if (!url.startsWith('https://')) {
      message.warning('URL poster harus https');
      return;
    }
    if (urls.length >= 10) {
      message.warning('Maksimal 10 poster');
      return;
    }
    push(url);
    setUrlDraft('');
  };

  return (
    <Space direction="vertical" size={8} style={{ width: '100%' }}>
      <Upload
        multiple
        accept="image/jpeg,image/png,image/webp"
        showUploadList={false}
        beforeUpload={beforeUpload}
      >
        <Button icon={<UploadOutlined />} loading={uploading > 0}>
          Unggah poster ({urls.length}/10)
        </Button>
      </Upload>
      <Space.Compact style={{ width: '100%' }}>
        <Input
          placeholder="Atau tempel URL https"
          value={urlDraft}
          onChange={(e) => setUrlDraft(e.target.value)}
          onPressEnter={addUrl}
        />
        <Button onClick={addUrl}>Tambah URL</Button>
      </Space.Compact>
      {urls.length > 0 ? (
        <Space wrap>
          {urls.map((url) => (
            <div key={url} style={{ position: 'relative', width: 96, height: 96 }}>
              <Image src={url} width={96} height={96} style={{ objectFit: 'cover', borderRadius: 8 }} />
              <Button
                size="small"
                danger
                shape="circle"
                icon={<DeleteOutlined />}
                style={{ position: 'absolute', top: -8, right: -8 }}
                onClick={() => remove(url)}
              />
              {url === urls[0] ? (
                <Tag color="blue" style={{ position: 'absolute', left: 2, bottom: 2, margin: 0 }}>
                  Sampul
                </Tag>
              ) : null}
            </div>
          ))}
        </Space>
      ) : null}
    </Space>
  );
}

export function EventDrawer({
  open,
  onClose,
  onSaved,
  editing,
  placeCatalog,
  submit,
}: {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
  editing: Event | null;
  /** Katalog tourist spot untuk multi-select relasi. */
  placeCatalog: Array<{ id: string; name: string }>;
  submit: (values: EventInput | ({ id: string } & Partial<EventInput>)) => Promise<unknown>;
}) {
  const { message } = AntdApp.useApp();
  const [form] = Form.useForm<FormValues>();
  const [saving, setSaving] = useState(false);
  const [goings, setGoings] = useState<EventGoingUser[]>([]);
  const [goingsTotal, setGoingsTotal] = useState(0);
  const [goingsLoading, setGoingsLoading] = useState(false);
  const regionId = Form.useWatch('region_id', form);
  const regions = useAllRegions(open);
  const categories = useEventCategories(open);

  const kecamatanList = (regions.data ?? []).filter((r) => r.type === 'kecamatan');
  const desaList = (regions.data ?? []).filter((r) => r.type === 'desa');

  useEffect(() => {
    if (!open || !editing) {
      setGoings([]);
      setGoingsTotal(0);
      return;
    }
    let cancelled = false;
    setGoingsLoading(true);
    void listEventGoingsRequest(editing.id, { limit: 50 })
      .then((res) => {
        if (cancelled) return;
        setGoings(res.items);
        setGoingsTotal(res.total);
      })
      .catch(() => {
        if (cancelled) return;
        setGoings([]);
        setGoingsTotal(0);
      })
      .finally(() => {
        if (!cancelled) setGoingsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, editing]);

  useEffect(() => {
    if (!open) return;
    form.setFieldsValue(
      editing
        ? {
            name: editing.name,
            slug: editing.slug,
            description: editing.description,
            category_id: editing.categoryId,
            status: editing.status,
            starts_at: toLocalInput(editing.startsAt),
            ends_at: toLocalInput(editing.endsAt),
            location_text: editing.locationText,
            region_id: editing.regionId ?? undefined,
            village_id: editing.villageId ?? undefined,
            lat: editing.lat,
            lng: editing.lng,
            maps_url: editing.mapsUrl ?? undefined,
            poster_urls: editing.posterUrls,
            organizer: editing.organizer ?? undefined,
            source_url: editing.sourceUrl ?? undefined,
            source_type: editing.sourceType ?? undefined,
            source_attribution: editing.sourceAttribution ?? undefined,
            place_ids: editing.places.map((p) => p.id),
            related: [],
          }
        : {
            name: '',
            slug: '',
            description: '',
            category_id: 'budaya-tradisi',
            status: 'published',
            starts_at: '',
            ends_at: '',
            location_text: '',
            place_ids: [],
            related: [],
          },
    );
  }, [open, editing, form]);

  useEffect(() => {
    if (!open || !editing) return;
    let cancelled = false;
    void fetchPublicContentRelated(`/events/${editing.slug}`)
      .then((related) => {
        if (!cancelled) form.setFieldValue('related', related);
      })
      .catch(() => {
        /* related opsional di form */
      });
    return () => {
      cancelled = true;
    };
  }, [open, editing, form]);

  const handleFinish = async (values: FormValues) => {
    const startsAt = values.starts_at?.trim() ? toIso(values.starts_at) : null;
    const endsAt = values.ends_at?.trim() ? toIso(values.ends_at) : null;
    // Usulan/published barebone: tanggal mulai wajib; draft boleh kosong.
    if (values.status !== 'draft' && !startsAt) {
      message.error('Tanggal mulai wajib diisi (kecuali draft)');
      return;
    }
    if (startsAt && endsAt && new Date(endsAt).getTime() < new Date(startsAt).getTime()) {
      message.error('Waktu selesai tidak boleh sebelum waktu mulai');
      return;
    }
    const desa = desaList.find((d) => d.id === values.village_id);
    if (values.village_id && desa?.parentId && desa.parentId !== values.region_id) {
      message.error('Desa itu tidak ada di kecamatan yang dipilih');
      return;
    }

    setSaving(true);
    try {
      const payload: EventInput = {
        slug: values.slug.trim() || slugify(values.name),
        name: values.name.trim(),
        description: values.description.trim(),
        category_id: values.category_id,
        starts_at: startsAt,
        ends_at: endsAt,
        location_text: (values.location_text ?? '').trim(),
        lat: values.lat ?? null,
        lng: values.lng ?? null,
        maps_url: values.maps_url?.trim() || null,
        poster_urls: values.poster_urls ?? [],
        organizer: values.organizer?.trim() || null,
        source_url: values.source_url?.trim() || null,
        source_type: values.source_type ?? null,
        source_attribution: values.source_attribution?.trim() || null,
        region_id: values.region_id?.trim() || null,
        village_id: values.village_id?.trim() || null,
        place_ids: values.place_ids ?? [],
        related: sanitizeRelatedForApi(values.related),
        status: values.status,
      };
      if (editing) {
        await submit({ id: editing.id, ...payload });
        message.success('Acara diperbarui');
      } else {
        await submit(payload);
        message.success('Acara dibuat');
      }
      onSaved();
      onClose();
    } catch (err) {
      message.error(normalizeError(err).message);
    } finally {
      setSaving(false);
    }
  };

  const onFinishFailed: FormProps<FormValues>['onFinishFailed'] = (info) => {
    message.warning('Isian yang ditandai merah belum lengkap');
    void info;
  };

  const kecOptions = kecamatanList.map((k) => ({ value: k.id, label: k.name }));
  const desaOptions = desaList
    .filter((d) => d.parentId === regionId)
    .map((d) => ({ value: d.id, label: d.name }));

  return (
    <Drawer
      title={editing ? 'Edit acara' : 'Acara baru'}
      open={open}
      onClose={onClose}
      width="min(880px, 100vw)"
      destroyOnClose
      styles={{ body: { paddingTop: 16 } }}
      footer={
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
          <Button onClick={onClose}>Batal</Button>
          <Button type="primary" loading={saving} onClick={() => form.submit()}>
            Simpan
          </Button>
        </div>
      }
    >
      {editing ? (
        <Space direction="vertical" size={4} style={{ width: '100%', marginBottom: 16 }}>
          <Typography.Title level={5} style={{ marginTop: 0, marginBottom: 0 }}>
            Berencana datang ({goingsTotal || editing.goingCount})
          </Typography.Title>
          {goingsLoading ? (
            <Typography.Text type="secondary">Memuat daftar...</Typography.Text>
          ) : goings.length === 0 ? (
            <Typography.Text type="secondary">
              Belum ada yang menandai berencana datang.
            </Typography.Text>
          ) : (
            <Space direction="vertical" size={4} style={{ width: '100%' }}>
              {goings.map((g) => (
                <Space
                  key={g.id}
                  style={{
                    width: '100%',
                    justifyContent: 'space-between',
                    padding: '6px 10px',
                    border: '1px solid #f0f0f0',
                    borderRadius: 8,
                  }}
                >
                  <Space direction="vertical" size={0}>
                    <Typography.Text>
                      {g.displayName || g.username}
                    </Typography.Text>
                    <Typography.Text type="secondary">@{g.username}</Typography.Text>
                  </Space>
                  <Typography.Text type="secondary">
                    {new Date(g.createdAt).toLocaleString('id-ID')}
                  </Typography.Text>
                </Space>
              ))}
            </Space>
          )}
        </Space>
      ) : null}

      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        onFinishFailed={onFinishFailed}
        requiredMark="optional"
      >
        <Typography.Title level={5} style={{ marginTop: 0 }}>
          Identitas
        </Typography.Title>
        <Row gutter={16}>
          <Col xs={24} md={14}>
            <Form.Item name="name" label="Nama acara" rules={[{ required: true, message: 'Wajib diisi' }]}>
              <Input
                onBlur={(e) => {
                  if (!editing && !form.getFieldValue('slug')) {
                    form.setFieldValue('slug', slugify(e.target.value));
                  }
                }}
              />
            </Form.Item>
          </Col>
          <Col xs={24} md={10}>
            <Form.Item name="slug" label="Slug" rules={[{ required: true, message: 'Wajib diisi' }]}>
              <Input disabled={!!editing} placeholder="slug-acara" />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item name="category_id" label="Kategori" rules={[{ required: true, message: 'Pilih kategori' }]}>
              <Select
                showSearch
                optionFilterProp="label"
                options={(categories.data ?? []).map((c) => ({ value: c.id, label: c.name }))}
                placeholder={categories.isLoading ? 'Memuat...' : 'Pilih kategori'}
              />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item name="status" label="Status" rules={[{ required: true }]}>
              <Select
                options={[
                  { value: 'published', label: 'Published' },
                  { value: 'draft', label: 'Draft' },
                  { value: 'archived', label: 'Archived' },
                ]}
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item name="description" label="Deskripsi">
              <Input.TextArea rows={5} placeholder="Opsional" />
            </Form.Item>
          </Col>
        </Row>

        <Typography.Title level={5}>Jadwal</Typography.Title>
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item
              name="starts_at"
              label="Mulai"
              extra="Wajib untuk published; draft boleh kosong. Jam 00:00 = tanpa jam spesifik."
            >
              <Input type="datetime-local" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item name="ends_at" label="Selesai" extra="Opsional">
              <Input type="datetime-local" />
            </Form.Item>
          </Col>
        </Row>

        <Typography.Title level={5}>Lokasi</Typography.Title>
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item name="region_id" label="Kecamatan">
              <Select
                showSearch
                optionFilterProp="label"
                options={kecOptions}
                placeholder="Pilih kecamatan"
                onChange={() => form.setFieldValue('village_id', undefined)}
              />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item name="village_id" label="Desa">
              <Select
                allowClear
                showSearch
                optionFilterProp="label"
                options={desaOptions}
                disabled={!regionId}
                placeholder={regionId ? 'Pilih desa' : 'Pilih kecamatan dulu'}
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item name="location_text" label="Lokasi acara">
              <Input placeholder="Opsional - nama lokasi atau alamat" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item name="lat" label="Latitude">
              <Input type="number" step="0.0001" placeholder="1.3617" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item name="lng" label="Longitude">
              <Input type="number" step="0.0001" placeholder="109.313" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item name="maps_url" label="Google Maps URL">
              <Input placeholder="https://maps.app.goo.gl/..." />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item name="place_ids" label="Wisata terkait">
              <Select
                mode="multiple"
                allowClear
                showSearch
                optionFilterProp="label"
                options={placeCatalog.map((p) => ({ value: p.id, label: p.name }))}
                placeholder="Pilih wisata yang berkaitan"
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <RelatedLinksField
              sectionTitle="Terkait konten (mesh)"
              sectionExtra="Tautan lintas modul via content_links. Wisata di atas pakai relasi acara-wisata terpisah."
            />
          </Col>
        </Row>

        <Typography.Title level={5}>Sumber & poster</Typography.Title>
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item name="organizer" label="Penyelenggara">
              <Input placeholder="Nama penanggung jawab" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              name="poster_urls"
              label="Poster (bisa lebih dari satu)"
              extra="Unggah file (dikompres 720px WebP) atau tempel URL https."
            >
              <PosterUrlsField />
            </Form.Item>
          </Col>
          <Col xs={24} md={14}>
            <Form.Item
              name="source_url"
              label="Link sumber resmi"
              extra="Disimpan bersih tanpa UTM. UTM ditambahkan saat link dibuka."
            >
              <Input placeholder="https://facebook.com/..." />
            </Form.Item>
          </Col>
          <Col xs={24} md={10}>
            <Form.Item name="source_type" label="Platform sumber">
              <Select allowClear options={EVENT_SOURCE_TYPE_OPTIONS} placeholder="Pilih platform" />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item name="source_attribution" label="Kredit sumber">
              <Input placeholder="@nama_akun atau nama penanggung jawab" />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Drawer>
  );
}
