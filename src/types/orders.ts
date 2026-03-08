import type { Address, Image, PaginationParams, Price } from './common.js';
import type { OrderItemType } from './enums.js';

// ── Order ───────────────────────────────────────────────────────
export interface Order {
  code: string;
  externalCode?: string | null;
  creationTime: string;
  changeTime?: string | null;
  cashDeskOrder?: boolean;
  email?: string | null;
  phone?: string | null;
  billingAddress?: Address | null;
  deliveryAddress?: Address | null;
  currency?: OrderCurrency | null;
  price?: OrderPrice | null;
  status?: OrderStatus | null;
  paymentMethod?: OrderPaymentMethod | null;
  shipping?: OrderShipping | null;
  adminUrl?: string | null;
  customerGuid?: string | null;
  paid?: boolean;
  source?: OrderSource | null;
  items?: OrderItem[] | null;
  notes?: OrderNotes | null;
  images?: Image[] | null;
  shippingDetails?: OrderShippingDetails | null;
  [key: string]: unknown;
}

export interface OrderCurrency {
  code: string;
  exchangeRate?: number | null;
}

export interface OrderPrice {
  vat: string;
  toPay: string;
  currencyCode: string;
  withVat: string;
  withoutVat: string;
  exchangeRate?: number | null;
}

export interface OrderStatus {
  id: number;
  name?: string;
}

export interface OrderPaymentMethod {
  guid: string;
  name?: string;
}

export interface OrderShipping {
  guid: string;
  name?: string;
}

export interface OrderSource {
  id?: number;
  name?: string;
}

export interface OrderItem {
  id: number;
  productGuid?: string | null;
  code?: string | null;
  itemType: OrderItemType | string;
  name: string;
  variantName?: string | null;
  brand?: string | null;
  amount: string;
  amountUnit?: string | null;
  weight?: string | null;
  remark?: string | null;
  priceRatio?: string | null;
  additionalField?: string | null;
  itemPrice?: Price | null;
  buyPrice?: Price | null;
  recyclingFee?: Price | null;
  status?: OrderItemStatus | null;
  mainImage?: Image | null;
  supplierName?: string | null;
  [key: string]: unknown;
}

export interface OrderItemStatus {
  id: number;
  name?: string;
}

export interface OrderNotes {
  customerRemark?: string | null;
  eshopRemark?: string | null;
  trackingNumber?: string | null;
  additionalFields?: OrderAdditionalField[] | null;
  [key: string]: unknown;
}

export interface OrderAdditionalField {
  index: number;
  name?: string | null;
  text?: string | null;
}

export interface OrderShippingDetails {
  branchId?: string | null;
  branchName?: string | null;
  carrierId?: number | null;
  [key: string]: unknown;
}

// ── Query Params ────────────────────────────────────────────────
export type OrderInclude =
  | 'notes'
  | 'images'
  | 'shippingDetails'
  | 'stockLocation'
  | 'surchargeParameters'
  | 'paymentTransactions'
  | 'productFlags';

export interface OrderListParams extends PaginationParams {
  statusId?: number;
  shippingGuid?: string;
  paymentGuid?: string;
  creationTimeFrom?: string;
  creationTimeTo?: string;
  codeFrom?: string;
  codeTo?: string;
  customerGuid?: string;
  orderCodes?: string;
  include?: OrderInclude[];
  language?: string;
}

export interface OrderDetailParams {
  include?: OrderInclude[];
  language?: string;
}

export type OrderSnapshotInclude =
  | 'notes'
  | 'images'
  | 'shippingDetails'
  | 'stockLocation'
  | 'surchargeParameters'
  | 'productFlags';

export interface OrderSnapshotParams {
  creationTimeFrom?: string;
  creationTimeTo?: string;
  codeFrom?: string;
  codeTo?: string;
  orderCodes?: string;
  include?: OrderSnapshotInclude[];
  language?: string;
}

export interface OrderStatusChangeParams {
  suppressEmailSending?: boolean;
  suppressSmsSending?: boolean;
  suppressDocumentGeneration?: boolean;
}

