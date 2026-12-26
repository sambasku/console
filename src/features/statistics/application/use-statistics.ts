import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createCategoryRequest,
  createProviderRequest,
  deleteCategoryRequest,
  getStatisticViewsReportRequest,
  createStatisticRequest,
  listCategoriesRequest,
  listProvidersRequest,
  listStatisticsRequest,
  setStatisticEnabledRequest,
  updateCategoryRequest,
  updateProviderRequest,
  updateStatisticRequest,
} from '../infrastructure/statistics-api';

const PROVIDERS_KEY = ['statistics', 'providers'] as const;
const CATEGORIES_KEY = ['statistics', 'categories'] as const;
const STATISTICS_KEY = ['statistics', 'masters'] as const;

export function useStatisticsProviders(enabled = true) {
  return useQuery({
    queryKey: PROVIDERS_KEY,
    queryFn: ({ signal }) => listProvidersRequest(signal),
    enabled,
    staleTime: 30_000,
  });
}

export function useStatisticCategories(enabled = true) {
  return useQuery({
    queryKey: CATEGORIES_KEY,
    queryFn: ({ signal }) => listCategoriesRequest(signal),
    enabled,
    staleTime: 30_000,
  });
}

export function useStatisticsMasters(enabled = true) {
  return useQuery({
    queryKey: STATISTICS_KEY,
    queryFn: ({ signal }) => listStatisticsRequest(signal),
    enabled,
    staleTime: 30_000,
  });
}

export function useCreateCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createCategoryRequest,
    onSuccess: () => void qc.invalidateQueries({ queryKey: CATEGORIES_KEY }),
  });
}

export function useUpdateCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      ...body
    }: { id: string } & Parameters<typeof updateCategoryRequest>[1]) =>
      updateCategoryRequest(id, body),
    onSuccess: () => void qc.invalidateQueries({ queryKey: CATEGORIES_KEY }),
  });
}

export function useDeleteCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteCategoryRequest,
    onSuccess: () => void qc.invalidateQueries({ queryKey: CATEGORIES_KEY }),
  });
}

export function useCreateProvider() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createProviderRequest,
    onSuccess: () => void qc.invalidateQueries({ queryKey: PROVIDERS_KEY }),
  });
}

export function useUpdateProvider() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      ...body
    }: {
      id: string;
      name?: string;
      url?: string;
      logo_url?: string | null;
      description?: string | null;
    }) => updateProviderRequest(id, body),
    onSuccess: () => void qc.invalidateQueries({ queryKey: PROVIDERS_KEY }),
  });
}

export function useCreateStatistic() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createStatisticRequest,
    onSuccess: () => void qc.invalidateQueries({ queryKey: STATISTICS_KEY }),
  });
}

export function useUpdateStatistic() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      ...body
    }: { id: string } & Parameters<typeof updateStatisticRequest>[1]) =>
      updateStatisticRequest(id, body),
    onSuccess: () => void qc.invalidateQueries({ queryKey: STATISTICS_KEY }),
  });
}

export function useSetStatisticEnabled() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, enabled }: { id: string; enabled: boolean }) =>
      setStatisticEnabledRequest(id, enabled),
    onSuccess: () => void qc.invalidateQueries({ queryKey: STATISTICS_KEY }),
  });
}

export function useStatisticViewsReport(days: number) {
  return useQuery({
    queryKey: ['statistics', 'views', 'report', days],
    queryFn: ({ signal }) => getStatisticViewsReportRequest(days, signal),
    staleTime: 60_000,
  });
}
