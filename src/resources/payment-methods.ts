import { BaseResource } from './base-resource.js';

export class PaymentMethodsResource extends BaseResource {
  async list(): Promise<unknown> {
    return this.http.get('/api/payment-methods');
  }

  async create(data: unknown): Promise<unknown> {
    return this.http.post('/api/payment-methods', data);
  }

  async delete(guid: string): Promise<void> {
    await this.http.delete(`/api/payment-methods/${encodeURIComponent(guid)}`);
  }
}
