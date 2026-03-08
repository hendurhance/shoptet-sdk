import type { Image, PaginationParams, Price } from './common.js';
import type { ProductType, ProductVisibility } from './enums.js';

// ── Product ─────────────────────────────────────────────────────
export interface Product {
  guid: string;
  type: ProductType | string;
  name: string;
  creationTime: string;
  changeTime?: string | null;
  visibility: ProductVisibility | string;
  defaultCategory?: ProductCategory | null;
  url?: string | null;
  supplier?: string | null;
  brand?: ProductBrand | null;
  code?: string | null;
  ean?: string | null;
  isbn?: string | null;
  internalNote?: string | null;
  weight?: string | null;
  minStockSupply?: string | null;
  unit?: string | null;
  voteAverageScore?: string | null;
  voteCount?: number | null;
  shortDescription?: string | null;
  description?: string | null;
  metaDescription?: string | null;
  warrantyDescription?: string | null;
  availability?: ProductAvailabilityInfo | null;
  mainImage?: Image | null;
  images?: Image[] | null;
  variants?: ProductVariant[] | null;
  filteringParameters?: ProductFilteringParameter[] | null;
  surchargeParameters?: ProductSurchargeParameter[] | null;
  flags?: ProductFlag[] | null;
  categories?: ProductCategory[] | null;
  prices?: ProductPrices | null;
  [key: string]: unknown;
}

export interface ProductBrand {
  code: string;
  name?: string;
}

export interface ProductCategory {
  guid: string;
  name?: string;
}

export interface ProductAvailabilityInfo {
  id?: number;
  name?: string;
  color?: string | null;
}

export interface ProductVariant {
  code: string;
  name?: string | null;
  visible?: boolean;
  image?: string | null;
  isProductDefaultImage?: boolean;
  price?: Price | null;
  stock?: ProductStock | null;
  parameters?: ProductVariantParameter[] | null;
  ean?: string | null;
  weight?: string | null;
  [key: string]: unknown;
}

export interface ProductStock {
  amount?: string;
  minStockSupply?: string | null;
}

export interface ProductVariantParameter {
  code: string;
  name?: string;
  value?: string;
  valueIndex?: string;
}

export interface ProductFilteringParameter {
  code: string;
  name?: string;
  values?: ProductFilteringParameterValue[];
}

export interface ProductFilteringParameterValue {
  valueIndex: string;
  name?: string;
}

export interface ProductSurchargeParameter {
  code: string;
  name?: string;
  values?: ProductSurchargeParameterValue[];
}

export interface ProductSurchargeParameterValue {
  valueIndex: string;
  name?: string;
  price?: Price | null;
}

export interface ProductFlag {
  code: string;
  title?: string | null;
  dateFrom?: string | null;
  dateTo?: string | null;
}

export interface ProductPrices {
  price?: Price | null;
  commonPrice?: Price | null;
  pricelists?: ProductPricelistPrice[] | null;
}

export interface ProductPricelistPrice {
  id: number;
  price?: Price | null;
}

// ── Query Params ────────────────────────────────────────────────
export type ProductInclude =
  | 'images'
  | 'variants'
  | 'filteringParameters'
  | 'surchargeParameters'
  | 'flags'
  | 'categories'
  | 'allCategories'
  | 'prices'
  | 'defaultCategory'
  | 'brand'
  | 'availability'
  | 'shortDescription'
  | 'description'
  | 'metaDescription'
  | 'warrantyDescription'
  | 'internalNote'
  | 'relatedFiles';

export interface ProductListParams extends PaginationParams {
  creationTimeFrom?: string;
  creationTimeTo?: string;
  categoryGuid?: string;
  brandCode?: string;
  visibility?: ProductVisibility;
  type?: ProductType;
  supplierCode?: string;
  flagCode?: string;
  include?: ProductInclude[];
  language?: string;
}

export interface ProductDetailParams {
  include?: ProductInclude[];
  language?: string;
}

export interface ProductSnapshotParams {
  creationTimeFrom?: string;
  creationTimeTo?: string;
  include?: ProductInclude[];
  language?: string;
}

export interface ProductChangesParams extends PaginationParams {
  changeType?: 'edit' | 'delete';
  from?: string;
  language?: string;
}

// ── Request Bodies ──────────────────────────────────────────────
export interface CreateProductData {
  data: {
    name: string;
    type?: ProductType | string;
    visibility?: ProductVisibility | string;
    code?: string;
    ean?: string;
    isbn?: string;
    internalNote?: string;
    weight?: string;
    shortDescription?: string;
    description?: string;
    metaDescription?: string;
    brand?: { code: string };
    defaultCategory?: { guid: string };
    availability?: { id: number };
    vatRate?: string;
    priceWithVat?: string;
    priceWithoutVat?: string;
    variants?: CreateProductVariantData[];
    [key: string]: unknown;
  };
}

export interface CreateProductVariantData {
  code: string;
  name?: string;
  visible?: boolean;
  ean?: string;
  weight?: string;
  priceWithVat?: string;
  priceWithoutVat?: string;
  parameters?: Array<{ code: string; valueIndex: string }>;
  [key: string]: unknown;
}

export interface UpdateProductData {
  data: {
    name?: string;
    visibility?: ProductVisibility | string;
    code?: string;
    ean?: string;
    isbn?: string;
    internalNote?: string;
    weight?: string;
    shortDescription?: string;
    description?: string;
    metaDescription?: string;
    brand?: { code: string } | null;
    defaultCategory?: { guid: string } | null;
    availability?: { id: number } | null;
    vatRate?: string;
    priceWithVat?: string;
    priceWithoutVat?: string;
    [key: string]: unknown;
  };
}

export interface BatchUpdateProductData {
  data: Array<{
    guid: string;
    [key: string]: unknown;
  }>;
}

// ── Product Changes ─────────────────────────────────────────────
export interface ProductChange {
  guid: string;
  changeType: 'edit' | 'delete';
  changeTime: string;
}

// ── Product Availability ────────────────────────────────────────
export interface ProductAvailability {
  id: number;
  name: string;
  color?: string | null;
  onOrder?: boolean;
  description?: string | null;
}

// ── Product Unit ────────────────────────────────────────────────
export interface ProductUnit {
  name: string;
}

// ── Product Warranty ────────────────────────────────────────────
export interface ProductWarranty {
  id: number;
  name: string;
  months?: number;
}
