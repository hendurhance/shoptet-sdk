import { BaseResource } from './base-resource.js';
import type { AsyncJob } from '../types/common.js';

export class PriceListsResource extends BaseResource {
  async list(): Promise<unknown> {
    return this.http.get('/api/pricelists');
  }

  async get(id: number): Promise<unknown> {
    return this.http.get(`/api/pricelists/${id}`);
  }

  async create(data: unknown): Promise<unknown> {
    return this.http.post('/api/pricelists', data);
  }

  async update(id: number, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/pricelists/${id}`, data);
  }

  async delete(id: number): Promise<void> {
    await this.http.delete(`/api/pricelists/${id}`);
  }

  /** Get a snapshot of all price list details (async job). */
  async snapshot(id: number): Promise<AsyncJob> {
    return this.startJob(`/api/pricelists/${id}/snapshot`);
  }
}
