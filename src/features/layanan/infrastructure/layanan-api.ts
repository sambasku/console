import { client } from '@/shared/api/client';
import type { ContentLinkRef } from '@/shared/components/related-links-field';

/** Slug dari master kategori layanan (`layanan_categories`). */
export type LayananCategory = string;

export interface LayananPhoneWire {
  phone: string;
  note: string | null;
  whatsapp: string | null;
}

export interface LayananWire {
  id: string;
  slug: string;
  category: LayananCategory;
  name: string;
  phones: LayananPhoneWire[];
  logo_url: string | null;
  address_text: string | null;
  region_id: string;
  region_name: string | null;
  note: string | null;
  publish_status: 'published' | 'unpublished';
  author_id?: string | null;
  author_username?: string | null;
  updated_at: string;
}

export interface LayananInput {
  category: LayananCategory;
  name: string;
  phones: LayananPhoneWire[];
  logo_url?: string | null;
  address_text?: string | null;
  region_id: string;
  note?: string | null;
  related?: ContentLinkRef[];
}

export interface LayananContributionWire {
  id: string;
  kind: 'new' | 'edit';
  status: string;
  username: string | null;
  layanan_id: string | null;
  payload: LayananInput & {
    village_id?: string | null;
    lat?: number | null;
    lng?: number | null;
    maps_url?: string | null;
  };
  revision_note: string | null;
  reject_reason_code?: string | null;
  created_at?: string;
}

export type LayananRejectReasonCode =
  | 'invalid_phone'
  | 'wrong_region'
  | 'duplicate'
  | 'other';

export const LAYANAN_REJECT_REASON_OPTIONS: Array<{
  code: LayananRejectReasonCode;
  label: string;
}> = [
  { code: 'invalid_phone', label: 'Nomor telepon tidak valid atau tidak bisa dihubungi' },
  { code: 'wrong_region', label: 'Wilayah atau alamat tidak sesuai' },
  { code: 'duplicate', label: 'Sama dengan layanan yang sudah tercatat' },
  { code: 'other', label: 'Lainnya' },
];

export async function listAdminLayanan(signal?: AbortSignal): Promise<LayananWire[]> {
  const res = await client.get<{ success: true; data: { items: LayananWire[] } }>(
    '/admin/layanan',
    { signal },
  );
  return res.data.data.items;
}

export async function createAdminLayanan(body: LayananInput): Promise<LayananWire> {
  const res = await client.post<{ success: true; data: LayananWire }>('/admin/layanan', body);
  return res.data.data;
}

export async function updateAdminLayanan(id: string, body: LayananInput): Promise<LayananWire> {
  const res = await client.put<{ success: true; data: LayananWire }>(`/admin/layanan/${id}`, body);
  return res.data.data;
}

export async function setLayananPublished(id: string, published: boolean): Promise<void> {
  const action = published ? 'publish' : 'unpublish';
  await client.post(`/admin/layanan/${id}/${action}`);
}

export async function listLayananQueue(signal?: AbortSignal): Promise<LayananContributionWire[]> {
  const res = await client.get<{ success: true; data: { items: LayananContributionWire[] } }>(
    '/admin/layanan-contributions',
    { params: { status: 'pending' }, signal },
  );
  return res.data.data.items;
}

export async function approveLayananContribution(id: string): Promise<void> {
  await client.post(`/admin/layanan-contributions/${id}/approve`);
}

export async function rejectLayananContribution(
  id: string,
  reason: { reason_code: LayananRejectReasonCode; reason_text?: string } = {
    reason_code: 'other',
  },
): Promise<void> {
  await client.post(`/admin/layanan-contributions/${id}/reject`, reason);
}

export async function reviseLayananContribution(id: string, note: string): Promise<void> {
  await client.post(`/admin/layanan-contributions/${id}/request-revision`, { note });
}

/** Total view per layanan_id. `days` undefined = semua waktu. */
export async function listLayananViewsRequest(
  days?: number,
  signal?: AbortSignal,
): Promise<Map<string, number>> {
  const res = await client.get<{
    success: true;
    data: { items: Array<{ layanan_id: string; views: number }> };
  }>('/admin/layanan/views', { params: days ? { days } : undefined, signal });
  return new Map(res.data.data.items.map((i) => [i.layanan_id, i.views]));
}

export interface LayananViewsReport {
  trend: Array<{ day: string; total: number }>;
  items: Array<{
    layananId: string;
    name: string;
    slug: string;
    category: string;
    views: number;
    lastViewed: string | null;
  }>;
}

type LayananViewsReportWire = {
  trend: Array<{ day: string; total: number }>;
  items: Array<{
    layanan_id: string;
    name: string;
    slug: string;
    category: string;
    views: number;
    last_viewed: string | null;
  }>;
};

export async function getLayananViewsReportRequest(
  days: number,
  signal?: AbortSignal,
): Promise<LayananViewsReport> {
  const res = await client.get<{ success: true; data: LayananViewsReportWire }>(
    '/admin/layanan/views/daily',
    { params: { days }, signal },
  );
  const data = res.data.data;
  return {
    trend: data.trend,
    items: data.items.map((i) => ({
      layananId: i.layanan_id,
      name: i.name,
      slug: i.slug,
      category: i.category,
      views: i.views,
      lastViewed: i.last_viewed,
    })),
  };
}
