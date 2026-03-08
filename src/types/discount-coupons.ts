import type { PaginationParams } from './common.js';

// ── Discount Coupon ─────────────────────────────────────────────
export interface DiscountCoupon {
  code: string;
  templateGuid?: string | null;
  creationTime?: string;
  validUntil?: string | null;
  usageCount?: number;
  maxUsageCount?: number | null;
  discountPercent?: string | null;
  discountValue?: string | null;
  discountValueCurrencyCode?: string | null;
  freeShipping?: boolean;
  minOrderPrice?: string | null;
  minOrderPriceCurrencyCode?: string | null;
  [key: string]: unknown;
}

// ── Query Params ────────────────────────────────────────────────
export interface DiscountCouponListParams extends PaginationParams {
  templateGuid?: string;
  language?: string;
}

// ── Request Bodies ──────────────────────────────────────────────
export interface CreateDiscountCouponsData {
  data: Array<{
    code: string;
    validUntil?: string;
    maxUsageCount?: number;
    discountPercent?: string;
    discountValue?: string;
    discountValueCurrencyCode?: string;
    freeShipping?: boolean;
    minOrderPrice?: string;
    minOrderPriceCurrencyCode?: string;
    [key: string]: unknown;
  }>;
}

export interface BulkDeleteDiscountCouponsData {
  data: {
    codes: string[];
  };
}

// ── Discount Coupon Template ────────────────────────────────────
export interface DiscountCouponTemplate {
  guid: string;
  name: string;
  [key: string]: unknown;
}

export interface CreateDiscountCouponTemplateData {
  data: {
    name: string;
    [key: string]: unknown;
  };
}

export interface CreateDiscountCouponSetData {
  data: {
    templateGuid: string;
    count: number;
    prefix?: string;
    [key: string]: unknown;
  };
}

export interface UpdateDiscountCouponUsageData {
  data: {
    used: boolean;
  };
}