export interface OrderCreateParams {
  suppressProductChecking?: boolean;
  suppressStockMovements?: boolean;
  suppressDocumentGeneration?: boolean;
  suppressEmailSending?: boolean;
  suppressHistoricalMandatoryFields?: boolean;
  suppressHistoricalPaymentChecking?: boolean;
  suppressHistoricalShippingChecking?: boolean;
}

export interface OrderCopyParams {
  include?: OrderInclude[];
}

// ── Request Bodies ──────────────────────────────────────────────
export interface CreateOrderData {
  data: {
    code?: string;
    email?: string;
    phone?: string;
    externalCode?: string;
    cashDeskOrder?: boolean;
    creationTime?: string;
    paymentMethodGuid?: string | null;
    shippingGuid?: string | null;
    billingAddress?: Address;
    deliveryAddress?: Address;
    currency?: { code: string; exchangeRate?: number };
    status?: { id: number };
    paid?: boolean;
    notes?: Partial<OrderNotes>;
    items?: CreateOrderItemData[];
    [key: string]: unknown;
  };
}

export interface CreateOrderItemData {
  itemType: OrderItemType | string;
  code?: string;
  name?: string;
  variantName?: string;
  brand?: string;
  amount?: string;
  amountUnit?: string;
  vatRate?: string;
  itemPriceWithVat?: string;
  itemPriceWithoutVat?: string;
  [key: string]: unknown;
}

export interface UpdateOrderHeadData {
  data: {
    email?: string;
    phone?: string;
    billingAddress?: Partial<Address>;
    deliveryAddress?: Partial<Address>;
    [key: string]: unknown;
  };
}

export interface UpdateOrderStatusData {
  data: {
    statusId?: number;
    paid?: boolean;
    paymentMethodGuid?: string;
  };
}

export interface UpdateOrderNotesData {
  data: {
    customerRemark?: string | null;
    eshopRemark?: string | null;
    trackingNumber?: string | null;
    additionalFields?: Array<{ index: number; text: string | null }>;
  };
}

export interface BulkOrderStatusChangeData {
  data: {
    statusId: number;
    orderCodes: string[];
  };
}

export interface OrderCopyData {
  data: {
    scope: 'all' | 'no-billing-shipping' | 'contact-only';
  };
}

// ── Order Changes ───────────────────────────────────────────────
export interface OrderChange {
  code: string;
  changeType: 'edit' | 'delete';
  changeTime: string;
}

export interface OrderChangesParams extends PaginationParams {
  changeType?: 'edit' | 'delete';
  from?: string;
  language?: string;
}

// ── Order Statuses ──────────────────────────────────────────────
export interface OrderStatusDetail {
  id: number;
  name: string;
  markAsPaid?: boolean;
  order?: number;
}

// ── Order Sources ───────────────────────────────────────────────
export interface OrderSourceDetail {
  id: number;
  name: string;
}

// ── Order History ───────────────────────────────────────────────
export interface OrderHistoryItem {
  id: number;
  type: string;
  creationTime: string;
  remark?: string | null;
  [key: string]: unknown;
}

export interface CreateOrderRemarkData {
  data: {
    remark: string;
  };
}

// ── Order Items ─────────────────────────────────────────────────
export interface CreateOrderItemBody {
  data: {
    itemType: OrderItemType | string;
    code?: string;
    name?: string;
    variantName?: string;
    amount?: string;
    amountUnit?: string;
    vatRate?: string;
    itemPriceWithVat?: string;
    itemPriceWithoutVat?: string;
    [key: string]: unknown;
  };
}

export interface UpdateOrderItemBody {
  data: {
    name?: string;
    amount?: string;
    vatRate?: string;
    itemPriceWithVat?: string;
    itemPriceWithoutVat?: string;
    [key: string]: unknown;
  };
}

// ── Order Gifts ─────────────────────────────────────────────────
export interface OrderGift {
  id: number;
  code: string;
  orderPrice: string;
  currencyCode: string;
  priority: number;
}

export interface CreateOrderGiftData {
  data: {
    code: string;
    orderPrice: string;
    currencyCode: string;
  };
}
