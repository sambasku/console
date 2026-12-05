/**
 * API Tutur Adat (console) - admin + kategori publik.
 * Wire list: { success: true, data: { items, next_cursor, has_more } }
 */
import type { AxiosResponse } from 'axios';
import { client } from '@/shared/api/client';
import type { ApiOkEnvelope } from '@/shared/api/types';
import type {
  AdminEntryDetail,
  AdminEntryListItem,
  CursorPage,
  ListAdminContributionsParams,
  ListAdminEntriesParams,
  ListAdminReportsParams,
  TuturAdatCategoryItem,
  TuturAdatContribution,
  TuturAdatEntryRevision,
  TuturAdatPayload,
  TuturAdatReportListItem,
} from '../domain/tutur-adat';

type PageWire<T> = {
  items?: T[];
  next_cursor?: string | null;
  has_more?: boolean;
  nextCursor?: string | null;
  hasMore?: boolean;
};

function toCursorPage<T>(res: AxiosResponse<ApiOkEnvelope<PageWire<T>>>): CursorPage<T> {
  const page = res.data.data ?? {};
  return {
    items: Array.isArray(page.items) ? page.items : [],
    next_cursor: page.next_cursor ?? page.nextCursor ?? null,
    has_more: page.has_more ?? page.hasMore ?? false,
  };
}

/** GET /api/v1/admin/tutur-adat/entries */
export async function listAdminEntriesRequest(
  params: ListAdminEntriesParams = {},
  signal?: AbortSignal,
): Promise<CursorPage<AdminEntryListItem>> {
  const res = await client.get<ApiOkEnvelope<PageWire<AdminEntryListItem>>>('/admin/tutur-adat/entries', {
    params: {
      status: params.status,
      category_id: params.category_id,
      q: params.q,
      cursor: params.cursor,
      limit: params.limit ?? 20,
    },
    signal,
  });
  return toCursorPage(res);
}

/** GET /api/v1/tutur-adat/entries/:slug - detail (body_md). */
export async function getEntryBySlugRequest(
  slug: string,
  signal?: AbortSignal,
): Promise<AdminEntryDetail> {
  const res = await client.get<ApiOkEnvelope<AdminEntryDetail>>(`/tutur-adat/entries/${slug}`, { signal });
  return res.data.data;
}

/** POST /api/v1/admin/tutur-adat/entries */
export async function createAdminEntryRequest(
  body: TuturAdatPayload & { slug?: string; status?: 'draft' | 'published' },
  signal?: AbortSignal,
): Promise<AdminEntryDetail> {
  const res = await client.post<ApiOkEnvelope<AdminEntryDetail>>('/admin/tutur-adat/entries', body, {
    signal,
  });
  return res.data.data;
}

/** PATCH /api/v1/admin/tutur-adat/entries/:id */
export async function updateAdminEntryRequest(
  id: string,
  body: TuturAdatPayload & { status?: 'draft' | 'published' | 'archived'; change_note?: string | null },
  signal?: AbortSignal,
): Promise<AdminEntryDetail> {
  const res = await client.patch<ApiOkEnvelope<AdminEntryDetail>>(`/admin/tutur-adat/entries/${id}`, body, {
    signal,
  });
  return res.data.data;
}

/** DELETE /api/v1/admin/tutur-adat/entries/:id - arsip + soft-delete. */
export async function deleteAdminEntryRequest(
  id: string,
  signal?: AbortSignal,
): Promise<{ archived?: boolean; deleted?: boolean }> {
  const res = await client.delete<ApiOkEnvelope<{ archived?: boolean; deleted?: boolean }>>(
    `/admin/tutur-adat/entries/${id}`,
    { signal },
  );
  return res.data.data;
}

/** GET /api/v1/admin/tutur-adat/entries/:id/revisions */
export async function listEntryRevisionsRequest(
  entryId: string,
  signal?: AbortSignal,
): Promise<{ items: TuturAdatEntryRevision[] }> {
  const res = await client.get<ApiOkEnvelope<{ items: TuturAdatEntryRevision[] }>>(
    `/admin/tutur-adat/entries/${entryId}/revisions`,
    { signal },
  );
  return res.data.data;
}

/** POST /api/v1/admin/tutur-adat/entries/:id/revisions/:revisionId/restore */
export async function restoreEntryRevisionRequest(
  entryId: string,
  revisionId: string,
  signal?: AbortSignal,
): Promise<AdminEntryDetail> {
  const res = await client.post<ApiOkEnvelope<AdminEntryDetail>>(
    `/admin/tutur-adat/entries/${entryId}/revisions/${revisionId}/restore`,
    {},
    { signal },
  );
  return res.data.data;
}

/** GET /api/v1/tutur-adat/categories */
export async function listCategoriesRequest(signal?: AbortSignal): Promise<TuturAdatCategoryItem[]> {
  const res = await client.get<ApiOkEnvelope<{ items: TuturAdatCategoryItem[] }>>('/tutur-adat/categories', {
    signal,
  });
  const items = res.data.data?.items;
  return Array.isArray(items) ? items : [];
}

/** GET /api/v1/admin/tutur-adat/contributions */
export async function listAdminContributionsRequest(
  params: ListAdminContributionsParams = {},
  signal?: AbortSignal,
): Promise<CursorPage<TuturAdatContribution>> {
  const res = await client.get<ApiOkEnvelope<PageWire<TuturAdatContribution>>>(
    '/admin/tutur-adat/contributions',
    {
      params: { status: params.status, cursor: params.cursor, limit: params.limit ?? 20 },
      signal,
    },
  );
  return toCursorPage(res);
}

/** POST /api/v1/admin/tutur-adat/contributions/:id/review */
export async function reviewContributionRequest(
  id: string,
  body: {
    decision: 'approve' | 'needs_revision' | 'reject';
    revision_note?: string | null;
    reject_reason_code?: string | null;
    reject_reason_text?: string | null;
  },
  signal?: AbortSignal,
): Promise<TuturAdatContribution> {
  const res = await client.post<ApiOkEnvelope<TuturAdatContribution>>(
    `/admin/tutur-adat/contributions/${id}/review`,
    body,
    { signal },
  );
  return res.data.data;
}

/** GET /api/v1/admin/tutur-adat/reports */
export async function listAdminReportsRequest(
  params: ListAdminReportsParams = {},
  signal?: AbortSignal,
): Promise<CursorPage<TuturAdatReportListItem>> {
  const res = await client.get<ApiOkEnvelope<PageWire<TuturAdatReportListItem>>>('/admin/tutur-adat/reports', {
    params: { status: params.status, cursor: params.cursor, limit: params.limit ?? 20 },
    signal,
  });
  return toCursorPage(res);
}

/** POST /api/v1/admin/tutur-adat/reports/:id/resolve */
export async function resolveReportRequest(
  id: string,
  body: { resolution: 'dismissed' | 'taken_down'; resolution_note?: string | null },
  signal?: AbortSignal,
): Promise<{ id: string; status: string; resolution: string | null }> {
  const res = await client.post<ApiOkEnvelope<{ id: string; status: string; resolution: string | null }>>(
    `/admin/tutur-adat/reports/${id}/resolve`,
    body,
    { signal },
  );
  return res.data.data;
}
