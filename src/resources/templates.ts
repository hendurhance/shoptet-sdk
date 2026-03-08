import { BaseResource } from './base-resource.js';

export class TemplatesResource extends BaseResource {
  /** List currently defined HTML codes for this addon, in all possible locations. */
  async list(): Promise<unknown> {
    return this.http.get('/api/template-include');
  }

  /** Insert or update HTML codes (1-3 locations per call). */
  async upsert(data: unknown): Promise<unknown> {
    return this.http.post('/api/template-include', data);
  }

  /** Remove the HTML code from a given location (common-header, common-footer, order-confirmed). */
  async delete(location: string): Promise<void> {
    await this.http.delete(`/api/template-include/${encodeURIComponent(location)}`);
  }
}
