export type StatisticChartType = 'line' | 'bar_vertical' | 'bar_horizontal' | 'pie';

export interface DataProviderItem {
  id: string;
  name: string;
  url: string;
  logoUrl: string | null;
  description: string | null;
  createdAt: number;
  updatedAt: number | null;
}

export interface DataStatisticItem {
  id: string;
  slug: string;
  providerId: string;
  enabled: boolean;
  chartType: StatisticChartType;
  mapVersion: number;
  sourceAdapter: string;
  sourceUrl: string;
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

/** Template paste ast_json map v1 (aliases kosong). */
export const DEFAULT_AST_JSON = `{
  "reshape": { "op": "identity" },
  "join": {
    "local": { "entity": "kecamatan", "field": "name" },
    "source": { "field": "uraian" },
    "normalize": ["nfc", "trim", "collapseSpace"],
    "aliases": []
  },
  "encoding": {
    "x": { "field": "tahun", "type": "year", "label": "Tahun" },
    "y": { "field": "jumlah", "type": "int", "label": "Jumlah", "unit": "Orang" },
    "series": { "field": "keterangan", "type": "string", "label": "Jenis kelamin" }
  }
}`;
