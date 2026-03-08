import { BaseResource } from './base-resource.js';

export class SuppliersResource extends BaseResource {
  async list(): Promise<unknown> {
    return this.http.get('/api/suppliers');
  }
}
