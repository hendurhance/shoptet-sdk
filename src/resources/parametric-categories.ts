import { BaseResource } from './base-resource.js';

export class ParametricCategoriesResource extends BaseResource {
  async list(): Promise<unknown> {
    return this.http.get('/api/parametric-categories');
  }

  async get(categoryGuid: string): Promise<unknown> {
    return this.http.get(`/api/parametric-categories/${encodeURIComponent(categoryGuid)}`);
  }

  async create(data: unknown): Promise<unknown> {
    return this.http.post('/api/parametric-categories', data);
  }

  async update(categoryGuid: string, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/parametric-categories/${encodeURIComponent(categoryGuid)}`, data);
  }

  async delete(categoryGuid: string): Promise<void> {
    await this.http.delete(`/api/parametric-categories/${encodeURIComponent(categoryGuid)}`);
  }
}
