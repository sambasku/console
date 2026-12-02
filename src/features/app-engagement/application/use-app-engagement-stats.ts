import { useQuery } from '@tanstack/react-query';

import { getAppEngagementStats } from '../infrastructure/app-engagement-api';

export function useAppEngagementStats(days: number) {
  return useQuery({
    queryKey: ['app-engagement', 'stats', days],
    queryFn: ({ signal }) => getAppEngagementStats(days, signal),
    staleTime: 5 * 60_000,
  });
}