import { useCursorList } from '@/shared/hooks/use-cursor-list';
import type { DeletedChatMessage } from '../domain/chat-moderation';
import { listDeletedChatMessagesRequest } from '../infrastructure/chat-moderation-api';

export function useDeletedChatMessages(enabled: boolean) {
  return useCursorList<DeletedChatMessage>({
    queryKey: ['chat-moderation', 'deleted'],
    fetcher: (cursor, signal) => listDeletedChatMessagesRequest(cursor, signal),
    enabled,
    staleTime: 0,
  });
}
