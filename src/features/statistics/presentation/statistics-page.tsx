import { useMemo, useState } from 'react';
import { DeleteOutlined, PlusOutlined, ReloadOutlined, UploadOutlined } from '@ant-design/icons';
import {
  App as AntdApp,
  Button,
  Drawer,
  Form,
  Image,
  Input,
  Select,
  Space,
  Switch,
  Table,
  Tabs,
  Typography,
  Upload,
} from 'antd';
import type { UploadProps } from 'antd';
import { JsonCodeField } from '@/shared/components/json-code-field';
import {
  formatJsonSyntaxError,
  formatJsonText,
  getJsonSyntaxError,
  validateJsonCodeField,
} from '@/shared/utils/json-format';
import { PageHeader } from '@/shared/components/page-header';
import { normalizeError } from '@/shared/api/error';
import { useAuth } from '@/shared/auth/use-auth';
import {
  useCreateProvider,
  useCreateStatistic,
  useSetStatisticEnabled,
  useStatisticsMasters,
  useStatisticsProviders,
  useUpdateProvider,
  useUpdateStatistic,
} from '../application/use-statistics';
import { uploadDataProviderLogo } from '../infrastructure/statistics-api';
import {
  type DataProviderItem,
  type DataStatisticItem,
  type StatisticChartType,
  type StatisticGeoScope,
  type StatisticOutputKind,
} from '../domain/statistic';

interface ProviderFormValues {
  name: string;
  url: string;
  logo_url?: string | null;
  description?: string;
}

/** Upload logo: rasio bebas, preview contain, WebP via compressImageForUpload. */
function ProviderLogoField({
  value,
  onChange,
}: {
  value?: string | null;
  onChange?: (url: string | null) => void;
}) {
  const { message } = AntdApp.useApp();
  const [uploading, setUploading] = useState(false);

  const beforeUpload: UploadProps['beforeUpload'] = (file) => {
    setUploading(true);
    uploadDataProviderLogo(file as File)
      .then((url) => onChange?.(url))
      .catch((err) =>
        message.error(normalizeError(err).message || 'Gagal mengunggah logo'),
      )
      .finally(() => setUploading(false));
    return false;
  };

  return (
    <Space direction="vertical" size={8} style={{ width: '100%' }}>
      {value ? (
        <div
          style={{
            position: 'relative',
            width: 120,
            height: 72,
            background:
              'repeating-conic-gradient(#e7e5e4 0% 25%, #fafaf9 0% 50%) 50% / 12px 12px',
            borderRadius: 8,
            border: '1px solid #e7e5e4',
          }}
        >
          <Image
            src={value}
            width={120}
            height={72}
            style={{ objectFit: 'contain', borderRadius: 8 }}
            preview={false}
          />
          <Button
            size="small"
            danger
            shape="circle"
            icon={<DeleteOutlined />}
            style={{ position: 'absolute', top: -8, right: -8 }}
            onClick={() => onChange?.(null)}
          />
        </div>
      ) : null}
      <Upload
        accept="image/png,image/webp,image/jpeg"
        showUploadList={false}
        beforeUpload={beforeUpload}
      >
        <Button icon={<UploadOutlined />} loading={uploading}>
          {value ? 'Ganti logo' : 'Unggah logo'}
        </Button>
      </Upload>
      <Typography.Text type="secondary" style={{ fontSize: 12 }}>
        JPG/PNG/WebP. Diubah ke WebP, sisi max 512 px, rasio asli.
      </Typography.Text>
    </Space>
  );
}

interface MasterFormValues {
  provider_id: string;
  enabled: boolean;
  geo_scope: StatisticGeoScope;
  output_kind: StatisticOutputKind;
  chart_type: StatisticChartType;
  map_version: number;
  source_url: string;
  source_page_url: string;
  metadata_title: string;
  title_template: string;
  ast_json: string;
}

function sourceAdapterForMapVersion(mapVersion: number) {
  return mapVersion === 2 ? 'ast_inline_v2' : 'opendata_sambas_json_v1';
}

function prettyAst(raw: string): string {
  try {
    return formatJsonText(raw);
  } catch {
    return raw;
  }
}

