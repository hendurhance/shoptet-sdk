import type { PaginationParams, Price } from './common.js';

// ── Invoice ─────────────────────────────────────────────────────
export interface Invoice {
  code: string;
  orderCode?: string | null;
  creationTime: string;
  changeTime?: string | null;
  dueDate?: string | null;
  taxDate?: string | null;
  billingMethodId?: number | null;
  currencyCode?: string | null;
  price?: InvoicePrice | null;
  items?: InvoiceItem[] | null;
  [key: string]: unknown;
}

export interface InvoicePrice {
  withVat: string;
  withoutVat: string;
  vat: string;
  toPay: string;
  currencyCode: string;
}

export interface InvoiceItem {
  id: number;
  name: string;
  amount: string;
  price?: Price | null;
  [key: string]: unknown;
}

// ── Query Params ────────────────────────────────────────────────
export type InvoiceInclude = 'surchargeParameters';

export interface InvoiceListParams extends PaginationParams {
  creationTimeFrom?: string;
  creationTimeTo?: string;
  orderCode?: string;
  include?: InvoiceInclude[];
  language?: string;
}

export interface InvoiceDetailParams {
  include?: InvoiceInclude[];
  language?: string;
}

export interface InvoiceChangesParams extends PaginationParams {
  changeType?: 'edit' | 'delete';
  from?: string;
  language?: string;
}

// ── Invoice Changes ─────────────────────────────────────────────
export interface InvoiceChange {
  code: string;
  changeType: 'edit' | 'delete';
  changeTime: string;
}

// ── Proforma Invoice ────────────────────────────────────────────
export interface ProformaInvoice {
  code: string;
  orderCode?: string | null;
  creationTime: string;
  changeTime?: string | null;
  dueDate?: string | null;
  price?: InvoicePrice | null;
  items?: InvoiceItem[] | null;
  [key: string]: unknown;
}

export interface ProformaInvoiceListParams extends PaginationParams {
  creationTimeFrom?: string;
  creationTimeTo?: string;
  orderCode?: string;
  language?: string;
}

export interface ProformaInvoiceChangesParams extends PaginationParams {
  changeType?: 'edit' | 'delete';
  from?: string;
  language?: string;
}

// ── Credit Note ─────────────────────────────────────────────────
export interface CreditNote {
  code: string;
  orderCode?: string | null;
  invoiceCode?: string | null;
  creationTime: string;
  changeTime?: string | null;
  price?: InvoicePrice | null;
  items?: InvoiceItem[] | null;
  [key: string]: unknown;
}

export type CreditNoteInclude = 'surchargeParameters';

export interface CreditNoteListParams extends PaginationParams {
  creationTimeFrom?: string;
  creationTimeTo?: string;
  orderCode?: string;
  include?: CreditNoteInclude[];
  language?: string;
}

export interface CreditNoteDetailParams {
  include?: CreditNoteInclude[];
  language?: string;
}

export interface CreditNoteChangesParams extends PaginationParams {
  changeType?: 'edit' | 'delete';
  from?: string;
  language?: string;
}

export interface UpdateCreditNoteData {
  data: Record<string, unknown>;
}

export interface CreateCreditNoteFromInvoiceData {
  data?: {
    items?: Array<{
      id: number;
      amount?: string;
    }>;
  };
}

export interface CreateCreditNoteItemData {
  data: {
    name: string;
    amount?: string;
    vatRate?: string;
    priceWithVat?: string;
    priceWithoutVat?: string;
    [key: string]: unknown;
  };
}

export interface UpdateCreditNoteItemData {
  data: {
    name?: string;
    amount?: string;
    vatRate?: string;
    priceWithVat?: string;
    priceWithoutVat?: string;
    [key: string]: unknown;
  };
}

// ── Delivery Note ───────────────────────────────────────────────
export interface DeliveryNote {
  code: string;
  orderCode?: string | null;
  creationTime: string;
  [key: string]: unknown;
}

export interface DeliveryNoteListParams extends PaginationParams {
  language?: string;
}

// ── Proof of Payment ────────────────────────────────────────────
export interface ProofPayment {
  code: string;
  orderCode?: string | null;
  creationTime: string;
  changeTime?: string | null;
  price?: InvoicePrice | null;
  [key: string]: unknown;
}

export interface ProofPaymentListParams extends PaginationParams {
  creationTimeFrom?: string;
  creationTimeTo?: string;
  orderCode?: string;
  language?: string;
}

export interface ProofPaymentChangesParams extends PaginationParams {
  changeType?: 'edit' | 'delete';
  from?: string;
  language?: string;
}

export interface CreateProofPaymentData {
  data: Record<string, unknown>;
}

export interface UpdateProofPaymentData {
  data: Record<string, unknown>;
}
