export type StatisticChartType = 'line' | 'bar_vertical' | 'bar_horizontal' | 'pie';

export type StatisticGeoScope = 'kabupaten' | 'kecamatan' | 'desa';

export type StatisticOutputKind =
  | 'chart'
  | 'table'
  | 'image'
  | 'url'
  | 'text'
  | 'markdown';

export interface DataProviderItem {
  id: string;
  name: string;
  url: string;
  logoUrl: string | null;
  description: string | null;
  createdAt: number;
  updatedAt: number | null;
}

export interface StatisticCategoryItem {
  id: string;
  slug: string;
  label: string;
  sortOrder: number;
  createdAt: number;
  updatedAt: number | null;
}

export interface DataStatisticItem {
  id: string;
  slug: string;
  providerId: string;
  categoryId: string | null;
  enabled: boolean;
  geoScope: StatisticGeoScope;
  outputKind: StatisticOutputKind;
  chartType: StatisticChartType;
  mapVersion: number;
  sourceAdapter: string;
  sourceUrl: string;
  sourcePageUrl: string;
  rowsPath: string;
  metadataTitle: string;
  titleTemplate: string;
  astJson: string;
  createdAt: number;
  updatedAt: number | null;
  provider: {
    name: string;
    url: string;
    logoUrl: string | null;
    description: string | null;
  };
}
