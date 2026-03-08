import { BaseResource } from './base-resource.js';
import type { Paginator } from '../pagination/paginator.js';
import type { PaginationParams } from '../types/common.js';

export class PagesResource extends BaseResource {
  async list(params: PaginationParams & { language?: string } = {}): Promise<Paginator<unknown>> {
    return this.paginate('/api/pages', this.buildQuery(params), 'pages');
  }

  async get(id: number, params: { language?: string } = {}): Promise<unknown> {
    return this.http.get(`/api/pages/${id}`, this.buildQuery(params));
  }

  async create(data: unknown): Promise<unknown> {
    return this.http.post('/api/pages', data);
  }

  async update(id: number, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/pages/${id}`, data);
  }

  async delete(id: number): Promise<void> {
    await this.http.delete(`/api/pages/${id}`);
  }
}
