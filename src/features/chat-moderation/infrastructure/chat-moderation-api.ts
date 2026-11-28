import { client } from '@/shared/api/client';
import type { ApiCursorPageEnvelope, CursorPage } from '@/shared/api/types';
import type { DeletedChatMessage } from '../domain/chat-moderation';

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
