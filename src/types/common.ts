import type { ShoptetApiError } from '../errors/index.js';

// ── API Response Envelope ───────────────────────────────────────
export interface ShoptetResponse<T> {
  data: T | null;
  errors: ShoptetApiError[] | null;
}

// ── Pagination ──────────────────────────────────────────────────
export interface PaginationInfo {
  totalCount: number;
  page: number;
  pageCount: number;
  itemsOnPage: number;
  itemsPerPage: number;
}

export interface PaginatedData<T> {
  paginator: PaginationInfo;
  [key: string]: unknown;
  items?: T[];
}

export interface PaginationParams {
  page?: number;
  itemsPerPage?: number;
}

// ── Common Query Params ─────────────────────────────────────────
export interface LanguageParam {
  language?: string;
}

export interface IncludeParam {
  include?: string[];
}

export type BaseQueryParams = PaginationParams & LanguageParam & IncludeParam;

// ── Address ─────────────────────────────────────────────────────
export interface Address {
  company?: string | null;
  fullName?: string | null;
  street?: string | null;
  houseNumber?: string | null;
  city?: string | null;
  district?: string | null;
  additional?: string | null;
  zip?: string | null;
  countryCode?: string | null;
  regionName?: string | null;
  regionShortcut?: string | null;
  companyId?: string | null;
  vatId?: string | null;
  taxId?: string | null;
}

// ── Currency ────────────────────────────────────────────────────
export interface Currency {
  code: string;
  exchangeRate?: number | null;
  priority?: number;
  isDefault?: boolean;
  isVisible?: boolean;
  rounding?: string | null;
  minimalOrderValue?: string | null;
  priceDecimalPlaces?: number;
  bankAccount?: string | null;
  iban?: string | null;
  bic?: string | null;
}

// ── Price ───────────────────────────────────────────────────────
export interface Price {
  withVat: string;
  withoutVat: string;
  vatRate: string;
  currencyCode: string;
}

// ── Image ───────────────────────────────────────────────────────
export interface Image {
  name: string;
  description?: string | null;
  seoName?: string;
  cdnName?: string;
  priority?: number;
  changeTime?: string;
}

// ── Image Cut Info ──────────────────────────────────────────────
export interface ImageCutInfo {
  name: string;
  width: number;
  height: number;
  urlPath: string;
  cdnPath: string;
}

// ── Async Job ───────────────────────────────────────────────────
export interface AsyncJob {
  jobId: string;
  status?: string;
  resultUrl?: string | null;
}

// ── Logger Interface ────────────────────────────────────────────
export interface Logger {
  debug(message: string, ...args: unknown[]): void;
  info(message: string, ...args: unknown[]): void;
  warn(message: string, ...args: unknown[]): void;
  error(message: string, ...args: unknown[]): void;
}

/** No-op logger (default). */
export const nullLogger: Logger = {
  debug() {},
  info() {},
  warn() {},
  error() {},
};
