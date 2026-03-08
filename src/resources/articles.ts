import { BaseResource } from './base-resource.js';
import type { Paginator } from '../pagination/paginator.js';
import type { PaginationParams, AsyncJob } from '../types/common.js';

export class ArticlesResource extends BaseResource {
  // ── Articles ──────────────────────────────────────────────────

  async list(params: PaginationParams & { language?: string } = {}): Promise<Paginator<unknown>> {
    return this.paginate('/api/articles', this.buildQuery(params), 'articles');
  }

  async get(id: number, params: { language?: string } = {}): Promise<unknown> {
    return this.http.get(`/api/articles/${id}`, this.buildQuery(params));
  }

  async snapshot(): Promise<AsyncJob> {
    return this.startJob('/api/articles/snapshot');
  }

  async create(data: unknown): Promise<unknown> {
    return this.http.post('/api/articles', data);
  }

  async update(id: number, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/articles/${id}`, data);
  }

  async delete(id: number): Promise<void> {
    await this.http.delete(`/api/articles/${id}`);
  }

  // ── Article Sections ──────────────────────────────────────────

  async listSections(): Promise<unknown[]> {
    const data = await this.http.get<{ sections: unknown[] }>('/api/articles/sections');
    return data?.sections ?? [];
  }

  async getSection(sectionId: number): Promise<unknown> {
    return this.http.get(`/api/articles/sections/${sectionId}`);
  }

  async createSection(data: unknown): Promise<unknown> {
    return this.http.post('/api/articles/sections', data);
  }

  async updateSection(sectionId: number, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/articles/sections/${sectionId}`, data);
  }

  async deleteSection(sectionId: number): Promise<void> {
    await this.http.delete(`/api/articles/sections/${sectionId}`);
  }
}
