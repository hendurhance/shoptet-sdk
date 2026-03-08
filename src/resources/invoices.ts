import { BaseResource } from './base-resource.js';
import type { Paginator } from '../pagination/paginator.js';
import type { AsyncJob } from '../types/common.js';
import type {
  Invoice,
  InvoiceListParams,
  InvoiceDetailParams,
  InvoiceChangesParams,
  InvoiceChange,
} from '../types/invoices.js';

export class InvoicesResource extends BaseResource {
  async list(params: InvoiceListParams = {}): Promise<Paginator<Invoice>> {
    return this.paginate<Invoice>('/api/invoices', this.buildQuery(params), 'invoices');
  }

  async get(code: string, params: InvoiceDetailParams = {}): Promise<Invoice> {
    return this.http.get<Invoice>(`/api/invoices/${encodeURIComponent(code)}`, this.buildQuery(params));
  }

  async snapshot(): Promise<AsyncJob> {
    return this.startJob('/api/invoices/snapshot');
  }

  async listChanges(params: InvoiceChangesParams = {}): Promise<Paginator<InvoiceChange>> {
    return this.paginate<InvoiceChange>('/api/invoices/changes', this.buildQuery(params), 'changes');
  }

  /** Create an invoice from an order. */
  async createFromOrder(orderCode: string, data?: unknown): Promise<unknown> {
    return this.http.post(`/api/orders/${encodeURIComponent(orderCode)}/invoice`, data ?? {});
  }

  /** Create an invoice from a proforma invoice. */
  async createFromProformaInvoice(proformaInvoiceCode: string, data?: unknown): Promise<unknown> {
    return this.http.post(
      `/api/proforma-invoices/${encodeURIComponent(proformaInvoiceCode)}/invoice`,
      data ?? {},
    );
  }

  /** Link proforma invoice(s) to an invoice. */
  async linkProformaInvoice(code: string, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/invoices/${encodeURIComponent(code)}/link-proforma-invoice`, data);
  }

  /** Link proof payment(s) to an invoice. */
  async linkProofPayment(code: string, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/invoices/${encodeURIComponent(code)}/link-proof-payment`, data);
  }

  /** Download invoice as PDF. */
  async downloadPdf(code: string): Promise<ArrayBuffer> {
    return this.downloadBinary(`/api/invoices/${encodeURIComponent(code)}/pdf`);
  }

  /** Download invoice as ISDOC. */
  async downloadIsdoc(code: string): Promise<ArrayBuffer> {
    return this.downloadBinary(`/api/invoices/${encodeURIComponent(code)}/isdoc`);
  }
}
