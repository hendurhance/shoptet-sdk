import { BaseResource } from './base-resource.js';
import type { Paginator } from '../pagination/paginator.js';
import type { AsyncJob } from '../types/common.js';
import type {
  ProofPayment,
  ProofPaymentListParams,
  ProofPaymentChangesParams,
  InvoiceChange,
  CreateProofPaymentData,
  UpdateProofPaymentData,
} from '../types/invoices.js';

export class ProofPaymentsResource extends BaseResource {
  async list(params: ProofPaymentListParams = {}): Promise<Paginator<ProofPayment>> {
    return this.paginate<ProofPayment>('/api/proof-payments', this.buildQuery(params), 'proofPayments');
  }

  async get(code: string): Promise<ProofPayment> {
    return this.http.get<ProofPayment>(`/api/proof-payments/${encodeURIComponent(code)}`);
  }

  async snapshot(): Promise<AsyncJob> {
    return this.startJob('/api/proof-payments/snapshot');
  }

  async listChanges(params: ProofPaymentChangesParams = {}): Promise<Paginator<InvoiceChange>> {
    return this.paginate<InvoiceChange>('/api/proof-payments/changes', this.buildQuery(params), 'changes');
  }

  /** Create a proof of payment directly. */
  async create(data: CreateProofPaymentData): Promise<ProofPayment> {
    return this.http.post<ProofPayment>('/api/proof-payments', data);
  }

  /** Create a proof of payment from an order. */
  async createFromOrder(orderCode: string, data?: CreateProofPaymentData): Promise<ProofPayment> {
    return this.http.post<ProofPayment>(
      `/api/proof-payments/order/${encodeURIComponent(orderCode)}`,
      data ?? {},
    );
  }

  /** Get proof of payment by order code. */
  async getByOrderCode(orderCode: string): Promise<ProofPayment> {
    return this.http.get<ProofPayment>(`/api/proof-payments/order/${encodeURIComponent(orderCode)}`);
  }

  /** Create a proof of payment from a proforma invoice. */
  async createFromProformaInvoice(proformaInvoiceCode: string, data?: unknown): Promise<ProofPayment> {
    return this.http.post<ProofPayment>(
      `/api/proof-payments/proforma-invoice/${encodeURIComponent(proformaInvoiceCode)}`,
      data ?? {},
    );
  }

  /** Get proof of payment by proforma invoice code. */
  async getByProformaInvoiceCode(proformaInvoiceCode: string): Promise<ProofPayment> {
    return this.http.get<ProofPayment>(
      `/api/proof-payments/proforma-invoice/${encodeURIComponent(proformaInvoiceCode)}`,
    );
  }

  async update(code: string, data: UpdateProofPaymentData): Promise<ProofPayment> {
    return this.http.patch<ProofPayment>(`/api/proof-payments/${encodeURIComponent(code)}`, data);
  }

  async delete(code: string): Promise<void> {
    await this.http.delete(`/api/proof-payments/${encodeURIComponent(code)}`);
  }

  /** Update document settings for a proof of payment. */
  async updateDocumentSettings(code: string, data: unknown): Promise<unknown> {
    return this.http.post(`/api/proof-payments/${encodeURIComponent(code)}/document-settings`, data);
  }

  async downloadPdf(code: string): Promise<ArrayBuffer> {
    return this.downloadBinary(`/api/proof-payments/${encodeURIComponent(code)}/pdf`);
  }

  async downloadIsdoc(code: string): Promise<ArrayBuffer> {
    return this.downloadBinary(`/api/proof-payments/${encodeURIComponent(code)}/isdoc`);
  }
}
