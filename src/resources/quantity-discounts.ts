import { BaseResource } from './base-resource.js';
import type { AsyncJob } from '../types/common.js';

export class QuantityDiscountsResource extends BaseResource {
  async list(): Promise<unknown> {
    return this.http.get('/api/quantity-discounts');
  }

  async get(id: number): Promise<unknown> {
    return this.http.get(`/api/quantity-discounts/${id}`);
  }

  async snapshot(): Promise<AsyncJob> {
    return this.startJob('/api/quantity-discounts/snapshot');
  }

  async create(data: unknown): Promise<unknown> {
    return this.http.post('/api/quantity-discounts', data);
  }

  async update(id: number, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/quantity-discounts/${id}`, data);
  }

  async delete(id: number): Promise<void> {
    await this.http.delete(`/api/quantity-discounts/${id}`);
  }
}
