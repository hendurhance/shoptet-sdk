import type { Address, Currency, ImageCutInfo } from './common.js';

// ── Eshop Info Response ─────────────────────────────────────────
export interface EshopInfo {
  contactInformation: EshopContactInfo;
  billingInformation?: EshopBillingInfo | null;
  settings?: EshopSettings | null;
  urls?: Record<string, string> | null;
  currencies?: Currency[] | null;
  paymentMethods?: PaymentMethodInfo[] | null;
  shippingMethods?: ShippingMethodInfo[] | null;
  imageCuts?: ImageCutInfo[] | null;
  orderStatuses?: OrderStatusInfo[] | null;
}

export interface EshopContactInfo {
  eshopName: string;
  url: string;
  companyId?: string | null;
  email?: string | null;
  phone?: string | null;
}

export interface EshopBillingInfo extends Address {
  eshopName?: string | null;
}

export interface EshopSettings {
  defaultCurrencyCode?: string;
  defaultLanguageCode?: string;
  catalogueType?: string;
  vatPayer?: boolean;
  vatMode?: string;
  billingCountryCode?: string;
  pricePrecisionDecimals?: number;
  negativeStockAmount?: string;
  maxProductImagesCount?: number;
}

export interface PaymentMethodInfo {
  guid: string;
  name: string;
  priority?: number;
  visible?: boolean;
}

export interface ShippingMethodInfo {
  guid: string;
  name: string;
  priority?: number;
  visible?: boolean;
}

export interface OrderStatusInfo {
  id: number;
  name: string;
  markAsPaid?: boolean;
}

// ── Query Params ────────────────────────────────────────────────
export type EshopInfoInclude =
  | 'paymentMethods'
  | 'shippingMethods'
  | 'imageCuts'
  | 'currencies'
  | 'orderStatuses'
  | 'urls'
  | 'billingInformation'
  | 'settings';

export interface EshopInfoParams {
  include?: EshopInfoInclude[];
  language?: string;
}

// ── Eshop Design ────────────────────────────────────────────────
export interface EshopDesign {
  templateName?: string;
  templateId?: number;
  [key: string]: unknown;
}

// ── Eshop Document Settings ─────────────────────────────────────
export interface EshopDocumentSettings {
  [key: string]: unknown;
}

// ── Eshop Customer Fields ───────────────────────────────────────
export interface EshopCustomerFields {
  [key: string]: unknown;
}
