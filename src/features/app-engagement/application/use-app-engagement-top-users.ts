import { useQuery } from '@tanstack/react-query';

import type { TopUserSort } from '../domain/app-engagement';
import { getAppEngagementTopUsers } from '../infrastructure/app-engagement-api';

export function useAppEngagementTopUsers(days: number, sort: TopUserSort, limit = 25) {
  return useQuery({
    queryKey: ['app-engagement', 'top-users', days, sort, limit],
    queryFn: ({ signal }) => getAppEngagementTopUsers({ days, sort, limit }, signal),
    staleTime: 5 * 60_000,
  });
}