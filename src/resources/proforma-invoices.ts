import { BaseResource } from './base-resource.js';
import type { Paginator } from '../pagination/paginator.js';
import type { AsyncJob } from '../types/common.js';
import type {
  ProformaInvoice,
  ProformaInvoiceListParams,
  ProformaInvoiceChangesParams,
  InvoiceChange,
} from '../types/invoices.js';

export class ProformaInvoicesResource extends BaseResource {
  async list(params: ProformaInvoiceListParams = {}): Promise<Paginator<ProformaInvoice>> {
    return this.paginate<ProformaInvoice>('/api/proforma-invoices', this.buildQuery(params), 'proformaInvoices');
  }

  async get(code: string): Promise<ProformaInvoice> {
    return this.http.get<ProformaInvoice>(`/api/proforma-invoices/${encodeURIComponent(code)}`);
  }

  async snapshot(): Promise<AsyncJob> {
    return this.startJob('/api/proforma-invoices/snapshot');
  }

  async listChanges(params: ProformaInvoiceChangesParams = {}): Promise<Paginator<InvoiceChange>> {
    return this.paginate<InvoiceChange>('/api/proforma-invoices/changes', this.buildQuery(params), 'changes');
  }

  /** Create a proforma invoice from an order. */
  async createFromOrder(orderCode: string, data?: unknown): Promise<unknown> {
    return this.http.post(`/api/orders/${encodeURIComponent(orderCode)}/proforma-invoice`, data ?? {});
  }

  async downloadPdf(code: string): Promise<ArrayBuffer> {
    return this.downloadBinary(`/api/proforma-invoices/${encodeURIComponent(code)}/pdf`);
  }
}
