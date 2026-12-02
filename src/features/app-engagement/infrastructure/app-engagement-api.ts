import { client } from '@/shared/api/client';
import type { ApiOkEnvelope } from '@/shared/api/types';
import type { TopUserSort, TopUsersReport } from '../domain/app-engagement';

export interface EngagementStatsWire {
  days: number;
  daily: {
    date_wib: string;
    dau: number;
    sessions: number;
    total_duration_sec: number;
    avg_session_duration_sec: number;
  }[];
  summary: {
    avg_dau: number;
    total_sessions: number;
    avg_session_duration_sec: number;
    login_session_share: number;
  };
  retention: { d1: number; d7: number; d30: number };
  peaks: { hour_wib: number; sessions: number }[];
}

export async function getAppEngagementStats(days: number, signal?: AbortSignal): Promise<EngagementStatsWire> {
  const res = await client.get<ApiOkEnvelope<EngagementStatsWire>>('/admin/app-engagement/stats', {
    params: { days },
    signal,
  });
  return res.data.data;
}

export async function getAppEngagementTopUsers(
  params: { days: number; sort: TopUserSort; limit: number },
  signal?: AbortSignal,
): Promise<TopUsersReport> {
  const res = await client.get<ApiOkEnvelope<TopUsersReport>>('/admin/app-engagement/top-users', {
    params,
    signal,
  });
  return res.data.data;
}