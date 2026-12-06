/**
 * Domain types Tutur Adat (console) - kontrak wire API:
 * - /api/v1/admin/tutur-adat/*
 * - /api/v1/tutur-adat/*
 */

export type EntryStatus = 'draft' | 'published' | 'archived';
export type ContributionStatus = 'pending' | 'needs_revision' | 'approved' | 'rejected';
export type ReportStatus = 'open' | 'resolved' | 'dismissed';
export type ReportTargetType = 'entry' | 'comment';

export interface CursorPage<T> {
  items: T[];
  next_cursor: string | null;
  has_more: boolean;
}

export interface TuturAdatPayload {
  title: string;
  body_md: string;
  category_id: string;
  tags: string[];
}

export interface EntryAuthorRef {
  user_id: string | null;
  username: string | null;
  display_name: string | null;
  avatar_url: string | null;
  is_verifier: boolean;
}

export interface AdminEntryListItem {
  id: string;
  slug: string;
  title: string;
  category_id: string;
  category: { id: string; name: string } | null;
  tags: string[];
  author: EntryAuthorRef;
  status: EntryStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string | null;
}

export interface AdminEntryDetail extends AdminEntryListItem {
  body_md: string;
  clap_total?: number;
  my_clap_count?: number | null;
}

/** Snapshot entri sebelum perubahan (admin riwayat). */
export interface TuturAdatEntryRevision {
  id: string;
  entry_id: string;
  editor_id: string;
  editor_username: string | null;
  contribution_id: string | null;
  title: string;
  body_md: string;
  category_id: string;
  tags: string[];
  change_note: string | null;
  created_at: string;
}

export interface TuturAdatContribution {
  id: string;
  kind: 'new' | 'edit';
  entry_id: string | null;
  entry_slug: string | null;
  entry_title: string | null;
  payload: TuturAdatPayload;
  status: ContributionStatus;
  result_entry_id: string | null;
  revision_note: string | null;
  reject_reason_code: string | null;
  reject_reason_text: string | null;
  created_at: string;
  updated_at: string | null;
  reviewed_at: string | null;
  user: {
    user_id: string;
    username: string | null;
    display_name: string | null;
  };
}

export interface TuturAdatReportListItem {
  id: string;
  target_type: ReportTargetType;
  target_id: string;
  user_id: string;
  username: string | null;
  reason_code: string;
  note: string | null;
  status: ReportStatus;
  resolution: 'dismissed' | 'taken_down' | null;
  created_at: string;
}

export interface TuturAdatCategoryItem {
  id: string;
  name: string;
  status: string;
  sort_order: number;
}

export interface ListAdminEntriesParams {
  status?: EntryStatus;
  category_id?: string;
  q?: string;
  cursor?: string;
  limit?: number;
}

export interface ListAdminContributionsParams {
  status?: ContributionStatus;
  cursor?: string;
  limit?: number;
}

export interface ListAdminReportsParams {
  status?: ReportStatus;
  cursor?: string;
  limit?: number;
}

export const CONTRIBUTION_STATUS_LABEL: Record<ContributionStatus, string> = {
  pending: 'Menunggu',
  needs_revision: 'Perlu revisi',
  approved: 'Disetujui',
  rejected: 'Ditolak',
};
export const CONTRIBUTION_STATUS_COLOR: Record<ContributionStatus, string> = {
  pending: 'gold',
  needs_revision: 'orange',
  approved: 'green',
  rejected: 'red',
};
export const ENTRY_STATUS_LABEL: Record<EntryStatus, string> = {
  draft: 'Draft',
  published: 'Tayang',
  archived: 'Diarsipkan',
};
export const ENTRY_STATUS_COLOR: Record<EntryStatus, string> = {
  draft: 'default',
  published: 'green',
  archived: 'red',
};
export const REPORT_STATUS_LABEL: Record<ReportStatus, string> = {
  open: 'Terbuka',
  resolved: 'Selesai',
  dismissed: 'Diabaikan',
};
export const REPORT_STATUS_COLOR: Record<ReportStatus, string> = {
  open: 'gold',
  resolved: 'green',
  dismissed: 'default',
};
export const REPORT_REASON_LABEL: Record<string, string> = {
  spam: 'Spam',
  abusive: 'Kasar / menyerang',
  misinformation: 'Informasi menyesatkan',
  copyright: 'Pelanggaran hak cipta',
  private_info: 'Info pribadi',
  irrelevant: 'Tidak relevan',
  other: 'Lainnya',
};
export const REPORT_TARGET_LABEL: Record<ReportTargetType, string> = {
  entry: 'Entri',
  comment: 'Komentar',
};
