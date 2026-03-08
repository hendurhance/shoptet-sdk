import type { Address, PaginationParams } from './common.js';

// ── Customer ────────────────────────────────────────────────────
export interface Customer {
  guid: string;
  email?: string | null;
  creationTime: string;
  changeTime?: string | null;
  billingAddress?: Address | null;
  clientCode?: string | null;
  companyRegistration?: string | null;
  phone?: string | null;
  remark?: string | null;
  pricelistId?: number | null;
  disabledOrders?: boolean;
  group?: CustomerGroup | null;
  accounts?: CustomerAccount[] | null;
  deliveryAddresses?: CustomerDeliveryAddress[] | null;
  [key: string]: unknown;
}

export interface CustomerGroup {
  id: number;
  name: string;
}

export interface CustomerAccount {
  guid: string;
  email: string;
  creationTime: string;
  isActivated?: boolean;
  [key: string]: unknown;
}

export interface CustomerDeliveryAddress extends Address {
  guid: string;
}

// ── Query Params ────────────────────────────────────────────────
export type CustomerInclude =
  | 'accounts'
  | 'deliveryAddresses'
  | 'remarks';

export interface CustomerListParams extends PaginationParams {
  creationTimeFrom?: string;
  creationTimeTo?: string;
  email?: string;
  companyId?: string;
  include?: CustomerInclude[];
  language?: string;
}

export interface CustomerDetailParams {
  include?: CustomerInclude[];
  language?: string;
}

export interface CustomerChangesParams extends PaginationParams {
  changeType?: 'edit' | 'delete';
  from?: string;
  language?: string;
}

export interface CustomerSnapshotParams {
  language?: string;
}

// ── Request Bodies ──────────────────────────────────────────────
export interface CreateCustomerData {
  data: {
    email?: string;
    billingAddress?: Address;
    phone?: string;
    remark?: string;
    pricelistId?: number | null;
    clientCode?: string;
    group?: { id: number };
    [key: string]: unknown;
  };
}

export interface UpdateCustomerData {
  data: {
    email?: string;
    billingAddress?: Partial<Address>;
    phone?: string;
    remark?: string;
    pricelistId?: number | null;
    clientCode?: string;
    group?: { id: number } | null;
    [key: string]: unknown;
  };
}

// ── Customer Changes ────────────────────────────────────────────
export interface CustomerChange {
  guid: string;
  changeType: 'edit' | 'delete';
  changeTime: string;
}

// ── Customer Regions ────────────────────────────────────────────
export interface CustomerRegion {
  name: string;
  shortcut?: string;
  countryCode?: string;
}

// ── Customer Remark ─────────────────────────────────────────────
export interface CustomerRemark {
  id: number;
  remark: string;
  creationTime: string;
  [key: string]: unknown;
}

export interface CreateCustomerRemarkData {
  data: {
    remark: string;
  };
}

export interface UpdateCustomerRemarkData {
  data: {
    remark: string;
  };
}

// ── Customer Delivery Address ───────────────────────────────────
export interface CreateCustomerDeliveryAddressData {
  data: Address;
}

export interface UpdateCustomerDeliveryAddressData {
  data: Partial<Address>;
}

// ── Customer Account ────────────────────────────────────────────
export interface CreateCustomerAccountData {
  data: {
    email: string;
    [key: string]: unknown;
  };
}

export interface UpdateCustomerAccountData {
  data: {
    email?: string;
    [key: string]: unknown;
  };
}
