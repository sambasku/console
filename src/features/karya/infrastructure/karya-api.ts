import { client } from '@/shared/api/client';
import type { ContentLinkRef } from '@/shared/components/related-links-field';

export type KaryaKind = 'music' | 'film' | 'book';

export type KaryaBookType =
  | 'novel'
  | 'poetry'
  | 'short_story'
  | 'nonfiction'
  | 'other';

export interface KaryaCreditWire {
  role: string;
  name_text: string;
  kreator_id?: string | null;
  sort_order?: number;
}

export interface SambasConnectionWire {
  type: 'creator_origin' | 'language' | 'location' | 'theme' | 'other';
  note: string;
}

export type KaryaRelatedRefWire = ContentLinkRef;

export interface AccessLinkWire {
  kind: 'listen' | 'watch' | 'trailer' | 'buy' | 'read' | 'stream' | 'official' | 'other';
  label: string;
  url: string;
  is_primary?: boolean;
}

export interface KaryaWire {
  id: string;
  slug: string;
  title: string;
  kind: KaryaKind;
  year: number | null;
  language: string | null;
  description: string | null;
  cover_url: string | null;
  sambas_connections: SambasConnectionWire[];
  access_links: AccessLinkWire[];
  credits: KaryaCreditWire[];
  music_release_type?: string | null;
  music_album_title?: string | null;
  music_is_cover?: boolean;
  film_type?: string | null;
  film_runtime_min?: number | null;
  book_type?: KaryaBookType | string | null;
  publish_status: 'draft' | 'published' | 'archived' | 'restricted';
  author_id?: string | null;
  author_username?: string | null;
  related_refs?: KaryaRelatedRefWire[];
  updated_at: string;
}

export interface KaryaInput {
  title: string;
  year?: number | null;
  kind: KaryaKind;
  language?: string | null;
  description?: string | null;
  cover_url?: string | null;
  sambas_connections?: SambasConnectionWire[];
  access_links?: AccessLinkWire[];
  credits: KaryaCreditWire[];
  music_release_type?: string | null;
  music_album_title?: string | null;
  music_is_cover?: boolean;
  film_type?: string | null;
  film_runtime_min?: number | null;
  book_type?: KaryaBookType | null;
  related?: KaryaRelatedRefWire[];
}

export interface KaryaContributionWire {
  id: string;
  kind: 'new' | 'edit' | 'excerpt';
  status: string;
  username: string | null;
  karya_id: string | null;
  payload: Record<string, unknown>;
  revision_note: string | null;
  reject_reason_code?: string | null;
  created_at?: string;
}

export type KaryaRejectReasonCode =
  | 'missing_sambas'
  | 'invalid_metadata'
  | 'rights'
  | 'duplicate'
  | 'other';

export const KARYA_REJECT_REASON_OPTIONS: Array<{
  code: KaryaRejectReasonCode;
  label: string;
}> = [
  { code: 'missing_sambas', label: 'Tidak jelas keterkaitannya dengan Sambas' },
  { code: 'invalid_metadata', label: 'Data atau informasi karya tidak valid' },
  { code: 'rights', label: 'Masalah hak cipta atau izin kutipan' },
  { code: 'duplicate', label: 'Sama dengan karya yang sudah tercatat' },
  { code: 'other', label: 'Lainnya' },
];

export async function listAdminKarya(signal?: AbortSignal): Promise<KaryaWire[]> {
  const res = await client.get<{ success: true; data: { items: KaryaWire[] } }>(
    '/admin/karya',
    { signal },
  );
  return res.data.data.items;
}

export async function createAdminKarya(body: KaryaInput): Promise<KaryaWire> {
  const res = await client.post<{ success: true; data: KaryaWire }>('/admin/karya', body);
  return res.data.data;
}

export async function updateAdminKarya(id: string, body: KaryaInput): Promise<KaryaWire> {
  const res = await client.put<{ success: true; data: KaryaWire }>(`/admin/karya/${id}`, body);
  return res.data.data;
}

export async function setKaryaPublished(id: string, published: boolean): Promise<void> {
  const action = published ? 'publish' : 'unpublish';
  await client.post(`/admin/karya/${id}/${action}`);
}

export async function listKaryaQueue(signal?: AbortSignal): Promise<KaryaContributionWire[]> {
  const res = await client.get<{ success: true; data: { items: KaryaContributionWire[] } }>(
    '/admin/karya-contributions',
    { params: { status: 'pending' }, signal },
  );
  return res.data.data.items;
}

export async function approveKaryaContribution(id: string): Promise<void> {
  await client.post(`/admin/karya-contributions/${id}/approve`);
}

export async function rejectKaryaContribution(
  id: string,
  reason: { reason_code: KaryaRejectReasonCode; reason_text?: string } = {
    reason_code: 'other',
  },
): Promise<void> {
  await client.post(`/admin/karya-contributions/${id}/reject`, reason);
}

export async function reviseKaryaContribution(id: string, note: string): Promise<void> {
  await client.post(`/admin/karya-contributions/${id}/request-revision`, { note });
}

export async function linkKaryaCredit(
  creditId: string,
  body: { kreator_id?: string; display_name?: string },
): Promise<void> {
  await client.post(`/admin/karya-credits/${creditId}/link`, body);
}

/** Total view per karya_id. `days` undefined = semua waktu. */
export async function listKaryaViewsRequest(
  days?: number,
  signal?: AbortSignal,
): Promise<Map<string, number>> {
  const res = await client.get<{
    success: true;
    data: { items: Array<{ karya_id: string; views: number }> };
  }>('/admin/karya/views', { params: days ? { days } : undefined, signal });
  return new Map(res.data.data.items.map((i) => [i.karya_id, i.views]));
}

export interface KaryaViewsReport {
  trend: Array<{ day: string; total: number }>;
  items: Array<{
    karyaId: string;
    title: string;
    slug: string;
    kind: string;
    views: number;
    lastViewed: string | null;
    accessListen: number;
    accessWatch: number;
    accessTrailer: number;
    accessOther: number;
  }>;
}

type KaryaViewsReportWire = {
  trend: Array<{ day: string; total: number }>;
  items: Array<{
    karya_id: string;
    title: string;
    slug: string;
    kind: string;
    views: number;
    last_viewed: string | null;
    access_listen: number;
    access_watch: number;
    access_trailer: number;
    access_other: number;
  }>;
};

export async function getKaryaViewsReportRequest(
  days: number,
  signal?: AbortSignal,
): Promise<KaryaViewsReport> {
  const res = await client.get<{ success: true; data: KaryaViewsReportWire }>(
    '/admin/karya/views/daily',
    { params: { days }, signal },
  );
  const data = res.data.data;
  return {
    trend: data.trend,
    items: data.items.map((i) => ({
      karyaId: i.karya_id,
      title: i.title,
      slug: i.slug,
      kind: i.kind,
      views: i.views,
      lastViewed: i.last_viewed,
      accessListen: i.access_listen,
      accessWatch: i.access_watch,
      accessTrailer: i.access_trailer,
      accessOther: i.access_other,
    })),
  };
}
