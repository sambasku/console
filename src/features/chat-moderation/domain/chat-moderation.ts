/** Bentuk wire `GET /admin/chat/messages/deleted` (satu baris salinan moderasi). */

export type ChatMessageKind = 'text' | 'sticker' | 'voice_note' | 'system';

export interface DeletedChatMessage {
  message_id: string;
  user_id: string;
  username: string | null;
  display_name: string | null;
  kind: ChatMessageKind;
  body: string | null;
  sticker_id: string | null;
  revisions: Array<{ body: string; editor_id: string; created_at: string }>;
  message_created_at: string;
  deleted_at: string;
  deleted_by: string;
  deleted_by_username: string | null;
  deletion_reason: string | null;
  snapshot_at: string;
}

/** Bentuk wire `GET /chat/messages` untuk preview riwayat chat publik. */
export interface PublicChatMessage {
  id: string;
  channel: string;
  user_id: string;
  username: string | null;
  display_name: string | null;
  kind: ChatMessageKind;
  body: string | null;
  sticker_id: string | null;
  audio_url: string | null;
  duration_ms: number | null;
  reply_to_id: string | null;
  reply_snippet: string | null;
  reply_username: string | null;
  edited_at: string | null;
  deleted_at: string | null;
  created_at: string;
}

export const KIND_LABELS: Record<ChatMessageKind, string> = {
  text: 'Teks',
  sticker: 'Stiker',
  voice_note: 'Voice note',
  system: 'Sistem',
};

export const REASON_LABELS: Record<string, string> = {
  author: 'Oleh penulis',
  moderation: 'Moderasi',
};

/** Isi tampilan untuk pesan tanpa body (stiker, voice note). */
export function describeMessageContent(item: DeletedChatMessage): string {
  if (item.kind === 'sticker') return `[stiker ${item.sticker_id ?? '-'}]`;
  if (item.kind === 'voice_note') return '[voice note]';
  return item.body ?? '-';
}

export function describePublicMessageContent(item: PublicChatMessage): string {
  if (item.kind === 'sticker') return `[stiker ${item.sticker_id ?? '-'}]`;
  if (item.kind === 'voice_note') return '[voice note]';
  return item.body ?? '-';
}
