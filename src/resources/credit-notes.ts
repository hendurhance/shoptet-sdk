import { BaseResource } from './base-resource.js';
import type { Paginator } from '../pagination/paginator.js';
import type { AsyncJob } from '../types/common.js';
import type {
  CreditNote,
  CreditNoteListParams,
  CreditNoteDetailParams,
  CreditNoteChangesParams,
  InvoiceChange,
  UpdateCreditNoteData,
  CreateCreditNoteFromInvoiceData,
  CreateCreditNoteItemData,
  UpdateCreditNoteItemData,
} from '../types/invoices.js';

export class CreditNotesResource extends BaseResource {
  async list(params: CreditNoteListParams = {}): Promise<Paginator<CreditNote>> {
    return this.paginate<CreditNote>('/api/credit-notes', this.buildQuery(params), 'creditNotes');
  }

  async get(code: string, params: CreditNoteDetailParams = {}): Promise<CreditNote> {
    return this.http.get<CreditNote>(`/api/credit-notes/${encodeURIComponent(code)}`, this.buildQuery(params));
  }

  /** List all credit notes (async snapshot). */
  async snapshot(params: { include?: string } = {}): Promise<AsyncJob> {
    return this.startJob('/api/credit-notes/snapshot', params);
  }

  async listChanges(params: CreditNoteChangesParams = {}): Promise<Paginator<InvoiceChange>> {
    return this.paginate<InvoiceChange>('/api/credit-notes/changes', this.buildQuery(params), 'changes');
  }

  /** Create a credit note from an existing invoice. */
  async createFromInvoice(invoiceCode: string, data?: CreateCreditNoteFromInvoiceData): Promise<CreditNote> {
    return this.http.post<CreditNote>(
      `/api/invoices/${encodeURIComponent(invoiceCode)}/credit-note`,
      data ?? {},
    );
  }

  /** Create a credit note from an existing proof of payment. */
  async createFromProofPayment(proofPaymentCode: string): Promise<CreditNote> {
    return this.http.post<CreditNote>(
      `/api/proof-payments/${encodeURIComponent(proofPaymentCode)}/credit-note`,
      {},
    );
  }

  async update(code: string, data: UpdateCreditNoteData): Promise<CreditNote> {
    return this.http.patch<CreditNote>(`/api/credit-notes/${encodeURIComponent(code)}`, data);
  }

  async delete(code: string): Promise<void> {
    await this.http.delete(`/api/credit-notes/${encodeURIComponent(code)}`);
  }

  /** Restock items from a credit note. */
  async restock(code: string): Promise<unknown> {
    return this.http.post(`/api/credit-notes/${encodeURIComponent(code)}/restock`, {});
  }

  async addItem(code: string, data: CreateCreditNoteItemData): Promise<unknown> {
    return this.http.post(`/api/credit-notes/${encodeURIComponent(code)}/item`, data);
  }

  async updateItem(code: string, itemId: number, data: UpdateCreditNoteItemData): Promise<unknown> {
    return this.http.patch(`/api/credit-notes/${encodeURIComponent(code)}/item/${itemId}`, data);
  }

  async deleteItem(code: string, itemId: number): Promise<void> {
    await this.http.delete(`/api/credit-notes/${encodeURIComponent(code)}/item/${itemId}`);
  }

  async downloadPdf(code: string): Promise<ArrayBuffer> {
    return this.downloadBinary(`/api/credit-notes/${encodeURIComponent(code)}/pdf`);
  }

  async downloadIsdoc(code: string): Promise<ArrayBuffer> {
    return this.downloadBinary(`/api/credit-notes/${encodeURIComponent(code)}/isdoc`);
  }
}
