import { BaseResource } from './base-resource.js';

export class ShippingMethodsResource extends BaseResource {
  async list(): Promise<unknown> {
    return this.http.get('/api/shipping-methods');
  }

  async create(data: unknown): Promise<unknown> {
    return this.http.post('/api/shipping-methods', data);
  }
}
