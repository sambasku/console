export type StickerVisibility = 'public' | 'private';

export interface Sticker {
  id: string;
  image_url: string;
  play_once: boolean;
  sort_order: number;
  is_active: boolean;
  category_slug: string | null;
  display_name: string | null;
  visibility: StickerVisibility;
  /** null = stiker resmi katalog. */
  owner_user_id: string | null;
  source_sticker_id: string | null;
  is_custom: boolean;
}

export interface StickerInput {
  id: string;
  image_url: string;
  play_once?: boolean;
  sort_order?: number;
  is_active?: boolean;
  category_slug?: string | null;
}

export type StickerPatch = Partial<Omit<StickerInput, 'id'>>;
