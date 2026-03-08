import { BaseResource } from './base-resource.js';

export class DiscussionsResource extends BaseResource {
  async list(): Promise<unknown> {
    return this.http.get('/api/discussions-posts');
  }

  async create(data: unknown): Promise<unknown> {
    return this.http.post('/api/discussions-posts', data);
  }

  async update(id: number, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/discussions-posts/${id}`, data);
  }

  async delete(id: number): Promise<void> {
    await this.http.delete(`/api/discussions-posts/${id}`);
  }
}
