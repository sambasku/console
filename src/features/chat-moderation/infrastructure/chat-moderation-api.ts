import { client } from '@/shared/api/client';
import type { ApiCursorPageEnvelope, CursorPage } from '@/shared/api/types';
import type { DeletedChatMessage, PublicChatMessage } from '../domain/chat-moderation';

const PAGE_LIMIT = 20;

export async function listDeletedChatMessagesRequest(
  cursor: string | undefined,
  abort?: AbortSignal,
): Promise<CursorPage<DeletedChatMessage>> {
  const res = await client.get<ApiCursorPageEnvelope<DeletedChatMessage>>('/admin/chat/messages/deleted', {
    params: { limit: PAGE_LIMIT, cursor },
    signal: abort,
  });
  return { data: res.data.data, meta: res.data.meta };
}

interface ChatPublicListEnvelope {
  success: true;
  data: { items: PublicChatMessage[]; has_more: boolean };
}

export interface PublicChatListCursor {
  before_created_at: string;
  before_id: string;
}

export interface PublicChatListPage {
  items: PublicChatMessage[];
  hasMore: boolean;
  nextCursor?: PublicChatListCursor;
}

export async function listPublicChatMessagesRequest(
  cursor: PublicChatListCursor | undefined,
  abort?: AbortSignal,
): Promise<PublicChatListPage> {
  const res = await client.get<ChatPublicListEnvelope>('/chat/messages', {
    params: {
      limit: PAGE_LIMIT,
      before_created_at: cursor?.before_created_at,
      before_id: cursor?.before_id,
    },
    signal: abort,
  });

  const items = res.data.data.items;
  const hasMore = res.data.data.has_more;
  const last = items[items.length - 1];
  const nextCursor =
    hasMore && last
      ? { before_created_at: last.created_at, before_id: last.id }
      : undefined;

  return { items, hasMore, nextCursor };
}
