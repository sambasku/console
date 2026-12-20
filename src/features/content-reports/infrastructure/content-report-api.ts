import { client } from '@/shared/api/client';

export type ContentReportStatus = 'open' | 'resolved' | 'dismissed';
export type ContentReportResolution = 'dismissed' | 'taken_down';

export type ContentReportTarget =
  | 'comment'
  | 'place_comment'
  | 'event_comment'
  | 'karya_comment'
  | 'usaha_comment'
  | 'cuisine_comment'
  | 'photo_comment'
  | 'article_comment'
  | 'discussion'
  | 'chat_message'
  | 'user'
  | 'voice_participant';

export interface ContentReportSnapshot {
  ownerId: string;
  body: string | null;
  imageUrls: string[] | null;
  status: string | null;
  username: string | null;
  displayName: string | null;
}

export interface ContentReportEvidence {
  url: string;
  providerFileId: string;
}

export interface ContentReport {
  id: string;
  targetType: ContentReportTarget;
  targetId: string;
  targetSnapshot: ContentReportSnapshot | null;
  targetMissing: boolean;
  userId: string;
  username: string | null;
  displayName: string | null;
  reasonCode: string;
  note: string | null;
  reporterEvidence: ContentReportEvidence[];
  status: ContentReportStatus;
  resolution: ContentReportResolution | null;
  resolutionNote: string | null;
  createdAt: string;
  resolvedAt: string | null;
}

interface SnapshotWire {
  owner_id: string;
  body: string | null;
  image_urls: string[] | null;
  status: string | null;
  username: string | null;
  display_name: string | null;
}

interface ReportWire {
  id: string;
  target_type: ContentReportTarget;
  target_id: string;
  target_snapshot: SnapshotWire | null;
  target_missing: boolean;
  user_id: string;
  username: string | null;
  display_name: string | null;
  reason_code: string;
  note: string | null;
  reporter_evidence?: { url: string; provider_file_id: string }[];
  status: ContentReportStatus;
  resolution: ContentReportResolution | null;
  resolution_note: string | null;
  created_at: string;
  resolved_at: string | null;
}

function mapSnapshot(snap: SnapshotWire | null): ContentReportSnapshot | null {
  if (!snap) return null;
  return {
    ownerId: snap.owner_id,
    body: snap.body,
    imageUrls: snap.image_urls,
    status: snap.status,
    username: snap.username,
    displayName: snap.display_name,
  };
}

function mapReport(w: ReportWire): ContentReport {
  return {
    id: w.id,
    targetType: w.target_type,
    targetId: w.target_id,
    targetSnapshot: mapSnapshot(w.target_snapshot),
    targetMissing: w.target_missing,
    userId: w.user_id,
    username: w.username,
    displayName: w.display_name,
    reasonCode: w.reason_code,
    note: w.note,
    reporterEvidence: (w.reporter_evidence ?? []).map((img) => ({
      url: img.url,
      providerFileId: img.provider_file_id,
    })),
    status: w.status,
    resolution: w.resolution,
    resolutionNote: w.resolution_note,
    createdAt: w.created_at,
    resolvedAt: w.resolved_at,
  };
}

export async function listContentReportsRequest(
  params: { status?: ContentReportStatus; limit?: number } = {},
  signal?: AbortSignal,
): Promise<ContentReport[]> {
  const res = await client.get<{
    success: true;
    data: ReportWire[];
    meta: { limit: number; next_cursor: string | null; has_more: boolean };
  }>('/admin/content-reports', {
    params: { limit: 50, ...params },
    signal,
  });
  return res.data.data.map(mapReport);
}

export async function resolveContentReportRequest(
  id: string,
  body: { resolution: ContentReportResolution; note?: string | null },
): Promise<void> {
  await client.post(`/admin/content-reports/${id}/resolve`, body);
}

export const CONTENT_REPORT_REASON_LABEL: Record<string, string> = {
  inappropriate: 'Tidak pantas',
  sexual: 'Konten seksual',
  harassment: 'Pelecehan atau perundungan',
  hate_speech: 'Ujaran kebencian',
  spam: 'Spam',
  other: 'Lainnya',
};

export const CONTENT_REPORT_TARGET_LABEL: Record<ContentReportTarget, string> = {
  comment: 'Komentar kata',
  place_comment: 'Komentar wisata',
  event_comment: 'Komentar acara',
  karya_comment: 'Komentar karya',
  usaha_comment: 'Komentar usaha',
  cuisine_comment: 'Komentar kuliner',
  photo_comment: 'Komentar foto',
  article_comment: 'Komentar artikel',
  discussion: 'Diskusi',
  chat_message: 'Pesan chat',
  user: 'Profil',
  voice_participant: 'Peserta voice',
};
