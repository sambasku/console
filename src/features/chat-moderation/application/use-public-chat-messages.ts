import { useInfiniteQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import type { ApiError } from '@/shared/api/error';
import type { PublicChatMessage } from '../domain/chat-moderation';
import {
  listPublicChatMessagesRequest,
  type PublicChatListCursor,
} from '../infrastructure/chat-moderation-api';

export function usePublicChatMessages(enabled: boolean) {
  const query = useInfiniteQuery<
    { items: PublicChatMessage[]; hasMore: boolean; nextCursor?: PublicChatListCursor },
    ApiError
  >({
    queryKey: ['chat-moderation', 'public'],
    queryFn: ({ pageParam, signal }) =>
      listPublicChatMessagesRequest(pageParam as PublicChatListCursor | undefined, signal),
    initialPageParam: undefined as PublicChatListCursor | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    enabled,
    staleTime: 0,
  });

  const items = useMemo(() => query.data?.pages.flatMap((page) => page.items) ?? [], [query.data]);

  return {
    items,
    hasMore: Boolean(query.hasNextPage),
    loadMore: query.fetchNextPage,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isFetchingNextPage: query.isFetchingNextPage,
    isError: query.isError,
    error: query.error ?? null,
    refetch: query.refetch,
  };
}
