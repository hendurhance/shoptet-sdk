import { BaseResource } from './base-resource.js';
import type { Paginator } from '../pagination/paginator.js';
import type { AsyncJob } from '../types/common.js';
import type {
  DeliveryNote,
  DeliveryNoteListParams,
} from '../types/invoices.js';

export class DeliveryNotesResource extends BaseResource {
  async list(params: DeliveryNoteListParams = {}): Promise<Paginator<DeliveryNote>> {
    return this.paginate<DeliveryNote>('/api/delivery-notes', this.buildQuery(params), 'deliveryNotes');
  }

  async get(code: string): Promise<DeliveryNote> {
    return this.http.get<DeliveryNote>(`/api/delivery-notes/${encodeURIComponent(code)}`);
  }

  async snapshot(): Promise<AsyncJob> {
    return this.startJob('/api/delivery-notes/snapshot');
  }

  /** Create a delivery note from an order. */
  async createFromOrder(orderCode: string, data?: unknown): Promise<unknown> {
    return this.http.post(`/api/orders/${encodeURIComponent(orderCode)}/delivery-notes`, data ?? {});
  }

  async downloadPdf(code: string): Promise<ArrayBuffer> {
    return this.downloadBinary(`/api/delivery-notes/${encodeURIComponent(code)}/pdf`);
  }
}
