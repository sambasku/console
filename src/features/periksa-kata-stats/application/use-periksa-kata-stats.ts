import { useQuery } from '@tanstack/react-query';
import type { PeriksaKataStatsDays } from '../domain/periksa-kata-stats';
import { getPeriksaKataStats } from '../infrastructure/periksa-kata-stats-api';

export function usePeriksaKataStats(days: PeriksaKataStatsDays) {
  return useQuery({
    queryKey: ['periksa-kata-stats', days],
    queryFn: ({ signal }) => getPeriksaKataStats(days, signal),
  });
}