import { client } from '@/shared/api/client';
import type {
  DataProviderItem,
  DataStatisticItem,
  StatisticChartType,
} from '../domain/statistic';

interface ProviderWire {
  id: string;
  name: string;
  url: string;
  logo_url: string | null;
  description: string | null;
  created_at: number;
  updated_at: number | null;
}

interface StatisticWire {
  id: string;
  slug: string;
  provider_id: string;
  enabled: boolean;
  chart_type: StatisticChartType;
  map_version: number;
  source_adapter: string;
  source_url: string;
  rows_path: string;
  metadata_title: string;
  title_template: string;
  ast_json: string;
  created_at: number;
  updated_at: number | null;
  provider?: {
    name: string;
    url: string;
    logo_url: string | null;
    description: string | null;
  };
}

function mapProvider(w: ProviderWire): DataProviderItem {
  return {
    id: w.id,
    name: w.name,
    url: w.url,
    logoUrl: w.logo_url,
    description: w.description,
    createdAt: w.created_at,
    updatedAt: w.updated_at,
  };
}

function mapStatistic(w: StatisticWire): DataStatisticItem {
  return {
    id: w.id,
    slug: w.slug,
    providerId: w.provider_id,
    enabled: w.enabled,
    chartType: w.chart_type,
    mapVersion: w.map_version,
    sourceAdapter: w.source_adapter,
    sourceUrl: w.source_url,
    rowsPath: w.rows_path,
    metadataTitle: w.metadata_title,
    titleTemplate: w.title_template,
    astJson: w.ast_json,
    createdAt: w.created_at,
    updatedAt: w.updated_at,
    provider: {
      name: w.provider?.name ?? '',
      url: w.provider?.url ?? '',
      logoUrl: w.provider?.logo_url ?? null,
      description: w.provider?.description ?? null,
    },
  };
}

export async function listProvidersRequest(signal?: AbortSignal): Promise<DataProviderItem[]> {
  const res = await client.get<{ success: true; data: { items: ProviderWire[] } }>(
    '/admin/statistics/providers',
    { signal },
  );
  return res.data.data.items.map(mapProvider);
}

export async function createProviderRequest(body: {
  name: string;
  url: string;
  logo_url?: string | null;
  description?: string | null;
}): Promise<DataProviderItem> {
  const res = await client.post<{ success: true; data: ProviderWire }>(
    '/admin/statistics/providers',
    body,
  );
  return mapProvider(res.data.data);
}

export async function updateProviderRequest(
  id: string,
  body: {
    name?: string;
    url?: string;
    logo_url?: string | null;
    description?: string | null;
  },
): Promise<DataProviderItem> {
  const res = await client.patch<{ success: true; data: ProviderWire }>(
    `/admin/statistics/providers/${id}`,
    body,
  );
  return mapProvider(res.data.data);
}

export async function listStatisticsRequest(signal?: AbortSignal): Promise<DataStatisticItem[]> {
  const res = await client.get<{ success: true; data: { items: StatisticWire[] } }>(
    '/admin/statistics',
    { signal },
  );
  return res.data.data.items.map(mapStatistic);
}

export async function createStatisticRequest(body: {
  slug: string;
  provider_id: string;
  enabled?: boolean;
  chart_type: StatisticChartType;
  map_version?: number;
  source_adapter: 'opendata_sambas_json_v1';
  source_url: string;
  rows_path?: 'data';
  metadata_title: string;
  title_template: string;
  ast_json: string;
}): Promise<DataStatisticItem> {
  const res = await client.post<{ success: true; data: StatisticWire }>('/admin/statistics', body);
  return mapStatistic(res.data.data);
}

export async function updateStatisticRequest(
  id: string,
  body: {
    slug?: string;
    provider_id?: string;
    enabled?: boolean;
    chart_type?: StatisticChartType;
    map_version?: number;
    source_adapter?: 'opendata_sambas_json_v1';
    source_url?: string;
    rows_path?: 'data';
    metadata_title?: string;
    title_template?: string;
    ast_json?: string;
  },
): Promise<DataStatisticItem> {
  const res = await client.patch<{ success: true; data: StatisticWire }>(
    `/admin/statistics/${id}`,
    body,
  );
  return mapStatistic(res.data.data);
}

export async function setStatisticEnabledRequest(
  id: string,
  enabled: boolean,
): Promise<DataStatisticItem> {
  const res = await client.patch<{ success: true; data: StatisticWire }>(
    `/admin/statistics/${id}/enabled`,
    { enabled },
  );
  return mapStatistic(res.data.data);
}

/**
 * Logo provider: resize (rasio asli, sisi max 512) + WebP, lalu ImageKit `/data-providers`.
 */
export async function uploadDataProviderLogo(file: File): Promise<string> {
  const { compressImageForUpload, SPONSOR_LOGO_MAX_HEIGHT, SPONSOR_LOGO_MAX_WIDTH } =
    await import('@/shared/utils/compress-image');
  const { uploadImageToCdn } = await import('@/shared/api/image-upload');

  const prepared = await compressImageForUpload(file, {
    maxWidth: SPONSOR_LOGO_MAX_WIDTH,
    maxHeight: SPONSOR_LOGO_MAX_HEIGHT,
    // WebP per aturan foto biasa - tidak crop, hanya scale ke dalam kotak max.
  });
  if (prepared.size > 2 * 1024 * 1024) {
    throw new Error('Logo masih terlalu besar setelah diproses (maks 2 MB)');
  }
  const { url } = await uploadImageToCdn(prepared, '/data-providers');
  return url;
}