export function StatisticsPage() {
  const { user } = useAuth();
  const canManage = user?.role === 'admin' || user?.role === 'root';
  const { message } = AntdApp.useApp();

  const providersQuery = useStatisticsProviders(canManage);
  const mastersQuery = useStatisticsMasters(canManage);
  const createProvider = useCreateProvider();
  const updateProvider = useUpdateProvider();
  const createMaster = useCreateStatistic();
  const updateMaster = useUpdateStatistic();
  const setEnabled = useSetStatisticEnabled();

  const [providerDrawer, setProviderDrawer] = useState(false);
  const [editingProvider, setEditingProvider] = useState<DataProviderItem | null>(null);
  const [providerForm] = Form.useForm<ProviderFormValues>();
  const [providerSaving, setProviderSaving] = useState(false);

  const [masterDrawer, setMasterDrawer] = useState(false);
  const [editingMaster, setEditingMaster] = useState<DataStatisticItem | null>(null);
  const [masterForm] = Form.useForm<MasterFormValues>();
  const [masterSaving, setMasterSaving] = useState(false);
  const masterMapVersion = Form.useWatch('map_version', masterForm) ?? 1;

  const providers = providersQuery.data ?? [];
  const masters = mastersQuery.data ?? [];

  const providerOptions = useMemo(
    () => providers.map((p) => ({ value: p.id, label: p.name })),
    [providers],
  );

  const openCreateProvider = () => {
    setEditingProvider(null);
    providerForm.resetFields();
    setProviderDrawer(true);
  };

  const openEditProvider = (row: DataProviderItem) => {
    setEditingProvider(row);
    providerForm.setFieldsValue({
      name: row.name,
      url: row.url,
      logo_url: row.logoUrl,
      description: row.description ?? '',
    });
    setProviderDrawer(true);
  };

  const saveProvider = async (values: ProviderFormValues) => {
    setProviderSaving(true);
    try {
      const logo = values.logo_url?.trim() ? values.logo_url.trim() : null;
      const desc = values.description?.trim() || null;
      if (editingProvider) {
        await updateProvider.mutateAsync({
          id: editingProvider.id,
          name: values.name.trim(),
          url: values.url.trim(),
          logo_url: logo,
          description: desc,
        });
        message.success('Provider diperbarui');
      } else {
        await createProvider.mutateAsync({
          name: values.name.trim(),
          url: values.url.trim(),
          logo_url: logo,
          description: desc,
        });
        message.success('Provider dibuat');
      }
      setProviderDrawer(false);
    } catch (err) {
      message.error(normalizeError(err).message);
    } finally {
      setProviderSaving(false);
    }
  };

  const openCreateMaster = () => {
    setEditingMaster(null);
    masterForm.resetFields();
    masterForm.setFieldsValue({
      enabled: false,
      geo_scope: 'kecamatan',
      output_kind: 'chart',
      chart_type: 'line',
      map_version: 1,
    });
    setMasterDrawer(true);
  };

  const openEditMaster = (row: DataStatisticItem) => {
    setEditingMaster(row);
    masterForm.setFieldsValue({
      provider_id: row.providerId,
      enabled: row.enabled,
      geo_scope: row.geoScope,
      output_kind: row.outputKind,
      chart_type: row.chartType,
      map_version: row.mapVersion,
      source_url: row.sourceUrl,
      source_page_url: row.sourcePageUrl,
      metadata_title: row.metadataTitle,
      title_template: row.titleTemplate,
      ast_json: prettyAst(row.astJson),
    });
    setMasterDrawer(true);
  };

  const saveMaster = async (values: MasterFormValues) => {
    setMasterSaving(true);
    try {
      const syntaxErr = getJsonSyntaxError(values.ast_json, { allowEmpty: false });
      if (syntaxErr) {
        message.error(formatJsonSyntaxError(syntaxErr));
        return;
      }
      const astJson = JSON.stringify(JSON.parse(values.ast_json.trim()) as unknown);
      const mapVersion = values.map_version;
      const sourceAdapter = sourceAdapterForMapVersion(mapVersion);
      const sourceUrl = values.source_url?.trim() ?? '';

      if (editingMaster) {
        await updateMaster.mutateAsync({
          id: editingMaster.id,
          provider_id: values.provider_id,
          enabled: values.enabled,
          geo_scope: values.geo_scope,
          output_kind: values.output_kind,
          chart_type: values.chart_type,
          map_version: mapVersion,
          source_adapter: sourceAdapter,
          source_url: sourceUrl,
          source_page_url: values.source_page_url.trim(),
          rows_path: 'data',
          metadata_title: values.metadata_title.trim(),
          title_template: values.title_template.trim(),
          ast_json: astJson,
        });
        message.success('Master diperbarui');
      } else {
        await createMaster.mutateAsync({
          provider_id: values.provider_id,
          enabled: values.enabled,
          geo_scope: values.geo_scope,
          output_kind: values.output_kind,
          chart_type: values.chart_type,
          map_version: mapVersion,
          source_adapter: sourceAdapter,
          source_url: sourceUrl,
          source_page_url: values.source_page_url.trim(),
          rows_path: 'data',
          metadata_title: values.metadata_title.trim(),
          title_template: values.title_template.trim(),
          ast_json: astJson,
        });
        message.success('Master dibuat');
      }
      setMasterDrawer(false);
    } catch (err) {
      message.error(normalizeError(err).message);
    } finally {
      setMasterSaving(false);
    }
  };

  const toggleEnabled = async (row: DataStatisticItem, enabled: boolean) => {
    try {
      await setEnabled.mutateAsync({ id: row.id, enabled });
      message.success(enabled ? 'Master diaktifkan' : 'Master dimatikan');
    } catch (err) {
      message.error(normalizeError(err).message);
    }
  };

  if (!canManage) {
    return (
      <Typography.Text type="secondary">
        Hanya admin/root yang bisa mengelola statistik.
      </Typography.Text>
    );
  }

  return (
    <>
      <PageHeader
        title="Statistik"
        extra={
          <Space>
            <Button
              icon={<ReloadOutlined />}
              onClick={() => {
                void providersQuery.refetch();
                void mastersQuery.refetch();
              }}
            />
          </Space>
        }
      />

      <Tabs
        items={[
          {
            key: 'masters',
            label: 'Master',
            children: (
              <>
                <Space style={{ marginBottom: 12 }}>
                  <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={openCreateMaster}
                    disabled={providers.length === 0}
                  >
                    Master baru
                  </Button>
                  {providers.length === 0 ? (
                    <Typography.Text type="warning">
                      Buat provider dulu di tab Provider.
                    </Typography.Text>
                  ) : null}
                </Space>
                <Table<DataStatisticItem>
                  rowKey="id"
                  loading={mastersQuery.isLoading}
                  dataSource={masters}
                  pagination={false}
                  columns={[
                    { title: 'Judul', dataIndex: 'metadataTitle', key: 'metadataTitle' },
                    {
                      title: 'Scope',
                      dataIndex: 'geoScope',
                      key: 'geoScope',
                      width: 100,
                    },
                    {
                      title: 'Output',
                      dataIndex: 'outputKind',
                      key: 'outputKind',
                      width: 80,
                    },
                    {
                      title: 'Map',
                      dataIndex: 'mapVersion',
                      key: 'mapVersion',
                      width: 56,
                    },
                    {
                      title: 'Chart',
                      dataIndex: 'chartType',
                      key: 'chartType',
                      width: 120,
                    },
                    {
                      title: 'Provider',
                      key: 'provider',
                      render: (_, row) => row.provider.name || row.providerId,
                    },
                    {
                      title: 'Aktif',
                      key: 'enabled',
                      width: 90,
                      render: (_, row) => (
                        <Switch
                          checked={row.enabled}
                          onChange={(v) => void toggleEnabled(row, v)}
                        />
                      ),
                    },
                    {
                      title: '',
                      key: 'actions',
                      width: 100,
                      render: (_, row) => (
                        <Button type="link" onClick={() => openEditMaster(row)}>
                          Edit
                        </Button>
                      ),
                    },
                  ]}
                />
              </>
            ),
          },
          {
            key: 'providers',
            label: 'Provider',
            children: (
              <>
                <Space style={{ marginBottom: 12 }}>
                  <Button type="primary" icon={<PlusOutlined />} onClick={openCreateProvider}>
                    Provider baru
                  </Button>
                </Space>
                <Table<DataProviderItem>
                  rowKey="id"
                  loading={providersQuery.isLoading}
                  dataSource={providers}
                  pagination={false}
                  columns={[
                    { title: 'Nama', dataIndex: 'name', key: 'name' },
                    { title: 'URL', dataIndex: 'url', key: 'url', ellipsis: true },
                    {
                      title: '',
                      key: 'actions',
                      width: 100,
                      render: (_, row) => (
                        <Button type="link" onClick={() => openEditProvider(row)}>
                          Edit
                        </Button>
                      ),
                    },
                  ]}
                />
              </>
            ),
          },
        ]}
      />

      <Drawer
        title={editingProvider ? 'Edit provider' : 'Provider baru'}
        open={providerDrawer}
        onClose={() => setProviderDrawer(false)}
        width={480}
        destroyOnHidden
      >
        <Form layout="vertical" form={providerForm} onFinish={(v) => void saveProvider(v)}>
          <Form.Item name="name" label="Nama" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="url" label="URL" rules={[{ required: true, type: 'url' }]}>
            <Input placeholder="https://contoh.go.id" />
          </Form.Item>
          <Form.Item
            name="logo_url"
            label="Logo (opsional)"
            extra="Unggah file. Tidak dipaksa rasio tertentu."
          >
            <ProviderLogoField />
          </Form.Item>
          <Form.Item name="description" label="Deskripsi (opsional)">
            <Input.TextArea rows={3} />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={providerSaving}>
            Simpan
          </Button>
        </Form>
      </Drawer>

      <Drawer
        title={editingMaster ? 'Edit master' : 'Master baru'}
        open={masterDrawer}
        onClose={() => setMasterDrawer(false)}
        width={640}
        destroyOnHidden
        footer={
          <Button
            type="primary"
            htmlType="submit"
            form="statistics-master-form"
            loading={masterSaving}
            block
          >
            Simpan
          </Button>
        }
        styles={{ body: { paddingBottom: 8 } }}
      >
        <Form
          id="statistics-master-form"
          layout="vertical"
          form={masterForm}
          onFinish={(v) => void saveMaster(v)}
        >
          <Form.Item
            name="metadata_title"
            label="Judul metadata"
            rules={[{ required: true }]}
            extra="Slug publik dibuat dari judul ini."
          >
            <Input />
          </Form.Item>
          <Form.Item name="provider_id" label="Provider" rules={[{ required: true }]}>
            <Select options={providerOptions} />
          </Form.Item>
          <Form.Item
            name="geo_scope"
            label="Wilayah (geo_scope)"
            rules={[{ required: true }]}
            extra="Tab hub mobile: kabupaten, kecamatan, atau desa."
          >
            <Select
              options={[
                { value: 'kabupaten', label: 'kabupaten' },
                { value: 'kecamatan', label: 'kecamatan' },
                { value: 'desa', label: 'desa' },
              ]}
            />
          </Form.Item>
          <Form.Item
            name="output_kind"
            label="Jenis tampilan (output_kind)"
            rules={[{ required: true }]}
            extra="Tabel daftar (hotel): pilih table. Chart: chart."
          >
            <Select
              options={[
                { value: 'chart', label: 'chart' },
                { value: 'table', label: 'table' },
                { value: 'image', label: 'image' },
                { value: 'url', label: 'url' },
                { value: 'text', label: 'text' },
              ]}
            />
          </Form.Item>
          <Form.Item
            name="chart_type"
            label="Tipe chart (placeholder DB)"
            rules={[{ required: true }]}
            extra="Wajib di DB meski output_kind = table; biasanya line."
          >
            <Select
              options={[
                { value: 'line', label: 'line' },
                { value: 'bar_vertical', label: 'bar_vertical' },
                { value: 'bar_horizontal', label: 'bar_horizontal' },
                { value: 'pie', label: 'pie' },
              ]}
            />
          </Form.Item>
          <Form.Item
            name="map_version"
            label="Map version"
            rules={[{ required: true }]}
            extra="1 = Open Data fetch (source_url). 2 = ast_inline_v2 + data[] di ast_json."
          >
            <Select
              options={[
                { value: 1, label: '1 - Open Data (opendata_sambas_json_v1)' },
                { value: 2, label: '2 - Inline (ast_inline_v2)' },
              ]}
            />
          </Form.Item>
          <Form.Item
            name="source_url"
            label="URL JSON (fetch data)"
            rules={[
              {
                required: masterMapVersion === 1,
                type: 'url',
                message: 'Wajib untuk map version 1',
              },
              { type: 'url', message: 'Format URL tidak valid' },
            ]}
            extra={
              masterMapVersion === 1
                ? 'Server fetch JSON (mis. …/json/94). Tidak ditampilkan ke pengguna.'
                : 'Opsional untuk map version 2. Kosongkan bila semua baris ada di ast_json.data[].'
            }
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="source_page_url"
            label="URL halaman data (untuk pengguna)"
            rules={[{ type: 'url' }]}
            extra="Halaman view di Open Data atau sumber lain. Jadi tombol Buka data asli di mobile."
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="title_template"
            label="Template judul UI"
            rules={[{ required: true }]}
            extra="Pakai {name} untuk nama kecamatan."
          >
            <Input />
          </Form.Item>
          <Form.Item name="enabled" label="Aktif" valuePropName="checked">
            <Switch />
          </Form.Item>
          <Form.Item
            name="ast_json"
            label="ast_json"
            rules={[{ required: true }, { validator: validateJsonCodeField }]}
            validateTrigger={['onChange', 'onBlur']}
            extra={
              masterMapVersion === 2
                ? 'Map v2: join + encoding + data[] (tabular) atau payload (text/url/image). Lihat STATISTIC_AST_BOOK.md.'
                : 'Map v1: join + encoding, tanpa data[]. Alias di join.aliases.'
            }
          >
            <JsonCodeField minHeight={400} fullscreenTitle="ast_json" />
          </Form.Item>
        </Form>
      </Drawer>
    </>
  );
}
