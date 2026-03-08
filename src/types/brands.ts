import type { PaginationParams } from './common.js';

// ── Brand ───────────────────────────────────────────────────────
export interface Brand {
  code: string;
  name: string;
  description?: string | null;
  indexName?: string | null;
  image?: string | null;
  url?: string | null;
  [key: string]: unknown;
}

// ── Query Params ────────────────────────────────────────────────
export interface BrandListParams extends PaginationParams {
  language?: string;
}

// ── Request Bodies ──────────────────────────────────────────────
export interface CreateBrandData {
  data: {
    name: string;
    description?: string;
    indexName?: string;
    [key: string]: unknown;
  };
}

export interface UpdateBrandData {
  data: {
    name?: string;
    description?: string;
    indexName?: string;
    [key: string]: unknown;
  };
}

export interface BatchCreateBrandsData {
  data: Array<{
    name: string;
    description?: string;
    indexName?: string;
    [key: string]: unknown;
  }>;
}
