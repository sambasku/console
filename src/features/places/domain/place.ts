import type { ContentLinkRef } from '@/shared/components/related-links-field';

/** Id slug di tabel `place_categories`. */
export type PlaceCategory = string;
export type PlaceType =
  | 'sejarah'
  | 'alam'
  | 'religi'
  | 'tirta'
  | 'agro'
  | 'bahari'
  | 'budaya';
export type PlaceStatus = 'draft' | 'published' | 'archived';

export interface PlaceSource {
  name: string;
  type: string;
  address: string;
  license: string | null;
  licenseUrl: string | null;
}

export interface PlaceImageAttribution {
  name: string;
  provider?: string;
  url?: string | null;
  license?: string | null;
  licenseUrl?: string | null;
  source?: string | null;
  authorId?: string | null;
}

export interface PlaceImage {
  id: string;
  url: string;
  isMain: boolean;
  sortOrder: number;
  attribution: PlaceImageAttribution | null;
}

export type PlaceRelation = ContentLinkRef;

export interface Place {
  id: string;
  slug: string;
  name: string;
  category: PlaceCategory;
  type: PlaceType | null;
  lat: number | null;
  lng: number | null;
  mapsUrl: string | null;
  shortDescription: string;
  regionId: string | null;
  villageId: string | null;
  hours: string | null;
  contact: string | null;
  authorId: string | null;
  sources: PlaceSource[];
  related: PlaceRelation[];
  /** Nama sehari-hari untuk search (#451). */
  alternativeNames: string[];
  images: PlaceImage[];
  status: PlaceStatus;
  createdAt: number;
  updatedAt: number | null;
}
