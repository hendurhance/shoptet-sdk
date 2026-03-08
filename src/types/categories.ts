import type { PaginationParams } from './common.js';
import type { CategorySorting } from './enums.js';

// ── Category ────────────────────────────────────────────────────
export interface Category {
  guid: string;
  name: string;
  parentGuid?: string | null;
  creationTime?: string;
  changeTime?: string | null;
  sorting?: CategorySorting | string;
  visible?: boolean;
  image?: string | null;
  description?: string | null;
  metaDescription?: string | null;
  url?: string | null;
  [key: string]: unknown;
}

// ── Query Params ────────────────────────────────────────────────
export type CategoryInclude =
  | 'description'
  | 'metaDescription'
  | 'image';

export interface CategoryListParams extends PaginationParams {
  include?: CategoryInclude[];
  language?: string;
}

export interface CategoryDetailParams {
  include?: CategoryInclude[];
  language?: string;
}

// ── Request Bodies ──────────────────────────────────────────────
export interface CreateCategoryData {
  data: {
    name: string;
    parentGuid?: string | null;
    sorting?: CategorySorting | string;
    visible?: boolean;
    description?: string;
    metaDescription?: string;
    [key: string]: unknown;
  };
}

export interface UpdateCategoryData {
  data: {
    name?: string;
    parentGuid?: string | null;
    sorting?: CategorySorting | string;
    visible?: boolean;
    description?: string;
    metaDescription?: string;
    [key: string]: unknown;
  };
}

export interface BatchUpdateCategoryData {
  data: Array<{
    guid: string;
    [key: string]: unknown;
  }>;
}
