import type { PaginationParams } from './common.js';

// ── Stock ───────────────────────────────────────────────────────
export interface Stock {
  id: number;
  name: string;
  [key: string]: unknown;
}

export interface StockMovement {
  code: string;
  amount: string;
  purchasePrice?: string | null;
  note?: string | null;
  creationTime: string;
  [key: string]: unknown;
}

export interface StockSupply {
  code: string;
  amount: string;
  [key: string]: unknown;
}

// ── Query Params ────────────────────────────────────────────────
export interface StockMovementsParams extends PaginationParams {
  code?: string;
  productCode?: string;
  creationTimeFrom?: string;
  creationTimeTo?: string;
  language?: string;
}

export interface StockSuppliesParams extends PaginationParams {
  language?: string;
}

// ── Request Bodies ──────────────────────────────────────────────
export interface UpdateStockQuantityData {
  data: Array<{
    code: string;
    amount: string;
    purchasePrice?: string;
    note?: string;
  }>;
}
