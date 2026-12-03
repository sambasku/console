import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  listContentReportsRequest,
  resolveContentReportRequest,
  type ContentReportResolution,
  type ContentReportStatus,
} from '../infrastructure/content-report-api';

export function useContentReports(params: { status?: ContentReportStatus }) {
  return useQuery({
    queryKey: ['content-reports', params],
    queryFn: ({ signal }) => listContentReportsRequest(params, signal),
    staleTime: 15_000,
  });
}

/** Badge sidebar: jumlah laporan open. */
export function useOpenContentReportCount() {
  return useQuery({
    queryKey: ['content-reports', { status: 'open' }, 'count'],
    queryFn: async ({ signal }) => {
      const items = await listContentReportsRequest({ status: 'open', limit: 50 }, signal);
      return items.length;
    },
    staleTime: 30_000,
    refetchInterval: 60_000,
  });
}

export function useResolveContentReport() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (params: {
      id: string;
      resolution: ContentReportResolution;
      note?: string | null;
    }) => {
      const { id, ...body } = params;
      return resolveContentReportRequest(id, body);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['content-reports'] });
    },
  });
}
