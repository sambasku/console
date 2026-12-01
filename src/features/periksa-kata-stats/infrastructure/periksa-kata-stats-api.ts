import { client } from '@/shared/api/client';
import type { ApiOkEnvelope } from '@/shared/api/types';
import type { PeriksaKataStatsDays, PeriksaKataStatsWire } from '../domain/periksa-kata-stats';

export async function getPeriksaKataStats(
  days: PeriksaKataStatsDays,
  signal?: AbortSignal,
): Promise<PeriksaKataStatsWire> {
  const res = await client.get<ApiOkEnvelope<PeriksaKataStatsWire>>('/admin/periksa-kata/stats', {
    params: { days },
    signal,
  });
  return res.data.data;
}