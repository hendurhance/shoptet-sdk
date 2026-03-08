import { BaseResource } from './base-resource.js';

export class XyDiscountsResource extends BaseResource {
  async list(): Promise<unknown> {
    return this.http.get('/api/xy-discounts');
  }

  async get(id: number): Promise<unknown> {
    return this.http.get(`/api/xy-discounts/${id}`);
  }

  async create(data: unknown): Promise<unknown> {
    return this.http.post('/api/xy-discounts', data);
  }

  async update(id: number, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/xy-discounts/${id}`, data);
  }

  async delete(id: number): Promise<void> {
    await this.http.delete(`/api/xy-discounts/${id}`);
  }

  /** Get X+Y discount settings. */
  async getSettings(): Promise<unknown> {
    return this.http.get('/api/xy-discounts/settings');
  }

  /** Update X+Y discount settings. */
  async updateSettings(data: unknown): Promise<unknown> {
    return this.http.patch('/api/xy-discounts/settings', data);
  }
}
